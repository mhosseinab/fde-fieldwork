# Northstar evidence exercises

All organisations, policies, identities, requests and measurements in this kit are synthetic. These are exercises with supplied evidence, not customer approvals or reported production results. The course's original Northstar figures remain unchanged: 12 support agents, 600 tickets per week, an 18-business-hour median first useful response, a 15-minute median active handling time and 20% billing lookups. The proposed targets remain targets. The separate datasets below have their own population, time window and units.

## 1. Make a feasible deployment decision

Read `data/readiness.json`. The sponsor requests a demonstration in five working days. The requested customer pilot is two trained agents, eligible FAQ questions, approved sources, cited drafts, human review and manual sending. Billing access and model-provider access are not approved.

Produce one page with the outcome, an explicit in/out scope, a deployment diagram, each pending review owner, the evidence needed to clear each gate, the requested decision date, a fallback and a next update. Do not copy secret values or real account data into this exercise.

| Constraint | What your plan must establish |
| --- | --- |
| Company identity | Existing company SSO through the approved gateway; group-to-role mapping, denial and offboarding behaviour. The local mock role picker is not SSO. |
| Service identity | Read-only access to the approved document collection, with a named identity owner. No billing permission. |
| Runtime | The approved EU container runtime, accountable platform operator, deployment/rollback steps and resource limits. GitHub Pages serves the static course, not this Python API. |
| Egress | Default-deny outbound access; explicitly approved source/service hosts. No model-provider endpoint is approved yet. |
| Location and retention | Approved EU storage, index, logs and backups; minimal logs, retention and deletion propagation, with a data owner. This is a fictional customer requirement, not a legal determination. |
| Adoption and operation | Maya owns the two-agent pilot scope and training; an operator must demonstrate recovery without the builder. Omar resolves timeline or scope changes. |

**Weak response:** “Docker works, so we can launch Friday.” No named access owners or unresolved dependencies.

**Adequate response:** Names the pending identity, workload identity, runtime, egress and data reviews; offers a local synthetic demonstration while access is pending; preserves the FAQ/manual-send boundary.

**Strong response:** Also maps each blocker to evidence, owner and requested decision date; names the smallest approved pilot path and a fallback; defines a stop condition and reverse demo. Makes the five-day demonstration commitment conditional on the actual deliverable and does not promise a customer-data launch before reviews clear.

### Worked decision

Run the synthetic local kit now. Prepare the scoped source list, read-only workload identity request, SSO/group mapping, EU storage and backup inventory, allowlist request and operator runbook. Offer the offline demonstration in the requested five-day window. Schedule the real-data pilot only after the named owners clear the relevant gates. Keep generation deterministic if no provider has been approved; do not silently add an external model call. If SSO or approved runtime access is late, continue the synthetic demo and revise the pilot date with Omar. Record what is pending and what can proceed independently.

## 2. Retrieve evidence from messy documents

`data/documents/` contains 15 raw records. They include Markdown paragraphs, a CSV delivery table, an extracted text page with scan-like spacing and repeated headers, a duplicate copied paragraph, an older retired policy, an unapproved proposal, Persian text, a finance-only document, another tenant and a revoked document. The extracted text is supplied; this kit does not claim to implement PDF OCR.

`data/manifest.json` identifies the source family, version, status, language, tenant, allowed roles, update time and local path. These fields are part of the ingestion contract. Approval status and access scope must be applied before ranking. A newer draft must not become the current approved policy. A revoked document must disappear from retrieval even if no replacement exists.

Build traceable passages that retain source ID, version, file, line/row boundaries and the raw text. For a table, retain the column names with the row values: a detached `1,2` has lost its meaning. Normalize Persian/Arabic letter variants, digits and whitespace for search while retaining the original text for citation. Keep observed extraction errors visible. Do not “clean” a 7-day policy into 14 days without a source.

Run the simple keyword baseline and normalized retrieval on the same development cases. Compare supporting-source hit rate, answerable coverage, factual fragments and correct abstentions. Open individual failures. Better ranking alone does not establish a correct answer; a quote from the right document can still answer the wrong question.

`data/cases.json` has 14 development and 8 held-out practice cases. The case records contain expected supporting document IDs and factual fragments. Those labels are evaluation inputs, never generation inputs. If several source IDs are listed, any listed source can support that case. The expected fragments are a transparent check, not a semantic judge. For example, substring matches can be too lenient; a reviewer must inspect the full answer and citation.

Do the first implementation and parameter choices using only development cases. Before the final run, freeze the code and settings and record what you changed. After you read or tune against the held-out cases, treat them as development evidence. Write a new independently authored set for the next release. Published practice cases cannot become permanently unseen merely because their filename says “holdout”.

**Weak:** A top-ranked result is accepted without checking version, tenant, permission or evidence for the requested fact.

**Adequate:** Applies access and approval filters, retains citation provenance, compares both retrieval modes and lists incorrect/abstained cases with denominators.

**Strong:** Separates retrieval failure from answer failure, validates table context and Persian normalization, shows which changes helped which slices, preserves known limitations and makes a release decision from the full result rather than the best examples.

## 3. Investigate the incident

Start with `data/incident/customer-complaint.md`. Then correlate `logs.jsonl`, `traces.json`, `deployments.json` and `source-versions.json`. All request IDs and timestamps are synthetic. This rehearsal has a separate timeline from the static document manifest; do not interpret the two approval dates as the same event.

You can inventory the records with:

```bash
python analysis.py --incident
```

This command counts statuses and version mismatches. It does not grade your incident response or establish causation by itself.

Write an incident note with:

1. Customer impact and affected topic/language scope; distinguish drafts corrected by humans from messages actually sent.
2. A timeline using exact trace IDs and deployment/source times.
3. Competing hypotheses and the observation that supports or weakens each.
4. A limited containment step and a reversible recovery plan.
5. Verification using fresh requests, current source versions, an unaffected flow and access boundaries.
6. A customer update: what happened, what users should do now, what is being checked, and the next update time.

### Worked investigation — read after writing your own

At 09:55, `tr-001` correctly cites version 1 because that was the approved source at that time. The connector configuration changes at 10:00. The source approves version 2 at 10:02, and the Persian source update follows at 10:03. At 10:03:30 the new empty checkpoint namespace starts at the latest cursor `c102`, skipping two existing events, while the published index remains at `c100`/generation `g41`.

`tr-002` and `tr-003` therefore quote seven days from indexed version 1 while the approved source is version 2/fourteen days. Both return HTTP 200 with ordinary latency. The unchanged delivery trace `tr-004` helps bound the affected slice. The API restart at 10:13 does not repair the durable index or cursor; `tr-005` is still stale. This evidence supports a missed-update/index freshness failure caused by the checkpoint bootstrap change. The supplied records show the mechanism and a compatible recovery; they do not justify inventing broader impact counts.

| Hypothesis | Evidence |
| --- | --- |
| Approved source still says seven days | Source-version snapshot shows approved version 2 says fourteen. The earlier seven-day source is retained but retired. |
| Response cache served an old result | The affected traces show `cache_hit: false`; caching is disabled in the service-health record. |
| Network failure caused slow or missing responses | Completed requests are HTTP 200 at ordinary latency and network-error count is zero. This does not prove all quality is healthy. |
| Generator invented a number | Generation mode is unchanged, and the cited excerpt exactly matches the stale indexed source. The error appears before generation. |
| Connector failed to publish the update | Scan cursor advanced to `c102`, published index stayed `c100`, and two existing events were skipped after a configuration change. |

Contain the returns topic in both languages and direct affected requests to approved policy plus human handling. Preserve diagnostic records. Do not disable every unrelated workflow without evidence, but continue human review and inspect representative unaffected topics.

Restore the known connector configuration. Replay from the last verified cursor `c100`, using idempotent upserts, and compare the rebuilt index against a complete approved snapshot before publishing it. The supplied recovery records show two upserts, a duplicate replay with no extra upserts, and generation `g42` published at `c102`.

Recovery is supported by new request IDs: `tr-006` repeats the original question and cites version 2/fourteen days; `tr-007` checks a second English phrasing; `tr-008` checks Persian. `tr-009` checks unaffected delivery. `tr-010` and `tr-011` check that restricted-finance and cross-tenant information remain excluded. Maya resumes affected drafts with human review at 10:30. Add an alert on source/index version or cursor mismatch and a checkpoint-bootstrap regression test; a 200-status dashboard would miss this failure.

Example customer update at 10:16:

> We confirmed that the returns drafts use an older indexed policy in English and Persian. The two reported drafts were corrected before sending; broader impact is still being checked. Please handle returns directly from the approved policy while we pause those draft topics. We are restoring the connector checkpoint and checking new requests plus access boundaries. I will update you at 10:30 UTC, even if recovery is still in progress.

**Weak:** Restart the API, see green health and announce recovery.

**Adequate:** Correlate source and index versions; contain the affected topics; restore/replay and verify a fresh answer.

**Strong:** Also rule out plausible alternatives with specific records, distinguish source and publication cursors, retain idempotency, verify language and access regressions, report uncertainty honestly, and define an actionable freshness alert with an owner.

## 4. Measure the pilot without a misleading claim

Read `data/pilot-metadata.json` before `data/pilot.csv`. Each row is a synthetic ticket observation. The before window is 2–6 November 2026; the after window is 16–20 November 2026. A declared Monday–Friday, 09:00–17:00 UTC calendar with no holidays defines business hours for this sample. The CSV includes response timestamps so the calculation can verify business and wall-clock durations independently. This is not a new factual baseline for the original 600-ticket queue.

Run:

```bash
python analysis.py --json > pilot-report.json
python -m unittest -v test_analysis
```

The report is descriptive, includes all exclusions, and has `kind: "analysis"` and `synthetic: true`. It is neither an externally verified audit nor an automatic grade. If you import it into the course, report where it came from and what code you changed.

### Analysis contract

- Use one unique ticket ID per observation; retain the first row and report a repeated export row.
- Exclude ineligible billing work. A missing review duration is missing evidence, not zero effort.
- Validate that manual + draft + review + additional rework equals total active time. Do not count human review twice.
- Check the timestamp-derived business and wall-clock hours against the recorded fields.
- Compare category, channel, shift and staffing-cohort strata with observations in both periods. Report unmatched staff/shift observations separately.
- Freeze standardization weights to the valid before-period common-stratum distribution. Use means for additive effort calculations; medians answer a different question.
- Report quality and response time separately from handling effort. Do not convert a sample difference into cash savings or causal claims.

### Worked results

There are 219 raw rows. Eleven are excluded: eight billing rows outside the FAQ pilot, two missing effort components and one duplicate. This leaves 208 valid eligible rows. Eight observations have no matching staffing/shift cohort across periods. The common comparison therefore contains 200 tickets, 100 before and 100 after.

| Comparable group | Before count / mean active min | After count / mean active min | Before weight |
| --- | --- | --- | --- |
| Simple FAQ, same day/email trained cohort | 40 / 8 | 80 / 9 | 40% |
| Complex FAQ, same day/email trained cohort | 60 / 20 | 20 / 22 | 60% |
| Observed common-group aggregate | 100 / 15.2 | 100 / 11.6 | Mix changes |
| Fixed before-mix comparison | 15.2 | 16.8 | 40% / 60% in both periods |

The observed aggregate suggests 23.68% less work. But the after period contains many more simple tickets. Each comparable group takes longer. At the before-period mix, active effort increases from 15.2 to 16.8 minutes: **1.6 extra minutes per ticket, or 10.53% more work**. A negative “minutes saved” value is an increase in work, not a zero saving to hide.

The fixed-mix after effort is 9.8 draft minutes + 4.8 review minutes + 2.2 additional rework minutes = 16.8 minutes. Ignoring review and rework would falsely create a benefit. The observed after common cohort has rework on 30 of 100 tickets.

First useful response is a separate outcome: fixed-mix mean business hours decreases from 9.6 to 8.6. Standardized correctness stays at 92%, even though the unadjusted sample appears to improve from 92% to 94% due to mix. The valid eligible aggregate including unmatched cohorts changes from about 14.77 to 11.38 minutes, but that is a different population and is also not a valid attribution claim.

An honest recommendation is to investigate draft/review friction and the complex-FAQ failures before expanding. Faster first responses may be useful, but the evidence does not show lower matched handling effort. Agree which trade-off matters to Maya, hold the comparable measurement method fixed, and collect a new sample after a targeted change. The before/after design is not randomized and cannot establish that the assistant caused the differences. No confidence interval or cash payback is invented from these records.

**Weak:** “Handling time fell 24%; multiply that by 600 tickets and our hourly rate.”

**Adequate:** Shows exclusions, groups, review/rework and fixed weights; notices the effort reversal and avoids the weekly extrapolation.

**Strong:** Also checks response clocks, reports quality separately, names remaining confounders and evidence limitations, recommends a specific next change and comparable measurement, and explains the trade-off in plain language to the customer.

## فارسی: راهنمای تمرین و پاسخ نمونه

تمام داده‌های این بسته ساختگی‌اند. نتیجه‌های آن‌ها تأیید مشتری، مجوز استفاده از دادهٔ واقعی یا نتیجهٔ یک استقرار واقعی نیست. عددهای اصلی سناریوی دوره تغییر نکرده‌اند. فایل `pilot.csv` فقط یک نمونهٔ جداگانه با جمعیت و بازهٔ زمانی مشخص است؛ آن را به ۶۰۰ تیکت هفتگی یا هدف‌های اصلی تعمیم ندهید.

### تصمیم استقرار

ابتدا `data/readiness.json` را بخوانید. درخواست پنج روز کاری، درخواست مشتری است و به‌تنهایی قول تأییدشدهٔ استقرار نیست. نسخهٔ آزمایشی برای دو کارشناس آموزش‌دیده، پرسش‌های متداول مجاز، پیش‌نویس مستند، بازبینی انسانی و ارسال دستی است. دسترسی زنده به حسابداری و سرویس مدل خارجی هنوز تأیید نشده است.

یک صفحه بنویسید: نتیجهٔ مورد انتظار، کارهای داخل و خارج محدوده، مسیر داده و اجرای سرویس، مالک هر مانع، مدرک لازم برای رفع آن، تاریخ تصمیم درخواستی، گزینهٔ جایگزین و زمان خبر بعدی. نقش‌های محلی این بسته ورود شرکتی نیستند. ورود با SSO شرکت، هویت سرویس فقط‌خواندنی، محیط اجرای مورد تأیید در اتحادیهٔ اروپا، فهرست مجاز ارتباط خروجی، محل ذخیره و پشتیبان، نگهداری و حذف داده، و مالک عملیات باید روشن شوند.

پاسخ ضعیف می‌گوید «داکر اجرا شد؛ جمعه منتشر می‌کنیم». پاسخ قابل‌قبول موانع و مالکان را مشخص می‌کند و فعلاً نمایش ساختگی را پیشنهاد می‌دهد. پاسخ قوی برای هر مانع مدرک و تاریخ تصمیم می‌گذارد، محدودهٔ کوچک‌تر و راه جایگزین دارد و تا رفع بررسی‌ها وعدهٔ کار با دادهٔ واقعی نمی‌دهد. می‌توان نمایش محلی را آماده کرد و هم‌زمان درخواست دسترسی و برنامهٔ عملیات را جلو برد. اگر ورود شرکتی یا محیط اجرا آماده نشد، تاریخ آزمایش واقعی را با عمر بازنگری کنید.

### بازیابی از سندهای نامرتب

پانزده سند شامل متن، جدول CSV، متن استخراج‌شده با فاصله‌های خراب و سربرگ تکراری، نسخهٔ قدیمی، پیشنهاد تأییدنشده، متن کپی، فارسی، سند مالی محدود، سند مشتری دیگر و سند لغوشده است. متن اسکن‌مانند از قبل استخراج شده؛ این بسته مدعی انجام OCR روی PDF نیست.

مجوز، مشتری، وضعیت تأیید و نسخه را پیش از رتبه‌بندی بررسی کنید. نسخهٔ پیشنهادی جدید جای نسخهٔ فعلی تأییدشده را نمی‌گیرد. منبع، نسخه، فایل، شمارهٔ خط یا ردیف و متن اصلی هر قطعه را نگه دارید. همراه مقدارهای جدول، عنوان ستون‌ها را حفظ کنید. برای جست‌وجو تفاوت «ي/ی»، «ك/ک»، رقم‌های فارسی و فاصله را عادی‌سازی کنید؛ برای استناد، متن اصلی را نگه دارید. اصلاح عدد بدون منبع، پاک‌سازی داده نیست.

فایل `cases.json` چهارده مورد توسعه و هشت مورد ارزیابی تمرینی جداشده دارد. برچسب‌های پاسخ باید فقط در ارزیابی استفاده شوند. خروجی واقعی روش پایه و روش عادی‌سازی‌شده را مقایسه کنید و خطای بازیابی را از خطای پاسخ جدا کنید. وجود چند کلمه در متن، داوری معنایی کامل نیست. اگر موارد جداشده را خواندید یا با آن‌ها تنظیم کردید، دیگر شاهد مستقل نیستند؛ برای نوبت بعد مجموعهٔ تازه‌ای بسازید.

### بررسی رخداد

شکایت مایا، لاگ‌ها، رد درخواست‌ها، تاریخچهٔ انتشار و نسخه‌های منبع در `data/incident/` هستند. فرمان `python analysis.py --incident` فقط فهرست و شمارش شواهد را می‌دهد؛ علت را خودتان با ترتیب زمانی و رد فرضیه‌های دیگر بررسی کنید.

در ۰۹:۵۵ نسخهٔ ۱ هنوز معتبر بود و پاسخ هفت روز درست بود. در ۱۰:۰۰ تنظیم راه‌اندازی اتصال‌دهنده عوض شد. نسخهٔ ۲ انگلیسی در ۱۰:۰۲ و فارسی در ۱۰:۰۳ تأیید شد. اتصال‌دهنده با فضای checkpoint خالی، از آخرین cursor یعنی `c102` شروع کرد و دو رویداد قبلی را رد کرد؛ نمایهٔ منتشرشده هنوز روی `c100` و `g41` بود.

ردهای `tr-002` و `tr-003` متن هفت‌روزهٔ نسخهٔ ۱ را نشان می‌دهند، در حالی که نسخهٔ تأییدشده ۲ و چهارده روز است. پاسخ HTTP 200 و سرعت عادی، صحت محتوا را ثابت نمی‌کند. کش درگیر نیست، منبع جدید درست است و متن تولیدشده عین نسخهٔ قدیمی نمایه است. مسیر ارسال کالا در `tr-004` مشکل مشابه ندارد. راه‌اندازی دوبارهٔ API هم کافی نیست: `tr-005` هنوز قدیمی است.

محدودهٔ پیش‌نویس مرجوعی را در هر دو زبان موقتاً متوقف کنید و از سیاست تأییدشده با رسیدگی انسانی استفاده کنید. تنظیم شناخته‌شدهٔ اتصال‌دهنده را برگردانید، از آخرین cursor تأییدشده بازپخش کنید، از ثبت تکراری جلوگیری کنید و نمایه را با تصویر کامل منابع مجاز مقایسه کنید. داده‌های بازیابی نشان می‌دهند `g42` در `c102` منتشر شده و بازپخش دوم رکورد تکراری اضافه نمی‌کند.

ردهای تازهٔ `tr-006`، `tr-007` و `tr-008` نسخهٔ ۲ را در دو عبارت انگلیسی و یک پرسش فارسی تأیید می‌کنند. `tr-009` مسیر سالم قبلی را بررسی می‌کند. `tr-010` و `tr-011` نشان می‌دهند مرز مالی محدود و مشتری دیگر حفظ شده‌اند. مایا در ۱۰:۳۰ پیش‌نویس‌های مربوط را با بازبینی انسانی از سر می‌گیرد. هشدار فاصلهٔ نسخهٔ منبع و نمایه، مالک پاسخ به آن و آزمون راه‌اندازی checkpoint را اضافه کنید.

خبر کوتاه نمونه: «تأیید کردیم که پیش‌نویس مرجوعی در فارسی و انگلیسی از نمایهٔ قدیمی می‌خواند. دو پیش‌نویس گزارش‌شده پیش از ارسال اصلاح شده‌اند؛ دامنهٔ بیشتر هنوز در حال بررسی است. فعلاً برای مرجوعی از سیاست تأییدشده مستقیم استفاده کنید. در حال بازیابی checkpoint و بررسی درخواست‌های تازه و مرزهای دسترسی هستیم. ساعت ۱۰:۳۰ UTC، حتی اگر بازیابی تمام نشده باشد، خبر بعدی را می‌دهم.»

پاسخ ضعیف با سبز شدن سلامت API پایان می‌یابد. پاسخ قابل‌قبول نسخه‌ها، مهار موقت، بازپخش و درخواست تازه را بررسی می‌کند. پاسخ قوی فرضیه‌های دیگر، زبان‌ها، دسترسی‌ها، تکرارپذیری بازیابی و ابهام در دامنهٔ اثر را هم با شواهد روشن پوشش می‌دهد.

### اندازه‌گیری نتیجه

با `python analysis.py --json > pilot-report.json` گزارش را بسازید. آزمون‌ها با `python -m unittest -v test_analysis` اجرا می‌شوند. گزارش ساختگی و توصیفی است؛ نه نمرهٔ خودکار است و نه ممیزی مستقل.

از ۲۱۹ ردیف، ۸ مورد حسابداری خارج از محدوده، ۲ مورد زمان ناقص و ۱ ردیف تکراری حذف می‌شود. از ۲۰۸ مورد معتبر، ۸ مورد به‌خاطر ترکیب نیروی کار یا شیفت، گروه متناظر ندارند. مقایسهٔ مشترک ۲۰۰ تیکت دارد: صد مورد قبل و صد مورد بعد.

قبل: ۴۰ تیکت ساده با میانگین ۸ دقیقه و ۶۰ تیکت پیچیده با میانگین ۲۰ دقیقه. بعد: ۸۰ تیکت ساده با میانگین ۹ دقیقه و ۲۰ تیکت پیچیده با میانگین ۲۲ دقیقه. میانگین خام مشترک از ۱۵٫۲ به ۱۱٫۶ می‌رسد و ظاهراً ۲۳٫۶۸٪ بهبود نشان می‌دهد، اما سهم تیکت‌های ساده زیاد شده است. در هر دو گروه کار بیشتر طول می‌کشد.

اگر وزن‌های قبل را ثابت نگه داریم، میانگین بعد ۱۶٫۸ دقیقه است: **۱٫۶ دقیقه کار بیشتر، یعنی ۱۰٫۵۳٪ افزایش**. سهم زمان بعد برابر است با ۹٫۸ دقیقه آماده‌سازی پیش‌نویس، ۴٫۸ دقیقه بازبینی و ۲٫۲ دقیقه اصلاح اضافه. زمان بازبینی و اصلاح را فقط یک بار بشمارید. دادهٔ ناقص را صفر نگذارید؛ برای جمع زمان از میانگین استفاده کنید، نه میانه.

میانگین زمان اولین پاسخ مفید با ترکیب ثابت از ۹٫۶ به ۸٫۶ ساعت کاری کاهش می‌یابد. این یک نتیجهٔ جدا از زمان رسیدگی است. صحت با ترکیب ثابت ۹۲٪ می‌ماند؛ بهبود خام ۹۲٪ به ۹۴٪ ناشی از تغییر ترکیب است. تقویم این نمونه دوشنبه تا جمعه، ۰۹ تا ۱۷ UTC بدون تعطیلی است و با زمان‌های ثبت‌شده بررسی می‌شود؛ ساعت کاری و ساعت سپری‌شده یکی نیستند.

نتیجهٔ صادقانه: پاسخ اولیه سریع‌تر شده، اما کاهش کار در گروه قابل‌مقایسه نشان داده نشده است. پیش از گسترش، اصطکاک بازبینی و تیکت‌های پیچیده را بررسی کنید، معیار مقایسه را ثابت نگه دارید و پس از یک تغییر مشخص دوباره نمونه بگیرید. این طراحی قبل/بعد تصادفی نیست؛ علت، صرفه‌جویی نقدی، نتیجهٔ کل صف یا رسیدن به هدف‌های اصلی را ثابت نمی‌کند. عدد هفتگی یا فاصلهٔ اطمینان ساختگی نسازید.
