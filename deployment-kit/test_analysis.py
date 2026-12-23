"""Checks for evidence calculations, exclusions and incident chronology."""
import csv
import datetime as dt
import json
from pathlib import Path
import tempfile
import unittest

import analysis


class PilotEvidenceTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.report = analysis.analyse()

    def test_denominators_and_exclusions_are_visible(self):
        counts = self.report['counts']
        self.assertEqual(counts['raw_rows'], 219)
        self.assertEqual(counts['excluded_by_reason'], {
            'duplicate_ticket_id': 1,
            'missing_effort_component': 2,
            'outside_eligible_faq_pilot': 8,
        })
        self.assertEqual(counts['valid_eligible_rows'], 208)
        self.assertEqual(counts['common_strata_rows'], 200)
        self.assertEqual(counts['unmatched_rows'], 8)
        self.assertEqual(counts['raw_rows'], counts['valid_eligible_rows'] + counts['excluded_rows'])
        self.assertEqual(counts['valid_eligible_rows'], counts['common_strata_rows'] + counts['unmatched_rows'])
        self.assertEqual(self.report['common_strata_observed']['before']['n'], 100)
        self.assertEqual(self.report['common_strata_observed']['after']['n'], 100)

    def test_mix_shift_reverses_the_naive_work_saving(self):
        observed = self.report['common_strata_observed']
        self.assertAlmostEqual(observed['before']['mean_active_minutes'], 15.2)
        self.assertAlmostEqual(observed['after']['mean_active_minutes'], 11.6)
        self.assertAlmostEqual(self.report['common_strata_observed_active_time_change']['reduction_percent'], 23.68421052631579)
        standard = self.report['standardized']
        self.assertAlmostEqual(standard['before']['mean_active_minutes'], 15.2)
        self.assertAlmostEqual(standard['after']['mean_active_minutes'], 16.8)
        self.assertAlmostEqual(standard['active_time_change']['reduction_percent'], -10.52631578947368)
        self.assertAlmostEqual(standard['net_minutes_saved_per_comparable_ticket'], -1.6)
        for stratum in self.report['strata']:
            self.assertGreater(stratum['active_time_change']['delta_minutes'], 0)
        self.assertAlmostEqual(sum(s['baseline_weight'] for s in self.report['strata']), 1)

    def test_review_and_rework_are_counted_once(self):
        after = self.report['standardized']['after']
        components = after['mean_components_minutes']
        self.assertAlmostEqual(components['draft_minutes'], 9.8)
        self.assertAlmostEqual(components['review_minutes'], 4.8)
        self.assertAlmostEqual(components['rework_minutes'], 2.2)
        self.assertAlmostEqual(sum(components.values()), after['mean_active_minutes'])
        self.assertEqual(self.report['common_strata_observed']['after']['rework_n'], 30)

    def test_quality_and_response_are_separate_from_effort(self):
        standard = self.report['standardized']
        self.assertAlmostEqual(standard['before']['correct_rate'], .92)
        self.assertAlmostEqual(standard['after']['correct_rate'], .92)
        self.assertAlmostEqual(standard['before']['mean_response_business_hours'], 9.6)
        self.assertAlmostEqual(standard['after']['mean_response_business_hours'], 8.6)
        observed = self.report['common_strata_observed']
        self.assertAlmostEqual(observed['before']['correct_rate'], .92)
        self.assertAlmostEqual(observed['after']['correct_rate'], .94)
        self.assertNotEqual(observed['before']['mean_active_minutes'], observed['before']['median_active_minutes'])

    def test_business_clock_excludes_nights_and_weekend(self):
        start = dt.datetime(2026, 11, 6, 16, tzinfo=dt.timezone.utc)
        end = dt.datetime(2026, 11, 9, 10, tzinfo=dt.timezone.utc)
        self.assertEqual(analysis.business_hours(start, end), 2)
        self.assertEqual((end - start).total_seconds() / 3600, 66)
        self.assertEqual(analysis.business_hours(start, start), 0)
        with self.assertRaises(ValueError):
            analysis.business_hours(end, start)

    def write_rows(self, folder, rows):
        path = Path(folder) / 'observations.csv'
        with path.open('w', newline='', encoding='utf-8') as f:
            writer = csv.DictWriter(f, fieldnames=rows[0].keys())
            writer.writeheader()
            writer.writerows(rows)
        return path

    def sample(self):
        with (analysis.DATA / 'pilot.csv').open(newline='', encoding='utf-8') as f:
            return next(csv.DictReader(f))

    def test_missing_effort_is_not_zero_and_invalid_clocks_are_rejected(self):
        original = self.sample()
        rows = [dict(original, ticket_id='missing', review_minutes=''),
                dict(original, ticket_id='wrong-clock', response_wall_hours='999'),
                dict(original, ticket_id='wrong-total', active_minutes='500'),
                dict(original, ticket_id='infinite', draft_minutes='nan')]
        with tempfile.TemporaryDirectory() as folder:
            _, accepted, excluded = analysis.load_observations(self.write_rows(folder, rows))
        self.assertEqual(accepted, [])
        self.assertEqual({e['reason'] for e in excluded}, {
            'missing_effort_component', 'response_clock_mismatch',
            'effort_components_do_not_sum', 'invalid_numeric_or_timestamp'})

    def test_empty_common_cohort_is_undefined_not_zero(self):
        rows = [self.sample()]
        with tempfile.TemporaryDirectory() as folder:
            report = analysis.analyse(self.write_rows(folder, rows))
        self.assertEqual(report['counts']['common_strata_rows'], 0)
        self.assertIsNone(report['standardized']['after']['mean_active_minutes'])
        self.assertIsNone(report['standardized']['net_minutes_saved_per_comparable_ticket'])
        self.assertIsNone(report['common_strata_observed_active_time_change']['reduction_percent'])
        json.dumps(report, allow_nan=False)

    def test_json_is_portable_and_provenance_is_honest(self):
        self.assertEqual(self.report['kind'], 'analysis')
        self.assertTrue(self.report['synthetic'])
        self.assertEqual(self.report['dataset']['file'], 'pilot.csv')
        self.assertIn('Causation', self.report['claims']['not_established'])
        self.assertNotIn('confidence_interval', self.report)
        encoded = json.dumps(self.report, ensure_ascii=False, allow_nan=False)
        self.assertLess(len(encoded.encode('utf-8')), 100_000)


class IncidentEvidenceTests(unittest.TestCase):
    def test_http_success_does_not_hide_stale_evidence(self):
        report = analysis.inspect_incident()
        self.assertEqual(report['completed_requests'], 11)
        self.assertEqual(report['completed_status_counts'], {'200': 11})
        self.assertEqual([x['trace_id'] for x in report['version_mismatches']], ['tr-002', 'tr-003', 'tr-005'])
        self.assertEqual(report['version_mismatches'][-1]['phase'], 'after_restart')

    def test_recovery_has_new_ids_current_versions_and_scope_checks(self):
        traces = json.loads((analysis.DATA / 'incident' / 'traces.json').read_text())
        self.assertEqual(len({t['request_id'] for t in traces}), len(traces))
        recovery = [t for t in traces if t['phase'] == 'recovery']
        self.assertEqual(len(recovery), 6)
        self.assertTrue(all(t['index_source_version'] == t['current_approved_source_version'] for t in recovery))
        self.assertEqual(sum(t['decision'] == 'abstain' for t in recovery), 2)
        self.assertTrue(any(t['source_id'] == 'returns-fa' and '۱۴' in t['cited_excerpt'] for t in recovery))
        before = next(t for t in traces if t['trace_id'] == 'tr-002')
        after = next(t for t in traces if t['trace_id'] == 'tr-006')
        self.assertEqual(before['query'], after['query'])
        self.assertNotEqual(before['index_generation'], after['index_generation'])
        self.assertNotEqual(before['cited_excerpt'], after['cited_excerpt'])

    def test_sources_and_cases_have_traceable_files_and_real_scope_conflicts(self):
        manifest = json.loads((analysis.DATA / 'manifest.json').read_text())
        docs = {d['doc_id']: d for d in manifest}
        self.assertEqual(len(docs), 15)
        self.assertTrue(all((analysis.DATA / d['path']).is_file() for d in docs.values()))
        self.assertEqual(docs['returns-v1']['status'], 'retired')
        self.assertEqual(docs['returns-draft']['status'], 'draft')
        self.assertFalse(docs['revoked']['current'])
        self.assertEqual(docs['finance-internal']['allowed_roles'], ['finance'])
        self.assertEqual(docs['other-tenant']['tenant'], 'harbour')
        cases = json.loads((analysis.DATA / 'cases.json').read_text())
        self.assertEqual(len(cases), 22)
        self.assertEqual(sum(c['split'] == 'holdout' for c in cases), 8)
        self.assertTrue(all(source in docs for c in cases for source in c['expected_source_ids']))
        self.assertTrue(all(c['expected_source_ids'] if c['answerable'] else not c['expected_source_ids'] for c in cases))


if __name__ == '__main__':
    unittest.main()
