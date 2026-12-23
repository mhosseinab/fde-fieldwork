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
            "en": "Billing passes 5/10 in a synthetic development run. Keep billing excluded, inspect identifiers and source freshness, add targeted regression cases, and rerun development checks. Freeze the selected configuration before evaluating it on an independent holdout. Once its failures guide changes, treat those cases as development evidence.",
            "fa": "در یک اجرای ساختگی توسعه، صورتحساب ۵ قبولی از ۱۰ مورد دارد. صورتحساب را بیرون از دامنه نگه دار، شناسه‌ها و تازه بودن منابع را بررسی کن، موارد هدفمند برای جلوگیری از برگشت خطا اضافه کن و آزمون‌های توسعه را دوباره اجرا کن. پیش از سنجیدن روی مجموعه مستقل دست‌نخورده، تنظیمات انتخاب‌شده را ثابت کن. وقتی خطاهای آن مجموعه مبنای تغییر می‌شوند، همان موارد را شواهد توسعه حساب کن."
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
    },
    {
      "id": "value",
      "title": {
        "en": "Value and funding decision",
        "fa": "ارزش پروژه و تصمیم بودجه"
      },
      "description": {
        "en": "Connect eligible work, actual use, net effort, and costs to a decision. Every example is a NEW SYNTHETIC SCENARIO matching the value lab, not a measured Northstar result or a replacement for its median baselines.",
        "fa": "کار واجد شرایط، استفادهٔ واقعی، زحمت خالص و هزینه را به یک تصمیم وصل کن. همهٔ مثال‌ها سناریوی فرضی جدید و مطابق آزمایشگاه ارزش‌اند؛ نه نتیجهٔ اندازه‌گیری‌شدهٔ Northstar و نه جایگزین میانه‌های پایهٔ آن."
      },
      "fields": [
        {
          "id": "population",
          "label": {
            "en": "Population and comparison",
            "fa": "جامعه و گزینهٔ مقایسه"
          },
          "hint": {
            "en": "Name the time window, eligible work, comparison workflow, and which inputs are observed versus assumed. Keep means and medians separate.",
            "fa": "بازه، کار واجد شرایط، روند مقایسه و دادهٔ مشاهده‌شده در برابر فرض را مشخص کن. میانگین و میانه را جدا نگه دار."
          },
          "example": {
            "en": "Synthetic assumptions: 600 tickets/week; 40% are eligible FAQ work, so 240/week. Compare the current manual workflow with assisted drafting for similar tickets. Mean manual effort is assumed to be 18 minutes; this is unrelated to Northstar’s 18-business-hour response median or 15-minute handling median.",
            "fa": "فرض آموزشی: هفته‌ای ۶۰۰ تیکت داریم؛ ۴۰درصد سؤال رایجِ واجد شرایط‌اند، یعنی ۲۴۰ مورد. برای تیکت‌های مشابه، روند دستی فعلی را با نوشتن پیش‌نویس به کمک ابزار مقایسه می‌کنیم. میانگین زحمت دستی را ۱۸ دقیقه فرض می‌کنیم؛ این عدد ارتباطی با میانهٔ ۱۸ ساعت کاری تا پاسخ یا میانهٔ ۱۵ دقیقه رسیدگی در Northstar ندارد."
          }
        },
        {
          "id": "use_effort",
          "label": {
            "en": "Actual use and net effort",
            "fa": "استفادهٔ واقعی و زحمت خالص"
          },
          "hint": {
            "en": "Define the use denominator. Include routine review, additional rework, failed or abandoned attempts, and comparable mean total effort without double counting.",
            "fa": "مخرج نرخ استفاده را روشن کن. بازبینی معمول، دوباره‌کاری اضافه، تلاش ناموفق یا نیمه‌کاره و میانگین قابل‌مقایسهٔ کل زحمت را بدون دوباره‌شماری حساب کن."
          },
          "example": {
            "en": "Synthetic assumptions: 60% of 240 eligible tickets use assistance, or 144/week. Assisted mean effort is 10 minutes including routine review; 10% need six extra minutes of rework. Net saving per assisted ticket is 18 − 10 − (0.10 × 6) = 7.4 minutes. No other abandoned-attempt effort is assumed; measure and add it if present.",
            "fa": "فرض آموزشی: ۶۰درصدِ ۲۴۰ تیکت واجد شرایط از ابزار استفاده می‌کنند، یعنی هفته‌ای ۱۴۴ مورد. میانگین زحمت با ابزار ۱۰ دقیقه و شامل بازبینی معمول است؛ ۱۰درصد موارد شش دقیقه دوباره‌کاری اضافه می‌خواهند. صرفه‌جویی خالص هر تیکت استفاده‌شده برابر است با ۱۸ − ۱۰ − (۰٫۱۰ × ۶) = ۷٫۴ دقیقه. فعلاً زحمت دیگری برای تلاش نیمه‌کاره فرض نشده؛ اگر وجود دارد، اندازه بگیر و اضافه کن."
          }
        },
        {
          "id": "capacity",
          "label": {
            "en": "Released capacity and its use",
            "fa": "ظرفیت آزادشده و کاربردش"
          },
          "hint": {
            "en": "Subtract ongoing internal effort and explain what useful work the released time could support. A time valuation is not a payroll reduction.",
            "fa": "زحمت داخلیِ ادامه‌دار را کم کن و بگو زمان آزادشده می‌تواند صرف چه کار مفیدی شود. ارزش‌گذاری زمان به معنی کاهش حقوق پرداختی نیست."
          },
          "example": {
            "en": "Synthetic calculation: 144 × 7.4 ÷ 60 = 17.76 hours/week before maintenance. Subtract two internal maintenance hours: 15.76 net hours. At an assumed €35/hour, capacity value is €551.60/week. Maya would test whether this capacity reduces backlog; unchanged staffing means this is not cash saved.",
            "fa": "حساب فرضی: ۱۴۴ × ۷٫۴ ÷ ۶۰ = ۱۷٫۷۶ ساعت در هفته قبل از نگهداری. با کم کردن دو ساعت نگهداری داخلی، ۱۵٫۷۶ ساعت خالص می‌ماند. با ارزش فرضی هر ساعت ۳۵ یورو، ارزش ظرفیت هفته‌ای ۵۵۱٫۶۰ یورو است. مایا باید بیازماید این ظرفیت کار عقب‌افتاده را کم می‌کند یا نه؛ با تعداد کارکنان ثابت، این عدد صرفه‌جویی نقدی نیست."
          }
        },
        {
          "id": "resource_cash",
          "label": {
            "en": "Resource value and cash change",
            "fa": "ارزش منابع و تغییر پول نقد"
          },
          "hint": {
            "en": "Show incremental cash costs and verified cash benefits separately from internal time value. Use the same period for all amounts.",
            "fa": "هزینهٔ نقدی اضافه و منفعت نقدی تأییدشده را از ارزش زمان داخلی جدا نشان بده. همهٔ مبلغ‌ها را برای یک بازه حساب کن."
          },
          "example": {
            "en": "Synthetic assumptions: additional software and hosting cost €70/week; cash benefits are €0 because payroll and other spending do not fall. Net weekly resource value is €551.60 − €70 = €481.60. Weekly cash change is €0 − €70 = −€70. The two measures answer different questions.",
            "fa": "فرض آموزشی: نرم‌افزار و میزبانیِ اضافه هفته‌ای ۷۰ یورو هزینه دارند؛ منفعت نقدی صفر است، چون حقوق و خرج‌های دیگر کم نمی‌شوند. ارزش خالص منابع در هفته برابر است با ۵۵۱٫۶۰ − ۷۰ = ۴۸۱٫۶۰ یورو. تغییر نقدی هفتگی برابر است با ۰ − ۷۰ = منفی ۷۰ یورو. این دو معیار به دو سؤال متفاوت جواب می‌دهند."
          }
        },
        {
          "id": "investment_range",
          "label": {
            "en": "Setup, sensitivity, and payback limits",
            "fa": "راه‌اندازی، حساسیت و محدودیت بازگشت هزینه"
          },
          "hint": {
            "en": "Include delivery and setup. Vary uncertain drivers and identify whether a payback is based on capacity valuation or actual cash; state steady-state assumptions.",
            "fa": "ساخت و راه‌اندازی را حساب کن. عامل‌های نامطمئن را تغییر بده و مشخص کن بازگشت هزینه بر ارزش ظرفیت استوار است یا پول واقعی؛ فرض‌های ادامهٔ روند را بنویس."
          },
          "example": {
            "en": "Synthetic setup: 80 internal hours × €35 + €500 cash = €3,300 resource cost. At a constant €481.60/week, capacity-based payback is about 6.85 weeks; cash payback is not established. Changing only use to 30% lowers net resource value to €170.80/week. The lab’s combined lower-use/more-rework preset (30% use, 20% rework) lowers it to €145.60/week. These steady-state assumptions need validation.",
            "fa": "راه‌اندازی ساختگی: ۸۰ ساعت داخلی × ۳۵ یورو + ۵۰۰ یورو نقدی = ۳٬۳۰۰ یورو هزینه منابع. با ۴۸۱٫۶۰ یورو ثابت در هفته، بازگشت بر مبنای ظرفیت حدود ۶٫۸۵ هفته است؛ بازگشت نقدی ثابت نشده. اگر فقط استفاده را به ۳۰٪ برسانیم، ارزش خالص منابع به ۱۷۰٫۸۰ یورو در هفته می‌رسد. فرض ترکیبی آزمایشگاه با ۳۰٪ استفاده و ۲۰٪ دوباره‌کاری، آن را به ۱۴۵٫۶۰ یورو می‌رساند. این فرض‌های وضعیت ثابت باید بررسی شوند."
          }
        },
        {
          "id": "decision",
          "label": {
            "en": "Owner, evidence, and funding decision",
            "fa": "مسئول، شواهد و تصمیم بودجه"
          },
          "hint": {
            "en": "Name the next decision, spending limit, review window, owner, required evidence, and unchanged quality gates. Compare a simpler alternative.",
            "fa": "تصمیم بعدی، سقف هزینه، بازهٔ بازبینی، مسئول، شواهد لازم و حدهای کیفیت را مشخص کن. گزینهٔ ساده‌تر را هم مقایسه کن."
          },
          "example": {
            "en": "Synthetic proposal: ask Omar to approve a two-agent FAQ pilot, a €640 cash cap (€500 setup + two weeks × €70), and 80 build hours plus four maintenance hours. Maya reviews after two pilot weeks using comparable mean effort, use, rework, quality, costs, and backlog evidence against manual FAQ lookup. The forecast does not itself authorize spending or expansion.",
            "fa": "پیشنهاد فرضی: از عمر تأیید آزمایش سؤال‌های رایج با دو کارشناس، سقف نقدی ۶۴۰ یورو (۵۰۰ راه‌اندازی + دو هفته × ۷۰)، و ۸۰ ساعت ساخت به‌علاوهٔ چهار ساعت نگهداری را بگیر. مایا بعد از دو هفتهٔ آزمایش، میانگین قابل‌مقایسهٔ زحمت، استفاده، دوباره‌کاری، کیفیت، هزینه و شواهد کار عقب‌افتاده را در برابر جست‌وجوی دستی بررسی کند. خودِ پیش‌بینی مجوز خرج یا گسترش نیست."
          }
        }
      ]
    },
    {
      "id": "adoption",
      "title": {
        "en": "Adoption and enablement plan",
        "fa": "برنامهٔ استفاده و آموزش عملی"
      },
      "description": {
        "en": "Choose a specific change that helps people complete the real task. Every example below is a separate synthetic practice scenario, not evidence that Northstar users behaved this way.",
        "fa": "یک تغییر مشخص انتخاب کن که به افراد در انجام کار واقعی کمک کند. همهٔ مثال‌های زیر سناریوی فرضی جدا برای تمرین‌اند؛ نه شاهدی بر اینکه کاربران Northstar واقعاً این رفتار را داشته‌اند."
      },
      "fields": [
        {
          "id": "owner",
          "label": {
            "en": "Accountable owner and support",
            "fa": "مسئول پاسخ‌گو و پشتیبانی"
          },
          "hint": {
            "en": "Assign the change decision, implementation, user support, and escalation. Confirm that each person accepts the responsibility.",
            "fa": "مسئول تصمیم تغییر، اجرا، پشتیبانی کاربر و ارجاع مشکل را مشخص کن. پذیرش مسئولیت هر نفر را تأیید کن."
          },
          "example": {
            "en": "Synthetic plan: Maya owns the intervention and pilot questions; the deployment engineer owns the interface change and technical diagnosis. Maya and Leon agree an urgent escalation route before use. A named backup must accept support coverage before either owner is absent.",
            "fa": "برنامهٔ فرضی: مایا مسئول تغییر و سؤال‌های کاربران آزمایش است؛ مهندس استقرار مسئول تغییر رابط و بررسی فنی. مایا و لئون قبل از استفاده، مسیر ارجاع فوری را توافق می‌کنند. قبل از غیبت هر مسئول، جانشین مشخص باید پوشش پشتیبانی را بپذیرد."
          }
        },
        {
          "id": "cohort",
          "label": {
            "en": "Users and relevant differences",
            "fa": "کاربران و تفاوت‌های مرتبط"
          },
          "hint": {
            "en": "Specify approved users, shifts, experience, language, and accessibility needs. A small pilot does not represent every group.",
            "fa": "کاربران مجاز، شیفت، تجربه، زبان و نیازهای دسترس‌پذیری را مشخص کن. آزمایش کوچک نمایندهٔ همهٔ گروه‌ها نیست."
          },
          "example": {
            "en": "Synthetic plan: keep the two approved trained agents; include one experienced skeptic and one newer user if that matches the approved cohort. Observe their actual shifts and preferred input methods. Before broader rollout, recruit feedback from uncovered shifts and relevant language or accessibility needs without silently expanding data access.",
            "fa": "برنامهٔ فرضی: همان دو کارشناس آموزش‌دیدهٔ مجاز بمانند؛ اگر با گروه تأییدشده سازگار است، یکی باتجربه و مردد و دیگری تازه‌کار باشد. شیفت واقعی و روش ورود اطلاعاتشان را ببین. قبل از انتشار گسترده، از شیفت‌های بررسی‌نشده و افراد با نیاز مرتبط زبانی یا دسترس‌پذیری بازخورد بگیر، بدون اینکه دسترسی داده بی‌سروصدا گسترش پیدا کند."
          }
        },
        {
          "id": "friction",
          "label": {
            "en": "Observed friction and hypothesis",
            "fa": "مشکل مشاهده‌شده و فرضیه"
          },
          "hint": {
            "en": "Describe what happened during the task and separate the observation from your explanation. Choose one intervention that tests the explanation.",
            "fa": "بگو هنگام کار چه اتفاقی افتاد و مشاهده را از توضیح خودت جدا کن. تغییری انتخاب کن که همان توضیح را بیازماید."
          },
          "example": {
            "en": "Synthetic observation: three of five sessions involved leaving the ticket to find the cited source. Hypothesis: source-checking friction discourages review. Test an inline source preview; do not treat five sessions as a population estimate or assume another training session will fix the interface.",
            "fa": "مشاهدهٔ فرضی: در سه جلسه از پنج جلسه، کاربر برای پیدا کردن منبع از صفحهٔ تیکت خارج شد. فرضیه: سختی بررسی منبع باعث کمتر شدن بازبینی می‌شود. پیش‌نمایش منبع در همان صفحه را بیازماییم؛ پنج جلسه را برآورد کل کاربران ندانیم و فرض نکنیم یک جلسهٔ آموزش دیگر رابط را درست می‌کند."
          }
        },
        {
          "id": "enablement",
          "label": {
            "en": "Training and teach-back",
            "fa": "آموزش و اجرای دوباره توسط کاربر"
          },
          "hint": {
            "en": "Teach a normal case, a correction, and an unsupported case. Have users demonstrate source checking, rejection, and the fallback without coaching.",
            "fa": "یک مورد عادی، یک مورد نیازمند اصلاح و یک مورد بی‌پشتوانه را آموزش بده. کاربر باید بدون راهنمایی، بررسی منبع، رد کردن و مسیر جایگزین را انجام بدهد."
          },
          "example": {
            "en": "Synthetic plan: Maya runs an eight-minute task demonstration, then each agent finds a source, corrects one draft, rejects an unsupported answer, and returns to manual work. Provide a short guide in the user’s working language and test their keyboard path. Attendance alone does not count as competence.",
            "fa": "برنامهٔ فرضی: مایا هشت دقیقه کار را نشان می‌دهد؛ بعد هر کارشناس منبعی را پیدا می‌کند، یک پیش‌نویس را اصلاح می‌کند، پاسخ بی‌پشتوانه را رد می‌کند و به کار دستی برمی‌گردد. راهنمای کوتاه به زبان کاری کاربر ارائه شود و مسیر صفحه‌کلیدش بررسی شود. صرف حضور در آموزش، توانایی انجام کار محسوب نمی‌شود."
          }
        },
        {
          "id": "measures",
          "label": {
            "en": "Measures and observation window",
            "fa": "معیارها و بازهٔ مشاهده"
          },
          "hint": {
            "en": "Track the same cohort and window through eligible, shown, reviewed, and used counts. Add quality, rejection reasons, and total effort.",
            "fa": "برای همان گروه و بازه، تعداد واجد شرایط، نمایش‌داده‌شده، بازبینی‌شده و استفاده‌شده را دنبال کن. کیفیت، دلیل رد شدن و کل زحمت را هم اضافه کن."
          },
          "example": {
            "en": "Synthetic starting batch: 200 eligible, 160 shown, 64 reviewed, 48 used; used/eligible is 24%, while used/reviewed is 75%. After the change, observe three working shifts and compare similar cases, rejection reasons, and effort. This short window can reveal friction, not establish a reliable quality rate.",
            "fa": "دستهٔ شروع فرضی: ۲۰۰ واجد شرایط، ۱۶۰ نمایش‌داده‌شده، ۶۴ بازبینی‌شده و ۴۸ استفاده‌شده؛ استفاده به واجد شرایط ۲۴درصد و استفاده به بازبینی ۷۵درصد است. بعد از تغییر، سه شیفت کاری را ببین و موارد مشابه، دلیل رد شدن و زحمت را مقایسه کن. این بازهٔ کوتاه می‌تواند مشکل روند را نشان بدهد، نه نرخ کیفیت قابل‌اتکا."
          }
        },
        {
          "id": "exit",
          "label": {
            "en": "Keep, revise, stop, or expand",
            "fa": "نگه داشتن، اصلاح، توقف یا گسترش"
          },
          "hint": {
            "en": "Define the review decision and evidence required. Preserve valid rejection, manual fallback, and existing release and stop conditions.",
            "fa": "تصمیم بازبینی و شاهد لازم را تعریف کن. رد کردن درست پیشنهاد، مسیر دستی و شرط‌های انتشار و توقف فعلی را نگه دار."
          },
          "example": {
            "en": "Synthetic decision rule: Maya and the operating owner review after three shifts. Keep or revise the preview based on observed task friction and quality; retain manual send. Expand only after competent use, support coverage, and the wider evidence gates are met. Pause the affected workflow for a confirmed access-boundary failure.",
            "fa": "قاعدهٔ فرضی تصمیم: مایا و مسئول عملیات بعد از سه شیفت بازبینی کنند. با توجه به مشکل مشاهده‌شده در کار و کیفیت، پیش‌نمایش را نگه دارند یا اصلاح کنند؛ ارسال دستی باقی بماند. گسترش فقط پس از اثبات توانایی استفاده، پوشش پشتیبانی و برآورده شدن شرط‌های گسترده‌تر شواهد انجام شود. نقض تأییدشدهٔ مرز دسترسی، روند مربوط را متوقف کند."
          }
        }
      ]
    },
    {
      "id": "decision",
      "title": {
        "en": "Evidence and delivery decision",
        "fa": "شواهد و تصمیم تحویل"
      },
      "description": {
        "en": "Reconcile competing reports, compare options, and choose configuration, an adapter, or a product change. All examples are synthetic; use this same record for the customer discovery challenge.",
        "fa": "گزارش‌های متفاوت را بررسی کن، گزینه‌ها را مقایسه کن و بین تنظیمات، مبدل یا تغییر محصول تصمیم بگیر. همهٔ مثال‌ها فرضی‌اند؛ برای چالش کشف مسئلهٔ مشتری هم از همین یادداشت استفاده کن."
      },
      "fields": [
        {
          "id": "evidence",
          "label": {
            "en": "Evidence, conflicts, and unknowns",
            "fa": "شواهد، اختلاف‌ها و مجهول‌ها"
          },
          "hint": {
            "en": "Record who said what, the population, denominator, time window, and source. Mark what is observed, assumed, inconsistent, or still missing.",
            "fa": "ثبت کن چه کسی چه گفته، دربارهٔ کدام گروه، با چه مخرجی، در چه بازه‌ای و از چه منبعی. مشاهده، فرض، ناسازگاری و اطلاعات جاافتاده را علامت بزن."
          },
          "example": {
            "en": "Synthetic evidence: a customer needs a supported label change, mapping for articleCode/validUntil, and clearer expiry warnings. Source meanings still need the policy owner’s confirmation. Notes from two other fictional deployments suggest similar warning needs; frequency and general demand are unverified.",
            "fa": "شاهد فرضی: مشتری تغییر یک برچسب پشتیبانی‌شده، تبدیل فیلدهای articleCode و validUntil و هشدار روشن‌تر انقضا را می‌خواهد. معنی فیلدهای منبع هنوز به تأیید مسئول سیاست نیاز دارد. یادداشت دو استقرار فرضی دیگر هم نیاز مشابه به هشدار را نشان می‌دهد؛ تعداد تکرار و نیاز عمومی تأیید نشده‌اند."
          }
        },
        {
          "id": "classification",
          "label": {
            "en": "Configuration, adapter, or product",
            "fa": "تنظیمات، مبدل یا محصول"
          },
          "hint": {
            "en": "Separate supported choices, source-specific translation, and genuinely missing shared capabilities. Do not hide a new policy decision inside configuration.",
            "fa": "گزینهٔ پشتیبانی‌شده، تبدیل مخصوص منبع و قابلیت مشترکِ واقعاً جاافتاده را جدا کن. تصمیم سیاستی تازه را داخل تنظیمات پنهان نکن."
          },
          "example": {
            "en": "Synthetic classification: approved label → existing configuration; legacy field mapping → bounded adapter; common expiry warning → product candidate. The existing core still enforces agreed freshness rules. A missing expiry must follow an explicit rule, never silently mean unlimited validity.",
            "fa": "دسته‌بندی فرضی: برچسب تأییدشده ← تنظیمات فعلی؛ تبدیل فیلد قدیمی ← مبدل محدود؛ هشدار مشترک انقضا ← نامزد تغییر محصول. هستهٔ فعلی همچنان قانون توافق‌شدهٔ تازگی را اجرا می‌کند. نبودن تاریخ انقضا باید قانون روشن داشته باشد و نباید بی‌سروصدا اعتبار نامحدود معنی بدهد."
          }
        },
        {
          "id": "options",
          "label": {
            "en": "Options, trade-offs, and choice",
            "fa": "گزینه‌ها، بده‌بستان‌ها و انتخاب"
          },
          "hint": {
            "en": "Compare at least two credible options, including the current workflow. State cost, dependencies, reversibility, and why the evidence favors one.",
            "fa": "حداقل دو گزینهٔ منطقی، از جمله روند فعلی، را مقایسه کن. هزینه، وابستگی، امکان برگشت و دلیل انتخاب بر پایهٔ شواهد را بنویس."
          },
          "example": {
            "en": "Synthetic choice: a tested adapter can preserve the narrow pilot; waiting for a shared connector avoids local maintenance but has no committed date. A full application fork adds upgrade work. Choose the adapter only if semantics, tests, and support are ready; otherwise keep the approved manual workflow while resolving the gap.",
            "fa": "انتخاب فرضی: مبدل تست‌شده می‌تواند آزمایش محدود را جلو ببرد؛ صبر برای اتصال‌دهندهٔ مشترک نگهداری محلی را کم می‌کند، ولی تاریخ متعهدشده‌ای ندارد. نسخهٔ جدا از کل برنامه، کار ارتقا را بیشتر می‌کند. مبدل را فقط وقتی انتخاب کن که معنی داده، تست‌ها و پشتیبانی آماده‌اند؛ وگرنه تا رفع کمبود، روند دستی تأییدشده را نگه دار."
          }
        },
        {
          "id": "acceptance",
          "label": {
            "en": "Acceptance evidence and boundaries",
            "fa": "شاهد پذیرش و مرزها"
          },
          "hint": {
            "en": "Define a small example that would establish correctness for the chosen scope, plus failure cases and unchanged controls. List the next observation when evidence is missing.",
            "fa": "یک مثال کوچک برای اثبات درستی در دامنهٔ انتخابی، موارد خطا و کنترل‌های باقی‌مانده را تعریف کن. اگر شاهد کم است، مشاهدهٔ بعدی را مشخص کن."
          },
          "example": {
            "en": "Synthetic acceptance: the policy owner confirms field meanings; adapter fixtures cover valid, expired, missing-expiry, and malformed records against the existing contract. Human review, access controls, and manual send stay in place. Observe source-checking tasks before claiming the warning improves user outcomes.",
            "fa": "پذیرش فرضی: مسئول سیاست معنی فیلدها را تأیید کند؛ داده‌های تست مبدل، رکورد معتبر، منقضی، بدون تاریخ انقضا و بدقالب را طبق قرارداد فعلی پوشش بدهند. بازبینی انسان، کنترل دسترسی و ارسال دستی باقی بمانند. قبل از ادعای بهتر شدن نتیجه برای کاربر، کار بررسی منبع را مشاهده کن."
          }
        },
        {
          "id": "owners",
          "label": {
            "en": "Owners and customer commitment",
            "fa": "مسئول‌ها و تعهد به مشتری"
          },
          "hint": {
            "en": "Name who decides, implements, supports, and approves policy. State what is actually committed versus merely proposed to the product team.",
            "fa": "مسئول تصمیم، اجرا، پشتیبانی و تأیید سیاست را مشخص کن. تعهد واقعی را از پیشنهاد به تیم محصول جدا بنویس."
          },
          "example": {
            "en": "Synthetic ownership: Maya agrees the workflow; the policy/source owner confirms meaning; the deployment engineer implements and supports the adapter. Product and Engineering decide the shared warning. Commit only the agreed adapter scope after approval; do not promise a product roadmap date. Share only permitted, sanitized examples.",
            "fa": "مسئولیت فرضی: مایا روند را توافق می‌کند؛ مسئول سیاست یا منبع، معنی را تأیید می‌کند؛ مهندس استقرار مبدل را می‌سازد و پشتیبانی می‌کند. تصمیم هشدار مشترک با محصول و مهندسی است. فقط دامنهٔ توافق‌شدهٔ مبدل را پس از تأیید تعهد کن؛ تاریخ برنامهٔ محصول را وعده نده. فقط مثال‌های مجاز و بدون اطلاعات حساس را به اشتراک بگذار."
          }
        },
        {
          "id": "review",
          "label": {
            "en": "Review, reversal, and retirement",
            "fa": "بازبینی، برگشت و کنار گذاشتن"
          },
          "hint": {
            "en": "Choose a review date or event, evidence that changes the decision, and who accepts ongoing ownership. Temporary code needs a concrete replacement condition.",
            "fa": "تاریخ یا رویداد بازبینی، شاهدی که تصمیم را عوض می‌کند و فرد پذیرندهٔ مسئولیت بعدی را مشخص کن. کد موقت به شرط مشخص برای جایگزینی نیاز دارد."
          },
          "example": {
            "en": "Synthetic review: revisit after the pilot and whenever the source version changes. Revert to the approved manual workflow if translation cannot satisfy the contract. Retire the adapter only when a supported replacement passes the same tests and its owner accepts migration; until then, the current owner remains accountable.",
            "fa": "بازبینی فرضی: بعد از آزمایش و هر بار که نسخهٔ منبع تغییر کرد، تصمیم را دوباره بررسی کن. اگر تبدیل قرارداد را رعایت نمی‌کند، به روند دستی تأییدشده برگرد. مبدل فقط وقتی کنار گذاشته شود که جایگزین پشتیبانی‌شده همان تست‌ها را بگذراند و مسئولش مهاجرت را بپذیرد؛ تا آن زمان مسئول فعلی پاسخ‌گو می‌ماند."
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
    },
    {
      "term": "Capacity value",
      "meaning": {
        "en": "A planning valuation of released time that can be used for other work. Its hourly rate and useful redeployment are assumptions to test; unchanged payroll means it is not automatically cash saved.",
        "fa": "ارزشی برای برنامه‌ریزیِ زمان آزادشده که می‌تواند صرف کار دیگری شود. نرخ ساعتی و استفادهٔ مفید از زمان، فرض‌هایی برای بررسی‌اند؛ با حقوق ثابت، این عدد خودبه‌خود صرفه‌جویی نقدی نیست."
      }
    },
    {
      "term": "Incremental cash flow",
      "meaning": {
        "en": "Cash benefits minus additional cash spending caused by the change over a stated period. Internal hours freed without a spending change do not count as cash inflow.",
        "fa": "منفعت نقدی منهای خرج نقدی اضافه‌ای که تغییر در یک بازهٔ مشخص ایجاد می‌کند. ساعت داخلیِ آزادشده بدون تغییر خرج، ورودی پول نقد محسوب نمی‌شود."
      }
    },
    {
      "term": "Sensitivity analysis",
      "meaning": {
        "en": "Changing uncertain assumptions to see whether a recommendation still holds. Low and expected scenarios are not statistical confidence intervals.",
        "fa": "تغییر دادن فرض‌های نامطمئن برای دیدن اینکه پیشنهاد هنوز برقرار می‌ماند یا نه. سناریوی محافظه‌کارانه و مورد انتظار، فاصلهٔ اطمینان آماری نیستند."
      }
    },
    {
      "term": "Teach-back",
      "meaning": {
        "en": "Asking a learner to explain and demonstrate the real task without coaching, including limits, correction, and fallback. Attendance alone does not establish competence.",
        "fa": "از یادگیرنده بخواهی کار واقعی را بدون راهنمایی توضیح بدهد و انجام دهد؛ همراه محدودیت، اصلاح و مسیر جایگزین. حضور در آموزش به‌تنهایی توانایی را ثابت نمی‌کند."
      }
    },
    {
      "term": "Adapter",
      "meaning": {
        "en": "A bounded component that translates an external system’s data or calls into an agreed internal contract. It needs tests, version handling, and an owner; it should not silently invent policy.",
        "fa": "بخش محدودی که داده یا فراخوانی یک سیستم بیرونی را به قرارداد داخلی توافق‌شده تبدیل می‌کند. تست، رسیدگی به نسخه‌ها و مسئول می‌خواهد؛ نباید بی‌سروصدا سیاست تازه بسازد."
      }
    },
    {
      "term": "Sunk cost",
      "meaning": {
        "en": "A past cost that cannot be recovered. A future continue-or-stop decision should compare future incremental costs and benefits, rather than justify more spending solely by what was already spent.",
        "fa": "هزینه‌ای از گذشته که قابل‌بازگشت نیست. تصمیم آینده برای ادامه یا توقف باید هزینه و منفعت اضافهٔ آینده را مقایسه کند، نه اینکه فقط به خاطر خرج قبلی، خرج بیشتر را توجیه کند."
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
      },
      "challenge": {
        "prompt": {
          "en": "Fictional later information: Maya says some FAQ tickets remain unassigned until the next shift. Nobody has measured that waiting time separately from drafting. Staffing and shift times cannot change during the two-week pilot. Omar still asks you to commit to the six-business-hour response target. Explain what you would ask, keep, change and defer, and whose decision you need.",
          "fa": "اطلاعات ساختگیِ مرحله بعد: مایا می‌گوید بعضی تیکت‌های FAQ تا شیفت بعد بدون مسئول می‌مانند. کسی این انتظار را جدا از زمان تهیه پاسخ اندازه نگرفته. تعداد نیرو و ساعت شیفت‌ها در پایلوت دوهفته‌ای قابل تغییر نیست. عمر هنوز می‌خواهد رسیدن به هدف پاسخ در شش ساعت کاری را تعهد کنی. بگو چه می‌پرسی، چه چیزهایی را نگه می‌داری، چه چیزی را عوض می‌کنی یا عقب می‌اندازی و تصمیم چه کسی را لازم داری."
        },
        "comparison": {
          "en": "Ask for arrival, assignment, first-action and useful-response timestamps on comparable eligible tickets. Confirm the business calendar and whether assignment can change within existing shifts. Maya’s report suggests a queueing issue; it does not establish its size. Keep the two-agent boundary, approved FAQ sources, manual sending and separate handling-time measure. Change the first experiment to instrument waiting and ownership, and compare the current workflow with a clear assignment process that fits existing staffing. Test drafting only where active work is a material bottleneck. Defer a guaranteed six-hour outcome and wider rollout; the staffing constraint may prevent that target even with excellent drafts. Maya owns the assignment-process decision; Omar decides whether to revise the target or accept a discovery milestone first. Record that decision and the evidence needed to revisit it.",
          "fa": "برای تیکت‌های واجد شرایط قابل مقایسه، زمان ورود، تعیین مسئول، اولین اقدام و پاسخ مفید را بخواه. تقویم کاری و امکان تغییر روش تعیین مسئول در همان شیفت‌ها را روشن کن. گفته مایا احتمال مشکل صف را مطرح می‌کند؛ اندازه آن را ثابت نمی‌کند. محدودیت دو کارشناس، منابع FAQ مجاز، ارسال دستی و اندازه‌گیری جداگانه رسیدگی فعال را نگه دار. آزمایش اول را به ثبت زمان انتظار و مسئولیت و مقایسه روند فعلی با روشی روشن برای تعیین مسئول در چارچوب همین نیروها تغییر بده. تهیه پیش‌نویس را فقط جایی امتحان کن که کار فعال گلوگاه مهمی است. تضمین نتیجه شش‌ساعته و گسترش انتشار را عقب بینداز؛ محدودیت شیفت ممکن است حتی با پیش‌نویس عالی مانع آن هدف شود. تصمیم روش تعیین مسئول با مایاست؛ عمر تصمیم می‌گیرد هدف را عوض کند یا فعلاً خروجی مرحله کشف مسئله را بپذیرد. تصمیم و مدرک لازم برای بازبینی آن را ثبت کن."
        }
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
      },
      "challenge": {
        "prompt": {
          "en": "Fictional later information: the owner says some families share class credits and sometimes receive verbal extensions to expiry dates. Neither rule is written consistently in the spreadsheet. The owner now wants every member to see an exact remaining balance next Monday. How does this change the first release? State what you would ask, retain, change and defer, with a named decision owner.",
          "fa": "اطلاعات ساختگیِ مرحله بعد: صاحب استودیو می‌گوید بعضی خانواده‌ها اعتبار جلسه را مشترک استفاده می‌کنند و گاهی تاریخ انقضا را شفاهی تمدید می‌کند. هیچ‌کدام از این قواعد به‌طور یکسان در صفحه‌گسترده ثبت نشده. حالا می‌خواهد از دوشنبه آینده همه اعضا مانده دقیق اعتبارشان را ببینند. این موضوع نسخه اول را چطور عوض می‌کند؟ بگو چه می‌پرسی، چه چیزی را نگه می‌داری، تغییر می‌دهی یا عقب می‌اندازی و مسئول تصمیم کیست."
        },
        "comparison": {
          "en": "Ask who can share a credit pool, how attendance consumes credits, who authorizes extensions and which record settles a disagreement. Request a few owner-approved examples, including cash purchases and shared balances. Keep the permissioned ledger and simple reconciliation workflow; AI does not resolve an undefined entitlement rule. Change the initial release to an internal review screen that preserves transactions, marks uncertain opening balances and records the owner’s corrections with reasons. Show members only balances the owner has reconciled under an agreed rule, with an appropriate access boundary; do not silently guess shared-family permissions. Defer an exact balance for every member, automated charging and claimed time savings. The studio owner approves the rules and release population. Agree either a limited confirmed-member pilot next Monday or a reconciliation milestone, then measure admin effort instead of treating the five-hour estimate as a baseline.",
          "fa": "بپرس چه کسانی می‌توانند از یک اعتبار مشترک استفاده کنند، حضور در کلاس چطور از اعتبار کم می‌کند، چه کسی تمدید را تأیید می‌کند و موقع اختلاف کدام مدرک ملاک است. چند مثال مورد تأیید صاحب بخواه، از جمله خرید نقدی و مانده مشترک. دفتر با دسترسی مشخص و روند ساده تطبیق را نگه دار؛ AI قاعده تعریف‌نشده حق استفاده را حل نمی‌کند. نسخه اول را به صفحه بررسی داخلی تغییر بده که تراکنش‌ها را حفظ کند، مانده اولیه نامطمئن را علامت بزند و اصلاح صاحب را با دلیل ثبت کند. فقط مانده اعضایی را نمایش بده که صاحب طبق قاعده توافق‌شده تطبیق داده، با مرز دسترسی مناسب؛ مجوز دیدن حساب مشترک خانواده را بی‌سروصدا حدس نزن. نمایش مانده دقیق برای همه، برداشت خودکار پول و ادعای صرفه‌جویی را عقب بینداز. قواعد و جمعیت نسخه اول را صاحب استودیو تأیید می‌کند. برای دوشنبه، پایلوت محدود اعضای تأییدشده یا مرحله مشخصی از تطبیق را توافق کن؛ بعد زمان کار اداری را اندازه بگیر و تخمین پنج‌ساعته را وضعیت پایه اندازه‌گیری‌شده حساب نکن."
        }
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
      },
      "challenge": {
        "prompt": {
          "en": "Fictional later information: the carrier confirms that its CSV can arrive up to 24 hours after a scan was recorded. An operations manager now wants the tool to message customers that a parcel is lost as soon as the existing 48-hour missing-scan rule fires. Explain what this new freshness constraint changes, what remains useful, and who must decide the next step.",
          "fa": "اطلاعات ساختگیِ مرحله بعد: شرکت حمل تأیید می‌کند که فایل CSV ممکن است تا ۲۴ ساعت بعد از ثبت اسکن برسد. حالا مدیر عملیات می‌خواهد به‌محض فعال‌شدن قاعده فعلیِ نبود اسکن در ۴۸ ساعت، ابزار به مشتری پیام بدهد که مرسوله گم شده. توضیح بده این محدودیت تازه‌بودن داده چه چیزی را تغییر می‌دهد، چه چیزی هنوز مفید است و تصمیم قدم بعد با چه کسی باید باشد."
        },
        "comparison": {
          "en": "Ask whether the timestamps describe the scan, export or ingestion, whether the 24-hour delay is a limit or an estimate, and how operations confirms actual loss today. Keep identifier normalization, source provenance and the internal aged-exception queue. Change the display to separate parcel-event age from source freshness; show late or unavailable feeds explicitly and reconcile new arrivals before treating an exception as unresolved. A 48-hour missing scan remains a reason to investigate, not proof of loss. Defer automatic lost-parcel messages and any claim that the tool reduces confirmed losses. The operations owner must approve the investigation and customer-notification rules; the carrier data owner must clarify freshness expectations. Offer an internal review pilot with manually confirmed outcomes, then report false alerts and confirmed exceptions with denominators. Faster notifications require better evidence or a different feed, not simply a faster model.",
          "fa": "بپرس زمان‌ها مربوط به خود اسکن‌اند، خروجی‌گرفتن یا ورود داده؛ تأخیر ۲۴ساعته سقف مشخص است یا تخمین؛ و عملیات امروز گم‌شدن واقعی را چطور تأیید می‌کند. یکسان‌سازی شناسه، منشأ داده و صف داخلی موارد قدیمی را نگه دار. نمایش را طوری عوض کن که عمر رویداد مرسوله از تازگی منبع جدا باشد؛ تأخیر یا قطع منبع روشن دیده شود و داده تازه پیش از حل‌نشده تلقی‌کردن مورد تطبیق داده شود. نبود اسکن در ۴۸ ساعت همچنان دلیل بررسی است، نه اثبات گم‌شدن. پیام خودکار گم‌شدن و هر ادعای کاهش مرسوله واقعاً گمشده را عقب بینداز. مسئول عملیات باید قواعد بررسی و اطلاع‌رسانی به مشتری را تأیید کند و مسئول داده شرکت حمل انتظار تازگی را روشن کند. پایلوت بررسی داخلی با نتایج تأییدشده دستی پیشنهاد بده، سپس هشدارهای اشتباه و موارد تأییدشده را همراه مخرج گزارش کن. اطلاع‌رسانی سریع‌تر، مدرک بهتر یا منبع متفاوت می‌خواهد؛ صرفاً مدل سریع‌تر کافی نیست."
        }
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
  ],
  "discoveryChallenge": {
    "title": {
      "en": "When stakeholders report different numbers",
      "fa": "وقتی ذی‌نفعان عددهای متفاوت می‌گویند"
    },
    "prompt": {
      "en": "SEPARATE FICTIONAL LATER-PILOT SNAPSHOT: the reports below are invented for this exercise. They do not update Northstar’s existing baselines, access approvals, or initial scope. In the decision notebook, reconcile what the reports could mean. Identify denominators, cohorts, shift boundaries, time windows, missing baseline evidence, and the next observation. Decide what can be said now and what must remain unknown; do not invent a benefit to make the reports agree.",
      "fa": "تصویر فرضیِ جدا از مرحله‌ای بعدیِ آزمایش: گزارش‌های زیر فقط برای این تمرین ساخته شده‌اند. آن‌ها خط مبنا، تأیید دسترسی یا دامنهٔ اولیهٔ Northstar را تغییر نمی‌دهند. در دفتر تصمیم، بررسی کن گزارش‌ها ممکن است چه معنی بدهند. مخرج‌ها، گروه‌ها، مرز شیفت، بازهٔ زمانی، شواهد پایهٔ جاافتاده و مشاهدهٔ بعدی را مشخص کن. بگو الان چه چیزی می‌شود گفت و چه چیزی باید نامعلوم بماند؛ برای سازگار کردن گزارش‌ها، منفعتی از خودت نساز."
    },
    "claims": [
      {
        "source": {
          "en": "Maya, support lead — weekly export",
          "fa": "مایا، مسئول پشتیبانی — خروجی هفتگی"
        },
        "claim": {
          "en": "For the two trained pilot agents, Monday through Friday: 120 eligible FAQ tickets, 100 drafts shown, 50 reviewed, and 30 used. I report 25% use among eligible tickets. The export should contain unique ticket IDs, but I have not checked duplicates or the exact cutoff times yet.",
          "fa": "برای دو کارشناس آموزش‌دیدهٔ آزمایش، از دوشنبه تا جمعه: ۱۲۰ تیکت سؤال رایجِ واجد شرایط، ۱۰۰ پیش‌نویس نمایش‌داده‌شده، ۵۰ بازبینی‌شده و ۳۰ استفاده‌شده. استفاده از میان موارد واجد شرایط را ۲۵درصد گزارش می‌کنم. خروجی باید شناسهٔ یکتای تیکت داشته باشد، ولی هنوز تکراری‌ها یا ساعت دقیق شروع و پایان را بررسی نکرده‌ام."
        }
      },
      {
        "source": {
          "en": "Omar, sponsor — dashboard card",
          "fa": "عمر، حامی پروژه — کارت داشبورد"
        },
        "claim": {
          "en": "The card says 60% adoption: 30 used out of 50 reviewed, also labeled Monday–Friday. That sounds much better than 25%. Can we tell the wider team that adoption is 60% and expand next week? I have not checked whether its filters match Maya’s export.",
          "fa": "کارت می‌گوید استفاده ۶۰درصد است: ۳۰ مورد استفاده‌شده از ۵۰ بازبینی‌شده، با برچسب دوشنبه تا جمعه. این خیلی بهتر از ۲۵درصد به نظر می‌رسد. می‌توانیم به تیم بزرگ‌تر بگوییم استفاده ۶۰درصد است و هفتهٔ بعد گسترش بدهیم؟ بررسی نکرده‌ام که فیلترهایش با خروجی مایا یکی باشند."
        }
      },
      {
        "source": {
          "en": "A pilot agent — Thursday late-shift notes",
          "fa": "یک کارشناس آزمایش — یادداشت شیفت پایانی پنج‌شنبه"
        },
        "claim": {
          "en": "In my late shift I counted 20 eligible FAQ tickets, saw only five drafts, and used two. I did not count how many I reviewed. I also timed six easy tickets: mean active effort was 10 minutes, but I did not record which used a draft or comparable before-pilot times. It felt faster, even though drafts rarely appeared.",
          "fa": "در شیفت پایانی من ۲۰ تیکت سؤال رایجِ واجد شرایط بود، فقط پنج پیش‌نویس دیدم و از دو مورد استفاده کردم. تعداد بازبینی‌ها را نشمردم. زمان شش تیکت آسان را هم گرفتم: میانگین کار فعال ۱۰ دقیقه بود، ولی ثبت نکردم کدام از پیش‌نویس استفاده کرده یا زمان قابل‌مقایسهٔ قبل از آزمایش چقدر بوده. حس می‌کردم سریع‌تر شده، با اینکه پیش‌نویس‌ها کم ظاهر می‌شدند."
        }
      }
    ],
    "workedAnswer": {
      "en": "First reconcile definitions and records. If Maya’s and Omar’s records cover the same unique tickets, agents, eligibility rule, timezone, and cutoff window, both percentages are arithmetically correct: 30/120 = 25% of eligible tickets used a draft, while 30/50 = 60% of reviewed drafts were used. They answer different questions. Maya’s remaining funnel is 100/120 ≈ 83.3% shown and 50/100 = 50% reviewed among shown. Confirm what ‘used’ means and join by ticket IDs before treating these as validated rates. The late shift reports 2/20 = 10% use and 5/20 = 25% shown; its reviewed denominator is missing. Its 20 tickets may be a subset of the weekly 120, so do not add them. Check the actual shift times, agent, ticket categories, approvals, and missing-event or duplicate handling before interpreting the difference. Six easy tickets averaging 10 minutes provide no comparable before-pilot mean, assistance split, or representative mix. Do not compare that mean with Northstar’s 15-minute median or claim a time reduction. Maya owns the next observation with the deployment engineer: reconcile one export and the dashboard filters, then observe comparable approved shifts and trace why eligible tickets do not receive drafts. Record source availability, permission checks, latency, eligibility decisions, review, final use, rejection reasons, and full active effort using the same definitions. Review quality with the policy owner. Keep the approved pilot and manual send while resolving the evidence gaps; neither percentage alone supports expansion or a benefit claim.",
      "fa": "اول تعریف‌ها و رکوردها را تطبیق بده. اگر گزارش مایا و عمر همان تیکت‌های یکتا، کارشناسان، قانون واجد شرایط بودن، منطقهٔ زمانی و ساعت شروع و پایان را پوشش بدهند، هر دو درصد از نظر حساب درست‌اند: ۳۰/۱۲۰ = ۲۵درصدِ تیکت‌های واجد شرایط از پیش‌نویس استفاده کرده‌اند، ولی ۳۰/۵۰ = ۶۰درصدِ پیش‌نویس‌های بازبینی‌شده استفاده شده‌اند. این‌ها به دو سؤال مختلف جواب می‌دهند. بقیهٔ قیف مایا هم برابر است با ۱۰۰/۱۲۰ ≈ ۸۳٫۳درصد نمایش و ۵۰/۱۰۰ = ۵۰درصد بازبینی از میان نمایش‌داده‌شده‌ها. قبل از معتبر دانستن نرخ‌ها، معنی «استفاده‌شده» را تأیید و رکوردها را با شناسهٔ تیکت تطبیق بده. شیفت پایانی ۲/۲۰ = ۱۰درصد استفاده و ۵/۲۰ = ۲۵درصد نمایش گزارش می‌کند؛ مخرج بازبینی معلوم نیست. آن ۲۰ تیکت ممکن است زیرمجموعهٔ ۱۲۰ تیکت هفتگی باشند، پس آن‌ها را جمع نکن. قبل از تفسیر تفاوت، ساعت واقعی شیفت، کارشناس، دستهٔ تیکت، مجوزها و نحوهٔ رسیدگی به رویداد گمشده یا تکراری را بررسی کن. شش تیکت آسان با میانگین ۱۰ دقیقه، میانگین پایهٔ قابل‌مقایسه، تفکیک استفاده از ابزار یا ترکیب نمایندهٔ تیکت‌ها را ندارند. این میانگین را با میانهٔ ۱۵دقیقه‌ای Northstar مقایسه نکن و کاهش زمان ادعا نکن. مشاهدهٔ بعدی با مسئولیت مایا و کمک مهندس استقرار انجام شود: یک خروجی و فیلترهای داشبورد را تطبیق بدهند، بعد شیفت‌های مجاز و قابل‌مقایسه را ببینند و علت نرسیدن پیش‌نویس به تیکت واجد شرایط را دنبال کنند. موجود بودن منبع، بررسی مجوز، تأخیر، تصمیم واجد شرایط بودن، بازبینی، استفادهٔ نهایی، دلیل رد شدن و کل زمان کار فعال با تعریف یکسان ثبت شوند. کیفیت را با مسئول سیاست بررسی کنند. تا رفع کمبود شواهد، آزمایش مجاز و ارسال دستی باقی بماند؛ هیچ‌کدام از درصدها به‌تنهایی گسترش یا ادعای منفعت را توجیه نمی‌کند."
    }
  }
};
