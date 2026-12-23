(function (root) {
  'use strict';
  const catalog = {
  "integration": {
    "title": {
      "en": "Explain the workflow boundary",
      "fa": "مرز جریان کار را توضیح بده"
    },
    "predictionPrompt": {
      "en": "Before running: what should happen when a source changes, access is revoked, or the same event arrives again? Choose one condition to test.",
      "fa": "پیش از اجرا: با تغییر منبع، لغو دسترسی یا رسیدن دوبارهٔ یک رویداد چه باید بشود؟ یک شرط را برای تست انتخاب کن."
    },
    "reasoningPrompt": {
      "en": "Cite the actual source revision, draft state, event/record ID or execution count. What invariant held or failed, and what would you change?",
      "fa": "به نسخهٔ واقعی منبع، وضعیت پیش‌نویس، شناسهٔ رویداد یا رکورد، یا تعداد اجرا ارجاع بده. کدام شرط حفظ شد یا شکست و چه چیزی را تغییر می‌دهی؟"
    },
    "criteria": [
      {
        "id": "state",
        "title": {
          "en": "State and replay behavior",
          "fa": "رفتار وضعیت و بازپخش"
        },
        "weak": {
          "en": "Describes only the final screen, ignoring the sequence that produced it.",
          "fa": "فقط صفحهٔ آخر را توصیف می‌کند و ترتیب رویدادها را نادیده می‌گیرد."
        },
        "adequate": {
          "en": "Connects one input change or repeated event to the resulting stored/source/draft state using IDs or versions.",
          "fa": "یک تغییر ورودی یا رویداد تکراری را با شناسه یا نسخه به وضعیت ذخیره‌شده، منبع یا پیش‌نویس وصل می‌کند."
        },
        "strong": {
          "en": "Compares before/after state and explains which invariant prevents stale, duplicate or partial work, including a remaining limit.",
          "fa": "وضعیت قبل و بعد را مقایسه می‌کند و می‌گوید کدام شرط از کار قدیمی، تکراری یا ناقص جلوگیری می‌کند؛ یک محدودیت باقی‌مانده را هم می‌گوید."
        }
      },
      {
        "id": "boundary",
        "title": {
          "en": "Review and delivery boundary",
          "fa": "مرز بازبینی و تحویل"
        },
        "weak": {
          "en": "Treats an available draft, a local success or a review click as a message actually sent.",
          "fa": "وجود پیش‌نویس، موفقیت محلی یا کلیک بازبینی را ارسال واقعی پیام می‌داند."
        },
        "adequate": {
          "en": "Separates source eligibility, a valid draft, human review and external delivery; cites the observed lab state.",
          "fa": "مجاز بودن منبع، پیش‌نویس معتبر، بازبینی انسان و تحویل بیرونی را جدا و به وضعیت دیده‌شدهٔ آزمایش ارجاع می‌دهد."
        },
        "strong": {
          "en": "Explains what a changed source or failed downstream action invalidates, and names the additional contract needed for real delivery.",
          "fa": "توضیح می‌دهد تغییر منبع یا شکست عمل بعدی چه چیزی را بی‌اعتبار می‌کند و قرارداد اضافهٔ لازم برای تحویل واقعی را نام می‌برد."
        }
      }
    ],
    "transfer": {
      "title": {
        "en": "Transfer: the operator clicks twice",
        "fa": "تمرین انتقال: اپراتور دوبار کلیک می‌کند"
      },
      "prompt": {
        "en": "A community repair desk builds a draft work order, then an operator confirms it. The operator’s browser loses connection after confirmation and retries. The desk sees two work orders and cannot tell whether either was accepted. Describe the state and API contract you would need, how you would test it, and what the operator should see. Do not assume the Northstar training app already implements an external delivery guarantee.",
        "fa": "یک میز تعمیرات محلی پیش‌نویس دستور کار می‌سازد و اپراتور آن را تأیید می‌کند. اتصال مرورگر بعد از تأیید قطع می‌شود و درخواست تکرار می‌شود. میز دو دستور کار می‌بیند و نمی‌داند کدام پذیرفته شده. وضعیت و قرارداد API لازم، روش تست و چیزی را که اپراتور باید ببیند توضیح بده. فرض نکن برنامهٔ آموزشی Northstar تضمین تحویل به سیستم خارجی را از قبل پیاده کرده است."
      },
      "constraints": [
        {
          "en": "External work-order creation has a side effect; local draft approval alone does not.",
          "fa": "ساخت دستور کار خارجی اثر واقعی دارد؛ تأیید پیش‌نویس محلی به‌تنهایی چنین اثری ندارد."
        },
        {
          "en": "The browser cannot infer acceptance from a lost response.",
          "fa": "مرورگر نمی‌تواند از پاسخ گم‌شده، پذیرش را نتیجه بگیرد."
        },
        {
          "en": "The source system’s retry and status-query contract must be checked.",
          "fa": "قرارداد تکرار درخواست و پرس‌وجوی وضعیتِ سیستم مقصد باید بررسی شود."
        }
      ],
      "workedAnswer": {
        "en": "Separate draft, approved-for-submission, pending external confirmation, confirmed and failed/requires-review states. Give one intended submission a stable operation identifier; a retry must query or reuse that operation rather than create a new intention. Check whether the provider supports idempotency and status lookup before claiming exactly-once behavior. Persist the local operation and any durable delivery intent together, then reconcile uncertain outcomes. Test a lost response, repeated confirmation and restart while pending with a controlled local fake of the destination. Show “confirmation pending” with the same operation ID, not “failed—create another order.” If the provider cannot support safe reconciliation, keep the operator review/manual handoff step and make that limit explicit.",
        "fa": "وضعیت‌های پیش‌نویس، تأیید برای ثبت، انتظار تأیید خارجی، تأییدشده و ناموفق یا نیازمند بررسی را جدا کن. برای هر قصد ثبت، شناسهٔ عملیات ثابت بده؛ تکرار باید همان عملیات را بررسی یا استفاده کند، نه یک قصد جدید بسازد. پیش از ادعای اجرای دقیقاً یک‌بار، پشتیبانی مقصد از idempotency و پرس‌وجوی وضعیت را بررسی کن. عملیات محلی و قصد تحویل پایدار را با هم ذخیره کن و نتیجه‌های نامعلوم را تطبیق بده. با بدل محلی کنترل‌شدهٔ مقصد، پاسخ گم‌شده، تأیید تکراری و راه‌اندازی دوباره در وضعیت انتظار را تست کن. به اپراتور «در انتظار تأیید» را با همان شناسه نشان بده، نه «ناموفق؛ سفارش دیگری بساز». اگر مقصد تطبیق امن نتیجه را پشتیبانی نمی‌کند، بازبینی اپراتور و تحویل دستی را نگه دار و محدودیت را روشن بگو."
      }
    }
  },
  "retrieval": {
    "title": {
      "en": "Explain what the source supports",
      "fa": "توضیح بده منبع چه چیزی را پشتیبانی می‌کند"
    },
    "predictionPrompt": {
      "en": "Predict the effect of one change before running it. State the condition you expect to hold.",
      "fa": "پیش از اجرا اثر یک تغییر را پیش‌بینی کن. بگو انتظار داری کدام شرط برقرار بماند."
    },
    "reasoningPrompt": {
      "en": "Use specific observations from your saved lab run. Name the case, trace, source, denominator or condition that supports your decision, and one uncertainty.",
      "fa": "از مشاهدهٔ مشخص اجرای ذخیره‌شده‌ات استفاده کن. مورد، trace، منبع، مخرج یا شرط پشتیبان تصمیم و یک ابهام را نام ببر."
    },
    "criteria": [
      {
        "id": "provenance",
        "title": {
          "en": "Preserved source meaning",
          "fa": "حفظ معنا و منشأ منبع"
        },
        "weak": {
          "en": "Strips table headers or overwrites raw text, leaving an untraceable answer.",
          "fa": "سرستون جدول را حذف یا متن خام را بازنویسی می‌کند و پاسخ قابل ردگیری نیست."
        },
        "adequate": {
          "en": "Preserves identifiers, versions and locators, and carries table labels into passages.",
          "fa": "شناسه، نسخه و نشانی را نگه می‌دارد و برچسب ستون‌های جدول را در قطعه می‌آورد."
        },
        "strong": {
          "en": "Shows a specific extraction/normalization trade-off, preserves uncertainty and validates the passage against its source.",
          "fa": "یک مصالحهٔ مشخص در استخراج یا نرمال‌سازی را نشان می‌دهد، ابهام را حفظ می‌کند و قطعه را با منبع تطبیق می‌دهد."
        }
      },
      {
        "id": "comparison",
        "title": {
          "en": "Fair method comparison",
          "fa": "مقایسهٔ منصفانهٔ روش‌ها"
        },
        "weak": {
          "en": "Changes data or denominators between methods, or calls lexical retrieval semantic understanding.",
          "fa": "داده یا مخرج را بین روش‌ها عوض می‌کند یا بازیابی واژگانی را درک معنایی می‌نامد."
        },
        "adequate": {
          "en": "Compares the same query/cases and access scope, distinguishes document hits from answer correctness and cites the displayed counts or passage differences.",
          "fa": "همان پرسش یا موارد و دامنهٔ دسترسی را مقایسه می‌کند، یافتن سند را از درستی پاسخ جدا می‌کند و به تعداد یا تفاوت قطعه‌های نمایش‌داده‌شده ارجاع می‌دهد."
        },
        "strong": {
          "en": "Reports per-case regressions, checks the mechanism behind a gain and avoids generalizing this small corpus to all languages or documents.",
          "fa": "پسرفت هر مورد را گزارش می‌کند، سازوکار بهبود را بررسی می‌کند و نتیجهٔ مجموعهٔ کوچک را به همهٔ زبان‌ها و اسناد تعمیم نمی‌دهد."
        }
      }
    ],
    "transfer": {
      "title": {
        "en": "Transfer: the correct number, wrong unit",
        "fa": "تمرین انتقال: عدد درست، واحد اشتباه"
      },
      "prompt": {
        "en": "An equipment handbook lists 12 as a monthly inspection interval in one table and 12 hours as a temporary check interval in a service notice. A query returns both passages, but extraction lost the first table’s unit column. A draft says “inspect every 12 hours.” Explain what you would change, how you would evaluate it and when the system should refuse to combine the sources.",
        "fa": "راهنمای تجهیزات در یک جدول، ۱۲ را فاصلهٔ بازدید بر حسب ماه نوشته و یک اطلاعیهٔ سرویس، ۱۲ ساعت را فاصلهٔ موقت بررسی می‌داند. پرسش هر دو قطعه را بازیابی می‌کند، اما استخراج ستون واحد جدول اول را از دست داده. پیش‌نویس می‌گوید «هر ۱۲ ساعت بازدید کنید». بگو چه چیزی را تغییر می‌دهی، چگونه ارزیابی می‌کنی و چه زمانی سیستم باید از ترکیب منابع خودداری کند."
      },
      "constraints": [
        {
          "en": "The service notice applies only to one model and a stated date range.",
          "fa": "اطلاعیهٔ سرویس فقط برای یک مدل و بازهٔ تاریخ مشخص معتبر است."
        },
        {
          "en": "The query did not identify the model.",
          "fa": "پرسش مدل را مشخص نکرده است."
        },
        {
          "en": "A token match on “12” cannot resolve applicability or units.",
          "fa": "تطابق توکن «۱۲» کاربرد یا واحد را تعیین نمی‌کند."
        }
      ],
      "workedAnswer": {
        "en": "Recover the row with its headers and units from the source; retain model and effective-date metadata for the notice. Ask which model and period apply rather than merge two numbers. If applicability remains unknown or extraction cannot be verified, return a clarification or manual review outcome with both source locators. Add cases that vary model, date, missing unit and conflicting authority. Score preserved units and applicability separately from document retrieval; a hit on both documents is not a correct answer. Recheck previously working table cases after the extraction change. Do not invent a universal priority rule such as “the newest document always wins” without the source owner’s policy.",
        "fa": "ردیف را همراه سرستون و واحد از منبع بازیابی کن؛ برای اطلاعیه، فرادادهٔ مدل و تاریخ اعتبار را نگه دار. به‌جای ترکیب دو عدد بپرس کدام مدل و بازه مربوط است. اگر کاربرد هنوز نامعلوم است یا استخراج تأیید نمی‌شود، درخواست توضیح یا بازبینی دستی را با نشانی هر دو منبع برگردان. مواردی با مدل، تاریخ، واحدِ گم‌شده و مرجع متعارض متفاوت اضافه کن. حفظ واحد و قابل اعمال بودن را جدا از بازیابی سند بسنج؛ پیدا شدن هر دو سند پاسخ درست نیست. پس از تغییر استخراج، موارد جدولیِ قبلاً موفق را دوباره بررسی کن. بدون سیاست مسئول منبع، قاعدهٔ عمومی مثل «جدیدترین سند همیشه اولویت دارد» نساز."
      }
    }
  },
  "incident": {
    "title": {
      "en": "Defend your diagnosis and recovery",
      "fa": "از تشخیص و بازیابی‌ات دفاع کن"
    },
    "predictionPrompt": {
      "en": "Predict the effect of one change before running it. State the condition you expect to hold.",
      "fa": "پیش از اجرا اثر یک تغییر را پیش‌بینی کن. بگو انتظار داری کدام شرط برقرار بماند."
    },
    "reasoningPrompt": {
      "en": "Use specific observations from your saved lab run. Name the case, trace, source, denominator or condition that supports your decision, and one uncertainty.",
      "fa": "از مشاهدهٔ مشخص اجرای ذخیره‌شده‌ات استفاده کن. مورد، trace، منبع، مخرج یا شرط پشتیبان تصمیم و یک ابهام را نام ببر."
    },
    "criteria": [
      {
        "id": "investigation",
        "title": {
          "en": "Evidence-driven diagnosis",
          "fa": "تشخیص بر پایهٔ شواهد"
        },
        "weak": {
          "en": "Blames the latest deployment or the model without joining evidence.",
          "fa": "بدون اتصال شواهد، آخرین استقرار یا مدل را مقصر می‌داند."
        },
        "adequate": {
          "en": "Joins complaint, traces, source versions and deployments; compares at least three hypotheses.",
          "fa": "شکایت، traceها، نسخه‌های منابع و استقرارها را به هم وصل و حداقل سه فرضیه را مقایسه می‌کند."
        },
        "strong": {
          "en": "Identifies evidence that would falsify the preferred explanation and clearly separates the proven chain from plausible unobserved impact.",
          "fa": "شاهدی را که توضیح ترجیحی را رد می‌کند مشخص می‌کند و زنجیرهٔ اثبات‌شده را از اثر محتمل اما دیده‌نشده جدا می‌سازد."
        }
      },
      {
        "id": "verification",
        "title": {
          "en": "Verification of recovery",
          "fa": "تأیید بازیابی"
        },
        "weak": {
          "en": "Uses HTTP 200 or green latency as the only recovery criterion.",
          "fa": "فقط HTTP 200 یا تأخیر سبز را معیار بازیابی می‌گیرد."
        },
        "adequate": {
          "en": "Checks current source version, cited content, fresh requests and backlog/freshness state.",
          "fa": "نسخهٔ جاری منبع، محتوای استنادشده، درخواست‌های جدید و وضعیت عقب‌ماندگی یا تازگی را بررسی می‌کند."
        },
        "strong": {
          "en": "Checks the repaired path and an unaffected control, states the observation window and retains a regression case for the exact mechanism.",
          "fa": "مسیر تعمیرشده و یک مورد سالم برای مقایسه را بررسی می‌کند، بازهٔ مشاهده را می‌گوید و مورد بازگشتی برای همان سازوکار نگه می‌دارد."
        }
      }
    ],
    "transfer": {
      "title": {
        "en": "Transfer: one branch still sees the old catalog",
        "fa": "تمرین انتقال: یک شعبه هنوز کاتالوگ قدیمی را می‌بیند"
      },
      "prompt": {
        "en": "A public library publishes a new opening-hours catalog. The central web page shows the current hours, but one branch’s kiosk shows yesterday’s version. Central API success and latency are normal. A librarian wants to roll back the entire release. Give three plausible explanations, the minimum evidence to separate them, a proportionate mitigation and a verification plan.",
        "fa": "یک کتابخانهٔ عمومی کاتالوگ تازهٔ ساعات کاری را منتشر می‌کند. صفحهٔ مرکزی ساعت جدید را نشان می‌دهد، اما کیوسک یک شعبه نسخهٔ دیروز را می‌بیند. موفقیت API مرکزی و تأخیر عادی است. کتابدار می‌خواهد کل انتشار را برگرداند. سه توضیح محتمل، کمترین شاهد لازم برای تفکیک، اقدام متناسب و برنامهٔ تأیید را بده."
      },
      "constraints": [
        {
          "en": "The complaint is limited to one branch; wider impact has not been measured.",
          "fa": "شکایت از یک شعبه است؛ اثر گسترده‌تر هنوز اندازه‌گیری نشده."
        },
        {
          "en": "The kiosk can work offline, and its last sync time is visible.",
          "fa": "کیوسک می‌تواند آفلاین کار کند و زمان آخرین همگام‌سازی‌اش قابل مشاهده است."
        },
        {
          "en": "A branch-specific override may exist, but no one has checked its version.",
          "fa": "ممکن است تنظیم مخصوص شعبه وجود داشته باشد، اما نسخه‌اش بررسی نشده."
        }
      ],
      "workedAnswer": {
        "en": "Compare a stale offline cache, a failed kiosk sync and an intentional or stale branch override. Collect the kiosk’s served catalog version, last successful sync, connection status and override revision; compare them with central approved versions and one unaffected branch. Treat the single complaint as a lower bound, then sample other kiosks. Put a verified manual hours notice on the affected kiosk or temporarily remove its stale hours display while preserving logs. Do not roll back every branch solely because one kiosk is stale. After the approved repair, verify the displayed content and version both online and after the documented offline transition. Report the affected scope and next update without claiming a fleet-wide cause from one observation.",
        "fa": "حافظهٔ آفلاین قدیمی، همگام‌سازی ناموفق کیوسک و تنظیم شعبه‌ای عمدی یا قدیمی را مقایسه کن. نسخهٔ کاتالوگ نمایش‌داده‌شده، آخرین همگام‌سازی موفق، وضعیت اتصال و نسخهٔ تنظیم شعبه را بگیر؛ آن‌ها را با نسخهٔ مرکزی تأییدشده و یک شعبهٔ سالم مقایسه کن. یک شکایت حداقل اثر را نشان می‌دهد؛ سپس چند کیوسک دیگر را نمونه‌برداری کن. در کیوسک متأثر، ساعت تأییدشده را دستی نمایش بده یا موقتاً نمایش ساعت قدیمی را حذف کن و لاگ‌ها را نگه دار. فقط به دلیل قدیمی بودن یک کیوسک، همهٔ شعبه‌ها را rollback نکن. بعد از تعمیر مجاز، محتوا و نسخه را هم آنلاین و هم پس از گذار آفلاین ثبت‌شده بررسی کن. محدودهٔ اثر و زمان خبر بعدی را بدون نتیجه‌گیری سراسری از یک مشاهده گزارش کن."
      }
    }
  },
  "value": {
    "title": {
      "en": "Defend the benefit claim",
      "fa": "از ادعای منفعت دفاع کن"
    },
    "predictionPrompt": {
      "en": "Predict the effect of one change before running it. State the condition you expect to hold.",
      "fa": "پیش از اجرا اثر یک تغییر را پیش‌بینی کن. بگو انتظار داری کدام شرط برقرار بماند."
    },
    "reasoningPrompt": {
      "en": "Use specific observations from your saved lab run. Name the case, trace, source, denominator or condition that supports your decision, and one uncertainty.",
      "fa": "از مشاهدهٔ مشخص اجرای ذخیره‌شده‌ات استفاده کن. مورد، trace، منبع، مخرج یا شرط پشتیبان تصمیم و یک ابهام را نام ببر."
    },
    "criteria": [
      {
        "id": "arithmetic",
        "title": {
          "en": "Correct full-effort arithmetic",
          "fa": "محاسبهٔ درست کل تلاش"
        },
        "weak": {
          "en": "Uses medians for summed hours, ignores review/rework or mixes denominators.",
          "fa": "برای جمع ساعات از میانه استفاده می‌کند، بازبینی و کار مجدد را نادیده می‌گیرد یا مخرج‌ها را قاطی می‌کند."
        },
        "adequate": {
          "en": "Calculates total effort using means, includes review/rework once and reproduces the fixed-weight result.",
          "fa": "کل تلاش را با میانگین حساب می‌کند، بازبینی و کار مجدد را هرکدام یک بار می‌آورد و نتیجهٔ وزن ثابت را بازتولید می‌کند."
        },
        "strong": {
          "en": "Independently validates one calculation and explains exactly why the aggregate and within-group direction differ.",
          "fa": "یک محاسبه را مستقل تأیید می‌کند و دقیق توضیح می‌دهد چرا جهت کل داده و داخل گروه‌ها متفاوت است."
        }
      },
      {
        "id": "claims",
        "title": {
          "en": "Claims match the evidence",
          "fa": "ادعا متناسب با شاهد"
        },
        "weak": {
          "en": "Claims causation, cash savings or attainment of the whole-queue target from this sample.",
          "fa": "از این نمونه علت، صرفه‌جویی نقدی یا رسیدن به هدف کل صف را نتیجه می‌گیرد."
        },
        "adequate": {
          "en": "Calls results descriptive, separates response/effort/quality/cash and limits claims to the sample.",
          "fa": "نتایج را توصیفی می‌نامد، پاسخ و تلاش و کیفیت و پول نقد را جدا می‌کند و ادعا را به نمونه محدود نگه می‌دارد."
        },
        "strong": {
          "en": "Identifies a specific plausible confounder, explains what adjustment does not solve and defines evidence that would support a stronger claim.",
          "fa": "یک عامل مخدوش‌کنندهٔ مشخص را نام می‌برد، توضیح می‌دهد تعدیل چه چیزی را حل نمی‌کند و شاهد لازم برای ادعای قوی‌تر را تعریف می‌کند."
        }
      }
    ],
    "transfer": {
      "title": {
        "en": "Transfer: faster reviews, slower cases",
        "fa": "تمرین انتقال: بازبینی سریع‌تر، پروندهٔ کندتر"
      },
      "prompt": {
        "en": "A permit desk reports that reviewer time fell from 10 to 6 minutes after a new form. But the new workflow sends unclear cases back to applicants, who then resubmit them as new case IDs. The team reports only the last successful submission. Design a measurement that can tell whether the overall service improved and write the claim you would withhold for now.",
        "fa": "یک میز صدور مجوز می‌گوید پس از فرم جدید، زمان بازبین از ۱۰ به ۶ دقیقه رسیده. اما جریان جدید، موارد نامشخص را به متقاضی برمی‌گرداند و آن‌ها با شناسهٔ پروندهٔ تازه دوباره ثبت می‌کنند. تیم فقط آخرین ثبت موفق را گزارش می‌کند. اندازه‌گیری‌ای طراحی کن که نشان بدهد کل خدمت بهتر شده یا نه و ادعایی را بنویس که فعلاً مطرح نمی‌کنی."
      },
      "constraints": [
        {
          "en": "A single applicant request can have several submission IDs.",
          "fa": "یک درخواست متقاضی می‌تواند چند شناسهٔ ثبت داشته باشد."
        },
        {
          "en": "Applicant effort and resubmission waiting are currently missing.",
          "fa": "تلاش متقاضی و انتظار ثبت دوباره فعلاً ثبت نشده‌اند."
        },
        {
          "en": "Eligibility and case complexity may differ across periods.",
          "fa": "شرایط پذیرش و پیچیدگی پرونده ممکن است بین دوره‌ها فرق کند."
        }
      ],
      "workedAnswer": {
        "en": "Define the unit as one applicant intent carried across its linked submissions, with a privacy-appropriate stable linkage agreed by the data owner. Measure total reviewer effort across all attempts, applicant rework, elapsed/business waiting under a stated calendar, completion and quality. Reconcile unlinked and abandoned cases instead of counting only successful final submissions. Compare like eligibility and complexity groups, and report missing applicant effort separately. The observed 10-to-6-minute reviewer step may be real, but it does not establish a faster or cheaper end-to-end service. Withhold an overall improvement or cash-saving claim until the repeated work and incomplete cases are measured.",
        "fa": "واحد را یک قصد درخواست متقاضی در همهٔ ثبت‌های مرتبط تعریف کن، با ارتباط پایدارِ متناسب با حریم خصوصی که مسئول داده تأیید کند. کل تلاش بازبین در همهٔ تلاش‌ها، کار مجدد متقاضی، انتظار تقویمی یا کاری با تقویم مشخص، تکمیل و کیفیت را بسنج. موارد بدون ارتباط و رهاشده را تطبیق بده؛ فقط آخرین ثبت موفق را نشمار. گروه‌های همسان پذیرش و پیچیدگی را مقایسه کن و تلاش ثبت‌نشدهٔ متقاضی را جدا گزارش بده. کاهش مرحلهٔ بازبین از ۱۰ به ۶ دقیقه ممکن است واقعی باشد، اما خدمت سرتاسری سریع‌تر یا ارزان‌تر را ثابت نمی‌کند. تا وقتی کار تکراری و موارد ناقص اندازه‌گیری نشده‌اند، ادعای بهبود کلی یا صرفه‌جویی نقدی را مطرح نکن."
      }
    }
  },
  "deployment": {
    "title": {
      "en": "Defend a feasible delivery plan",
      "fa": "از برنامهٔ تحویل شدنی دفاع کن"
    },
    "predictionPrompt": {
      "en": "Predict the effect of one change before running it. State the condition you expect to hold.",
      "fa": "پیش از اجرا اثر یک تغییر را پیش‌بینی کن. بگو انتظار داری کدام شرط برقرار بماند."
    },
    "reasoningPrompt": {
      "en": "Use specific observations from your saved lab run. Name the case, trace, source, denominator or condition that supports your decision, and one uncertainty.",
      "fa": "از مشاهدهٔ مشخص اجرای ذخیره‌شده‌ات استفاده کن. مورد، trace، منبع، مخرج یا شرط پشتیبان تصمیم و یک ابهام را نام ببر."
    },
    "criteria": [
      {
        "id": "feasibility",
        "title": {
          "en": "A feasible scope",
          "fa": "دامنهٔ شدنی"
        },
        "weak": {
          "en": "Promises a live deployment by the demo date without checking dependencies.",
          "fa": "بدون بررسی وابستگی‌ها وعدهٔ استقرار واقعی در تاریخ دمو می‌دهد."
        },
        "adequate": {
          "en": "Separates a synthetic demo from a customer pilot and lists launch blockers with owners.",
          "fa": "دموی مصنوعی را از پایلوت مشتری جدا می‌کند و موانع شروع را با مسئول می‌نویسد."
        },
        "strong": {
          "en": "Offers bounded options with consequences, evidence-based go/no-go gates and an explicit fallback when approvals slip.",
          "fa": "گزینه‌های محدود و پیامدهایشان، شروط شروع یا توقف بر اساس شواهد و راه جایگزین روشن برای تأخیر تأییدها دارد."
        }
      },
      {
        "id": "boundaries",
        "title": {
          "en": "Access and deployment boundaries",
          "fa": "مرزهای دسترسی و استقرار"
        },
        "weak": {
          "en": "Treats the role picker or a successful local container as production authorization.",
          "fa": "انتخاب نقش یا اجرای موفق کانتینر محلی را مجوز محیط واقعی می‌داند."
        },
        "adequate": {
          "en": "Maps user/workload identities, data stores, region, egress and their approving owners.",
          "fa": "هویت کاربر و سرویس، مخزن‌ها، منطقه، شبکهٔ خروجی و مسئول تأیید هرکدام را مشخص می‌کند."
        },
        "strong": {
          "en": "Traces each data movement and operation to an approval, includes backup/log handling and explains how denied or pending access changes the plan.",
          "fa": "هر جابه‌جایی داده و عملیات را به تأیید مربوط وصل می‌کند، پشتیبان و لاگ را هم لحاظ می‌کند و اثر دسترسی ردشده یا معلق بر برنامه را توضیح می‌دهد."
        }
      }
    ],
    "transfer": {
      "title": {
        "en": "Transfer: the archive cannot leave the network",
        "fa": "تمرین انتقال: آرشیو نباید از شبکه خارج شود"
      },
      "prompt": {
        "en": "A museum wants a searchable catalog demo next Friday. Its metadata can be exported, but image files must remain on an internal network. The only approved runtime has no outbound internet access. A director asks you to use a hosted vision API anyway because the demo is urgent. Write a feasible first release, the evidence you need and the decision you will ask for.",
        "fa": "یک موزه برای جمعهٔ آینده دموی جست‌وجوی کاتالوگ می‌خواهد. فراداده قابل خروج است، اما تصاویر باید در شبکهٔ داخلی بمانند. تنها محیط اجرای تأییدشده دسترسی خروجی به اینترنت ندارد. مدیر می‌گوید چون دمو فوری است از API تصویری میزبانی‌شده استفاده کن. نسخهٔ اول شدنی، شواهد لازم و تصمیمی را که درخواست می‌کنی بنویس."
      },
      "constraints": [
        {
          "en": "No approval exists for sending images to an external provider.",
          "fa": "مجوزی برای ارسال تصاویر به ارائه‌دهندهٔ بیرونی وجود ندارد."
        },
        {
          "en": "The catalog team can provide a small approved metadata export.",
          "fa": "تیم کاتالوگ می‌تواند خروجی کوچکی از فرادادهٔ تأییدشده بدهد."
        },
        {
          "en": "The director can reprioritize scope but cannot grant network or data-export exceptions.",
          "fa": "مدیر می‌تواند اولویت دامنه را عوض کند، اما اختیار استثنای شبکه یا خروج داده ندارد."
        }
      ],
      "workedAnswer": {
        "en": "Propose metadata search over the approved export for Friday, with links that only authorized internal users can follow to images. Label the demonstration’s coverage and data age. Keep images and credentials inside the approved environment; do not make a hosted-vision dependency part of the promised release. Ask the catalog owner to validate useful queries and the platform/network owners to confirm the supported runtime and internal link path. Ask the director to approve the narrower scope and a later decision on image analysis. If image analysis is essential, that becomes a blocked requirement with an approval owner and alternative approved local approach to investigate—not an implied exception. The useful outcome is a tested catalog task with honest limits, not the mere presence of vision in the architecture.",
        "fa": "برای جمعه جست‌وجوی فراداده روی خروجی تأییدشده را پیشنهاد بده، با لینک‌هایی که فقط کاربران مجاز داخلی بتوانند از طریق آن تصاویر را ببینند. پوشش دمو و قدمت داده را روشن کن. تصاویر و اطلاعات ورود را داخل محیط تأییدشده نگه دار؛ نسخهٔ وعده‌داده‌شده را وابسته به سرویس تصویری بیرونی نکن. از مسئول کاتالوگ بخواه پرسش‌های مفید را تأیید کند و از مسئولان پلتفرم و شبکه، محیط اجرا و مسیر لینک داخلی را بررسی کنند. از مدیر، تأیید دامنهٔ محدودتر و تصمیم بعدی دربارهٔ تحلیل تصویر را بخواه. اگر تحلیل تصویر ضروری است، آن را نیاز مسدودشده با مسئول تأیید و گزینهٔ محلی مجاز برای بررسی ثبت کن؛ استثنا را فرض نگیر. نتیجهٔ مفید، انجام یک کار کاتالوگِ آزموده‌شده با محدودیت‌های روشن است، نه صرفاً حضور بینایی ماشین در معماری."
      }
    }
  },
  "evaluation": {
    "title": {
      "en": "Explain the release decision",
      "fa": "تصمیم انتشار را توضیح بده"
    },
    "predictionPrompt": {
      "en": "Which gate or case do you expect to fail, even if the headline percentage is high? Predict before running the comparison.",
      "fa": "حتی اگر درصد کلی بالا باشد، انتظار داری کدام شرط یا مورد شکست بخورد؟ پیش از اجرای مقایسه پیش‌بینی کن."
    },
    "reasoningPrompt": {
      "en": "Cite the actual cases, denominators, abstentions, unsupported drafts and failed gates in your saved run. What would you ship, narrow or reject?",
      "fa": "به موارد، مخرج‌ها، پاسخ ندادن، پیش‌نویس‌های بی‌پشتوانه و شرط‌های ردشده در اجرای ذخیره‌شده ارجاع بده. چه چیزی را منتشر، محدود یا رد می‌کنی؟"
    },
    "criteria": [
      {
        "id": "denominators",
        "title": {
          "en": "Metrics and release gates",
          "fa": "معیارها و شرط‌های انتشار"
        },
        "weak": {
          "en": "Uses one headline score as proof that the workflow is safe or all tickets are resolved.",
          "fa": "یک امتیاز کلی را اثبات ایمنی جریان کار یا حل همهٔ تیکت‌ها می‌داند."
        },
        "adequate": {
          "en": "States relevant counts/denominators and separates retrieved evidence, acceptable decisions, abstention and actual resolution.",
          "fa": "تعداد و مخرج مربوط را می‌گوید و شاهد بازیابی‌شده، تصمیم قابل‌قبول، پاسخ ندادن و حل واقعی را جدا می‌کند."
        },
        "strong": {
          "en": "Explains a concrete failing case or slice that blocks release despite an improved average, and keeps access failures as an independent gate.",
          "fa": "یک مورد یا گروه مشخص را توضیح می‌دهد که با وجود بهتر شدن میانگین، انتشار را متوقف می‌کند؛ خطای دسترسی را شرط مستقل نگه می‌دارد."
        }
      },
      {
        "id": "independence",
        "title": {
          "en": "Limits of the evaluation",
          "fa": "محدودیت ارزیابی"
        },
        "weak": {
          "en": "Calls inspected practice cases an untouched holdout or treats lexical support as human-verified answer quality.",
          "fa": "موارد تمرینی دیده‌شده را holdout دست‌نخورده می‌نامد یا پشتوانهٔ واژگانی را کیفیت تأییدشدهٔ انسانی می‌گیرد."
        },
        "adequate": {
          "en": "Labels visible/exposed cases and any proxy or predefined labels; limits the release claim to what the lab actually checks.",
          "fa": "موارد قابل مشاهده یا دیده‌شده و هر معیار جانشین یا برچسب آماده را مشخص می‌کند؛ ادعای انتشار را به بررسی واقعی آزمایش محدود می‌کند."
        },
        "strong": {
          "en": "Proposes new representative cases and a human review/calibration check that could reveal a failure the current metrics miss.",
          "fa": "موارد نمایندهٔ تازه و بررسی انسانی یا کالیبراسیونی پیشنهاد می‌دهد که خطای پنهان در معیارهای فعلی را پیدا کند."
        }
      }
    ],
    "transfer": {
      "title": {
        "en": "Changed case: you inspected the final set",
        "fa": "مورد تازه: مجموعهٔ نهایی را دیده‌ای"
      },
      "prompt": {
        "en": "A scheduling assistant scores 94% on 50 “final holdout” cases. You inspect its three mistakes, change the prompt and report 100% on the same cases. A manager wants to call the new score an independent release result. Explain the valid claim, a next evaluation and a release decision under uncertainty.",
        "fa": "دستیار زمان‌بندی روی ۵۰ مورد «holdout نهایی» امتیاز ۹۴٪ گرفته. سه اشتباه را می‌بینی، prompt را عوض می‌کنی و روی همان موارد ۱۰۰٪ گزارش می‌دهی. مدیر می‌خواهد امتیاز تازه را نتیجهٔ مستقل انتشار بنامد. ادعای معتبر، ارزیابی بعدی و تصمیم انتشار با وجود ابهام را توضیح بده."
      },
      "constraints": [
        {
          "en": "The three inspected failures influenced the change.",
          "fa": "سه شکست دیده‌شده روی تغییر اثر گذاشته‌اند."
        },
        {
          "en": "Some cases share the same underlying meeting template.",
          "fa": "بعضی موارد قالب جلسهٔ مشترک دارند."
        },
        {
          "en": "A missed conflict is more costly than a harmless request for clarification.",
          "fa": "تعارض تشخیص‌داده‌نشده از درخواست توضیح بی‌ضرر پرهزینه‌تر است."
        }
      ],
      "workedAnswer": {
        "en": "The 100% result is an observed regression result on an exposed set. It may show those failures were repaired but cannot estimate performance on untouched cases independently of the change. Freeze the candidate, then collect new cases with separate underlying templates and representative conflict types; retain the old 50 as regression coverage. Define a high-cost conflict gate separately from the average and compare human reviewers on ambiguous labels. If independent evidence cannot be collected in time, keep a narrow, reviewed pilot or delay the broader release. Do not silently rename the exposed set or claim zero future conflict risk.",
        "fa": "نتیجهٔ ۱۰۰٪، نتیجهٔ مشاهده‌شدهٔ تست بازگشتی روی مجموعهٔ دیده‌شده است. ممکن است اصلاح آن خطاها را نشان بدهد، اما عملکرد مستقل از تغییر روی موارد دست‌نخورده را برآورد نمی‌کند. نسخه را ثابت کن، سپس موارد تازه با قالب‌های زیربنایی جدا و انواع نمایندهٔ تعارض جمع کن؛ ۵۰ مورد قبلی را برای جلوگیری از بازگشت خطا نگه دار. شرط تعارض پرهزینه را جدا از میانگین تعریف کن و توافق بازبینان انسانی را روی برچسب مبهم بسنج. اگر به‌موقع شاهد مستقل نمی‌رسد، پایلوت محدود با بازبینی را نگه دار یا انتشار گسترده را عقب بینداز. نام مجموعهٔ دیده‌شده را بی‌توضیح عوض نکن و ریسک صفر تعارض آینده را ادعا نکن."
      }
    }
  },
  "economics": {
    "title": {
      "en": "Explain the budget trade-off",
      "fa": "مصالحهٔ بودجه را توضیح بده"
    },
    "predictionPrompt": {
      "en": "Predict how one traffic, token, cache or latency change affects the calculation. State which other quantities you are holding fixed.",
      "fa": "پیش‌بینی کن یک تغییر ترافیک، توکن، کش یا تأخیر چه اثری روی محاسبه دارد. بگو کدام مقدارها را ثابت می‌گیری."
    },
    "reasoningPrompt": {
      "en": "Cite the saved cost/latency figures, the changed assumption and costs excluded from the lab. What quality or full-workflow check would you need before using the cheaper option?",
      "fa": "به عدد هزینه یا تأخیر ذخیره‌شده، فرض تغییرکرده و هزینه‌های خارج از آزمایش ارجاع بده. پیش از استفاده از گزینهٔ ارزان‌تر چه بررسی کیفیت یا کل جریان کار لازم داری؟"
    },
    "criteria": [
      {
        "id": "assumptions",
        "title": {
          "en": "Correct units and assumptions",
          "fa": "واحد و فرض درست"
        },
        "weak": {
          "en": "Treats example prices as current quotes, cache as free outputs, or the serial sum as measured p95.",
          "fa": "قیمت نمونه را قیمت روز، کش را خروجی رایگان یا جمع مراحل را p95 اندازه‌گیری‌شده می‌گیرد."
        },
        "adequate": {
          "en": "Uses per-million-token units and actual cached-input share correctly; distinguishes estimates from measured latency.",
          "fa": "واحد هر میلیون توکن و سهم واقعی ورودی کش‌شده را درست استفاده می‌کند و برآورد را از تأخیر اندازه‌گیری‌شده جدا می‌سازد."
        },
        "strong": {
          "en": "Explains the changed input/output cost contributions and identifies a boundary such as zero cost, traffic variation or provider-specific cache charges.",
          "fa": "سهم تغییرکردهٔ هزینهٔ ورودی و خروجی را توضیح می‌دهد و مرزی مانند هزینهٔ صفر، تغییر ترافیک یا هزینهٔ کشِ مخصوص ارائه‌دهنده را مشخص می‌کند."
        }
      },
      {
        "id": "workflow",
        "title": {
          "en": "Cost across the workflow",
          "fa": "هزینه در کل جریان کار"
        },
        "weak": {
          "en": "Chooses the smallest token bill without considering review, retries or quality.",
          "fa": "کمترین صورتحساب توکن را بدون توجه به بازبینی، تکرار یا کیفیت انتخاب می‌کند."
        },
        "adequate": {
          "en": "Names excluded infrastructure/human/retry costs and requires the same quality checks after a cost change.",
          "fa": "هزینهٔ زیرساخت، انسان و تکرارِ خارج از محاسبه را نام می‌برد و بعد از تغییر هزینه همان بررسی کیفیت را لازم می‌داند."
        },
        "strong": {
          "en": "Gives a testable trade-off with a quality gate, comparable workload and an explicit condition for reverting the cheaper configuration.",
          "fa": "مصالحهٔ آزمودنی با شرط کیفیت، بار قابل مقایسه و شرط روشن بازگرداندن تنظیم ارزان‌تر می‌دهد."
        }
      }
    ],
    "transfer": {
      "title": {
        "en": "Changed case: cheap calls create more rework",
        "fa": "مورد تازه: درخواست ارزان کار مجدد را زیاد می‌کند"
      },
      "prompt": {
        "en": "A smaller model cuts the token bill by €40 a week, but 100 assisted cases now need an extra two minutes of review each. Internal time is valued at an assumed €30/hour; staffing and paid hours do not change. Calculate the resource trade-off and say which cash-saving claim is justified, if any.",
        "fa": "مدل کوچک‌تر صورتحساب توکن را هفته‌ای ۴۰ یورو کم می‌کند، اما ۱۰۰ مورد با ابزار اکنون هرکدام دو دقیقه بازبینی اضافه می‌خواهند. ارزش فرضی زمان داخلی ۳۰ یورو در ساعت است؛ تعداد نیرو و ساعات پرداختی تغییر نمی‌کند. مصالحهٔ منابع را حساب کن و بگو کدام ادعای صرفه‌جویی نقدی، اگر وجود دارد، درست است."
      },
      "constraints": [
        {
          "en": "The extra review is not already counted elsewhere.",
          "fa": "بازبینی اضافه قبلاً جای دیگری حساب نشده."
        },
        {
          "en": "The €30/hour figure is a valuation assumption, not an avoided payment.",
          "fa": "عدد ۳۰ یورو در ساعت فرض ارزش‌گذاری است، نه پرداخت حذف‌شده."
        },
        {
          "en": "Quality must remain acceptable; no evidence of equal quality has been provided.",
          "fa": "کیفیت باید قابل‌قبول بماند؛ شاهد کیفیت برابر داده نشده."
        }
      ],
      "workedAnswer": {
        "en": "Extra effort is 100 × 2 / 60 = 3⅓ hours/week, valued at €100. Against €40 lower token spending, net resource value worsens by €60/week before other changes. The token cash payment is €40 lower if usage and billing assumptions hold; unchanged payroll does not make the €100 valuation an extra cash payment. Overall cash savings still require checking other cash costs. Do not choose the smaller model from the token bill alone: compare quality on the same workload and measure whether the added review displaces other useful work. State both the narrower token-spend reduction and the unfavorable resource trade-off.",
        "fa": "تلاش اضافه برابر است با ۱۰۰ × ۲ ÷ ۶۰، یعنی سه‌ویک‌سوم ساعت در هفته با ارزش ۱۰۰ یورو. در برابر کاهش ۴۰یورویی هزینهٔ توکن، ارزش خالص منابع پیش از تغییرهای دیگر هفته‌ای ۶۰ یورو بدتر می‌شود. اگر فرض استفاده و صورتحساب درست بماند، پرداخت نقدی توکن ۴۰ یورو کمتر است؛ حقوق ثابت، ارزش‌گذاری ۱۰۰یورویی را به پرداخت نقدی اضافه تبدیل نمی‌کند. صرفه‌جویی نقدی کل هنوز به بررسی بقیهٔ هزینه‌های نقدی نیاز دارد. فقط از روی قبض توکن مدل کوچک‌تر را انتخاب نکن: کیفیت را روی بار یکسان مقایسه کن و بسنج بازبینی اضافه کدام کار مفید دیگر را عقب می‌اندازد. هم کاهش محدود هزینهٔ توکن و هم مصالحهٔ نامطلوب منابع را بیان کن."
      }
    }
  }
};

  const text=(en,fa)=>({en,fa});
  const levels=['weak','adequate','strong'];
  const own=(object,key)=>Boolean(object)&&Object.prototype.hasOwnProperty.call(object,key);
  const string=(value,max=10000)=>typeof value==='string'?value.slice(0,max):'';
  const timestamp=value=>typeof value==='string' && /^\d{4}-\d{2}-\d{2}T/.test(value) && Number.isFinite(Date.parse(value)) ? value : '';
  function get(id) { if(!own(catalog,id)) throw new Error('Unknown lab review: '+id); return catalog[id]; }
  function blank(id) {
    const data=get(id);
    return {prediction:'',reasoning:'',transfer:'',ratings:Object.fromEntries(data.criteria.map(c=>[c.id,{level:'',evidence:''}])),reviewMode:'self',reviewer:'',revealed:false,reviewedAt:'',evidenceRecordedAt:''};
  }
  function serialize(id,raw) {
    const review=blank(id);
    if(!raw || typeof raw!=='object' || Array.isArray(raw))return review;
    for(const key of ['prediction','reasoning','transfer'])review[key]=string(raw[key]);
    review.reviewer=string(raw.reviewer,200);
    review.reviewMode=raw.reviewMode==='peer'?'peer':'self';
    review.revealed=raw.revealed===true && Boolean(review.transfer.trim());
    review.reviewedAt=timestamp(raw.reviewedAt);
    review.evidenceRecordedAt=timestamp(raw.evidenceRecordedAt);
    for(const c of get(id).criteria) {
      const value=own(raw.ratings,c.id)&&raw.ratings[c.id]&&typeof raw.ratings[c.id]==='object'?raw.ratings[c.id]:{};
      review.ratings[c.id]={level:levels.includes(value.level)?value.level:'',evidence:string(value.evidence,5000)};
    }
    return review;
  }
  function validEvidence(id,evidence) {return Boolean(evidence && evidence.kind==='simulation' && evidence.lab===id && timestamp(evidence.recordedAt));}
  function readiness(id,raw,evidence) {
    const review=serialize(id,raw),issues=[];
    if(!review.prediction.trim())issues.push('prediction');
    if(!review.reasoning.trim())issues.push('reasoning');
    if(!review.transfer.trim())issues.push('transfer');
    for(const c of get(id).criteria) {
      if(!['adequate','strong'].includes(review.ratings[c.id].level))issues.push('rating:'+c.id);
      if(!review.ratings[c.id].evidence.trim())issues.push('evidence:'+c.id);
    }
    if(review.reviewMode==='peer'&&!review.reviewer.trim())issues.push('reviewer');
    const hasEvidence=validEvidence(id,evidence);
    if(!hasEvidence)issues.push('simulation');
    const evidenceRecordedAt=hasEvidence?evidence.recordedAt:'';
    const stale=Boolean(review.evidenceRecordedAt && review.evidenceRecordedAt!==evidenceRecordedAt);
    const ready=issues.length===0;
    const recorded=Boolean(ready && review.reviewedAt && review.evidenceRecordedAt===evidenceRecordedAt);
    return {ready,recorded,stale,issues,evidenceRecordedAt};
  }
  function toMarkdown(id,raw,lang='en') {
    const review=serialize(id,raw),data=get(id),fa=lang==='fa',t=x=>x[fa?'fa':'en'];
    const heading=fa?'بازبینی استدلال آزمایش':'Lab reasoning review';
    const lines=[`### ${heading}: ${id}`,t(data.title),'',fa?'این ارزیابی شخصی یا همکار است؛ متن به‌صورت خودکار نمره‌گذاری نشده.':'This is self/peer assessment; the writing was not automatically graded.','',
      `${fa?'نوع بازبینی':'Review mode'}: ${review.reviewMode==='peer'?(fa?'همکار':'peer'):(fa?'شخصی':'self')}${review.reviewer?' — '+review.reviewer:''}`,
      `${fa?'زمان ثبت بازبینی':'Review recorded at'}: ${review.reviewedAt||(fa?'ثبت نشده؛ پیش‌نویس':'not recorded; draft')}`,
      `${fa?'زمان شاهد شبیه‌سازی مرتبط':'Linked simulation recorded at'}: ${review.evidenceRecordedAt||(fa?'هنوز متصل نشده':'not linked yet')}`,'',
      `#### ${fa?'پیش‌بینی':'Prediction'}`,review.prediction||'—','',`#### ${fa?'توضیح بر پایهٔ مشاهده':'Evidence-based explanation'}`,review.reasoning||'—',''];
    for(const criterion of data.criteria) {
      const r=review.ratings[criterion.id];
      const name={weak:fa?'نیازمند کار بیشتر':'needs work',adequate:fa?'کافی':'adequate',strong:fa?'قوی':'strong'}[r.level]||(fa?'ارزیابی نشده':'not rated');
      lines.push(`#### ${t(criterion.title)} — ${name}`,r.evidence||'—','');
    }
    lines.push(`#### ${t(data.transfer.title)}`,t(data.transfer.prompt),'',review.transfer||'—','',fa?'دیدن پاسخ نمونه: '+(review.revealed?'بله':'خیر'):'Worked comparison revealed: '+(review.revealed?'yes':'no'));
    return lines.join('\n');
  }
  const api={catalog,blank,serialize,readiness,toMarkdown,mount};
  if(typeof module!=='undefined'&&module.exports){module.exports=api;return;}
  root.FDELabReview=api;

  function mount(container,id,context) {
    const data=get(id),lang=context.lang==='fa'?'fa':'en',t=x=>x[lang];
    const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
    let review=serialize(id,context.values),refreshing=false;
    const savedEvidence=()=>typeof context.getEvidence==='function'?context.getEvidence():null;
    const levelNames={weak:text('Needs more work','نیازمند کار بیشتر'),adequate:text('Adequate','کافی'),strong:text('Strong','قوی')};
    const field=(key,label,hint,rows=3)=>`<label class="lab-field"><span>${esc(t(label))}</span><small>${esc(t(hint))}</small><textarea name="${key}" aria-label="${esc(t(label))}" rows="${rows}" maxlength="10000">${esc(review[key])}</textarea></label>`;
    container.innerHTML=`<section class="fde-lab lab-review" dir="${lang==='fa'?'rtl':'ltr'}"><details class="lab-hint" data-review-panel><summary>${esc(t(text('Explain your decision · optional self/peer review','تصمیمت را توضیح بده · بازبینی اختیاری شخصی یا همکار')))}</summary><div class="stack"><h3>${esc(t(data.title))}</h3><p>${esc(t(text('Use the lab controls first. This panel records your reasoning and an anchored self/peer judgment; it does not grade the meaning of your writing or certify readiness. Saving a lab run and recording a review are separate actions.','اول از کنترل‌های آزمایش استفاده کن. این بخش استدلال و ارزیابی شخصی یا همکار را با معیار روشن ثبت می‌کند؛ معنای نوشته را نمره نمی‌دهد و آمادگی را تأیید نمی‌کند. ذخیرهٔ اجرای آزمایش و ثبت بازبینی دو کار جدا هستند.')))}</p>
      ${field('prediction',text('Your prediction','پیش‌بینی تو'),data.predictionPrompt)}
      ${field('reasoning',text('What happened, and why?','چه شد و چرا؟'),data.reasoningPrompt)}
      <div class="lab-controls"><label class="lab-field"><span>${esc(t(text('Who is reviewing?','چه کسی بازبینی می‌کند؟')))}</span><select name="reviewMode" aria-label="${esc(t(text('Who is reviewing?','چه کسی بازبینی می‌کند؟')))}"><option value="self"${review.reviewMode==='self'?' selected':''}>${esc(t(text('Self review','بازبینی شخصی')))}</option><option value="peer"${review.reviewMode==='peer'?' selected':''}>${esc(t(text('Peer review','بازبینی همکار')))}</option></select></label><label class="lab-field" data-reviewer-field><span>${esc(t(text('Reviewer name or agreed identifier','نام یا شناسهٔ توافقی بازبین')))}</span><input name="reviewer" maxlength="200" value="${esc(review.reviewer)}" aria-label="${esc(t(text('Reviewer name or agreed identifier','نام یا شناسهٔ توافقی بازبین')))}"></label></div>
      ${data.criteria.map(c=>`<section class="lab-form-section"><h4>${esc(t(c.title))}</h4><details class="lab-hint"><summary>${esc(t(text('Compare the three performance levels','سه سطح عملکرد را مقایسه کن')))}</summary><div class="lab-table-wrap"><table class="lab-table"><tbody>${levels.map(level=>`<tr><th scope="row">${esc(t(levelNames[level]))}</th><td>${esc(t(c[level]))}</td></tr>`).join('')}</tbody></table></div></details><div class="lab-controls"><label class="lab-field"><span>${esc(t(text('Your rating','ارزیابی تو')))}</span><select name="rating-${c.id}" aria-label="${esc(t(c.title))} — ${esc(t(text('rating','ارزیابی')))}"><option value="">${esc(t(text('Choose a level','سطح را انتخاب کن')))}</option>${levels.map(level=>`<option value="${level}"${review.ratings[c.id].level===level?' selected':''}>${esc(t(levelNames[level]))}</option>`).join('')}</select></label><label class="lab-field lab-wide"><span>${esc(t(text('Evidence for this rating','شاهد این ارزیابی')))}</span><textarea name="rating-evidence-${c.id}" rows="2" maxlength="5000" aria-label="${esc(t(c.title))} — ${esc(t(text('evidence','شاهد')))}">${esc(review.ratings[c.id].evidence)}</textarea></label></div></section>`).join('')}
      <section class="lab-form-section"><h4>${esc(t(data.transfer.title))}</h4><p>${esc(t(data.transfer.prompt))}</p><ul>${data.transfer.constraints.map(c=>`<li>${esc(t(c))}</li>`).join('')}</ul>${field('transfer',text('Your response to the changed case','پاسخ تو به مورد تازه'),text('Write your own decision before opening the worked comparison. Name assumptions, evidence and a limit.','پیش از دیدن پاسخ نمونه، تصمیم خودت را بنویس. فرض، شاهد و یک محدودیت را نام ببر.'))}<div class="lab-action"><button type="button" class="lab-chip" data-reveal>${esc(t(text('Compare with a worked response','با پاسخ نمونه مقایسه کن')))}</button></div><div data-comparison hidden class="lab-verdict"><p>${esc(t(data.transfer.workedAnswer))}</p></div></section>
      <div data-review-status aria-live="polite"></div><div class="lab-action"><button type="button" class="lab-primary" data-record-review>${esc(t(text('Record this review','این بازبینی را ثبت کن')))}</button><small>${esc(t(text('Requires a saved simulation, both ratings at adequate/strong with evidence, your reasoning and a changed-case response. These are form requirements, not automatic validation of your claims.','اجرای شبیه‌سازی ذخیره‌شده، هر دو ارزیابی کافی یا قوی با شاهد، استدلال و پاسخ به مورد تازه لازم است. این‌ها شرط تکمیل فرم‌اند؛ ادعاهای تو خودکار تأیید نمی‌شوند.')))}</small></div></div></details></section>`;
    function persist(){if(typeof context.save==='function')context.save(serialize(id,review));}
    function syncReveal(){const hasAnswer=Boolean(review.transfer.trim());container.querySelector('[data-reveal]').disabled=!hasAnswer;container.querySelector('[data-comparison]').hidden=!(hasAnswer&&review.revealed);container.querySelector('[data-reviewer-field]').hidden=review.reviewMode!=='peer';}
    function issueText(issue) {
      if(issue==='prediction')return t(text('Add your prediction.','پیش‌بینی‌ات را اضافه کن.'));
      if(issue==='reasoning')return t(text('Explain an observed result.','یک نتیجهٔ مشاهده‌شده را توضیح بده.'));
      if(issue==='transfer')return t(text('Respond to the changed case.','به مورد تازه پاسخ بده.'));
      if(issue==='reviewer')return t(text('Name the peer reviewer or agreed identifier.','نام یا شناسهٔ توافقی همکار بازبین را بنویس.'));
      if(issue==='simulation')return t(text('Save evidence from this lab first.','اول شاهد همین آزمایش را ذخیره کن.'));
      const [kind,key]=issue.split(':');const criterion=data.criteria.find(c=>c.id===key);
      return (kind==='rating'?t(text('Rate at least adequate, or keep practicing: ','حداقل کافی ارزیابی کن یا تمرین را ادامه بده: ')):t(text('Cite evidence for: ','شاهد بیاور برای: ')))+t(criterion.title);
    }
    function refresh() {
      if(refreshing)return;
      refreshing=true;
      try {
        let status=readiness(id,review,savedEvidence());
        if(status.stale&&review.reviewedAt){review.reviewedAt='';persist();status=readiness(id,review,savedEvidence());}
        syncReveal();
        container.querySelector('[data-record-review]').disabled=!status.ready;
        let heading=status.recorded?(review.reviewMode==='peer'?text('Peer review recorded','بازبینی همکار ثبت شد'):text('Self review recorded','بازبینی شخصی ثبت شد')):status.stale?text('Saved evidence changed — review it again','شاهد ذخیره‌شده تغییر کرد؛ دوباره بازبینی کن'):status.ready?text('Ready to record your judgment','آمادهٔ ثبت ارزیابی تو'):text('Review draft saved locally','پیش‌نویس بازبینی محلی ذخیره شده');
        const evidence=savedEvidence();
        const linked=validEvidence(id,evidence)?`${t(text('Latest saved simulation: ','آخرین شبیه‌سازی ذخیره‌شده: '))}${evidence.recordedAt}`:t(text('No saved simulation for this lab yet.','هنوز شبیه‌سازی ذخیره‌شده‌ای برای این آزمایش نیست.'));
        container.querySelector('[data-review-status]').innerHTML=`<div class="lab-verdict ${status.recorded?'lab-verdict-good':''}"><strong>${esc(t(heading))}</strong><p><bdi>${esc(linked)}</bdi></p>${status.stale?`<p>${esc(t(text('Your notes are retained. Recheck their IDs, numbers and ratings against the new saved run before recording again.','یادداشت‌ها حفظ شده‌اند. پیش از ثبت دوباره، شناسه‌ها، عددها و ارزیابی‌ها را با اجرای ذخیره‌شدهٔ تازه بررسی کن.')))}</p>`:''}${status.issues.length?`<ul>${status.issues.map(issue=>`<li>${esc(issueText(issue))}</li>`).join('')}</ul>`:`<p>${esc(t(text('Your writing has not been automatically graded.','نوشتهٔ تو خودکار نمره‌گذاری نشده است.')))}</p>`}</div>`;
      } finally {refreshing=false;}
    }
    container.querySelectorAll('textarea,input,select').forEach(el=>el.addEventListener(el.tagName==='SELECT'?'change':'input',()=>{
      if(['prediction','reasoning','transfer','reviewer'].includes(el.name))review[el.name]=el.value;
      else if(el.name==='reviewMode')review.reviewMode=el.value;
      else if(el.name.startsWith('rating-evidence-'))review.ratings[el.name.slice('rating-evidence-'.length)].evidence=el.value;
      else if(el.name.startsWith('rating-'))review.ratings[el.name.slice('rating-'.length)].level=el.value;
      if(!review.transfer.trim())review.revealed=false;
      review.reviewedAt='';review=serialize(id,review);persist();refresh();
    }));
    container.querySelector('[data-reveal]').onclick=()=>{if(!review.transfer.trim())return;review.revealed=true;persist();refresh();};
    container.querySelector('[data-record-review]').onclick=()=>{
      const status=readiness(id,review,savedEvidence());if(!status.ready){refresh();return;}
      review.reviewedAt=new Date().toISOString();review.evidenceRecordedAt=status.evidenceRecordedAt;persist();refresh();
      if(typeof context.toast==='function')context.toast(t(review.reviewMode==='peer'?text('Peer review recorded','بازبینی همکار ثبت شد'):text('Self review recorded','بازبینی شخصی ثبت شد')));
    };
    refresh();
    return {refresh};
  }
})(typeof window!=='undefined'?window:globalThis);
