# Synthetic evidence pack / بستهٔ شواهد ساختگی

These are original fictional training records. No real customer, credential, policy or production result is represented.

- `manifest.json`: 15 document records; paths are relative to this directory. `source_id` groups versions. Filter tenant, role, approved/current state before ranking.
- `documents/`: Markdown, CSV and pre-extracted text, including deliberate stale, duplicate, draft, revoked, restricted and cross-tenant records. The text extraction defects are supplied; no PDF/OCR pipeline is claimed.
- `cases.json`: 14 development and 8 held-out practice questions, English and Persian. `expected_source_ids` accepts any listed supporting document; `expected_terms` are limited factual-fragment checks. These labels belong only to evaluation. An inspected held-out set is no longer independent evidence.
- `readiness.json`: seven pending customer deployment reviews with owners and required evidence. Synthetic local work can proceed; real-data use is not approved by the exercise.
- `incident/`: separate synthetic failure/recovery timeline. Start with the customer complaint, then correlate traces, logs, deployments and source versions.
- `pilot.csv`, `pilot-metadata.json`: a separate 219-row before/after sample with explicit exclusions, time clocks, changed case mix and staffing. Run `python analysis.py --json` from the kit root; read `docs/scenarios.md` after writing your own analysis.

تمام اطلاعات برای آموزش ساخته شده‌اند. هیچ دادهٔ واقعی مشتری، رمز، سیاست واقعی یا نتیجهٔ استقرار را نشان نمی‌دهند. پانزده سند و بیست‌ودو پرسش فارسی و انگلیسی، سناریوی مجوزهای استقرار، شواهد رخداد و نمونهٔ ۲۱۹ ردیفی قبل/بعد در این پوشه هستند. برچسب‌های پاسخ فقط برای ارزیابی‌اند. اگر موارد جداشده را خواندید یا با آن‌ها تنظیم کردید، برای ارزیابی مستقل بعدی مجموعهٔ تازه بسازید. فایل CSV خط مبنای اصلی نورث‌استار نیست و نباید به کل صف تعمیم داده شود.
