window.FDE_EXTRAS = {
  "people": [
    {
      "id": "maya",
      "name": "Maya",
      "role": {
        "en": "Support lead",
        "fa": "مسئول پشتیبانی"
      },
      "summary": {
        "en": "Knows the daily workflow, review burden and agent pain points. This is a scripted, fictional stakeholder.",
        "fa": "جریان روزانه، زحمت بازبینی و مشکلات کارشناسان را می‌شناسد. این شخصیت ساختگی است و پاسخ‌هایش از قبل نوشته شده‌اند."
      },
      "questions": [
        {
          "id": "maya-baseline",
          "label": {
            "en": "Where does support lose time today?",
            "fa": "پشتیبانی الان کجا وقت از دست می‌دهد؟"
          },
          "answer": {
            "en": "In our fictional baseline, 12 agents handle 600 tickets a week. Median time to the first useful response is 18 business hours; median active handling time is 15 minutes. Those are different clocks. Queueing may drive the first number, so we should observe assignments and handoffs before blaming slow drafting.",
            "fa": "در وضعیت پایه این تمرین، ۱۲ کارشناس هفته‌ای ۶۰۰ تیکت دارند. میانه زمان اولین پاسخ مفید ۱۸ ساعت کاری و میانه زمان رسیدگی فعال ۱۵ دقیقه است. این‌ها دو زمان متفاوت‌اند. انتظار در صف ممکن است علت عدد اول باشد؛ قبل از مقصر دانستن نوشتن جواب، تقسیم کار و ارجاع‌ها را ببینیم."
          }
        },
        {
          "id": "maya-pilot",
          "label": {
            "en": "What would a useful first pilot cover?",
            "fa": "پایلوت اول چه چیزی را پوشش بدهد مفید است؟"
          },
          "answer": {
            "en": "Start with two trained agents and routine product FAQs. Show the source beside each draft, let the agent edit or reject it, and keep sending manual. Billing needs separate evidence and access. I want fewer unnecessary steps, not another tab that arrives after the reply is already written.",
            "fa": "با دو کارشناس آموزش‌دیده و سؤال‌های متداول محصول شروع کنیم. منبع کنار هر پیش‌نویس باشد، کارشناس بتواند ویرایش یا ردش کند و ارسال دستی بماند. صورتحساب منبع و دسترسی جدا می‌خواهد. من قدم‌های اضافه کمتر می‌خواهم، نه تب دیگری که وقتی جواب نوشته شده تازه آماده شود."
          }
        },
        {
          "id": "maya-success",
          "label": {
            "en": "How will we know the pilot helped?",
            "fa": "از کجا بفهمیم پایلوت کمک کرده؟"
          },
          "answer": {
            "en": "Propose a first-useful-response median of six business hours for the eligible pilot scope, and a handling-time median of at most 10.5 minutes versus 15. These are targets, not results. Also inspect wrong drafts, edits and later corrections. Compare similar ticket types and record the sample and measurement period.",
            "fa": "برای دامنه واجد شرایط پایلوت، میانه شش ساعت کاری تا اولین پاسخ مفید و حداکثر ۱۰٫۵ دقیقه رسیدگی در برابر ۱۵ دقیقه پیشنهاد می‌کنیم. این‌ها هدف‌اند، نه نتیجه. پیش‌نویس غلط، ویرایش و اصلاح بعدی را هم ببینیم. نوع تیکت مشابه را مقایسه کنیم و نمونه و بازه سنجش را بنویسیم."
          }
        }
      ]
    },
    {
      "id": "leon",
      "name": "Leon",
      "role": {
        "en": "IT and access owner",
        "fa": "مسئول IT و دسترسی"
      },
      "summary": {
        "en": "Owns system access, operating constraints and the technical handover. This is a scripted, fictional stakeholder.",
        "fa": "مسئول دسترسی سیستم‌ها، محدودیت‌های عملیاتی و تحویل فنی است. این شخصیت ساختگی است و پاسخ‌هایش از قبل نوشته شده‌اند."
      },
      "questions": [
        {
          "id": "leon-access",
          "label": {
            "en": "Which integrations are approved now?",
            "fa": "الان کدام اتصال‌ها تأیید شده‌اند؟"
          },
          "answer": {
            "en": "For this scenario, read-only access to the pilot tickets and approved help-center documents is available. Live billing access is still pending. No automatic customer messages, refunds or account changes are approved. Use clearly labeled billing fixtures until the access decision is made; do not present them as a live connection.",
            "fa": "در این سناریو، دسترسی فقط‌خواندنی به تیکت‌های پایلوت و مستندات تأییدشده راهنما فراهم است. دسترسی واقعی صورتحساب هنوز تأیید نشده. پیام خودکار مشتری، بازپرداخت و تغییر حساب مجاز نیست. تا تصمیم دسترسی، از داده آزمایشی صورتحساب با برچسب روشن استفاده کن و آن را اتصال واقعی معرفی نکن."
          }
        },
        {
          "id": "leon-boundaries",
          "label": {
            "en": "What access boundaries must survive retrieval?",
            "fa": "بازیابی باید کدام مرزهای دسترسی را حفظ کند؟"
          },
          "answer": {
            "en": "An agent must only see records they are authorized to see for that customer. Filter evidence by permissions before it reaches the model; a citation does not make forbidden content acceptable. Use organizational service identities with limited access. Keep secrets out of code and normal logs, and agree what operational data is retained.",
            "fa": "کارشناس فقط باید رکوردهایی را ببیند که برای همان مشتری اجازه دیدنشان را دارد. قبل از رسیدن منبع به مدل، مجوز را اعمال کن؛ داشتن ارجاع، محتوای غیرمجاز را مجاز نمی‌کند. هویت سرویس سازمانی با دسترسی محدود استفاده کن. رازها وارد کد و لاگ عادی نشوند و درباره داده عملیاتی نگهداری‌شده توافق کنیم."
          }
        },
        {
          "id": "leon-launch",
          "label": {
            "en": "What do you need before enabling the pilot?",
            "fa": "قبل از فعال کردن پایلوت چه می‌خواهی؟"
          },
          "answer": {
            "en": "I need a source and permission map, evaluation evidence, an owner, a spending limit and a tested way to disable drafts without breaking ordinary tickets. Show that rollback covers configuration and index versions as well as code. Let another operator follow the runbook in staging before handover.",
            "fa": "نقشه منبع و مجوز، شواهد ارزیابی، مسئول، سقف هزینه و روش آزموده خاموش کردن پیش‌نویس بدون خرابی تیکت عادی می‌خواهم. نشان بده برگشت، تنظیمات و نسخه نمایه را هم مثل کد پوشش می‌دهد. قبل از تحویل، یک مسئول دیگر راهنما را در محیط آزمایش اجرا کند."
          }
        }
      ]
    },
    {
      "id": "sara",
      "name": "Sara",
      "role": {
        "en": "Billing domain expert",
        "fa": "کارشناس حوزه صورتحساب"
      },
      "summary": {
        "en": "Understands financial records, ambiguous statuses and decisions that need review. This is a scripted, fictional stakeholder.",
        "fa": "رکوردهای مالی، وضعیت‌های مبهم و تصمیم‌های نیازمند بررسی را می‌شناسد. این شخصیت ساختگی است و پاسخ‌هایش از قبل نوشته شده‌اند."
      },
      "questions": [
        {
          "id": "sara-volume",
          "label": {
            "en": "How much support needs billing information?",
            "fa": "چه مقدار کار پشتیبانی به اطلاعات صورتحساب نیاز دارد؟"
          },
          "answer": {
            "en": "Our scenario assumes 20% of the 600 weekly tickets need a billing lookup: about 120 tickets. That is a workload assumption for this course. A lookup is not permission to change an account or issue a refund. Keep read, recommend, approve and execute as separate responsibilities.",
            "fa": "فرض سناریو این است که ۲۰٪ از ۶۰۰ تیکت هفتگی به استعلام صورتحساب نیاز دارند؛ حدود ۱۲۰ تیکت. این فرض حجم کار دوره است. مجوز خواندن، اجازه تغییر حساب یا بازپرداخت نیست. خواندن، پیشنهاد، تأیید و اجرا را مسئولیت‌های جدا نگه دار."
          }
        },
        {
          "id": "sara-evidence",
          "label": {
            "en": "What makes a billing answer trustworthy?",
            "fa": "چه چیزی پاسخ صورتحساب را قابل اعتماد می‌کند؟"
          },
          "answer": {
            "en": "Use the correct customer and invoice identifiers, the current status and the policy that applies to that case. Record source time and version. If identifiers conflict or the data is stale, ask for clarification or route to a person. A fluent explanation cannot repair missing or contradictory evidence.",
            "fa": "شناسه درست مشتری و فاکتور، وضعیت فعلی و قانون مربوط به همان مورد لازم است. زمان و نسخه منبع را ثبت کن. اگر شناسه‌ها ناسازگارند یا داده قدیمی است، سؤال روشن‌کننده بپرس یا به انسان ارجاع بده. توضیح روان، منبع ناقص یا متناقض را درست نمی‌کند."
          }
        },
        {
          "id": "sara-risk",
          "label": {
            "en": "Which mistake would make you stop the pilot?",
            "fa": "کدام اشتباه باعث توقف پایلوت می‌شود؟"
          },
          "answer": {
            "en": "A draft exposing another customer’s details is an immediate stop for the affected workflow. An unsupported refund promise also requires containment and review. For the first pilot, billing actions remain excluded and drafts stay human-reviewed. We should agree the exact quality gates before using real billing records.",
            "fa": "پیش‌نویسی که جزئیات مشتری دیگری را نشان بدهد، توقف فوری جریان مربوط را می‌خواهد. وعده بازپرداخت بدون پشتوانه هم باید مهار و بررسی شود. در پایلوت اول، عملیات صورتحساب خارج از دامنه و پیش‌نویس‌ها زیر بازبینی انسان می‌مانند. قبل از استفاده از رکورد واقعی، شرط‌های دقیق کیفیت را توافق کنیم."
          }
        }
      ]
    },
    {
      "id": "omar",
      "name": "Omar",
      "role": {
        "en": "Business sponsor",
        "fa": "حامی کسب‌وکار"
      },
      "summary": {
        "en": "Owns priorities, scope decisions and whether the work is worth continuing. This is a scripted, fictional stakeholder.",
        "fa": "اولویت‌ها، تصمیم دامنه و ادامه‌دادن کار را تعیین می‌کند. این شخصیت ساختگی است و پاسخ‌هایش از قبل نوشته شده‌اند."
      },
      "questions": [
        {
          "id": "omar-outcome",
          "label": {
            "en": "What outcome matters more than the technology?",
            "fa": "کدام نتیجه از خود فناوری مهم‌تر است؟"
          },
          "answer": {
            "en": "Customers should receive useful help sooner, and agents should spend less effort per eligible ticket without more mistakes. The proposed six-business-hour response target and 10.5-minute handling target are starting points for agreement. I do not need an autonomous agent if a smaller reviewed workflow achieves the outcome.",
            "fa": "مشتری باید زودتر کمک مفید بگیرد و کارشناس برای هر تیکت واجد شرایط، بدون اشتباه بیشتر، وقت کمتری بگذارد. هدف پیشنهادی شش ساعت کاری برای پاسخ و ۱۰٫۵ دقیقه برای رسیدگی، نقطه شروع توافق‌اند. اگر جریان کوچک‌تر با بازبینی نتیجه بدهد، ایجنت خودمختار لازم ندارم."
          }
        },
        {
          "id": "omar-tradeoff",
          "label": {
            "en": "What if billing access delays delivery?",
            "fa": "اگر دسترسی صورتحساب تحویل را عقب بیندازد چه؟"
          },
          "answer": {
            "en": "Bring me choices with consequences. We can keep the first milestone as a reviewed FAQ pilot, or re-scope the billing work after access is understood. Recommend one path, name the dependency owner, and say when a decision is needed. Do not silently include unapproved work or hide a delay until the deadline.",
            "fa": "گزینه‌ها را با پیامدشان بیاور. می‌توانیم مرحله اول را پایلوت سؤال متداول با بازبینی نگه داریم، یا بعد از روشن شدن دسترسی، کار صورتحساب را دوباره محدوده‌بندی کنیم. یک مسیر پیشنهاد بده، مسئول وابستگی را نام ببر و بگو تا چه زمانی تصمیم لازم است. کار تأییدنشده را پنهانی اضافه نکن و تأخیر را تا آخر مخفی نکن."
          }
        },
        {
          "id": "omar-proof",
          "label": {
            "en": "What evidence would justify expansion?",
            "fa": "چه شواهدی گسترش را توجیه می‌کند؟"
          },
          "answer": {
            "en": "Show results for the eligible scope, with sample size, time window, errors and remaining manual work. I want evidence of use and workflow improvement, not only uptime or a polished demo. IT must confirm operational readiness, and the receiving team must be able to own the service. A small successful test does not guarantee wider results.",
            "fa": "نتیجه دامنه واجد شرایط را با اندازه نمونه، بازه زمانی، خطاها و کار دستی باقی‌مانده نشان بده. شاهد استفاده و بهبود جریان کار می‌خواهم، نه فقط دسترسی سرویس یا دموی مرتب. IT باید آمادگی عملیاتی را تأیید کند و تیم گیرنده بتواند مسئولیت سرویس را بگیرد. موفقیت آزمون کوچک، نتیجه در دامنه بزرگ را تضمین نمی‌کند."
          }
        }
      ]
    }
  ],
  "templates": [
    {
      "id": "scope",
      "title": {
        "en": "One-page scope",
        "fa": "دامنه یک‌صفحه‌ای"
      },
      "description": {
        "en": "Agree the problem, first useful slice and decision rules. All examples below are fictional practice, not observed results.",
        "fa": "مشکل، بخش کوچک مفید اول و قواعد تصمیم را توافق کن. همه مثال‌های زیر برای تمرین‌اند و نتیجه مشاهده‌شده نیستند."
      },
      "fields": [
        {
          "id": "problem",
          "label": {
            "en": "Problem and user",
            "fa": "مشکل و کاربر"
          },
          "hint": {
            "en": "Describe work that is slow or unreliable, without prescribing a model.",
            "fa": "کار کند یا غیرقابل‌اعتماد را توضیح بده؛ هنوز مدل تجویز نکن."
          },
          "example": {
            "en": "Northstar agents spend time finding and checking policy answers. We will observe whether lookup, drafting or queueing is the main bottleneck.",
            "fa": "کارشناسان نورث‌استار برای پیدا کردن و بررسی پاسخ سیاست‌ها وقت می‌گذارند. مشاهده می‌کنیم استعلام، نوشتن یا صف کدام گلوگاه اصلی است."
          }
        },
        {
          "id": "baseline",
          "label": {
            "en": "Baseline",
            "fa": "وضعیت پایه"
          },
          "hint": {
            "en": "Include units, population, period and how the number was obtained.",
            "fa": "واحد، جامعه، بازه و روش به‌دست‌آمدن عدد را بنویس."
          },
          "example": {
            "en": "Synthetic course baseline: 600 tickets/week; median first useful response 18 business hours; median handling time 15 minutes. A real pilot must remeasure its eligible slice.",
            "fa": "پایه ساختگی دوره: هفته‌ای ۶۰۰ تیکت؛ میانه اولین پاسخ مفید ۱۸ ساعت کاری؛ میانه رسیدگی ۱۵ دقیقه. پایلوت واقعی باید دسته واجد شرایط را دوباره اندازه بگیرد."
          }
        },
        {
          "id": "outcome",
          "label": {
            "en": "Success measures",
            "fa": "معیار موفقیت"
          },
          "hint": {
            "en": "Separate targets from observed outcomes and include quality guardrails.",
            "fa": "هدف را از نتیجه مشاهده‌شده جدا کن و شرط کیفیت بگذار."
          },
          "example": {
            "en": "Proposed: six business hours to first useful response and handling median ≤10.5 minutes for comparable eligible tickets. Track incorrect drafts and later corrections alongside speed.",
            "fa": "پیشنهاد: شش ساعت کاری تا اولین پاسخ مفید و میانه رسیدگی حداکثر ۱۰٫۵ دقیقه برای تیکت‌های واجد شرایط مشابه. پیش‌نویس غلط و اصلاح بعدی کنار سرعت سنجیده شود."
          }
        },
        {
          "id": "scope",
          "label": {
            "en": "First slice",
            "fa": "بخش اول"
          },
          "hint": {
            "en": "Specify users, ticket types, source systems and permitted actions.",
            "fa": "کاربران، نوع تیکت، منابع و اقدام مجاز را مشخص کن."
          },
          "example": {
            "en": "Two trained agents, routine FAQ tickets, approved help-center sources, cited drafts, human review and manual sending.",
            "fa": "دو کارشناس آموزش‌دیده، تیکت سؤال متداول، منابع تأییدشده راهنما، پیش‌نویس مستند، بازبینی انسان و ارسال دستی."
          }
        },
        {
          "id": "exclusions",
          "label": {
            "en": "Out of scope",
            "fa": "خارج از دامنه"
          },
          "hint": {
            "en": "Name tempting additions that are not in this commitment.",
            "fa": "اضافه‌های وسوسه‌کننده خارج از تعهد را نام ببر."
          },
          "example": {
            "en": "Automatic replies, refunds, account changes and live billing-dependent answers are excluded from the initial FAQ pilot.",
            "fa": "پاسخ خودکار، بازپرداخت، تغییر حساب و جواب وابسته به صورتحساب واقعی از پایلوت اولیه سؤال متداول خارج‌اند."
          }
        },
        {
          "id": "dependencies",
          "label": {
            "en": "Dependencies and risks",
            "fa": "وابستگی‌ها و ریسک‌ها"
          },
          "hint": {
            "en": "Give each dependency an owner and state what happens if it slips.",
            "fa": "برای هر وابستگی مسئول و پیامد تأخیر تعیین کن."
          },
          "example": {
            "en": "Leon owns access approval; Maya owns rubric review; Sara reviews billing requirements. Pending billing access does not block the narrower FAQ scope.",
            "fa": "تأیید دسترسی با لئون، بررسی معیارها با مایا و نیازهای صورتحساب با سارا است. انتظار دسترسی صورتحساب، دامنه کوچک‌تر سؤال متداول را متوقف نمی‌کند."
          }
        },
        {
          "id": "decision",
          "label": {
            "en": "Review and decision",
            "fa": "بازبینی و تصمیم"
          },
          "hint": {
            "en": "Name the approver, review date and expansion/stop conditions.",
            "fa": "تأییدکننده، زمان بازبینی و شرط گسترش یا توقف را بنویس."
          },
          "example": {
            "en": "Omar reviews the scope with Maya and Leon before launch. Expand only after a documented evidence review; stop the affected workflow for a confirmed access-boundary failure.",
            "fa": "عمر قبل از شروع با مایا و لئون دامنه را بررسی می‌کند. گسترش فقط پس از مرور ثبت‌شده شواهد؛ خطای تأییدشده مرز دسترسی باعث توقف جریان مربوط می‌شود."
          }
        }
      ]
    },
    {
      "id": "evaluation",
      "title": {
        "en": "Evaluation plan",
        "fa": "برنامه ارزیابی"
      },
      "description": {
        "en": "Define what a passing answer means before changing prompts. Examples are synthetic practice.",
        "fa": "قبل از تغییر پرامپت مشخص کن پاسخ قبول چه معنی دارد. مثال‌ها تمرین ساختگی‌اند."
      },
      "fields": [
        {
          "id": "contract",
          "label": {
            "en": "Task contract",
            "fa": "تعریف دقیق کار"
          },
          "hint": {
            "en": "State expected behavior and unacceptable outcomes.",
            "fa": "رفتار مورد انتظار و نتیجه غیرقابل‌قبول را بنویس."
          },
          "example": {
            "en": "Draft an answer supported by authorized sources. Ask or escalate when evidence is missing. Never expose another customer’s details or make an unsupported promise.",
            "fa": "پاسخی با پشتوانه منابع مجاز بنویس. با اطلاعات ناقص سؤال بپرس یا ارجاع بده. جزئیات مشتری دیگر را نشان نده و وعده بی‌پشتوانه نده."
          }
        },
        {
          "id": "cases",
          "label": {
            "en": "Cases and slices",
            "fa": "موارد و دسته‌ها"
          },
          "hint": {
            "en": "Include ordinary and difficult cases; explain sampling and holdout.",
            "fa": "موارد عادی و دشوار را بیاور؛ نمونه‌گیری و بخش دست‌نخورده را توضیح بده."
          },
          "example": {
            "en": "Practice set: 30 FAQ, 10 billing, five missing-evidence and five restricted-data cases. Label this sampling as synthetic. Reserve separate cases for the final comparison.",
            "fa": "مجموعه تمرین: ۳۰ سؤال متداول، ۱۰ صورتحساب، پنج اطلاعات ناقص و پنج داده محدود. نمونه‌گیری را ساختگی بنام. موارد جدا برای مقایسه نهایی نگه دار."
          }
        },
        {
          "id": "metrics",
          "label": {
            "en": "Metrics and denominators",
            "fa": "معیارها و مخرج‌ها"
          },
          "hint": {
            "en": "Define exactly what each rate divides by.",
            "fa": "دقیق بگو مخرج هر نرخ چیست."
          },
          "example": {
            "en": "Correctness = correct answered cases / answered cases. Coverage = answered cases / eligible cases. Report counts and per-slice results, plus escalation quality.",
            "fa": "درستی = پاسخ درست تقسیم بر موارد پاسخ‌داده‌شده. پوشش = موارد پاسخ‌داده‌شده تقسیم بر موارد واجد شرایط. تعداد، نتیجه هر دسته و کیفیت ارجاع را هم گزارش کن."
          }
        },
        {
          "id": "gates",
          "label": {
            "en": "Proposed release gates",
            "fa": "شرط‌های پیشنهادی انتشار"
          },
          "hint": {
            "en": "Separate critical constraints from average scores. Agree thresholds with the owner.",
            "fa": "محدودیت حیاتی را از میانگین جدا کن. حدها را با مسئول توافق کن."
          },
          "example": {
            "en": "Agree FAQ correctness, coverage and latency gates with Maya. Access-boundary failures independently block the affected workflow. Zero observed test failures does not prove zero risk.",
            "fa": "حد درستی، پوشش و تأخیر سؤال متداول را با مایا توافق کن. خطای مرز دسترسی مستقل از میانگین، جریان مربوط را متوقف می‌کند. صفر خطای مشاهده‌شده، صفر ریسک را ثابت نمی‌کند."
          }
        },
        {
          "id": "versions",
          "label": {
            "en": "Versions and judging",
            "fa": "نسخه‌ها و داوری"
          },
          "hint": {
            "en": "Record reproducibility inputs and how human judgment is used.",
            "fa": "ورودی‌های تکرارپذیری و نقش قضاوت انسانی را ثبت کن."
          },
          "example": {
            "en": "Save dataset, source snapshot, prompt, model configuration and code versions. Compare automated judging with independent support-lead labels and inspect disagreements.",
            "fa": "نسخه داده آزمون، منابع، پرامپت، تنظیمات مدل و کد را ذخیره کن. داوری خودکار را با برچسب مستقل مسئول پشتیبانی مقایسه کن و اختلاف‌ها را ببین."
          }
        },
        {
          "id": "failures",
          "label": {
            "en": "Failure review",
            "fa": "بررسی شکست‌ها"
          },
          "hint": {
            "en": "Turn a failure category into a next action and rerun rule.",
            "fa": "دسته خطا را به اقدام بعدی و قانون اجرای مجدد تبدیل کن."
          },
          "example": {
            "en": "Billing passes 5/10 in a synthetic run. Keep billing excluded, inspect identifiers and source freshness, add targeted cases, and rerun the unchanged held-out comparison.",
            "fa": "صورتحساب در اجرای ساختگی ۵ قبولی از ۱۰ دارد. آن را خارج از دامنه نگه دار، شناسه و تازگی منبع را بررسی کن، آزمون هدفمند اضافه کن و مقایسه دست‌نخورده را دوباره اجرا کن."
          }
        }
      ]
    },
    {
      "id": "runbook",
      "title": {
        "en": "Operational runbook",
        "fa": "راهنمای عملیات"
      },
      "description": {
        "en": "Help the next operator identify symptoms and recover safely. Examples describe the fictional Northstar pilot.",
        "fa": "به مسئول بعدی کمک کن نشانه‌ها را بشناسد و امن بازیابی کند. مثال‌ها مربوط به پایلوت ساختگی نورث‌استارند."
      },
      "fields": [
        {
          "id": "ownership",
          "label": {
            "en": "Owner and backup",
            "fa": "مسئول و جایگزین"
          },
          "hint": {
            "en": "Name reachable people, support hours and the escalation route.",
            "fa": "افراد در دسترس، ساعت پشتیبانی و مسیر ارجاع را مشخص کن."
          },
          "example": {
            "en": "Leon owns technical recovery; Maya owns support-workflow decisions. Assign and verify a backup before launch. The coverage window still needs agreement.",
            "fa": "بازیابی فنی با لئون و تصمیم جریان پشتیبانی با مایا است. قبل از شروع جایگزین تعیین و بررسی شود. بازه پاسخ‌گویی هنوز باید توافق شود."
          }
        },
        {
          "id": "symptom",
          "label": {
            "en": "Symptom and scope",
            "fa": "نشانه و دامنه"
          },
          "hint": {
            "en": "Describe what the user sees and which users or workflows are affected.",
            "fa": "چیزی را که کاربر می‌بیند و کاربران یا جریان‌های درگیر بنویس."
          },
          "example": {
            "en": "Agents see draft generation fail or a source older than the current policy. Check whether it affects all pilot tickets or a specific source/category.",
            "fa": "تولید پیش‌نویس برای کارشناس خطا می‌دهد یا منبع از قانون فعلی قدیمی‌تر است. بررسی کن همه تیکت‌های پایلوت درگیرند یا یک منبع یا دسته مشخص."
          }
        },
        {
          "id": "diagnosis",
          "label": {
            "en": "Confirm the problem",
            "fa": "تأیید مشکل"
          },
          "hint": {
            "en": "List minimal evidence without copying secrets or unrestricted customer data.",
            "fa": "شواهد حداقلی را بدون راز یا داده نامحدود مشتری فهرست کن."
          },
          "example": {
            "en": "Find the correlation ID, timestamp, outcome, source version, model configuration and tool status. Compare the active source version with the approved version.",
            "fa": "شناسه ارتباطی، زمان، نتیجه، نسخه منبع، تنظیمات مدل و وضعیت ابزار را پیدا کن. نسخه فعال منبع را با نسخه تأییدشده مقایسه کن."
          }
        },
        {
          "id": "mitigation",
          "label": {
            "en": "Mitigate and roll back",
            "fa": "مهار و برگشت"
          },
          "hint": {
            "en": "State the authorized disable path and what service remains available.",
            "fa": "روش مجاز خاموش کردن و سرویس باقی‌مانده را مشخص کن."
          },
          "example": {
            "en": "Use the documented draft-feature flag to disable the affected scope. Ordinary ticket reading and manual replies remain available. Restore the last verified configuration when appropriate.",
            "fa": "با فلگ ثبت‌شده پیش‌نویس، دامنه مشکل‌دار را خاموش کن. خواندن تیکت عادی و پاسخ دستی در دسترس می‌ماند. در صورت مناسب بودن، آخرین تنظیم تأییدشده را برگردان."
          }
        },
        {
          "id": "verification",
          "label": {
            "en": "Verify recovery",
            "fa": "بررسی بازیابی"
          },
          "hint": {
            "en": "Define checks someone can observe before re-enabling.",
            "fa": "قبل از فعال‌سازی، بررسی‌های قابل مشاهده تعیین کن."
          },
          "example": {
            "en": "Verify manual tickets still work, run representative normal and failure cases, confirm the intended source/configuration version, and ask the incident owner to approve re-enabling.",
            "fa": "کار کردن تیکت دستی را بررسی کن، موارد عادی و شکست نماینده را اجرا کن، نسخه منبع و تنظیم مورد نظر را تأیید کن و برای فعال‌سازی از مسئول حادثه تأیید بگیر."
          }
        },
        {
          "id": "communication",
          "label": {
            "en": "Communicate and follow up",
            "fa": "اطلاع‌رسانی و پیگیری"
          },
          "hint": {
            "en": "Separate known facts from hypotheses and set the next update.",
            "fa": "واقعیت معلوم را از فرضیه جدا کن و زمان خبر بعدی بده."
          },
          "example": {
            "en": "Drafts are paused for the pilot; manual replies continue. We are checking stale sources. Leon is coordinating recovery. Next status update in 30 minutes; record prevention work after recovery.",
            "fa": "پیش‌نویس پایلوت متوقف شده؛ پاسخ دستی ادامه دارد. منابع قدیمی را بررسی می‌کنیم. لئون بازیابی را هماهنگ می‌کند. خبر بعدی تا ۳۰ دقیقه دیگر؛ بعد از بازیابی کار پیشگیری ثبت شود."
          }
        }
      ]
    },
    {
      "id": "update",
      "title": {
        "en": "Customer update",
        "fa": "خبر پیشرفت برای مشتری"
      },
      "description": {
        "en": "A short update with a metric, a blocker and a decision. This example is a role-play, not an actual status report.",
        "fa": "خبر کوتاه با معیار، مانع و تصمیم. این مثال نقش‌آفرینی است، نه گزارش وضعیت واقعی."
      },
      "fields": [
        {
          "id": "done",
          "label": {
            "en": "What changed",
            "fa": "چه چیزی عوض شد"
          },
          "hint": {
            "en": "State completed work, not effort spent.",
            "fa": "کار تکمیل‌شده را بگو، نه فقط وقت صرف‌شده."
          },
          "example": {
            "en": "The reviewed FAQ workflow is ready for a two-agent rehearsal. Source links are visible and manual sending remains unchanged.",
            "fa": "جریان سؤال متداول با بازبینی برای تمرین دوکارشناس آماده است. لینک منبع دیده می‌شود و ارسال دستی مانده است."
          }
        },
        {
          "id": "evidence",
          "label": {
            "en": "Evidence",
            "fa": "شواهد"
          },
          "hint": {
            "en": "Include sample, scope and remaining failures.",
            "fa": "نمونه، دامنه و خطاهای باقی‌مانده را بیاور."
          },
          "example": {
            "en": "In the synthetic 50-case exercise, 44 cases passed; billing passed 5/10. These are test results, not measured customer impact.",
            "fa": "در تمرین ساختگی ۵۰موردی، ۴۴ مورد قبول شد؛ صورتحساب ۵ از ۱۰. این نتیجه آزمون است، نه اثر اندازه‌گیری‌شده روی مشتری."
          }
        },
        {
          "id": "next",
          "label": {
            "en": "Next step",
            "fa": "قدم بعدی"
          },
          "hint": {
            "en": "Give one concrete next action and owner.",
            "fa": "یک اقدام مشخص بعدی و مسئولش را بنویس."
          },
          "example": {
            "en": "Maya will review the FAQ rubric and run the rehearsal with the two pilot agents before a rollout decision.",
            "fa": "مایا معیار سؤال متداول را بررسی می‌کند و قبل از تصمیم انتشار، تمرین را با دو کارشناس پایلوت اجرا می‌کند."
          }
        },
        {
          "id": "blocked",
          "label": {
            "en": "Blocker and impact",
            "fa": "مانع و اثر"
          },
          "hint": {
            "en": "Name the dependency owner and affected scope.",
            "fa": "مسئول وابستگی و دامنه درگیر را نام ببر."
          },
          "example": {
            "en": "Live billing access remains pending with Leon. Billing-dependent answers cannot enter the pilot; the narrower FAQ workflow can proceed to review.",
            "fa": "دسترسی واقعی صورتحساب هنوز نزد لئون در انتظار است. پاسخ وابسته به صورتحساب وارد پایلوت نمی‌شود؛ جریان کوچک‌تر سؤال متداول می‌تواند بررسی شود."
          }
        },
        {
          "id": "options",
          "label": {
            "en": "Options and recommendation",
            "fa": "گزینه‌ها و پیشنهاد"
          },
          "hint": {
            "en": "Make the trade-off explicit.",
            "fa": "بده‌بستان را روشن کن."
          },
          "example": {
            "en": "Option A: keep the first milestone to reviewed FAQ drafts. Option B: delay and re-scope billing after access is known. Recommend A to learn from a useful bounded workflow.",
            "fa": "گزینه اول: مرحله اول فقط پیش‌نویس سؤال متداول با بازبینی باشد. گزینه دوم: تأخیر و محدوده‌بندی دوباره صورتحساب بعد از روشن شدن دسترسی. پیشنهاد اول است تا از جریان محدود و مفید یاد بگیریم."
          }
        },
        {
          "id": "decision",
          "label": {
            "en": "Decision and next update",
            "fa": "تصمیم و خبر بعدی"
          },
          "hint": {
            "en": "Specify who decides and when you will update them.",
            "fa": "بگو چه کسی تصمیم می‌گیرد و چه وقت دوباره خبر می‌دهی."
          },
          "example": {
            "en": "Omar to confirm the proposed FAQ-only scope at the next pilot review. Send another access-status update then, even if approval is still pending.",
            "fa": "عمر در بازبینی بعدی پایلوت، دامنه پیشنهادی فقط سؤال متداول را تأیید کند. همان زمان وضعیت دسترسی دوباره گزارش شود، حتی اگر هنوز در انتظار باشد."
          }
        }
      ]
    },
    {
      "id": "portfolio",
      "title": {
        "en": "Deployment case study",
        "fa": "مطالعه موردی استقرار"
      },
      "description": {
        "en": "Show inspectable work and your own contribution. Keep simulations and real outcomes clearly separate.",
        "fa": "کار قابل بررسی و سهم خودت را نشان بده. شبیه‌سازی و نتیجه واقعی را جدا نگه دار."
      },
      "fields": [
        {
          "id": "setting",
          "label": {
            "en": "Setting and user",
            "fa": "محیط و کاربر"
          },
          "hint": {
            "en": "Say whether the project is simulated, a pilot or a real deployment.",
            "fa": "بگو پروژه شبیه‌سازی، پایلوت یا استقرار واقعی است."
          },
          "example": {
            "en": "This is a fictional Northstar support workflow built for FDE practice. No real customer impact has been measured.",
            "fa": "این جریان ساختگی پشتیبانی نورث‌استار برای تمرین FDE ساخته شده. هیچ اثر واقعی روی مشتری اندازه‌گیری نشده است."
          }
        },
        {
          "id": "contribution",
          "label": {
            "en": "My contribution",
            "fa": "سهم من"
          },
          "hint": {
            "en": "Separate your decisions and implementation from other people’s work.",
            "fa": "تصمیم و پیاده‌سازی خودت را از کار دیگران جدا کن."
          },
          "example": {
            "en": "I defined the pilot scope, implemented the draft workflow and evaluation harness, and wrote the rollback guide. In a real project, list collaborators and their roles honestly.",
            "fa": "دامنه پایلوت را مشخص کردم، جریان پیش‌نویس و ابزار ارزیابی را ساختم و راهنمای برگشت نوشتم. در پروژه واقعی، همکاران و نقششان را صادقانه فهرست کن."
          }
        },
        {
          "id": "decision",
          "label": {
            "en": "Constraint and decision",
            "fa": "محدودیت و تصمیم"
          },
          "hint": {
            "en": "Explain why you chose the smallest useful architecture.",
            "fa": "توضیح بده چرا کوچک‌ترین معماری مفید را انتخاب کردی."
          },
          "example": {
            "en": "Live billing access was unavailable in the scenario. I kept the first slice to cited FAQ drafts with human approval instead of promising autonomous billing actions.",
            "fa": "دسترسی واقعی صورتحساب در سناریو فراهم نبود. بخش اول را پیش‌نویس مستند سؤال متداول با تأیید انسان نگه داشتم، به‌جای قول عملیات خودکار صورتحساب."
          }
        },
        {
          "id": "artifacts",
          "label": {
            "en": "Inspectable artifacts",
            "fa": "مدارک قابل بررسی"
          },
          "hint": {
            "en": "Link the build, architecture, eval data and demo.",
            "fa": "نسخه اجرایی، معماری، داده ارزیابی و دمو را لینک بده."
          },
          "example": {
            "en": "Provide repository/setup instructions, a source-permission diagram, the synthetic evaluation set and rubric, and a short demo that includes a failure case.",
            "fa": "مخزن و راه‌اندازی، نمودار منبع و مجوز، مجموعه آزمون ساختگی و معیار، و دموی کوتاه شامل مورد شکست ارائه کن."
          }
        },
        {
          "id": "result",
          "label": {
            "en": "Measured result",
            "fa": "نتیجه اندازه‌گیری‌شده"
          },
          "hint": {
            "en": "State the sample, period, denominator and comparison. Do not fill missing measurements with estimates.",
            "fa": "نمونه، بازه، مخرج و مقایسه را بنویس. جای اندازه‌گیری خالی، تخمین را نتیجه جا نزن."
          },
          "example": {
            "en": "Example only: 44/50 synthetic test cases passed under configuration v1; billing was 5/10. This identified a gap; it does not demonstrate production accuracy or cost savings.",
            "fa": "فقط مثال: ۴۴ از ۵۰ مورد ساختگی با تنظیم v1 قبول شد؛ صورتحساب ۵ از ۱۰ بود. این یک نقص را نشان می‌دهد، نه دقت عملیاتی یا صرفه‌جویی هزینه را."
          }
        },
        {
          "id": "learning",
          "label": {
            "en": "Failure, limitation and next step",
            "fa": "شکست، محدودیت و قدم بعدی"
          },
          "hint": {
            "en": "Show what changed your view and what evidence is still missing.",
            "fa": "بگو چه چیزی نظرت را عوض کرد و چه شواهدی هنوز کم است."
          },
          "example": {
            "en": "The overall score hid weak billing results. I kept billing excluded and improved source checks. Next: test a reviewed pilot with an authorized user and measure comparable workflow outcomes.",
            "fa": "نمره کلی ضعف صورتحساب را پنهان می‌کرد. آن را خارج از دامنه نگه داشتم و بررسی منبع را بهتر کردم. بعدی: آزمون پایلوت با بازبینی برای کاربر مجاز و سنجش نتایج کاری قابل مقایسه."
          }
        }
      ]
    }
  ],
  "glossary": [
    {
      "term": "FDE",
      "meaning": {
        "en": "Forward Deployed Engineer: an engineer who works closely with a customer to turn a real workflow problem into an operated, useful system. Exact responsibilities vary by employer.",
        "fa": "مهندس مستقر در کنار مشتری که مشکل واقعی جریان کار را به سیستم مفید و قابل اداره تبدیل می‌کند. مسئولیت دقیق بین شرکت‌ها فرق دارد."
      }
    },
    {
      "term": "Baseline",
      "meaning": {
        "en": "The measured starting point used for comparison. Record the population, time window and method; a target is not a baseline.",
        "fa": "وضعیت شروع اندازه‌گیری‌شده برای مقایسه. جامعه، بازه و روش را ثبت کن؛ هدف، وضعیت پایه نیست."
      }
    },
    {
      "term": "Acceptance criterion",
      "meaning": {
        "en": "An observable condition that must hold for a piece of work to be accepted. State the scope, evidence and decision owner.",
        "fa": "شرط قابل مشاهده‌ای که برای پذیرش کار باید برقرار باشد. دامنه، شواهد و مسئول تصمیم را مشخص کن."
      }
    },
    {
      "term": "Evaluation / eval",
      "meaning": {
        "en": "A structured test of behavior against explicit expectations. A useful report includes examples, counts, failure categories and configuration versions.",
        "fa": "آزمون ساختاریافته رفتار با انتظار روشن. گزارش مفید، مثال، تعداد، دسته خطا و نسخه تنظیمات دارد."
      }
    },
    {
      "term": "Slice",
      "meaning": {
        "en": "A meaningful subset of cases, such as billing, missing evidence or a language. Slice results can reveal failures hidden by an overall average.",
        "fa": "زیرمجموعه معنادار موارد، مثل صورتحساب، اطلاعات ناقص یا یک زبان. نتیجه هر دسته می‌تواند خطای پنهان پشت میانگین را نشان بدهد."
      }
    },
    {
      "term": "Correctness",
      "meaning": {
        "en": "In this course: correct answers divided by answered cases, under an agreed rubric. Always state the denominator and distinguish it from coverage.",
        "fa": "در این دوره: پاسخ درست تقسیم بر موارد پاسخ‌داده‌شده با معیار توافقی. همیشه مخرج را بگو و آن را از پوشش جدا کن."
      }
    },
    {
      "term": "Coverage",
      "meaning": {
        "en": "The share of eligible cases for which the system attempts an answer. High correctness with low coverage can leave most work to people.",
        "fa": "سهم موارد واجد شرایط که سیستم برایشان پاسخ تولید می‌کند. درستی بالا با پوشش کم ممکن است بیشتر کار را برای انسان باقی بگذارد."
      }
    },
    {
      "term": "Grounding",
      "meaning": {
        "en": "Connecting an answer’s factual claims to relevant, permitted evidence. A citation alone does not establish that the source supports the claim or is current.",
        "fa": "وصل کردن ادعاهای پاسخ به شواهد مرتبط و مجاز. ارجاع به‌تنهایی ثابت نمی‌کند منبع آن ادعا را تأیید می‌کند یا به‌روز است."
      }
    },
    {
      "term": "Idempotency",
      "meaning": {
        "en": "Designing an operation so repeating the same logical request does not create an additional unintended effect. Identity, stored outcome and concurrency handling matter.",
        "fa": "طراحی عملیات طوری که تکرار همان درخواست منطقی، اثر ناخواسته اضافه نسازد. شناسه، نتیجه ذخیره‌شده و مدیریت هم‌زمانی مهم‌اند."
      }
    },
    {
      "term": "p95",
      "meaning": {
        "en": "The 95th percentile: roughly 95% of observed values are at or below it, depending on the calculation method. For latency, it highlights slower experiences hidden by the median.",
        "fa": "صدک ۹۵: بسته به روش محاسبه، تقریباً ۹۵٪ مقدارهای مشاهده‌شده کمتر یا برابر آن‌اند. در تأخیر، تجربه‌های کندی را نشان می‌دهد که میانه پنهان می‌کند."
      }
    },
    {
      "term": "Adoption",
      "meaning": {
        "en": "People actually using a capability within their workflow. Measure eligible, shown, reviewed and used cases; availability and login counts alone do not prove useful adoption.",
        "fa": "استفاده واقعی افراد از قابلیت در جریان کار. موارد واجد شرایط، نمایش‌داده‌شده، بررسی‌شده و استفاده‌شده را بسنج؛ دسترسی و تعداد ورود، استفاده مفید را ثابت نمی‌کنند."
      }
    },
    {
      "term": "Rollback",
      "meaning": {
        "en": "Returning to a known acceptable state after a change. Code, configuration, source indexes and data writes may need different recovery actions.",
        "fa": "برگشت به وضعیت قابل قبول شناخته‌شده بعد از تغییر. کد، تنظیمات، نمایه منابع و داده نوشته‌شده ممکن است اقدام بازیابی متفاوت بخواهند."
      }
    },
    {
      "term": "Attribution",
      "meaning": {
        "en": "Determining how much of an observed change was caused by your intervention. Before-and-after differences can also reflect staffing, ticket mix, seasonality or other changes.",
        "fa": "تشخیص اینکه چه مقدار تغییر مشاهده‌شده ناشی از کار تو بوده است. تفاوت قبل و بعد می‌تواند از نیرو، ترکیب تیکت، فصل یا تغییرات دیگر هم بیاید."
      }
    },
    {
      "term": "Human approval",
      "meaning": {
        "en": "A deliberate review before a consequential action. The reviewer needs the proposed action, evidence and meaningful ability to reject or change it.",
        "fa": "بازبینی آگاهانه قبل از اقدام اثرگذار. بازبین باید اقدام پیشنهادی، شواهد و امکان واقعی رد یا تغییر آن را داشته باشد."
      }
    },
    {
      "term": "Runbook",
      "meaning": {
        "en": "A short operational guide connecting symptoms to confirmation, mitigation, verification and escalation. It is tested when another operator can follow it.",
        "fa": "راهنمای کوتاه عملیات که نشانه را به تأیید، مهار، بررسی نتیجه و ارجاع وصل می‌کند. وقتی نفر دیگری بتواند اجرایش کند، آزموده شده است."
      }
    },
    {
      "term": "Observability",
      "meaning": {
        "en": "The ability to understand a system’s behavior from appropriate telemetry, such as metrics, structured events and traces. Collect data for a purpose and control access and retention.",
        "fa": "توان فهم رفتار سیستم از داده‌های مناسب مثل معیارها، رویداد ساختاریافته و ردگیری. داده را با هدف جمع کن و دسترسی و نگهداری‌اش را کنترل کن."
      }
    }
  ],
  "interviews": [
    {
      "id": "support",
      "title": {
        "en": "Support: “Make our replies faster”",
        "fa": "پشتیبانی: «جواب‌هایمان را سریع‌تر کن»"
      },
      "prompt": {
        "en": "45-minute mock. Northstar asks you to use AI to improve support. Clarify the problem, sketch a first useful deployment, define evidence and explain rollout. Ask discovery questions before revealing the case facts. This is a fictional exercise, not a specific employer’s interview.",
        "fa": "مصاحبه تمرینی ۴۵دقیقه‌ای. نورث‌استار می‌خواهد با AI پشتیبانی را بهتر کنی. مسئله را روشن کن، اولین استقرار مفید را طراحی کن، شواهد را مشخص کن و انتشار را توضیح بده. قبل از دیدن واقعیت‌های سناریو، سؤال کشف مسئله بپرس. تمرین ساختگی است و مصاحبه شرکت مشخصی نیست."
      },
      "facts": {
        "en": "Synthetic facts: 12 agents, 600 tickets/week, median first useful response 18 business hours, median handling 15 minutes. Billing lookup is needed on 20% of tickets; live billing access is pending. The initial proposed pilot uses two agents, cited FAQ drafts and manual sending. Proposed targets are six business hours to first useful response and ≤10.5-minute handling median for comparable eligible tickets. The key uncertainty is how much delay comes from queueing versus active work.",
        "fa": "واقعیت‌های ساختگی: ۱۲ کارشناس، ۶۰۰ تیکت هفتگی، میانه اولین پاسخ مفید ۱۸ ساعت کاری و میانه رسیدگی ۱۵ دقیقه. ۲۰٪ تیکت‌ها استعلام صورتحساب می‌خواهند و دسترسی واقعی هنوز تأیید نشده. پایلوت پیشنهادی اول: دو کارشناس، پیش‌نویس مستند سؤال متداول و ارسال دستی. هدف پیشنهادی: شش ساعت کاری تا اولین پاسخ مفید و میانه رسیدگی حداکثر ۱۰٫۵ دقیقه برای تیکت‌های واجد شرایط مشابه. ابهام مهم، سهم صف در برابر کار فعال از تأخیر است."
      }
    },
    {
      "id": "studio",
      "title": {
        "en": "Studio: “Automate my admin”",
        "fa": "استودیو: «کار اداری‌ام را خودکار کن»"
      },
      "prompt": {
        "en": "45-minute mock. A small sports-studio owner wants an AI assistant for booking, memberships and customer messages. Discover the costly workflow and choose a first deployment a small business could operate. Explain whether AI is needed. All details are fictional practice.",
        "fa": "مصاحبه تمرینی ۴۵دقیقه‌ای. صاحب استودیوی ورزشی کوچک برای رزرو، عضویت و پیام مشتری دستیار AI می‌خواهد. جریان پرهزینه را پیدا کن و استقرار اولی انتخاب کن که کسب‌وکار کوچک بتواند اداره کند. توضیح بده اصلاً AI لازم است یا نه. همه جزئیات ساختگی‌اند."
      },
      "facts": {
        "en": "Synthetic facts: 80 active members, 12 classes/week and one owner. Bookings arrive through messages and a spreadsheet. The owner estimates five hours/week on admin, but has no time log. Memberships include credits; some members pay cash. The recurring complaint is uncertainty about remaining credits, not message wording. There is no approved payment integration. A first slice could reconcile a permissioned booking/credit ledger and provide a clear balance view; measure current effort before claiming savings.",
        "fa": "واقعیت‌های ساختگی: ۸۰ عضو فعال، هفته‌ای ۱۲ کلاس و یک صاحب. رزرو از پیام و صفحه‌گسترده می‌آید. صاحب تخمین می‌زند هفته‌ای پنج ساعت کار اداری دارد، ولی ثبت زمان ندارد. عضویت اعتبار جلسه دارد و بعضی نقد پرداخت می‌کنند. شکایت تکراری، نامعلوم بودن اعتبار باقی‌مانده است، نه متن پیام. اتصال پرداخت تأیید نشده. بخش اول می‌تواند تطبیق دفتر رزرو و اعتبار با مجوز درست و نمایش روشن مانده باشد؛ قبل از ادعای صرفه‌جویی زمان فعلی را بسنج."
      }
    },
    {
      "id": "logistics",
      "title": {
        "en": "Logistics: “Find our missing parcels”",
        "fa": "لجستیک: «بسته‌های گم‌شده را پیدا کن»"
      },
      "prompt": {
        "en": "45-minute mock. A delivery company says 2% of parcels are lost and asks for an AI monitoring tool. Clarify the claim, map evidence across systems, propose a bounded first version and explain the operating process. All details are fictional practice.",
        "fa": "مصاحبه تمرینی ۴۵دقیقه‌ای. شرکت تحویل می‌گوید ۲٪ بسته‌ها گم می‌شوند و ابزار پایش AI می‌خواهد. ادعا را روشن کن، شواهد سیستم‌ها را نقشه‌برداری کن، نسخه اول محدود پیشنهاد بده و روش اداره را توضیح بده. همه جزئیات ساختگی‌اند."
      },
      "facts": {
        "en": "Synthetic facts: 10,000 parcel records/week; 200 lack a delivery scan after 48 hours. That is a missing-scan rate, not verified parcel loss. Events arrive from a warehouse API, carrier CSV exports and a support inbox; parcel IDs have inconsistent formatting and some events arrive late. Operations can manually confirm a sample. A first slice could normalize IDs and surface aged exceptions with provenance. Do not promise recovered parcels or invent a loss baseline before reconciliation.",
        "fa": "واقعیت‌های ساختگی: هفته‌ای ۱۰هزار رکورد بسته؛ ۲۰۰ مورد بعد از ۴۸ ساعت اسکن تحویل ندارند. این نرخ نبود اسکن است، نه گم‌شدن تأییدشده بسته. رویداد از API انبار، خروجی CSV حمل‌کننده و صندوق پشتیبانی می‌آید؛ قالب شناسه‌ها یکسان نیست و بعضی رویدادها دیر می‌رسند. عملیات می‌تواند نمونه‌ای را دستی تأیید کند. بخش اول می‌تواند یکسان‌سازی شناسه و نمایش استثناهای قدیمی با منبع باشد. قبل از تطبیق، وعده بازیابی بسته نده و وضعیت پایه گم‌شدن نساز."
      }
    }
  ],
  "capstone": [
    {
      "id": "discovery",
      "label": {
        "en": "Discovery record",
        "fa": "گزارش کشف مسئله"
      },
      "evidence": {
        "en": "Identify the user, sponsor, data owner and operator. Include interview notes or explicitly labeled scripted answers, the current workflow and unresolved assumptions. A real-user claim needs an actual authorized conversation.",
        "fa": "کاربر، حامی، مالک داده و مسئول عملیات را مشخص کن. یادداشت مصاحبه یا پاسخ ازپیش‌نوشته‌شده با برچسب روشن، جریان فعلی و فرض‌های باز را بیاور. ادعای کاربر واقعی نیازمند گفت‌وگوی واقعی مجاز است."
      }
    },
    {
      "id": "scope",
      "label": {
        "en": "Agreed scope and measures",
        "fa": "دامنه و معیار توافق‌شده"
      },
      "evidence": {
        "en": "Provide a one-page scope with baseline, proposed targets, eligible cases, exclusions, owners and decision gates. Label synthetic baselines and targets; they are not achieved outcomes.",
        "fa": "دامنه یک‌صفحه‌ای با وضعیت پایه، هدف پیشنهادی، موارد واجد شرایط، استثناها، مسئولان و شرط تصمیم ارائه کن. پایه و هدف ساختگی را مشخص کن؛ نتیجه به‌دست‌آمده نیستند."
      }
    },
    {
      "id": "data",
      "label": {
        "en": "Data and permission map",
        "fa": "نقشه داده و مجوز"
      },
      "evidence": {
        "en": "Show source ownership, identifiers, freshness, lineage and access boundaries. Demonstrate handling of a duplicate, a missing field and stale evidence using authorized or synthetic data.",
        "fa": "مالک منبع، شناسه، تازگی، مسیر داده و مرز دسترسی را نشان بده. با داده مجاز یا ساختگی، رفتار در برابر مورد تکراری، فیلد ناقص و منبع قدیمی را اجرا کن."
      }
    },
    {
      "id": "build",
      "label": {
        "en": "Runnable end-to-end slice",
        "fa": "بخش کامل قابل اجرا"
      },
      "evidence": {
        "en": "Provide setup instructions and a working path from input to a reviewable result. Clearly label fixtures and mocks. A course simulation alone is not evidence that your own backend has been built or deployed.",
        "fa": "راه‌اندازی و مسیر کار از ورودی تا نتیجه قابل بازبینی ارائه کن. داده آماده و اتصال شبیه‌سازی‌شده را روشن بنام. شبیه‌سازی دوره به‌تنهایی ثابت نمی‌کند بک‌اند خودت ساخته یا منتشر شده است."
      }
    },
    {
      "id": "evaluation",
      "label": {
        "en": "Evaluation and failure report",
        "fa": "گزارش ارزیابی و شکست"
      },
      "evidence": {
        "en": "Include cases, rubric, counts, correctness/coverage denominators, slice results, versions and unresolved failures. Keep a held-out comparison. Explain uncertainty and the limits of the sample.",
        "fa": "موارد، معیار، تعداد، مخرج درستی و پوشش، نتایج دسته‌ها، نسخه‌ها و خطاهای باز را بیاور. مقایسه دست‌نخورده نگه دار. عدم قطعیت و محدودیت نمونه را توضیح بده."
      }
    },
    {
      "id": "release",
      "label": {
        "en": "Release and recovery evidence",
        "fa": "شواهد انتشار و بازیابی"
      },
      "evidence": {
        "en": "Document rollout stages, stop rules, spending limits and safe fallback. Record a recovery rehearsal with the observed result. A written rollback plan is weaker evidence than someone successfully following it.",
        "fa": "مرحله انتشار، شرط توقف، سقف هزینه و مسیر جایگزین امن را ثبت کن. نتیجه مشاهده‌شده تمرین بازیابی را بیاور. اجرای موفق برنامه برگشت از صرفاً نوشته‌شدنش شاهد قوی‌تری است."
      }
    },
    {
      "id": "handover",
      "label": {
        "en": "Operator handover",
        "fa": "تحویل به مسئول عملیات"
      },
      "evidence": {
        "en": "Provide the runbook, owner and backup. Record a reverse demonstration in which another person uses the guide to inspect a failure and recover. If no reviewer is available, mark this evidence as still missing.",
        "fa": "راهنما، مسئول و جایگزین ارائه کن. نمایش معکوسی ثبت کن که نفر دیگر با راهنما خطا را بررسی و بازیابی کند. اگر بازبین نداری، این شاهد را هنوز ناقص اعلام کن."
      }
    },
    {
      "id": "results",
      "label": {
        "en": "Outcome and honest case study",
        "fa": "نتیجه و مطالعه موردی صادقانه"
      },
      "evidence": {
        "en": "Separate test performance, proposed targets and measured user outcomes. For a real pilot, include authorized user feedback, sample, period and comparison limits. For a simulation, state that no real business outcome has been established. Include your contribution and next improvement.",
        "fa": "عملکرد آزمون، هدف پیشنهادی و نتیجه اندازه‌گیری‌شده کاربر را جدا کن. برای پایلوت واقعی، بازخورد مجاز کاربر، نمونه، بازه و محدودیت مقایسه را بیاور. برای شبیه‌سازی بگو نتیجه واقعی کسب‌وکار ثابت نشده. سهم خودت و بهبود بعدی را هم بنویس."
      }
    }
  ]
};
