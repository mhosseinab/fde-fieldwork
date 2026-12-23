window.FDE_COURSE = {
  "version": "1.1",
  "reviewed": "2026-12-23",
  "optionOrderVersion": 1,
  "modules": [
    {
      "id": "m1",
      "title": {
        "en": "Think like a field engineer",
        "fa": "مثل یک مهندس در میدان فکر کن"
      },
      "subtitle": {
        "en": "Own the customer outcome, from the first question to everyday use.",
        "fa": "از سؤال اول تا استفادهٔ روزمره، مسئول نتیجه باش."
      },
      "icon": "compass",
      "lessons": [
        {
          "id": "m1-l1",
          "title": {
            "en": "Your unit of work is an outcome",
            "fa": "واحد کار تو یک نتیجه است"
          },
          "minutes": 12,
          "objective": {
            "en": "Separate a shipped feature from a customer problem that is actually solved.",
            "fa": "فرق بین تحویل یک قابلیت و حل واقعی مشکل مشتری را تشخیص بده."
          },
          "sections": [
            {
              "title": {
                "en": "Start with changed work",
                "fa": "از تغییر در کار شروع کن"
              },
              "body": {
                "en": "An FDE combines engineering with direct work alongside a customer. The job starts before a ticket is well defined and continues after the first deployment. You still write, test, and operate software. What changes is the unit of ownership: a useful change in how someone does their job. A working endpoint is evidence of implementation; it is not evidence that the customer is better off.",
                "fa": "یک FDE مهندسی را با کار مستقیم کنار مشتری ترکیب می‌کند. کارش قبل از روشن شدن تسک شروع می‌شود و بعد از اولین انتشار هم ادامه دارد. همچنان کد می‌نویسی، تست می‌کنی و سیستم را نگه می‌داری. چیزی که عوض می‌شود محدودهٔ مسئولیت توست: یک تغییر مفید در کار روزمرهٔ کسی. کار کردن یک endpoint نشان می‌دهد پیاده‌سازی انجام شده؛ هنوز نشان نمی‌دهد وضعیت مشتری بهتر شده."
              }
            },
            {
              "title": {
                "en": "Keep three kinds of evidence",
                "fa": "سه نوع شاهد جمع کن"
              },
              "body": {
                "en": "Track delivery, behavior, and outcome separately. Delivery means the assistant is available. Behavior means agents use it on eligible tickets. Outcome means useful responses arrive sooner without a worse correction rate. A low usage rate may indicate a workflow problem, even when model accuracy looks good. Ask what changed for the user, what evidence supports it, and what else could explain the change.",
                "fa": "تحویل، رفتار و نتیجه را جدا اندازه بگیر. تحویل یعنی دستیار در دسترس است. رفتار یعنی کارشناس‌ها برای تیکت‌های مناسب از آن استفاده می‌کنند. نتیجه یعنی پاسخ مفید زودتر می‌رسد، بدون اینکه نیاز به اصلاح بیشتر شود. استفادهٔ کم ممکن است از مشکل در روند کار بیاید، حتی اگر دقت مدل خوب باشد. بپرس چه چیزی برای کاربر عوض شده، چه شاهدی داریم و چه عامل دیگری می‌تواند این تغییر را توضیح دهد."
              }
            },
            {
              "title": {
                "en": "Set a useful boundary",
                "fa": "مرز مسئولیت را روشن کن"
              },
              "body": {
                "en": "Ownership does not mean doing every job yourself. You coordinate the people who own access, policy, operations, and business decisions. Make the boundary explicit: you can build a billing lookup, but the finance owner defines billing policy. In this course, Northstar is a fictional B2B software company. Its 12 support agents and 600 weekly tickets are practice assumptions, not market research.",
                "fa": "مسئول بودن به این معنی نیست که همهٔ کارها را خودت انجام بدهی. باید با مسئول‌های دسترسی، سیاست‌ها، عملیات و تصمیم‌های کسب‌وکار هماهنگ شوی. مرز را روشن کن: تو می‌توانی ابزار دیدن اطلاعات صورتحساب بسازی، اما سیاست مالی را مسئول مالی تعیین می‌کند. Northstar در این دوره یک شرکت نرم‌افزاری فرضی است. ۱۲ کارشناس و ۶۰۰ تیکت هفتگی آن، فرض تمرین هستند و آمار بازار نیستند."
              }
            }
          ],
          "example": {
            "title": {
              "en": "Northstar: the chatbot request",
              "fa": "Northstar: درخواست چت‌بات"
            },
            "body": {
              "en": "The COO asks for a chatbot. You learn that the median first useful response takes 18 business hours. An automatic “we received your message” would make a response-time chart look better without helping customers. Define useful response first; then investigate the delay.",
              "fa": "مدیر عملیات چت‌بات می‌خواهد. می‌فهمی میانهٔ زمان اولین پاسخ مفید ۱۸ ساعت کاری است. پیام خودکار «پیامتان را گرفتیم» نمودار زمان پاسخ را بهتر می‌کند، اما مشکل مشتری را حل نمی‌کند. اول پاسخ مفید را تعریف کن؛ بعد دنبال علت تأخیر برو."
            }
          },
          "takeaway": {
            "en": "A deployment is a milestone. A measurable improvement in the customer’s work is the goal.",
            "fa": "انتشار یک نقطهٔ عطف است. هدف، بهتر شدن قابل‌اندازه‌گیری کار مشتری است."
          },
          "exercise": {
            "prompt": {
              "en": "The prototype answers accurately, but only 2 of 12 agents use it. What should you do next?",
              "fa": "نمونهٔ اولیه دقیق جواب می‌دهد، اما فقط ۲ نفر از ۱۲ کارشناس از آن استفاده می‌کنند. قدم بعدی چیست؟"
            },
            "options": [
              {
                "text": {
                  "en": "Observe a few real support sessions and find where the tool fits or creates extra work.",
                  "fa": "چند نوبت کار واقعی پشتیبانی را ببین و پیدا کن ابزار کجا کمک می‌کند یا کار اضافه می‌سازد."
                },
                "correct": true,
                "feedback": {
                  "en": "Yes. Accuracy and adoption are different questions. Observe the workflow before assuming the model or the users are the problem.",
                  "fa": "درست است. دقت و استفاده دو سؤال جدا هستند. قبل از اینکه مشکل را از مدل یا کاربران بدانی، روند واقعی کار را ببین."
                }
              },
              {
                "text": {
                  "en": "Upgrade the model so agents trust it more.",
                  "fa": "مدل را قوی‌تر کن تا کارشناس‌ها بیشتر اعتماد کنند."
                },
                "correct": false,
                "feedback": {
                  "en": "A stronger model might help an identified quality issue. You have no evidence that quality explains low usage, so this could add cost without changing behavior.",
                  "fa": "اگر مشکل کیفیت مشخصی پیدا کرده باشی، مدل بهتر شاید کمک کند. فعلاً شاهدی نداری که استفادهٔ کم از کیفیت باشد؛ ممکن است فقط هزینه را بالا ببری."
                }
              },
              {
                "text": {
                  "en": "Report the accuracy score and consider the engagement complete.",
                  "fa": "امتیاز دقت را گزارش کن و پروژه را تمام‌شده بدان."
                },
                "correct": false,
                "feedback": {
                  "en": "The score shows technical capability, not a working customer outcome. You still need evidence that people can use the tool effectively in their actual process.",
                  "fa": "امتیاز، توان فنی را نشان می‌دهد؛ نه نتیجهٔ عملی برای مشتری. هنوز باید نشان بدهی آدم‌ها در روند واقعی کار می‌توانند از ابزار درست استفاده کنند."
                }
              }
            ]
          },
          "practice": {
            "prompt": {
              "en": "Choose one project you already built. Write its user, the task it changes, and one outcome you could measure.",
              "fa": "یکی از پروژه‌هایی را که قبلاً ساخته‌ای انتخاب کن. کاربر، کاری که عوض می‌کند و یک نتیجهٔ قابل‌اندازه‌گیری را بنویس."
            },
            "placeholder": {
              "en": "User… Current task… Expected change… Evidence…",
              "fa": "کاربر… کار فعلی… تغییر مورد انتظار… شاهد…"
            },
            "checklist": [
              {
                "en": "Name a real user role.",
                "fa": "یک نقش واقعی برای کاربر نام ببر."
              },
              {
                "en": "Separate shipped functionality from user benefit.",
                "fa": "قابلیت تحویل‌شده را از فایده برای کاربر جدا کن."
              },
              {
                "en": "Label any claimed result you have not measured as a hypothesis.",
                "fa": "هر نتیجه‌ای را که اندازه نگرفته‌ای، فرضیه بنام."
              }
            ]
          },
          "sources": [
            {
              "title": "Palantir — Forward Deployed Software Engineer",
              "url": "https://jobs.lever.co/palantir/5168e8fd-fec1-4fea-b7a1-81bdaea65850"
            }
          ]
        },
        {
          "id": "m1-l2",
          "title": {
            "en": "Work the discovery-to-feedback loop",
            "fa": "چرخهٔ کشف تا بازخورد را طی کن"
          },
          "minutes": 12,
          "objective": {
            "en": "Turn uncertainty into a sequence of small, evidence-producing steps.",
            "fa": "ابهام را به چند قدم کوچک تبدیل کن که هر کدام شاهد تازه‌ای می‌دهند."
          },
          "sections": [
            {
              "title": {
                "en": "Identify the next unknown",
                "fa": "ابهام بعدی را پیدا کن"
              },
              "body": {
                "en": "Think of an engagement as a loop: understand the work, agree on a narrow outcome, build a small slice, put it into real use, measure, and feed what you learn back into the product. These activities overlap. The important question is not “Which phase are we in?” but “Which uncertainty could invalidate our next investment?” A blocked data source matters more than a polished interface.",
                "fa": "پروژه را یک چرخه ببین: کار را بشناس، روی یک نتیجهٔ محدود توافق کن، بخش کوچکی بساز، در کار واقعی امتحانش کن، اندازه بگیر و یادگیری را به محصول برگردان. این کارها هم‌پوشانی دارند. سؤال مهم این نیست که «الان در کدام فازیم؟»؛ این است که «کدام ابهام ممکن است سرمایه‌گذاری بعدی را بی‌فایده کند؟» بسته بودن دسترسی داده مهم‌تر از ظاهر تمیز رابط است."
              }
            },
            {
              "title": {
                "en": "Buy evidence cheaply",
                "fa": "با هزینهٔ کم شاهد به دست بیاور"
              },
              "body": {
                "en": "A thin slice crosses the entire workflow for one useful case. For Northstar, that could mean one agent opens a ticket, sees a relevant policy, edits a draft, and submits it through the existing support tool. It is not a miniature version of every planned feature. Before coding, you can learn with a manual example, a data sample, or a short observation session.",
                "fa": "یک برش کوچک، کل مسیر کار را برای یک مورد مفید طی می‌کند. در Northstar شاید یک کارشناس تیکتی را باز کند، سیاست مرتبط را ببیند، پیش‌نویس را ویرایش کند و از همان ابزار پشتیبانی بفرستد. این، نسخهٔ کوچک همهٔ قابلیت‌های برنامه نیست. قبل از کدنویسی هم می‌توانی با یک نمونهٔ دستی، نمونه‌داده یا مشاهدهٔ کوتاه چیزی یاد بگیری."
              }
            },
            {
              "title": {
                "en": "Close each loop deliberately",
                "fa": "هر دور را با تصمیم مشخص ببند"
              },
              "body": {
                "en": "Write down the hypothesis, the observation that would support it, and the decision that follows. A failed trial is useful when it rules out an approach early. After a successful trial, decide whether to expand, improve, or stop. Capture reusable product feedback separately from customer-specific configuration so the next deployment benefits without filling the core product with exceptions.",
                "fa": "فرضیه، مشاهده‌ای که از آن پشتیبانی می‌کند و تصمیم بعدی را بنویس. یک آزمایش ناموفق وقتی زود یک راه را رد کند مفید است. بعد از آزمایش موفق تصمیم بگیر گسترش بدهی، بهترش کنی یا متوقف شوی. بازخورد قابل‌استفاده برای محصول را از تنظیمات خاص این مشتری جدا ثبت کن تا استقرار بعدی بهتر شود، بدون اینکه محصول اصلی پر از استثنا شود."
              }
            }
          ],
          "example": {
            "title": {
              "en": "A one-day slice",
              "fa": "یک برش یک‌روزه"
            },
            "body": {
              "en": "You manually retrieve policies for 10 synthetic tickets and ask an agent to edit the drafts. Eight need little editing; two fail because the policy is obsolete. The next investment is policy freshness and ownership, not a second model or more autonomy. Ten cases are exploratory evidence, not a release-quality evaluation.",
              "fa": "برای ۱۰ تیکت فرضی، سیاست‌ها را دستی پیدا می‌کنی و از یک کارشناس می‌خواهی پیش‌نویس‌ها را ویرایش کند. هشت مورد ویرایش کمی می‌خواهند؛ دو مورد به‌خاطر سیاست قدیمی خراب می‌شوند. قدم بعدی، به‌روز بودن سیاست و تعیین مسئول آن است، نه مدل دوم یا استقلال بیشتر. این ۱۰ مورد برای یادگیری اولیه‌اند، نه ارزیابی کافی برای انتشار."
            }
          },
          "takeaway": {
            "en": "Choose the next step by the uncertainty it removes, not by how impressive it looks.",
            "fa": "قدم بعدی را با ابهامی که برطرف می‌کند انتخاب کن، نه با ظاهر جذابش."
          },
          "exercise": {
            "prompt": {
              "en": "The demo needs billing data, but access is unconfirmed. You have two days. Which task creates the most useful evidence?",
              "fa": "دمو به دادهٔ مالی نیاز دارد، اما دسترسی هنوز تأیید نشده. دو روز وقت داری. کدام کار شاهد مفیدتری می‌دهد؟"
            },
            "options": [
              {
                "text": {
                  "en": "Build the final chat interface while someone else handles access.",
                  "fa": "رابط نهایی چت را بساز تا یک نفر دیگر دسترسی را پیگیری کند."
                },
                "correct": false,
                "feedback": {
                  "en": "This may create rework if access is impossible or the data cannot support the use case. The critical dependency remains unresolved.",
                  "fa": "اگر دسترسی ممکن نباشد یا داده به درد این کاربرد نخورد، دوباره‌کاری می‌شود. وابستگی اصلی همچنان نامشخص مانده است."
                }
              },
              {
                "text": {
                  "en": "Meet the data owner, inspect an approved sample, and prove one permitted lookup.",
                  "fa": "با مسئول داده صحبت کن، یک نمونهٔ مجاز ببین و یک جست‌وجوی مجاز را عملی کن."
                },
                "correct": true,
                "feedback": {
                  "en": "Correct. This tests access, data usefulness, and an integration path before you commit to the interface and architecture.",
                  "fa": "درست است. قبل از تعهد به رابط و معماری، دسترسی، مفید بودن داده و مسیر اتصال را بررسی می‌کنی."
                }
              },
              {
                "text": {
                  "en": "Use a convincing mock and describe it as ready for production.",
                  "fa": "با دادهٔ ساختگی یک دموی قانع‌کننده بساز و بگو آمادهٔ تولید است."
                },
                "correct": false,
                "feedback": {
                  "en": "A mock can teach you about interaction design if labeled clearly. It cannot establish that customer access and integration work.",
                  "fa": "نمونهٔ ساختگی اگر روشن معرفی شود برای طراحی تعامل مفید است؛ اما ثابت نمی‌کند دسترسی و اتصال واقعی کار می‌کنند."
                }
              }
            ]
          },
          "practice": {
            "prompt": {
              "en": "Write the riskiest assumption for Northstar and a test you could finish in one working day.",
              "fa": "پرریسک‌ترین فرض Northstar را بنویس و آزمایشی طراحی کن که در یک روز کاری تمام شود."
            },
            "placeholder": {
              "en": "We assume… Test… Supporting evidence… If false, we will…",
              "fa": "فرض ما… آزمایش… شاهد تأییدکننده… اگر غلط بود…"
            },
            "checklist": [
              {
                "en": "Test one concrete uncertainty.",
                "fa": "یک ابهام مشخص را آزمایش کن."
              },
              {
                "en": "State an observable result.",
                "fa": "یک نتیجهٔ قابل‌مشاهده تعریف کن."
              },
              {
                "en": "Explain which decision the result changes.",
                "fa": "بگو نتیجه کدام تصمیم را عوض می‌کند."
              }
            ]
          },
          "sources": [
            {
              "title": "GOV.UK — How the discovery phase works",
              "url": "https://www.gov.uk/service-manual/agile-delivery/how-the-discovery-phase-works"
            }
          ]
        },
        {
          "id": "m1-l3",
          "title": {
            "en": "Map people, decisions, and ownership",
            "fa": "آدم‌ها، تصمیم‌ها و مسئولیت‌ها را مشخص کن"
          },
          "minutes": 12,
          "objective": {
            "en": "Find the people who use, approve, operate, and can block the deployment.",
            "fa": "کسانی را پیدا کن که استفاده می‌کنند، تأیید می‌کنند، نگه می‌دارند یا مانع انتشار می‌شوند."
          },
          "sections": [
            {
              "title": {
                "en": "The buyer is not the whole customer",
                "fa": "خریدار همهٔ مشتری نیست"
              },
              "body": {
                "en": "A sponsor can fund the project without knowing the details of the workflow. A daily user knows the work but may not approve access. An IT owner controls identity and integration; a policy owner decides which answers are allowed; an operational owner handles incidents. Treat these as distinct responsibilities, even when one person holds several roles. Otherwise a sponsor’s yes can hide a deployment blocker.",
                "fa": "حامی پروژه ممکن است بودجه بدهد، اما جزئیات روند کار را نداند. کاربر روزمره کار را می‌شناسد، ولی شاید اختیار تأیید دسترسی نداشته باشد. مسئول IT هویت و اتصال را کنترل می‌کند؛ مسئول سیاست تعیین می‌کند کدام پاسخ مجاز است؛ مسئول عملیات با رخدادها برخورد می‌کند. این مسئولیت‌ها را جدا ببین، حتی اگر یک نفر چند نقش دارد. وگرنه موافقت حامی ممکن است مانع انتشار را پنهان کند."
              }
            },
            {
              "title": {
                "en": "Map decisions, not just names",
                "fa": "تصمیم‌ها را مشخص کن، نه فقط اسم‌ها را"
              },
              "body": {
                "en": "For each important decision, record one accountable owner, the people to consult, the evidence they need, and a due date. “Security approval” is too vague. “IT approves read-only access to the pilot team’s ticket workspace after reviewing the data flow on Tuesday” is actionable. Ask each owner to confirm their responsibility rather than inferring it from a job title.",
                "fa": "برای هر تصمیم مهم، یک مسئول پاسخ‌گو، افراد مشورت، شاهد موردنیاز و موعد تعیین کن. «تأیید امنیت» مبهم است. «IT بعد از بررسی مسیر داده در سه‌شنبه، دسترسی فقط‌خواندنی به فضای تیکت تیم آزمایشی را تأیید می‌کند» قابل‌پیگیری است. از هر مسئول بخواه نقش خود را تأیید کند؛ آن را فقط از عنوان شغلی حدس نزن."
              }
            },
            {
              "title": {
                "en": "Surface competing incentives",
                "fa": "انگیزه‌های متفاوت را زود ببین"
              },
              "body": {
                "en": "The COO may want faster responses; agents may worry about extra review work; finance may care about incorrect billing promises. These are compatible concerns once you make trade-offs visible. Invite a skeptical user into the pilot and schedule short reviews with decision owners. Keep a decision log: choice, rationale, owner, date, and conditions that would make you revisit it.",
                "fa": "مدیر عملیات پاسخ سریع‌تر می‌خواهد؛ کارشناس‌ها نگران کار اضافهٔ بازبینی‌اند؛ تیم مالی نگران قول اشتباه دربارهٔ پول است. وقتی بده‌بستان‌ها روشن شوند، این دغدغه‌ها می‌توانند کنار هم قرار بگیرند. یک کاربر منتقد را وارد آزمایش کن و با مسئول‌های تصمیم مرور کوتاه بگذار. دفتر تصمیم‌ها داشته باش: انتخاب، دلیل، مسئول، تاریخ و شرایطی که باعث بازنگری می‌شود."
              }
            }
          ],
          "example": {
            "title": {
              "en": "A missing owner",
              "fa": "مسئولی که مشخص نبود"
            },
            "body": {
              "en": "The sponsor approves launch, but nobody owns policy updates. Assign the support operations lead to review published policies and the engineering on-call to handle service failure. They are different failure modes with different owners. Confirm both before expanding the pilot.",
              "fa": "حامی انتشار را تأیید کرده، اما هیچ‌کس مسئول به‌روزرسانی سیاست‌ها نیست. مسئول عملیات پشتیبانی را برای مرور سیاست‌های منتشرشده و مهندس کشیک را برای خرابی سرویس مشخص کن. این‌ها دو نوع خرابی با دو مسئول متفاوت‌اند. قبل از گسترش آزمایش، هر دو را تأیید کن."
            }
          },
          "takeaway": {
            "en": "A stakeholder map becomes useful when it tells you who can make each decision.",
            "fa": "نقشهٔ ذی‌نفع‌ها وقتی مفید است که نشان بدهد هر تصمیم را چه کسی می‌گیرد."
          },
          "exercise": {
            "prompt": {
              "en": "The COO says you may use all support data. IT owns access and has not reviewed the plan. What now?",
              "fa": "مدیر عملیات می‌گوید می‌توانی از همهٔ داده‌های پشتیبانی استفاده کنی. دسترسی با IT است و هنوز طرح را ندیده. حالا چه؟"
            },
            "options": [
              {
                "text": {
                  "en": "Pause all work until every stakeholder attends one large meeting.",
                  "fa": "همهٔ کارها را متوقف کن تا تمام ذی‌نفع‌ها در یک جلسهٔ بزرگ حاضر شوند."
                },
                "correct": false,
                "feedback": {
                  "en": "You can continue useful work with synthetic data and prepare a focused request. Coordinating owners does not require waiting for a meeting with everyone.",
                  "fa": "می‌توانی با دادهٔ فرضی کار مفید را ادامه بدهی و درخواست مشخص آماده کنی. هماهنگی مسئول‌ها نیازمند انتظار برای جلسهٔ همه نیست."
                }
              },
              {
                "text": {
                  "en": "Start ingestion because the most senior person approved it.",
                  "fa": "چون ارشدترین فرد موافقت کرده، دریافت داده را شروع کن."
                },
                "correct": false,
                "feedback": {
                  "en": "Business sponsorship does not establish a valid access path or the permitted data boundary. Verify with the designated access owner.",
                  "fa": "حمایت مدیریتی، مسیر معتبر دسترسی یا محدودهٔ مجاز داده را مشخص نمی‌کند. با مسئول تعیین‌شدهٔ دسترسی بررسی کن."
                }
              },
              {
                "text": {
                  "en": "Ask IT to approve the smallest pilot data scope and record the accountable owners.",
                  "fa": "از IT تأیید کوچک‌ترین محدودهٔ دادهٔ آزمایشی را بگیر و مسئول‌ها را ثبت کن."
                },
                "correct": true,
                "feedback": {
                  "en": "Yes. You turn broad sponsorship into a concrete, reviewable access decision while limiting the initial deployment.",
                  "fa": "درست است. حمایت کلی را به تصمیم مشخص و قابل‌بررسی دربارهٔ دسترسی تبدیل می‌کنی و دامنهٔ شروع را محدود نگه می‌داری."
                }
              }
            ]
          },
          "practice": {
            "prompt": {
              "en": "Create a five-row ownership map for sponsor, daily user, data access, policy, and operations.",
              "fa": "یک نقشهٔ پنج‌ردیفی برای حامی، کاربر روزمره، دسترسی داده، سیاست و عملیات بساز."
            },
            "placeholder": {
              "en": "Role | person or open question | decision | evidence | due date",
              "fa": "نقش | شخص یا سؤال باز | تصمیم | شاهد | موعد"
            },
            "checklist": [
              {
                "en": "Give every decision one accountable owner.",
                "fa": "برای هر تصمیم یک مسئول پاسخ‌گو تعیین کن."
              },
              {
                "en": "Mark unknown names as open questions.",
                "fa": "اسم‌های نامعلوم را سؤال باز علامت بزن."
              },
              {
                "en": "Include a post-launch operations owner.",
                "fa": "مسئول عملیات بعد از انتشار را هم مشخص کن."
              }
            ],
            "workedAnswer": {
              "en": "Proposed Northstar ownership map. These assignments must be accepted; a title alone does not establish authority. Dates below are relative to the planned pilot start.\n\nSponsor | Omar | approve the business goal and scope trade-off | signed one-page scope with exclusions and spending limit | day −7.\nDaily users | Maya accountable for selecting two agents; agent names still open | accept the actual review workflow | both agents complete a typical FAQ and a missing-evidence case | day −3.\nData access | Leon coordinates; final access approver must be confirmed | approve the exact sources and server-side permission boundary | authorized sample, access review and permission test results | before connecting any source.\nPolicy | accountable policy owner still open; Sara consulted on billing | approve which policy version applies and who replaces it | current approved document register, effective dates and update procedure | day −5.\nOperations | named operator and backup still open | accept monitoring, disable action and escalation duty | both can execute the runbook with their own organizational access | day −1.\n\nOpen decisions block launch where they affect access, policy validity or recovery. Omar must help resolve those ownership gaps; do not silently assign all of them to the FDE.\n\nCheck your answer: each row needs a decision, evidence and a deadline. An honest 'owner not confirmed' is stronger than an invented assignment. An organizational name alone is not proof that someone can operate the system.",
              "fa": "نقشه پیشنهادی مسئولیت در نورث‌استار. افراد باید این مسئولیت‌ها را بپذیرند؛ عنوان شغلی به‌تنهایی اختیار را ثابت نمی‌کند. زمان‌ها نسبت به شروع برنامه‌ریزی‌شده پایلوت‌اند.\n\nحامی پروژه | عمر | تأیید هدف کسب‌وکار و انتخاب بین دامنه‌ها | دامنه یک‌صفحه‌ای تأییدشده با موارد خارج از کار و سقف هزینه | روز ۷−.\nکاربران روزانه | مایا مسئول انتخاب دو کارشناس است؛ نام آن‌ها هنوز مشخص نیست | پذیرش روند واقعی بررسی | هر دو کارشناس یک سؤال متداول و یک مورد بدون مدرک کافی را انجام دهند | روز ۳−.\nدسترسی داده | لئون هماهنگ می‌کند؛ تأییدکننده نهایی دسترسی باید مشخص شود | تأیید منابع دقیق و مرز دسترسی در سرور | نمونه مجاز، بازبینی دسترسی و نتایج آزمون مجوز | پیش از اتصال هر منبع.\nسیاست‌ها | مسئول پاسخ‌گو هنوز مشخص نیست؛ سارا در موضوع صورتحساب مشورت می‌دهد | تأیید نسخه معتبر سیاست و مسئول جایگزینی آن | فهرست اسناد تأییدشده جاری، تاریخ اعتبار و روش به‌روزرسانی | روز ۵−.\nعملیات | مسئول و جانشین هنوز مشخص نیستند | پذیرش پایش، خاموش‌کردن و ارجاع مشکل | هر دو با دسترسی سازمانی خودشان راهنما را اجرا کنند | روز ۱−.\n\nاگر تصمیم باز روی دسترسی، اعتبار سیاست یا بازیابی اثر دارد، انتشار تا روشن‌شدن آن متوقف می‌ماند. عمر باید به بستن این خلأهای مسئولیت کمک کند؛ همه را بی‌سروصدا گردن FDE نینداز.\n\nپاسخت را بررسی کن: هر ردیف تصمیم، مدرک و موعد می‌خواهد. «مسئول هنوز تأیید نشده» از انتساب ساختگی بهتر است. نوشتن نام یک واحد سازمانی ثابت نمی‌کند کسی می‌تواند سیستم را اداره کند."
            }
          },
          "sources": [
            {
              "title": "GOV.UK — User research in discovery",
              "url": "https://www.gov.uk/service-manual/user-research/user-research-in-discovery"
            },
            {
              "title": "Palantir — A day in the life of a forward deployed engineer",
              "url": "https://blog.palantir.com/a-day-in-the-life-of-a-palantir-forward-deployed-software-engineer-45ef2de257b1"
            }
          ]
        }
      ]
    },
    {
      "id": "m2",
      "title": {
        "en": "Discover and scope the work",
        "fa": "مشکل را پیدا کن و دامنه را ببند"
      },
      "subtitle": {
        "en": "Turn “we need AI” into an agreed problem, metric, and small first release.",
        "fa": "«هوش مصنوعی می‌خواهیم» را به مشکل، معیار و اولین انتشار کوچک تبدیل کن."
      },
      "icon": "target",
      "lessons": [
        {
          "id": "m2-l1",
          "title": {
            "en": "Ask for the last real example",
            "fa": "آخرین نمونهٔ واقعی را بخواه"
          },
          "minutes": 15,
          "objective": {
            "en": "Run a discovery conversation that produces evidence rather than feature requests.",
            "fa": "گفت‌وگوی کشف را طوری پیش ببر که شاهد بدهد، نه فقط درخواست قابلیت."
          },
          "sections": [
            {
              "title": {
                "en": "Ask about behavior",
                "fa": "دربارهٔ رفتار بپرس"
              },
              "body": {
                "en": "“Would you use an AI assistant?” invites a polite prediction. “Show me the last billing ticket that took too long” reveals actual work. Walk through the sequence: what arrived, what the agent opened, where they waited, what they copied, and how they knew they were finished. Ask for a recent easy case and a difficult one so an unusual story does not become your entire model.",
                "fa": "«از دستیار هوش مصنوعی استفاده می‌کنی؟» معمولاً یک پیش‌بینی مؤدبانه می‌گیرد. «آخرین تیکت مالی را که زیادی طول کشید نشانم بده» کار واقعی را آشکار می‌کند. مسیر را قدم‌به‌قدم ببین: چه چیزی رسید، کارشناس چه چیزی باز کرد، کجا منتظر ماند، چه چیزی کپی کرد و از کجا فهمید تمام شده. یک مورد ساده و یک مورد سختِ اخیر را ببین تا یک داستان خاص، تصویر کل کار نشود."
              }
            },
            {
              "title": {
                "en": "Separate observation from interpretation",
                "fa": "مشاهده را از برداشت جدا کن"
              },
              "body": {
                "en": "Keep three columns in your notes: observed fact, participant explanation, and your hypothesis. “Opened three systems” is an observation. “The CRM is always slow” is a participant’s report until measured. “A unified lookup will cut handling time” is your hypothesis. This separation prevents a confident stakeholder or an attractive technical solution from quietly becoming accepted evidence.",
                "fa": "یادداشت‌ها را در سه ستون بنویس: واقعیت مشاهده‌شده، توضیح فرد و فرضیهٔ خودت. «سه سیستم را باز کرد» مشاهده است. «CRM همیشه کند است» تا وقتی اندازه نگرفته‌ای، گزارش یک فرد است. «جست‌وجوی یکپارچه زمان رسیدگی را کم می‌کند» فرضیهٔ توست. این تفکیک نمی‌گذارد حرف مطمئن یک مدیر یا یک راه‌حل فنی جذاب، بی‌سروصدا به شاهد قطعی تبدیل شود."
              }
            },
            {
              "title": {
                "en": "End with a playback",
                "fa": "در پایان برداشتت را بازگو کن"
              },
              "body": {
                "en": "Summarize the problem in the user’s language and ask what you missed. Confirm who else sees the problem and which records can validate its frequency. Do not promise a solution during the interview. Agree on a small next step, such as observing two more agents or reviewing an approved ticket sample. Record only what you need and follow the customer’s consent and data-handling rules.",
                "fa": "مشکل را با زبان خود کاربر خلاصه کن و بپرس چه چیزی را جا انداخته‌ای. مشخص کن چه کسی دیگر این مشکل را می‌بیند و کدام سوابق می‌توانند تعداد دفعاتش را نشان دهند. وسط مصاحبه قول راه‌حل نده. روی قدم کوچک بعدی توافق کن؛ مثلاً دیدن کار دو کارشناس دیگر یا بررسی نمونه‌تیکت مجاز. فقط اطلاعات لازم را ثبت کن و قواعد رضایت و نگهداری دادهٔ مشتری را رعایت کن."
              }
            }
          ],
          "example": {
            "title": {
              "en": "The delay is outside the model",
              "fa": "تأخیر بیرون از مدل است"
            },
            "body": {
              "en": "An agent spends four minutes writing and eleven minutes looking up an invoice. A writing assistant targets four minutes; a permitted invoice lookup targets eleven. This single observation is a lead to investigate, not proof that every ticket has the same breakdown.",
              "fa": "کارشناس چهار دقیقه برای نوشتن و یازده دقیقه برای پیدا کردن صورتحساب وقت می‌گذارد. دستیار نگارش چهار دقیقه را هدف می‌گیرد؛ ابزار مجاز دیدن صورتحساب یازده دقیقه را. این یک سرنخ برای بررسی است، نه اثبات اینکه همهٔ تیکت‌ها همین الگو را دارند."
            }
          },
          "takeaway": {
            "en": "Ask for recent behavior and concrete artifacts before asking what people want built.",
            "fa": "قبل از پرسیدن اینکه چه بسازیم، رفتار اخیر و نمونهٔ واقعی کار را ببین."
          },
          "exercise": {
            "prompt": {
              "en": "An agent says, “Our search is useless.” Which follow-up is most useful?",
              "fa": "کارشناس می‌گوید: «جست‌وجوی ما به درد نمی‌خورد.» کدام سؤال بعدی مفیدتر است؟"
            },
            "options": [
              {
                "text": {
                  "en": "Can you show me the last search that failed and what you did next?",
                  "fa": "می‌توانی آخرین جست‌وجوی ناموفق و کاری را که بعدش کردی نشانم بدهی؟"
                },
                "correct": true,
                "feedback": {
                  "en": "Correct. A recent example reveals the query, expected evidence, actual result, and workaround. Each can change the solution.",
                  "fa": "درست است. نمونهٔ اخیر، عبارت جست‌وجو، شاهد مورد انتظار، نتیجه و راه جایگزین را نشان می‌دهد. هر کدام ممکن است راه‌حل را عوض کند."
                }
              },
              {
                "text": {
                  "en": "How would you rate search from one to ten?",
                  "fa": "از یک تا ده چه امتیازی به جست‌وجو می‌دهی؟"
                },
                "correct": false,
                "feedback": {
                  "en": "A rating can track sentiment, but it does not explain the failure or tell you what to fix. Follow it with concrete examples.",
                  "fa": "امتیاز می‌تواند حس کاربران را نشان دهد، ولی خرابی و راه اصلاح را توضیح نمی‌دهد. بعدش باید نمونهٔ مشخص بخواهی."
                }
              },
              {
                "text": {
                  "en": "Would semantic search solve that?",
                  "fa": "جست‌وجوی معنایی حلش می‌کند؟"
                },
                "correct": false,
                "feedback": {
                  "en": "This suggests your preferred solution and produces a prediction. You still do not know what failed in the existing search.",
                  "fa": "این سؤال راه‌حل دلخواهت را پیشنهاد می‌دهد و پیش‌بینی می‌گیرد. هنوز نمی‌دانی در جست‌وجوی فعلی چه چیزی خراب شده."
                }
              }
            ]
          },
          "practice": {
            "prompt": {
              "en": "Write six discovery questions for a 20-minute Northstar interview, then label the evidence each question should produce.",
              "fa": "شش سؤال برای مصاحبهٔ ۲۰دقیقه‌ای Northstar بنویس و مشخص کن هر سؤال باید چه شاهدی بدهد."
            },
            "placeholder": {
              "en": "Question… Evidence sought… Follow-up if unclear…",
              "fa": "سؤال… شاهد موردنظر… سؤال پیگیری اگر مبهم بود…"
            },
            "checklist": [
              {
                "en": "Ask for at least two recent examples.",
                "fa": "حداقل دو نمونهٔ اخیر بخواه."
              },
              {
                "en": "Avoid embedding a proposed solution in the question.",
                "fa": "راه‌حل پیشنهادی را داخل سؤال نگذار."
              },
              {
                "en": "Include the consequences of errors and a final playback.",
                "fa": "پیامد اشتباه و بازگویی نهایی برداشتت را بگنجان."
              }
            ],
            "workedAnswer": {
              "en": "A possible 20-minute interview plan. These questions seek evidence; the reference does not claim that an interview happened.\n\n1. 'Can you walk me through the last straightforward FAQ ticket, from arrival to the first useful reply?' Seek an approved, redacted ticket, timestamps and the actual steps. If the person describes the ideal process, ask what happened in that specific case.\n2. 'Now show a recent ticket that took much longer. Where did it wait, and what work did someone actually do?' Seek a second example that separates queue time, active handling and handoffs.\n3. 'Which source did you use to decide the answer? How did you know it was current and applied to this customer?' Seek a source/version, policy owner and permission boundary, not just 'we use the wiki'.\n4. 'Tell me about the last answer that needed correction. Who noticed, what happened next and what did it cost?' Seek observed error consequences and the current recovery process. Do not equate one person's recollection with an incident count.\n5. 'If we tried one small change with two agents, what result would make the effort worthwhile, and what must never happen?' Seek proposed measures, acceptable review work and concrete stop conditions. Record them as proposals until agreed.\n6. 'I heard that invoice lookup and waiting may cause more delay than writing. Is that accurate? What have I missed, and who should check it?' Seek a corrected playback and the next evidence owner.\n\nReserve the last three minutes for playback. Record observations, participant reports and hypotheses separately; keep personal details out of your notes unless approved and necessary.",
              "fa": "یک برنامه ممکن برای مصاحبه ۲۰ دقیقه‌ای. این سؤال‌ها دنبال مدرک‌اند؛ این پاسخ نمی‌گوید مصاحبه واقعاً انجام شده.\n\n۱. «می‌شه آخرین تیکت ساده سؤال متداول رو از لحظه رسیدن تا اولین جواب مفید با هم ببینیم؟» مدرک مورد نظر: تیکت مجاز با اطلاعات شخصی حذف‌شده، زمان‌ها و مراحل واقعی. اگر فرد روند ایدئال را توضیح داد، بپرس در همان مورد مشخص چه اتفاقی افتاده.\n۲. «حالا یک تیکت تازه رو نشون بده که خیلی بیشتر طول کشید. کجا منتظر موند و چه کاری واقعاً براش انجام شد؟» مدرک مورد نظر: مثال دوم با تفکیک انتظار، رسیدگی فعال و تحویل بین افراد.\n۳. «برای تصمیم درباره جواب، از کدوم منبع استفاده کردی؟ از کجا می‌دونستی به‌روزه و برای این مشتری صدق می‌کنه؟» مدرک مورد نظر: منبع و نسخه، مسئول سیاست و مرز دسترسی؛ نه فقط «از ویکی استفاده می‌کنیم».\n۴. «آخرین باری که یک جواب نیاز به اصلاح داشت چی شد؟ چه کسی فهمید، بعدش چه کار کردید و چه هزینه‌ای داشت؟» مدرک مورد نظر: پیامد مشاهده‌شده خطا و روش فعلی جبران. خاطره یک نفر را تعداد ثبت‌شده رخدادها حساب نکن.\n۵. «اگر با دو کارشناس یک تغییر کوچک رو امتحان کنیم، چه نتیجه‌ای ارزش این زحمت رو داره و چه چیزی نباید اتفاق بیفته؟» مدرک مورد نظر: معیار پیشنهادی، میزان کار بررسی قابل قبول و شرط توقف روشن. تا زمان توافق، آن‌ها را پیشنهاد بنویس.\n۶. «برداشت من اینه که پیدا کردن صورتحساب و انتظار شاید بیشتر از نوشتن جواب وقت بگیره. درست فهمیدم؟ چیزی جا افتاده؟ چه کسی باید این رو بررسی کنه؟» مدرک مورد نظر: اصلاح برداشت و مشخص‌شدن مسئول مدرک بعدی.\n\nسه دقیقه آخر را برای مرور برداشت‌ها نگه دار. مشاهده، گفته فرد و فرضیه را جدا ثبت کن؛ جزئیات شخصی را فقط در صورت ضرورت و اجازه وارد یادداشت‌ها کن."
            }
          },
          "sources": [
            {
              "title": "GOV.UK — Using in-depth interviews",
              "url": "https://www.gov.uk/service-manual/user-research/using-in-depth-interviews"
            }
          ]
        },
        {
          "id": "m2-l2",
          "title": {
            "en": "Write a scope you can test",
            "fa": "دامنه‌ای بنویس که بشود آزمود"
          },
          "minutes": 15,
          "objective": {
            "en": "Define a pilot with explicit users, outcomes, exclusions, and release conditions.",
            "fa": "آزمایشی با کاربران، نتیجه‌ها، استثناها و شرط‌های انتشار روشن تعریف کن."
          },
          "sections": [
            {
              "title": {
                "en": "Make success operational",
                "fa": "موفقیت را عملی تعریف کن"
              },
              "body": {
                "en": "A target needs a population, a clock, a baseline, a measurement window, and an owner. Northstar’s training baseline is 18 business hours to first useful response. Its pilot target is six hours for eligible tickets. Define business hours using the customer’s actual support calendar. Define useful response with the support lead so an acknowledgment cannot satisfy the metric. These numbers are scenario assumptions, not promised improvements. Before judging the FAQ-only pilot, establish the eligible FAQ baseline using the same clock, business calendar, ticket categories and measurement window, and report the case counts. The whole-queue starting figures are context, not automatically a comparable baseline for this selected subset.",
                "fa": "هدف به جامعهٔ مشخص، تعریف زمان، خط مبنا، بازهٔ اندازه‌گیری و مسئول نیاز دارد. خط مبنای تمرینی Northstar برای اولین پاسخ مفید ۱۸ ساعت کاری است. هدف آزمایش برای تیکت‌های واجد شرایط شش ساعت است. ساعت کاری را با تقویم واقعی پشتیبانی تعریف کن. پاسخ مفید را با مسئول پشتیبانی مشخص کن تا یک پیام تأیید دریافت، معیار را پر نکند. این عددها فرض سناریو هستند، نه وعدهٔ بهبود. قبل از قضاوت درباره پایلوت محدود به سؤال‌های متداول، خط مبنای همان تیکت‌های واجد شرایط را با تعریف زمان، تقویم کاری، دسته‌بندی و بازه سنجش یکسان مشخص کن و تعداد نمونه‌ها را گزارش بده. عددهای اولیه کل صف برای شناخت زمینه‌اند؛ خودبه‌خود خط مبنای قابل مقایسه این زیرمجموعه نیستند."
              }
            },
            {
              "title": {
                "en": "Use a primary metric and guardrails",
                "fa": "معیار اصلی و حدهای محافظ بگذار"
              },
              "body": {
                "en": "Keep one main outcome and a few guardrails. Median handling time has a separate baseline of 15 minutes; a 30% reduction means at most 10.5 minutes. It measures active work, not customer waiting. Track correction rate and inappropriate disclosures so speed does not hide harm. Compare similar ticket categories and record workload changes; a simple before-and-after difference alone cannot establish causation.",
                "fa": "یک نتیجهٔ اصلی و چند حد محافظ نگه دار. خط مبنای جداگانهٔ میانهٔ زمان رسیدگی ۱۵ دقیقه است؛ کاهش ۳۰درصدی یعنی حداکثر ۱۰٫۵ دقیقه. این زمانِ کار فعال است، نه انتظار مشتری. نرخ اصلاح و افشای نامناسب را هم دنبال کن تا سرعت، مشکل را پنهان نکند. دسته‌های مشابه تیکت را مقایسه کن و تغییر حجم کار را ثبت کن؛ تفاوت سادهٔ قبل و بعد به‌تنهایی علت را ثابت نمی‌کند."
              }
            },
            {
              "title": {
                "en": "Write what is out",
                "fa": "خارج از دامنه را بنویس"
              },
              "body": {
                "en": "Your one-page scope should name the user, workflow, eligible data, owner, dependencies, exclusions, and stop conditions. A good exclusion is “drafts only; agents send every reply.” Put access approval before the pilot date, not inside an unstated assumption. Ask the sponsor and operating owner to agree on scope and measurement before treating the plan as committed.",
                "fa": "طرح یک‌صفحه‌ای باید کاربر، روند، دادهٔ مجاز، مسئول، وابستگی‌ها، موارد خارج از دامنه و شرط توقف را مشخص کند. یک استثنای خوب این است: «فقط پیش‌نویس؛ هر پاسخ را کارشناس می‌فرستد.» تأیید دسترسی را قبل از تاریخ شروع آزمایش بگذار، نه داخل یک فرض ناگفته. قبل از قطعی دانستن برنامه، توافق حامی و مسئول عملیات را دربارهٔ دامنه و سنجش بگیر."
              }
            }
          ],
          "example": {
            "title": {
              "en": "A measurable pilot statement",
              "fa": "یک جملهٔ قابل‌سنجش برای آزمایش"
            },
            "body": {
              "en": "For a named pilot team and agreed ticket categories, provide cited reply drafts for two weeks. Measure first useful response and active handling time against a comparable baseline. All messages require agent review. Exclude refunds, account changes, and unsupported policy questions. Pause if a confirmed access-boundary failure occurs.",
              "fa": "برای یک تیم مشخص و دسته‌های توافق‌شدهٔ تیکت، دو هفته پیش‌نویس پاسخ همراه با منبع ارائه کن. اولین پاسخ مفید و زمان رسیدگی فعال را با خط مبنای قابل‌مقایسه بسنج. همهٔ پیام‌ها باید بازبینی شوند. بازپرداخت، تغییر حساب و سؤال‌های بدون سیاست معتبر خارج از دامنه‌اند. اگر نقض مرز دسترسی تأیید شد، آزمایش را متوقف کن."
            }
          },
          "takeaway": {
            "en": "A useful scope tells you both what to build and what evidence would make you stop.",
            "fa": "دامنهٔ خوب می‌گوید چه بسازی و چه شاهدی باعث توقف می‌شود."
          },
          "exercise": {
            "prompt": {
              "en": "Which statement defines a testable handling-time goal?",
              "fa": "کدام جمله هدف زمان رسیدگی را قابل‌آزمایش تعریف می‌کند؟"
            },
            "options": [
              {
                "text": {
                  "en": "Make support 30% more efficient with AI.",
                  "fa": "با هوش مصنوعی پشتیبانی را ۳۰درصد کارآمدتر کنیم."
                },
                "correct": false,
                "feedback": {
                  "en": "Efficiency has no definition here. You cannot tell which work is measured, what the baseline is, or how quality is protected.",
                  "fa": "اینجا کارآمدی تعریف نشده. معلوم نیست کدام کار سنجیده می‌شود، خط مبنا چیست یا کیفیت چطور حفظ می‌شود."
                }
              },
              {
                "text": {
                  "en": "Reduce median active handling time for eligible pilot tickets from 15 to at most 10.5 minutes, with correction rate no worse than the agreed baseline.",
                  "fa": "میانهٔ زمان رسیدگی فعال تیکت‌های واجد شرایط را از ۱۵ به حداکثر ۱۰٫۵ دقیقه برسانیم، بدون بدتر شدن نرخ اصلاح نسبت به خط مبنای توافق‌شده."
                },
                "correct": true,
                "feedback": {
                  "en": "Yes. This specifies the population, metric, baseline, target, and a quality guardrail. Add the window and measurement owner in the written scope.",
                  "fa": "درست است. جامعه، معیار، خط مبنا، هدف و حد محافظ کیفیت روشن‌اند. بازه و مسئول سنجش را هم در طرح مکتوب اضافه کن."
                }
              },
              {
                "text": {
                  "en": "Reduce average first response to 10.5 minutes.",
                  "fa": "میانگین زمان اولین پاسخ را به ۱۰٫۵ دقیقه برسانیم."
                },
                "correct": false,
                "feedback": {
                  "en": "This changes both the statistic and the metric. The 15-minute baseline is median active handling time, not average first-response delay.",
                  "fa": "هم نوع آمار و هم معیار عوض شده است. خط مبنای ۱۵ دقیقه، میانهٔ رسیدگی فعال است؛ نه میانگین تأخیر اولین پاسخ."
                }
              }
            ]
          },
          "practice": {
            "prompt": {
              "en": "Draft the Northstar pilot scope in eight lines: problem, user, baseline, target, guardrails, in, out, owner/date.",
              "fa": "دامنهٔ آزمایش Northstar را در هشت خط بنویس: مشکل، کاربر، خط مبنا، هدف، حد محافظ، داخل دامنه، خارج دامنه، مسئول و تاریخ."
            },
            "placeholder": {
              "en": "Problem… User… Baseline… Target… Guardrails… In… Out… Owner/date…",
              "fa": "مشکل… کاربر… خط مبنا… هدف… حد محافظ… داخل… خارج… مسئول/تاریخ…"
            },
            "checklist": [
              {
                "en": "Keep waiting time and handling time separate.",
                "fa": "زمان انتظار و رسیدگی را جدا نگه دار."
              },
              {
                "en": "State at least two explicit exclusions.",
                "fa": "حداقل دو مورد خارج از دامنه مشخص کن."
              },
              {
                "en": "Make the release and stop conditions observable.",
                "fa": "شرط انتشار و توقف را قابل‌مشاهده کن."
              }
            ],
            "workedAnswer": {
              "en": "Synthetic eight-line pilot scope; all thresholds below are proposed exercise choices, not agreed customer commitments.\n\nProblem: support waits too long for a useful reply; we must test whether policy lookup and drafting contribute enough to improve it.\nUser: two named support agents handling eligible FAQ tickets; Maya owns the pilot decision.\nBaseline: the case assumes 18 business hours to first useful response and 15 minutes of active handling. Re-measure the eligible FAQ subset with the same business calendar before comparing results; the whole-queue figures may not match it.\nTarget: proposed medians of six business hours for first useful response and 10.5 minutes for active handling over a two-week pilot. Report each separately, with ticket counts and comparable baseline dates.\nGuardrails: before exposure, pass approved-source/access checks and a frozen FAQ evaluation with at least 95% supported drafts and zero observed unauthorized disclosures. Every reply still needs human review. Any confirmed unauthorized disclosure stops suggestions immediately; these sample gates do not establish zero future risk.\nIn: retrieve current approved FAQ passages, show source links and draft a reply inside the agent's workflow.\nOut: billing-specific account lookups, refunds, autonomous sending and broad deployment to all agents.\nOwner/date: Maya reviews results after ten business days; Leon confirms permitted access before launch; the policy owner and operator must be named before the start date is fixed.\n\nCompare your scope against observable gates and exclusions. Do not call a faster automatic acknowledgment a useful response or convert a median reduction into total hours saved.",
              "fa": "دامنه ساختگی پایلوت در هشت خط؛ همه آستانه‌های زیر انتخاب پیشنهادی برای تمرین‌اند، نه تعهد مورد توافق مشتری.\n\nمشکل: پشتیبانی برای اولین پاسخ مفید بیش از حد منتظر می‌ماند؛ باید بررسی کنیم پیدا کردن سیاست و نوشتن پیش‌نویس سهم کافی در بهبود دارد یا نه.\nکاربر: دو کارشناس مشخص که تیکت‌های متداول واجد شرایط را رسیدگی می‌کنند؛ تصمیم پایلوت با مایاست.\nوضعیت پایه: فرض پرونده، ۱۸ ساعت کاری تا اولین پاسخ مفید و ۱۵ دقیقه رسیدگی فعال است. پیش از مقایسه، زیرمجموعه سؤال‌های متداول واجد شرایط را با همان تقویم کاری دوباره اندازه بگیر؛ عدد کل صف ممکن است با آن یکی نباشد.\nهدف: میانه پیشنهادی شش ساعت کاری برای اولین پاسخ مفید و ۱۰٫۵ دقیقه برای رسیدگی فعال در پایلوت دوهفته‌ای. هر کدام را جدا، همراه تعداد تیکت و تاریخ‌های پایه قابل مقایسه گزارش کن.\nمحدودیت‌ها: پیش از نمایش به کاربر، آزمون منبع و دسترسی مجاز و ارزیابی ثابت FAQ با حداقل ۹۵٪ پیش‌نویس مستند و صفر افشای غیرمجاز مشاهده‌شده پاس شود. همه پاسخ‌ها همچنان بررسی انسانی می‌خواهند. هر افشای غیرمجاز تأییدشده، پیشنهادها را فوراً متوقف می‌کند؛ این شرط‌های نمونه ثابت نمی‌کنند خطر آینده صفر است.\nداخل دامنه: یافتن بخش‌های فعلی و تأییدشده FAQ، نمایش لینک منبع و تهیه پیش‌نویس در روند کار کارشناس.\nخارج دامنه: بازیابی اطلاعات حساب برای صورتحساب، بازپرداخت، ارسال خودکار و انتشار برای همه کارشناسان.\nمسئول و موعد: مایا بعد از ده روز کاری نتایج را بررسی می‌کند؛ لئون پیش از شروع دسترسی مجاز را تأیید می‌کند؛ پیش از قطعی‌شدن تاریخ شروع، مسئول سیاست و عملیات باید مشخص شوند.\n\nدامنه‌ات را با شرط‌های قابل مشاهده و موارد خارج از کار مقایسه کن. تأیید دریافت خودکار سریع‌تر را پاسخ مفید حساب نکن و کاهش میانه را به کل ساعت صرفه‌جویی‌شده تبدیل نکن."
            }
          },
          "sources": [
            {
              "title": "GOV.UK — How to set performance metrics",
              "url": "https://www.gov.uk/service-manual/measuring-success/how-to-set-performance-metrics-for-your-service"
            }
          ]
        },
        {
          "id": "m2-l3",
          "title": {
            "en": "Prioritize a thin vertical slice",
            "fa": "یک مسیر کوچک سرتاسری را اولویت بده"
          },
          "minutes": 12,
          "objective": {
            "en": "Select a small first release using value, uncertainty, dependencies, and reversibility.",
            "fa": "اولین انتشار کوچک را با توجه به ارزش، ابهام، وابستگی و امکان بازگشت انتخاب کن."
          },
          "sections": [
            {
              "title": {
                "en": "Decompose by user outcome",
                "fa": "براساس نتیجهٔ کاربر تجزیه کن"
              },
              "body": {
                "en": "A component list is not a delivery plan. “Database, retrieval, model, UI” can leave you with four unfinished layers and nothing usable. Slice by a complete user action: find the current policy for one ticket category, show the evidence, and let an agent use it in a reply. This exposes integration and usability problems early, while the scope is still cheap to change.",
                "fa": "فهرست اجزا برنامهٔ تحویل نیست. «دیتابیس، بازیابی، مدل، رابط» ممکن است چهار لایهٔ نیمه‌کاره بدهد و هیچ چیز قابل‌استفاده‌ای نسازد. با یک کار کامل کاربر برش بزن: سیاست فعلی یک دسته تیکت را پیدا کن، شاهد را نشان بده و بگذار کارشناس در پاسخ استفاده کند. این کار مشکلات اتصال و کاربردپذیری را زود آشکار می‌کند، وقتی تغییر دامنه هنوز کم‌هزینه است."
              }
            },
            {
              "title": {
                "en": "Score to support judgment",
                "fa": "امتیاز را برای کمک به قضاوت استفاده کن"
              },
              "body": {
                "en": "For each candidate, estimate reachable benefit, effort, key dependency, failure consequence, and how easily you can undo it. Label estimates as estimates. A large benefit with unavailable data may be less useful than a modest improvement you can test tomorrow. Numeric scoring can organize discussion, but multiplying uncertain inputs does not turn them into facts. Write the reason behind your ranking.",
                "fa": "برای هر گزینه، فایدهٔ قابل‌دستیابی، تلاش، وابستگی اصلی، پیامد خرابی و امکان بازگشت را تخمین بزن. تخمین را صریحاً تخمین بنام. فایدهٔ بزرگ با دادهٔ غیرقابل‌دسترسی شاید کمتر از بهبود کوچکی ارزش داشته باشد که فردا می‌شود امتحانش کرد. امتیاز عددی بحث را مرتب می‌کند، اما ضرب عددهای نامطمئن آن‌ها را به واقعیت تبدیل نمی‌کند. دلیل رتبه‌بندی را بنویس."
              }
            },
            {
              "title": {
                "en": "Separate enabling work from expansion",
                "fa": "کار لازم را از گسترش جدا کن"
              },
              "body": {
                "en": "An access check or a policy ownership decision may be mandatory even when it produces no visible feature. Treat it as a dependency of the slice. Keep desirable expansion in a later list with a trigger: add billing lookup after access is approved and evidence shows lookup delay matters. Define a review date so “later” does not silently become part of this week’s commitment.",
                "fa": "بررسی دسترسی یا تعیین مسئول سیاست شاید بدون قابلیت قابل‌دیدن هم ضروری باشد. آن را وابستگی همان مسیر بدان. گسترش‌های مطلوب را با شرط مشخص در فهرست بعدی نگه دار: ابزار مالی را وقتی اضافه کن که دسترسی تأیید شده و شواهد نشان می‌دهند جست‌وجوی صورتحساب تأخیر مهمی می‌سازد. تاریخ مرور بگذار تا «بعداً» بی‌سروصدا وارد تعهد این هفته نشود."
              }
            }
          ],
          "example": {
            "title": {
              "en": "The first release choice",
              "fa": "انتخاب اولین انتشار"
            },
            "body": {
              "en": "Northstar has approved policy documents but no billing-system access. A policy-backed draft can test the existing reply workflow. Automatic refunds require new authority, more integrations, and costly mistakes. Start with the draft slice while investigating billing access as a separate dependency.",
              "fa": "Northstar اسناد سیاست تأییدشده دارد، ولی دسترسی مالی ندارد. پیش‌نویس مبتنی بر سیاست می‌تواند روند فعلی پاسخ را آزمایش کند. بازپرداخت خودکار به اختیار تازه، اتصال بیشتر و پذیرش خطاهای پرهزینه نیاز دارد. از پیش‌نویس شروع کن و دسترسی مالی را به‌عنوان وابستگی جدا پیگیری کن."
            }
          },
          "takeaway": {
            "en": "The best first slice proves a useful workflow and exposes the next real constraint.",
            "fa": "بهترین مسیر اول، یک کار مفید را عملی می‌کند و محدودیت واقعی بعدی را نشان می‌دهد."
          },
          "exercise": {
            "prompt": {
              "en": "You have one week and approved policy access. Which first release best reduces risk while testing value?",
              "fa": "یک هفته وقت و دسترسی مجاز به سیاست‌ها داری. کدام انتشار اول هم ارزش را می‌آزماید و هم ریسک را کم می‌کند؟"
            },
            "options": [
              {
                "text": {
                  "en": "Automatic replies for every category to maximize sample size.",
                  "fa": "پاسخ خودکار برای همهٔ دسته‌ها تا تعداد نمونه بیشتر شود."
                },
                "correct": false,
                "feedback": {
                  "en": "A bigger sample does not compensate for unknown quality and an unrestricted action boundary. Start with a defined eligible population.",
                  "fa": "نمونهٔ بیشتر، کیفیت نامعلوم و اقدام بدون مرز را جبران نمی‌کند. با جامعهٔ واجد شرایط مشخص شروع کن."
                }
              },
              {
                "text": {
                  "en": "A complete multi-agent architecture with placeholder integrations.",
                  "fa": "معماری کامل چندعاملی با اتصال‌های موقت."
                },
                "correct": false,
                "feedback": {
                  "en": "It tests architectural construction, not a working customer path. Placeholders leave the main integration assumptions untested.",
                  "fa": "ساخت معماری را می‌آزماید، نه مسیر واقعی مشتری را. اتصال‌های موقت فرض‌های اصلی را بررسی‌نشده نگه می‌دارند."
                }
              },
              {
                "text": {
                  "en": "One ticket category with current policy retrieval, cited drafts, agent review, and basic outcome tracking.",
                  "fa": "یک دسته تیکت با بازیابی سیاست فعلی، پیش‌نویس منبع‌دار، بازبینی کارشناس و سنجش پایهٔ نتیجه."
                },
                "correct": true,
                "feedback": {
                  "en": "Correct. This crosses the workflow, protects the action boundary, and collects evidence about usefulness before expanding.",
                  "fa": "درست است. مسیر را کامل طی می‌کند، مرز اقدام را حفظ می‌کند و قبل از گسترش، شاهد کاربرد جمع می‌کند."
                }
              }
            ]
          },
          "practice": {
            "prompt": {
              "en": "Rank three candidate releases for Northstar and explain your first choice in terms a support manager would understand.",
              "fa": "سه انتشار پیشنهادی برای Northstar را رتبه‌بندی کن و انتخاب اول را با زبان قابل‌فهم برای مدیر پشتیبانی توضیح بده."
            },
            "placeholder": {
              "en": "Candidate | benefit | unknown | dependency | effort | reversible?\nFirst choice because…",
              "fa": "گزینه | فایده | ابهام | وابستگی | تلاش | قابل‌بازگشت؟\nانتخاب اول، چون…"
            },
            "checklist": [
              {
                "en": "Each candidate completes a user action.",
                "fa": "هر گزینه یک کار کاربر را کامل کند."
              },
              {
                "en": "List access and policy dependencies.",
                "fa": "وابستگی‌های دسترسی و سیاست را بنویس."
              },
              {
                "en": "State what you will deliberately postpone.",
                "fa": "بگو چه چیزی را آگاهانه عقب می‌اندازی."
              }
            ],
            "workedAnswer": {
              "en": "One possible ranking. Effort labels are estimates to check after inspecting the current system.\n\n1. FAQ lookup and reviewable draft. The agent opens a ticket, sees current approved passages, edits a draft and sends manually. Benefit: test whether finding and writing answers are meaningful bottlenecks. Dependencies: approved FAQ sources, integration into the agent's screen and a policy owner. Unknown: whether drafts actually save review effort. Estimated effort: small to medium. Reversal: disable suggestions; keep normal tickets working.\n\n2. Read-only billing investigation. An authorized agent opens a ticket, views the permitted invoice evidence and completes the response manually. Benefit: test the reported account-lookup delay. Dependencies: approved account mapping, billing access and a domain reviewer. Unknown: API availability and correctness of customer-to-account mapping. Estimated effort: medium, with substantial access uncertainty. Reversal: remove the lookup panel and use the existing billing process.\n\n3. Approved refund workflow. An authorized agent reviews a proposed refund and confirms it through a bounded integration. Benefit: reduce a later operational task. Dependencies: financial authorization, policy validation, duplicate prevention, audit and reconciliation. Estimated effort: large and uncertain. Money movement may not be simply reversible. This remains outside the current pilot.\n\nFirst choice: 'We can learn from a complete FAQ workflow sooner because its evidence and permission boundary are narrower. We are postponing billing and refunds, not assuming they are less valuable. If discovery shows almost all delay is invoice lookup, we will revisit the ranking rather than ship a low-value FAQ tool.'",
              "fa": "یک اولویت‌بندی ممکن. اندازه تلاش‌ها تخمین است و باید بعد از بررسی سیستم فعلی تأیید شود.\n\n۱. پیدا کردن FAQ و پیش‌نویس قابل بررسی. کارشناس تیکت را باز می‌کند، بخش‌های فعلی و تأییدشده را می‌بیند، پیش‌نویس را ویرایش می‌کند و دستی می‌فرستد. فایده: بررسی اینکه یافتن و نوشتن جواب واقعاً گلوگاه مهمی هست یا نه. وابستگی: منبع FAQ مجاز، حضور در صفحه کار کارشناس و مسئول سیاست. مجهول: آیا پیش‌نویس واقعاً از کار بررسی کم می‌کند؟ تلاش تخمینی: کم تا متوسط. برگشت: پیشنهادها خاموش شوند و تیکت عادی به کار ادامه دهد.\n\n۲. بررسی فقط‌خواندنی صورتحساب. کارشناس مجاز تیکت را باز می‌کند، مدرک مجاز صورتحساب را می‌بیند و پاسخ را دستی کامل می‌کند. فایده: بررسی تأخیر گزارش‌شده در یافتن اطلاعات حساب. وابستگی: نگاشت حساب تأییدشده، دسترسی صورتحساب و بازبین آشنا با موضوع. مجهول: در دسترس بودن API و درستی اتصال مشتری به حساب. تلاش تخمینی: متوسط، با ابهام جدی در دسترسی. برگشت: پنل بازیابی حذف و روند قبلی صورتحساب استفاده شود.\n\n۳. روند بازپرداخت با تأیید. کارشناس دارای اختیار، بازپرداخت پیشنهادی را بررسی و از اتصال محدود تأیید می‌کند. فایده: کاهش یک کار عملیاتی در مرحله بعد. وابستگی: اختیار مالی، بررسی سیاست، جلوگیری از تکرار، سابقه تغییر و تطبیق نتیجه. تلاش تخمینی: زیاد و نامطمئن. جابه‌جایی پول ممکن است به‌سادگی برگشت‌پذیر نباشد. این مورد خارج از پایلوت فعلی می‌ماند.\n\nانتخاب اول: «از یک روند کامل FAQ زودتر یاد می‌گیریم، چون منبع و مرز دسترسی محدودتر است. صورتحساب و بازپرداخت را عقب می‌اندازیم، نه اینکه فرض کنیم ارزش کمتری دارند. اگر کشف مسئله نشان دهد تقریباً همه تأخیر از یافتن صورتحساب است، اولویت را عوض می‌کنیم؛ ابزار FAQ کم‌ارزش را صرفاً برای تحویل نمی‌سازیم.»"
            }
          },
          "sources": [
            {
              "title": "GOV.UK — How the discovery phase works",
              "url": "https://www.gov.uk/service-manual/agile-delivery/how-the-discovery-phase-works"
            },
            {
              "title": "GOV.UK — Measuring the success of your service",
              "url": "https://www.gov.uk/service-manual/measuring-success/measuring-the-success-of-your-service"
            }
          ]
        },
        {
          "id": "m2-l4",
          "title": {
            "en": "Make a value case you can test",
            "fa": "ارزش پروژه را طوری حساب کن که بشود سنجید"
          },
          "minutes": 20,
          "objective": {
            "en": "Estimate useful capacity after adoption and full costs, then choose the evidence needed for a funding decision.",
            "fa": "با در نظر گرفتن میزان استفاده و همهٔ هزینه‌ها، ظرفیت آزادشده را برآورد کن و مشخص کن برای تصمیم دربارهٔ بودجه چه شواهدی لازم است."
          },
          "sections": [
            {
              "title": {
                "en": "Start with the decision and the comparison",
                "fa": "از تصمیم و گزینهٔ مقایسه شروع کن"
              },
              "body": {
                "en": "A value case answers a decision: should we fund a small pilot, expand it, change direction, or stop? Compare the proposed workflow with what the team actually does today, including existing search, macros, and manual work. Also consider a simpler improvement. An AI draft is not valuable merely because its model cost is low. Estimate weekly released hours as eligible tickets × fraction actually using the workflow × mean net minutes saved ÷ 60. Define every denominator. Net minutes include checking sources, editing, correcting mistakes, and handling failures. Count extra effort on abandoned attempts too; subtract it separately if those attempts are outside the used-ticket estimate. Use comparable arithmetic means or measured totals for this calculation. Northstar’s 15-minute median is not a mean and cannot supply an aggregate hours-saved estimate.",
                "fa": "برآورد ارزش باید به یک تصمیم جواب بدهد: برای یک آزمایش کوچک بودجه بگذاریم، آن را گسترش بدهیم، مسیر را عوض کنیم یا متوقف شویم؟ روند پیشنهادی را با کاری مقایسه کن که تیم الان واقعاً انجام می‌دهد؛ از جست‌وجو و پاسخ‌های آماده تا کار دستی. یک راه ساده‌تر را هم بررسی کن. ارزان بودن فراخوانی مدل به‌تنهایی به پیش‌نویس هوش مصنوعی ارزش نمی‌دهد. ساعت آزادشده در هفته را این‌طور برآورد کن: تعداد تیکت‌های واجد شرایط × سهم تیکت‌هایی که واقعاً از روند استفاده می‌کنند × میانگین خالص دقیقهٔ صرفه‌جویی‌شده ÷ ۶۰. مخرج هر نسبت را روشن کن. زمان خالص باید بررسی منبع، ویرایش، اصلاح اشتباه و رسیدگی به خطا را حساب کند. تلاش‌های نیمه‌کاره هم وقت می‌گیرند؛ اگر در برآورد تیکت‌های استفاده‌شده نیستند، زمانشان را جدا کم کن. برای این حساب از میانگین حسابیِ گروه‌های قابل‌مقایسه یا مجموع زمان اندازه‌گیری‌شده استفاده کن. میانهٔ ۱۵دقیقه‌ای Northstar میانگین نیست و نمی‌شود از آن مجموع ساعت صرفه‌جویی را حساب کرد."
              }
            },
            {
              "title": {
                "en": "Separate capacity, spending, and outcomes",
                "fa": "ظرفیت، خرج واقعی و نتیجه را جدا کن"
              },
              "body": {
                "en": "Released hours can let a team clear a backlog, improve service, or absorb growth. Multiplying those hours by a loaded hourly rate assigns a planning value; it does not prove that payroll falls. Ask the operating owner what work will use the capacity and the budget owner whether any spending actually changes. Keep customer waiting time and quality as separate outcomes unless there is a defensible valuation method. Do not count the same benefit twice as both labor savings and extra work completed. List one-time delivery and enablement costs, recurring software and infrastructure, monitoring, maintenance, and support. If review effort already reduced net minutes, do not subtract that same effort again as a separate labor cost. Make the model readable enough that the customer can challenge each assumption without understanding your implementation.",
                "fa": "ساعت آزادشده می‌تواند برای کم کردن کار عقب‌افتاده، بهتر کردن خدمت یا پاسخ به رشد حجم کار استفاده شود. ضرب این ساعت‌ها در هزینهٔ ساعتی نیروی کار، یک ارزش برای برنامه‌ریزی به دست می‌دهد؛ ثابت نمی‌کند حقوق پرداختی کمتر می‌شود. از مسئول عملیات بپرس این ظرفیت صرف چه کاری می‌شود و از مسئول بودجه بپرس آیا واقعاً خرجی تغییر می‌کند. زمان انتظار مشتری و کیفیت را جدا گزارش کن، مگر روش قابل‌دفاعی برای ارزش‌گذاری آن‌ها داشته باشی. یک منفعت را هم به‌عنوان کاهش هزینهٔ نیروی کار و هم به‌عنوان کار اضافهٔ انجام‌شده دوبار حساب نکن. هزینهٔ یک‌بارهٔ ساخت و آموزش، هزینهٔ جاری نرم‌افزار و زیرساخت، پایش، نگهداری و پشتیبانی را فهرست کن. اگر زمان بازبینی را قبلاً از دقیقهٔ خالص کم کرده‌ای، همان زمان را دوباره به‌عنوان هزینهٔ نیروی کار کم نکن. مدل را آن‌قدر روشن بنویس که مشتری بتواند هر فرض را به چالش بکشد، بدون اینکه جزئیات پیاده‌سازی را بداند."
              }
            },
            {
              "title": {
                "en": "Use a range to decide what to learn",
                "fa": "با چند سناریو مشخص کن چه چیزی را باید یاد بگیری"
              },
              "body": {
                "en": "Build an expected case and a conservative case, labeling observed inputs separately from assumptions. Vary uncertain drivers such as eligible volume, actual use, net time saved, and ongoing support effort. These scenarios are possibilities, not confidence intervals. Check whether the recommendation changes across them. If it does, buy evidence before buying the full rollout: instrument the workflow, observe representative users, and compare the simpler alternative. Agree a review date, spending limit, decision owner, and quality guardrails. A small pilot may be justified by what it can teach even when broad deployment is not yet justified. At the review, replace assumptions with comparable observations and explain remaining uncertainty. Preserve the original forecast so nobody quietly changes the success definition after seeing the results.",
                "fa": "یک حالت مورد انتظار و یک حالت محافظه‌کارانه بساز و دادهٔ مشاهده‌شده را از فرض جدا علامت بزن. عامل‌های نامطمئن مثل حجم کار واجد شرایط، استفادهٔ واقعی، زمان خالص آزادشده و زحمت پشتیبانی را تغییر بده. این سناریوها حالت‌های ممکن‌اند، نه فاصلهٔ اطمینان آماری. ببین پیشنهادت بین آن‌ها عوض می‌شود یا نه. اگر عوض می‌شود، قبل از خرج برای انتشار گسترده، برای جمع کردن شواهد هزینه کن: روند را قابل‌اندازه‌گیری کن، کاربران مختلف را در کار واقعی ببین و گزینهٔ ساده‌تر را مقایسه کن. تاریخ بازبینی، سقف هزینه، مسئول تصمیم و حدهای محافظ کیفیت را مشخص کن. آزمایش کوچک ممکن است به خاطر چیزی که یاد می‌دهد ارزش داشته باشد، حتی اگر گسترش هنوز توجیه نشده باشد. در بازبینی، فرض‌ها را با مشاهده‌های قابل‌مقایسه جایگزین کن و بگو چه چیزهایی هنوز نامطمئن‌اند. پیش‌بینی اولیه را نگه دار تا بعد از دیدن نتیجه، تعریف موفقیت بی‌سروصدا عوض نشود."
              }
            }
          ],
          "example": {
            "title": {
              "en": "A positive forecast with a fragile margin",
              "fa": "پیش‌بینی مثبت با حاشیهٔ کم"
            },
            "body": {
              "en": "NEW SYNTHETIC SCENARIO: these adoption, mean-time, and monetary inputs are teaching assumptions, not Northstar measurements or its existing median baselines. Assume 300 eligible tickets each week. Expected use is 60%, with three net minutes saved per used ticket after all incremental effort. That releases 300 × 0.60 × 3 ÷ 60 = 9 hours. At an assumed €40 per hour, capacity value is €360 per week. Recurring costs are €120 weekly. Allocate €2,400 of setup over a chosen 12-week planning horizon: €200 weekly, not a recurring bill. Expected net planning value is €40 weekly, or €480 over 12 weeks. In a conservative case, 25% use and one net minute release 1.25 hours, valued at €50; net planning value becomes −€270 weekly. Neither case proves cash savings. Recommend a bounded evidence-gathering pilot before expansion. The sponsor and operations owner should test whether use and net time hold, whether the released time is useful, and whether quality stays within agreed limits.",
              "fa": "سناریوی فرضی جدید: میزان استفاده، میانگین زمان و مبلغ‌های این مثال فقط فرض آموزشی‌اند؛ نه اندازه‌گیری Northstar هستند و نه جایگزین میانه‌های قبلی آن. فرض کن هر هفته ۳۰۰ تیکت واجد شرایط داریم. در حالت مورد انتظار، استفاده ۶۰درصد است و بعد از حساب کردن همهٔ زحمت اضافه، برای هر تیکت استفاده‌شده سه دقیقهٔ خالص آزاد می‌شود. پس ۳۰۰ × ۰٫۶۰ × ۳ ÷ ۶۰ = ۹ ساعت آزاد می‌شود. با ارزش فرضی هر ساعت ۴۰ یورو، ارزش ظرفیت هفتگی ۳۶۰ یورو است. هزینهٔ جاری هفته‌ای ۱۲۰ یورو است. هزینهٔ راه‌اندازی ۲٬۴۰۰ یورو را برای برنامه‌ریزی روی ۱۲ هفته پخش کن: هفته‌ای ۲۰۰ یورو؛ این قبض تکرارشونده نیست. ارزش خالص برنامه‌ریزی هفته‌ای ۴۰ یورو یا در ۱۲ هفته ۴۸۰ یورو می‌شود. در حالت محافظه‌کارانه، استفادهٔ ۲۵درصدی و یک دقیقهٔ خالص، ۱٫۲۵ ساعت با ارزش ۵۰ یورو آزاد می‌کند؛ ارزش خالص برنامه‌ریزی به منفی ۲۷۰ یورو در هفته می‌رسد. هیچ‌کدام صرفه‌جویی نقدی را ثابت نمی‌کنند. قبل از گسترش، یک آزمایش محدود برای جمع کردن شواهد پیشنهاد بده. حامی پروژه و مسئول عملیات باید ببینند میزان استفاده و زمان خالص چقدر پایدارند، ظرفیت آزادشده واقعاً به کار می‌آید یا نه و کیفیت در حد توافق‌شده می‌ماند یا نه."
            }
          },
          "takeaway": {
            "en": "A credible value case exposes the assumptions that could change the decision.",
            "fa": "برآورد ارزش قابل‌اعتماد، فرض‌هایی را روشن می‌کند که ممکن است تصمیم را عوض کنند."
          },
          "exercise": {
            "prompt": {
              "en": "The synthetic expected case is positive, but the conservative case is negative. Which recommendation does this evidence support best?",
              "fa": "حالت مورد انتظار در مثال فرضی مثبت است، ولی حالت محافظه‌کارانه منفی است. این شواهد بیشتر از کدام پیشنهاد پشتیبانی می‌کنند؟"
            },
            "options": [
              {
                "text": {
                  "en": "Fund the full 12-week expansion because the expected capacity valuation exceeds the planned costs.",
                  "fa": "چون ارزش ظرفیت در حالت مورد انتظار از هزینهٔ برنامه‌ریزی‌شده بیشتر است، بودجهٔ گسترش کامل ۱۲هفته‌ای را بدهیم."
                },
                "correct": false,
                "feedback": {
                  "en": "That may become a reasonable decision with stronger evidence and an explicit risk appetite. Here, use and time savings are assumptions, the margin is small, and a plausible downside reverses the result.",
                  "fa": "با شواهد قوی‌تر و پذیرش روشن ریسک، شاید این تصمیم منطقی شود. اما اینجا استفاده و صرفه‌جویی زمان فرض‌اند، حاشیه کم است و یک حالت منفیِ ممکن نتیجه را عوض می‌کند."
                }
              },
              {
                "text": {
                  "en": "Run a capped pilot to measure actual use, mean net effort, quality, and useful redeployment of time; review before committing to expansion.",
                  "fa": "یک آزمایش با سقف هزینه اجرا کنیم تا استفادهٔ واقعی، میانگین زحمت خالص، کیفیت و استفادهٔ مفید از زمان آزادشده را بسنجیم؛ بعد برای گسترش تصمیم بگیریم."
                },
                "correct": true,
                "feedback": {
                  "en": "Yes. This targets the assumptions that change the decision. Include the cheaper non-AI comparison, an accountable decision owner, a date, and unchanged quality guardrails.",
                  "fa": "درست است. این کار سراغ فرض‌هایی می‌رود که تصمیم را عوض می‌کنند. گزینهٔ ارزان‌ترِ بدون هوش مصنوعی، مسئول تصمیم، تاریخ بازبینی و همان حدهای محافظ کیفیت را هم مشخص کن."
                }
              },
              {
                "text": {
                  "en": "Reject further investigation because the conservative case cannot recover the setup allocation.",
                  "fa": "چون حالت محافظه‌کارانه هزینهٔ تخصیص‌یافتهٔ راه‌اندازی را جبران نمی‌کند، بررسی بیشتر را کنار بگذاریم."
                },
                "correct": false,
                "feedback": {
                  "en": "A conservative scenario is not an observed result. A cheap, reversible pilot can be worth funding to resolve uncertainty. Compare its learning value and cost before rejecting every next step.",
                  "fa": "سناریوی محافظه‌کارانه نتیجهٔ مشاهده‌شده نیست. یک آزمایش ارزان و قابل‌برگشت ممکن است برای کم کردن ابهام ارزش داشته باشد. قبل از کنار گذاشتن همهٔ قدم‌های بعدی، ارزش یادگیری و هزینهٔ آن را مقایسه کن."
                }
              }
            ]
          },
          "practice": {
            "prompt": {
              "en": "Recalculate the synthetic case at 40% use and two mean net minutes saved. Keep 300 eligible tickets, €40/hour, €120 weekly running cost, and the €200 weekly setup allocation. Write a four-line decision note: released hours, planning value, what it does not prove, and the next decision with owner and evidence.",
              "fa": "مثال فرضی را با استفادهٔ ۴۰درصدی و میانگین دو دقیقهٔ خالص دوباره حساب کن. ۳۰۰ تیکت واجد شرایط، ارزش ساعتی ۴۰ یورو، هزینهٔ جاری هفتگی ۱۲۰ یورو و سهم هفتگی ۲۰۰یورویی راه‌اندازی ثابت بمانند. یک یادداشت تصمیم چهارخطی بنویس: ساعت آزادشده، ارزش برنامه‌ریزی، چیزی که این حساب ثابت نمی‌کند و تصمیم بعدی با مسئول و شاهد لازم."
            },
            "placeholder": {
              "en": "Hours = … Planning value = … This does not establish … Owner / review date / evidence / decision = …",
              "fa": "ساعت = … ارزش برنامه‌ریزی = … این حساب ثابت نمی‌کند که … مسئول / تاریخ بازبینی / شاهد / تصمیم = …"
            },
            "checklist": [
              {
                "en": "Use eligible volume and actual use; do not substitute a median for a mean.",
                "fa": "حجم واجد شرایط و استفادهٔ واقعی را حساب کن؛ میانه را جای میانگین نگذار."
              },
              {
                "en": "Show recurring and allocated setup costs separately, and distinguish capacity from cash savings.",
                "fa": "هزینهٔ جاری و سهم راه‌اندازی را جدا نشان بده و ظرفیت را از صرفه‌جویی نقدی جدا کن."
              },
              {
                "en": "Name an owner and a review trigger, with quality and meaningful use of released time.",
                "fa": "مسئول و شرط بازبینی را مشخص کن و کیفیت و استفادهٔ مفید از زمان آزادشده را در نظر بگیر."
              }
            ],
            "workedAnswer": {
              "en": "300 × 0.40 × 2 ÷ 60 = 4 hours per week. Capacity valuation is 4 × €40 = €160; after €120 running cost it is €40, and after the €200 setup allocation it is −€160 per week over the chosen horizon. This is a hypothetical capacity calculation, not measured benefit or payroll savings. Ask the sponsor and operations owner to review a capped pilot after an agreed measurement window. Measure comparable mean total effort, actual use, rework, and whether backlog work benefits; retain the quality gates. Compare a simpler FAQ lookup. Expansion needs a revised, defensible value case or an explicitly agreed nonfinancial benefit. A setup allocation helps compare the whole project; once a cost is genuinely sunk, a later continue/stop decision should compare future incremental costs and benefits rather than spend more merely to recover the past.",
              "fa": "۳۰۰ × ۰٫۴۰ × ۲ ÷ ۶۰ = ۴ ساعت در هفته. ارزش ظرفیت ۴ × ۴۰ = ۱۶۰ یورو است؛ با کم کردن ۱۲۰ یورو هزینهٔ جاری، ۴۰ یورو می‌ماند و با کم کردن سهم ۲۰۰یورویی راه‌اندازی، در بازهٔ انتخابی هفته‌ای منفی ۱۶۰ یورو می‌شود. این حساب فرضیِ ظرفیت است، نه منفعت اندازه‌گیری‌شده یا کاهش حقوق پرداختی. از حامی و مسئول عملیات بخواه بعد از یک بازهٔ توافق‌شده، آزمایش با سقف هزینه را بازبینی کنند. میانگین قابل‌مقایسهٔ کل زحمت، استفادهٔ واقعی، دوباره‌کاری و اثر بر کار عقب‌افتاده را بسنج و حدهای کیفیت را نگه دار. جست‌وجوی ساده‌تر در سؤال‌های رایج را هم مقایسه کن. برای گسترش، برآورد ارزش تازه و قابل‌دفاع یا منفعت غیرمالیِ صریحاً توافق‌شده لازم است. تخصیص هزینهٔ راه‌اندازی به مقایسهٔ کل پروژه کمک می‌کند؛ اما وقتی هزینه واقعاً انجام شده و قابل‌بازگشت نیست، تصمیم بعدی برای ادامه یا توقف باید بر هزینه و منفعت اضافهٔ آینده تکیه کند، نه خرج بیشتر فقط برای جبران گذشته."
            }
          },
          "sources": [
            {
              "title": "GOV.UK — Measuring the benefits of your service",
              "url": "https://www.gov.uk/service-manual/measuring-success/measuring-service-benefits"
            },
            {
              "title": "OpenAI — Forward Deployed Engineer, Munich",
              "url": "https://openai.com/careers/forward-deployed-engineer-munich-munich-germany/"
            }
          ]
        }
      ]
    },
    {
      "id": "m3",
      "title": {
        "en": "Connect messy systems",
        "fa": "سیستم‌های نامرتب را به هم وصل کن"
      },
      "subtitle": {
        "en": "Build a trustworthy path from customer data to useful software.",
        "fa": "از دادهٔ مشتری تا نرم‌افزار مفید، مسیر قابل‌اعتماد بساز."
      },
      "icon": "database",
      "lessons": [
        {
          "id": "m3-l1",
          "title": {
            "en": "Make a data contract before a pipeline",
            "fa": "قبل از پایپ‌لاین، قرارداد داده بساز"
          },
          "minutes": 15,
          "objective": {
            "en": "Define what a record means, where it came from, and when it is safe to use.",
            "fa": "معنای رکورد، منبع آن و شرایط استفادهٔ مطمئن را تعریف کن."
          },
          "sections": [
            {
              "title": {
                "en": "Inspect the actual shape",
                "fa": "شکل واقعی را ببین"
              },
              "body": {
                "en": "Ask for an approved representative sample, not only a schema diagram. Inspect missing IDs, duplicate records, inconsistent time zones, changed status values, and joins that fail. A field named customer_id can mean an account in one system and a person in another. Clarify meaning and ownership before normalizing names. Preserve source identifiers so you can explain a transformation and investigate mistakes.",
                "fa": "نمونهٔ نماینده و مجاز بخواه، نه فقط نمودار schema. شناسه‌های خالی، رکورد تکراری، منطقهٔ زمانی متفاوت، مقدارهای وضعیت عوض‌شده و اتصال ناموفق را بررسی کن. customer_id ممکن است در یک سیستم حساب و در دیگری شخص باشد. قبل از یکسان‌سازی نام‌ها، معنا و مسئولش را روشن کن. شناسهٔ منبع را نگه دار تا بتوانی تبدیل داده را توضیح بدهی و اشتباه را پیگیری کنی."
              }
            },
            {
              "title": {
                "en": "Define quality as behavior",
                "fa": "کیفیت را با رفتار مشخص کن"
              },
              "body": {
                "en": "A small data contract states required fields, types, allowed values, key uniqueness, freshness expectations, and what happens on failure. Missing tenant identity should prevent a record entering a usable shared index. A missing optional phone number may not matter. Reject, quarantine, or accept with a warning according to the field’s purpose; do not silently invent values to make a dataset appear complete.",
                "fa": "قرارداد کوچک داده، فیلدهای لازم، نوع، مقدارهای مجاز، یکتایی کلید، انتظار تازگی و رفتار هنگام خطا را مشخص می‌کند. نبود هویت tenant باید مانع ورود رکورد به ایندکس مشترک قابل‌استفاده شود. نبود شماره‌تلفن اختیاری شاید مهم نباشد. براساس کاربرد فیلد، رد کن، جدا نگه دار یا با هشدار بپذیر؛ برای کامل نشان دادن داده بی‌سروصدا مقدار نساز."
              }
            },
            {
              "title": {
                "en": "Make provenance queryable",
                "fa": "رد منبع را قابل‌جست‌وجو کن"
              },
              "body": {
                "en": "Keep source system, source record ID, observed version, ingestion time, and transformation version where useful. Store timestamps consistently while retaining the information needed to reconstruct the source’s meaning. Check row counts and join coverage at each stage. Database constraints protect structural rules; they do not prove that a policy is correct or current. Assign a human owner to business meaning and freshness decisions.",
                "fa": "هر جا لازم است سیستم منبع، شناسهٔ رکورد، نسخهٔ مشاهده‌شده، زمان دریافت و نسخهٔ تبدیل را نگه دار. زمان‌ها را یکدست ذخیره کن و اطلاعات لازم برای بازسازی معنای منبع را حفظ کن. تعداد ردیف و پوشش join را در هر مرحله بسنج. قیدهای دیتابیس قواعد ساختاری را حفظ می‌کنند؛ اما ثابت نمی‌کنند سیاست درست یا به‌روز است. برای معنا و تازگی داده مسئول انسانی تعیین کن."
              }
            }
          ],
          "example": {
            "title": {
              "en": "A join that looks clean",
              "fa": "اتصالی که ظاهراً تمیز است"
            },
            "body": {
              "en": "Of 100 synthetic ticket rows, eight lack an account ID and three other rows have conflicting duplicate ticket IDs. Joining by customer name can merge unrelated accounts. Quarantine those 11 ambiguous rows, retain original identifiers, and ask the source owner for a reliable mapping. Report the 89 unambiguous rows and the 11 exceptions explicitly.",
              "fa": "از ۱۰۰ ردیف فرضی تیکت، هشت ردیف شناسهٔ حساب ندارند و سه ردیف دیگر شناسهٔ تکراری و متناقض دارند. اتصال با نام مشتری می‌تواند حساب‌های نامرتبط را یکی کند. این ۱۱ ردیف مبهم را جدا کن، شناسه‌های اصلی را نگه دار و از مسئول منبع نگاشت معتبر بخواه. ۸۹ ردیف بدون ابهام و ۱۱ استثنا را روشن گزارش کن."
            }
          },
          "takeaway": {
            "en": "Trust comes from explicit meaning, visible exceptions, and a traceable source.",
            "fa": "اعتماد از معنای روشن، استثناهای قابل‌دیدن و منبع قابل‌پیگیری می‌آید."
          },
          "exercise": {
            "prompt": {
              "en": "A policy document has no tenant ID. What should the ingestion pipeline do?",
              "fa": "یک سند سیاست شناسهٔ tenant ندارد. پایپ‌لاین دریافت چه کند؟"
            },
            "options": [
              {
                "text": {
                  "en": "Keep it out of the searchable corpus and send a visible exception to the data owner.",
                  "fa": "آن را وارد مجموعهٔ قابل‌جست‌وجو نکند و استثنای قابل‌پیگیری برای مسئول داده بسازد."
                },
                "correct": true,
                "feedback": {
                  "en": "Correct. Preserve the record for authorized diagnosis, but do not make it retrievable until its permitted scope is known.",
                  "fa": "درست است. رکورد را برای بررسی مجاز نگه دار، اما تا روشن شدن محدودهٔ مجاز، قابل‌بازیابی‌اش نکن."
                }
              },
              {
                "text": {
                  "en": "Index it globally and ask the model to avoid showing it to the wrong users.",
                  "fa": "آن را عمومی ایندکس کند و از مدل بخواهد به افراد اشتباه نشانش ندهد."
                },
                "correct": false,
                "feedback": {
                  "en": "A prompt cannot replace an enforced access decision. Authorization must constrain retrieval before protected content reaches the model.",
                  "fa": "پرامپت جای تصمیم اجرایی دسترسی را نمی‌گیرد. مجوز باید قبل از رسیدن محتوای محافظت‌شده به مدل، بازیابی را محدود کند."
                }
              },
              {
                "text": {
                  "en": "Assign the most common tenant so ingestion can continue.",
                  "fa": "رایج‌ترین tenant را به آن بدهد تا دریافت ادامه پیدا کند."
                },
                "correct": false,
                "feedback": {
                  "en": "Guessing a security-relevant identity can expose information to the wrong users. Completeness is not worth inventing a trust boundary.",
                  "fa": "حدس زدن هویت مرتبط با دسترسی ممکن است اطلاعات را به کاربر اشتباه نشان دهد. کامل بودن داده ارزش ساختن مرز اعتماد فرضی را ندارد."
                }
              }
            ]
          },
          "practice": {
            "prompt": {
              "en": "Write a data contract for a Northstar policy record, including a failure action for every required field.",
              "fa": "برای رکورد سیاست Northstar قرارداد داده بنویس؛ برای هر فیلد اجباری، رفتار هنگام خطا را هم تعیین کن."
            },
            "placeholder": {
              "en": "Field | meaning | required? | rule | failure action | source owner",
              "fa": "فیلد | معنا | اجباری؟ | قاعده | رفتار خطا | مسئول منبع"
            },
            "checklist": [
              {
                "en": "Include document identity, tenant scope, and policy validity.",
                "fa": "هویت سند، محدودهٔ tenant و اعتبار سیاست را بگنجان."
              },
              {
                "en": "Keep source provenance.",
                "fa": "رد منبع را نگه دار."
              },
              {
                "en": "Distinguish rejected records from accepted records with warnings.",
                "fa": "رکورد ردشده را از رکورد پذیرفته‌شده با هشدار جدا کن."
              }
            ],
            "workedAnswer": {
              "en": "Proposed policy-record contract. Ask the actual source owner to accept the meanings and failure actions.\n\ndocument_id | required stable source identity, nonempty | missing: quarantine, never invent a new ID from the title | document-system owner.\nsource_uri | required pointer to an approved source that a reviewer can trace | missing or outside the approved source set: quarantine | document-system owner.\nversion | required authoritative version or documented immutable revision identifier | missing: quarantine; conflicting content under the same revision: needs owner review | document-system owner.\ntenant_id and access_scope | required trusted metadata mapped to server permissions | missing, unknown or ambiguous: exclude from retrieval and raise a visible review item; never default to global access | access owner.\napproval_status | required value from the agreed vocabulary | only approved material may enter the answer index; draft or withdrawn material stays excluded | policy owner.\neffective_from | required timestamp with timezone | invalid or absent: quarantine | policy owner.\neffective_to | nullable, meaning open-ended only if that is the agreed source meaning | invalid interval: quarantine; future or expired policy: retain for audit but exclude from current-policy retrieval | policy owner.\nbody | required nonempty extracted text tied to the source version | empty or failed extraction: quarantine | ingestion owner.\ningested_at and parser_version | required pipeline-generated provenance | failed provenance write: reject the ingestion transaction | ingestion owner.\n\nOptional display title may be accepted with a warning and an ID-based label. That is different from accepting missing access metadata. Report accepted, excluded and quarantined counts separately. A record count alone does not prove that the correct policy is retrievable.",
              "fa": "قرارداد پیشنهادی رکورد سیاست. مسئول واقعی منبع باید معنی فیلدها و اقدام هنگام خطا را بپذیرد.\n\ndocument_id | شناسه ثابت منبع، اجباری و غیرخالی | در نبود آن: کنارگذاشتن برای بررسی؛ هرگز از عنوان، شناسه تازه نساز | مسئول سامانه اسناد.\nsource_uri | ارجاع اجباری به منبع تأییدشده که بازبین بتواند دنبال کند | نبودن یا خارج‌بودن از مجموعه منابع مجاز: کنارگذاشتن برای بررسی | مسئول سامانه اسناد.\nversion | نسخه معتبر منبع یا شناسه بازبینی تغییرناپذیرِ مستند، اجباری | نبودن: کنارگذاشتن؛ محتوای متعارض با همان نسخه: بررسی مسئول منبع | مسئول سامانه اسناد.\ntenant_id و access_scope | فراداده قابل اعتماد و اجباری با نگاشت به مجوزهای سرور | نبودن، ناشناخته یا مبهم بودن: حذف از بازیابی و ایجاد مورد بررسی قابل مشاهده؛ هرگز دسترسی همگانی را پیش‌فرض نکن | مسئول دسترسی.\napproval_status | مقدار اجباری از واژه‌های توافق‌شده | فقط محتوای تأییدشده وارد نمایه پاسخ شود؛ پیش‌نویس و سند پس‌گرفته‌شده خارج بماند | مسئول سیاست.\neffective_from | زمان شروع اعتبار همراه منطقه زمانی، اجباری | نامعتبر یا غایب: کنارگذاشتن برای بررسی | مسئول سیاست.\neffective_to | می‌تواند خالی باشد؛ فقط اگر معنی توافق‌شده منبع «بدون پایان» باشد | بازه نامعتبر: کنارگذاشتن؛ سیاست آینده یا منقضی: نگهداری برای سابقه، حذف از بازیابی سیاست فعلی | مسئول سیاست.\nbody | متن استخراج‌شده غیرخالی و اجباری، متصل به نسخه منبع | متن خالی یا شکست استخراج: کنارگذاشتن برای بررسی | مسئول ورود داده.\ningested_at و parser_version | اطلاعات منشأ اجباری که خط لوله تولید می‌کند | شکست ثبت منشأ: رد تراکنش ورود داده | مسئول ورود داده.\n\nعنوان نمایشی اختیاری را می‌توان با هشدار پذیرفت و به‌جایش برچسب شناسه نشان داد. این با پذیرش فراداده دسترسی ناقص فرق دارد. تعداد رکوردهای پذیرفته، خارج‌شده و کنارگذاشته‌شده را جدا گزارش کن. تعداد رکورد به‌تنهایی ثابت نمی‌کند سیاست درست قابل بازیابی است."
            }
          },
          "sources": [
            {
              "title": "PostgreSQL — Constraints",
              "url": "https://www.postgresql.org/docs/current/ddl-constraints.html"
            },
            {
              "title": "OWASP — Authorization Cheat Sheet",
              "url": "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html"
            }
          ]
        },
        {
          "id": "m3-l2",
          "title": {
            "en": "Survive retries and duplicate events",
            "fa": "تکرار درخواست و رویداد تکراری را مدیریت کن"
          },
          "minutes": 18,
          "objective": {
            "en": "Design synchronization that handles repeated delivery, uncertain outcomes, and stale updates.",
            "fa": "همگام‌سازی را برای تحویل تکراری، نتیجهٔ نامعلوم و به‌روزرسانی قدیمی طراحی کن."
          },
          "sections": [
            {
              "title": {
                "en": "A timeout is an unknown outcome",
                "fa": "timeout یعنی نتیجه نامعلوم است"
              },
              "body": {
                "en": "When a request times out, the remote service may have completed the action and lost the response. Retrying blindly can duplicate side effects. An idempotency key identifies one intended operation across retries; generating a new key for every attempt defeats its purpose. Read the provider’s exact contract, including retention and parameter rules. Idempotency reduces duplicate effects within that contract; it does not make every distributed workflow exactly once.",
                "fa": "وقتی درخواست timeout می‌شود، سرویس مقصد شاید کار را انجام داده و پاسخ گم شده باشد. تکرار بی‌حساب می‌تواند اثر جانبی را دوباره ایجاد کند. کلید idempotency یک عملیات موردنظر را در تلاش‌های دوباره مشخص می‌کند؛ ساختن کلید تازه برای هر تلاش هدف آن را از بین می‌برد. قرارداد دقیق سرویس، از جمله مدت نگهداری و قواعد پارامتر را بخوان. این روش در محدودهٔ همان قرارداد اثر تکراری را کم می‌کند؛ هر جریان توزیع‌شده‌ای را دقیقاً یک‌بار نمی‌کند."
              }
            },
            {
              "title": {
                "en": "Separate delivery from state",
                "fa": "تحویل را از وضعیت جدا کن"
              },
              "body": {
                "en": "For incoming events, record a stable event identity and make duplicate handling safe under concurrency. Persist acceptance before acknowledging successful receipt. A durable queue can separate receiving from processing. Duplicate suppression does not solve out-of-order updates: use a reliable resource version or retrieve authoritative current state when the provider’s event ordering is not guaranteed. Never infer ordering from arrival time alone.",
                "fa": "برای رویداد ورودی، هویت ثابت رویداد را ثبت کن و مدیریت تکرار را در اجرای هم‌زمان ایمن بساز. قبل از تأیید دریافت موفق، پذیرش را پایدار ذخیره کن. صف پایدار می‌تواند دریافت را از پردازش جدا کند. حذف تکرار، به‌روزرسانی خارج از ترتیب را حل نمی‌کند: از نسخهٔ معتبر منبع استفاده کن یا وقتی ترتیب تضمین نیست، وضعیت فعلی معتبر را بگیر. ترتیب را فقط از زمان رسیدن حدس نزن."
              }
            },
            {
              "title": {
                "en": "Bound failure recovery",
                "fa": "بازیابی را محدود و قابل‌دیدن کن"
              },
              "body": {
                "en": "Retry transient failures with bounded backoff and jitter; respect provider rate-limit guidance. Authentication and validation errors usually need correction, not endless retries. Keep attempt count, last error, and next retry time visible. After a defined limit, route the item to review. A periodic reconciliation compares local state with the source so missed events do not remain invisible forever.",
                "fa": "خطاهای موقت را با فاصلهٔ افزایشی محدود و کمی پراکندگی زمانی دوباره امتحان کن؛ راهنمای محدودیت نرخ سرویس را رعایت کن. خطای احراز هویت و اعتبارسنجی معمولاً به اصلاح نیاز دارد، نه تکرار بی‌پایان. تعداد تلاش، آخرین خطا و زمان تلاش بعدی را قابل‌دیدن نگه دار. بعد از حد مشخص، مورد را به بررسی بفرست. تطبیق دوره‌ای وضعیت محلی با منبع باعث می‌شود رویدادهای ازدست‌رفته برای همیشه پنهان نمانند."
              }
            }
          ],
          "example": {
            "title": {
              "en": "The stale policy event",
              "fa": "رویداد قدیمی سیاست"
            },
            "body": {
              "en": "Policy version 8 arrives, then version 7 arrives later. Deduplicating event IDs alone would still allow version 7 to overwrite version 8. If the source provides reliable versions, apply only a newer version; otherwise fetch authoritative current policy state. Keep the stale event in an audit record.",
              "fa": "نسخهٔ ۸ سیاست می‌رسد و بعد نسخهٔ ۷ دیرتر می‌آید. حذف تکرار شناسهٔ رویداد به‌تنهایی جلوی جایگزینی نسخهٔ ۸ با ۷ را نمی‌گیرد. اگر منبع نسخهٔ معتبر دارد، فقط نسخهٔ جدیدتر را اعمال کن؛ وگرنه وضعیت فعلی معتبر سیاست را بگیر. رویداد قدیمی را در سابقهٔ بررسی نگه دار."
            }
          },
          "takeaway": {
            "en": "Plan for repeated delivery and uncertain outcomes; verify the provider’s actual guarantees.",
            "fa": "برای تحویل تکراری و نتیجهٔ نامعلوم برنامه داشته باش؛ تضمین واقعی سرویس را بررسی کن."
          },
          "exercise": {
            "prompt": {
              "en": "An approved ticket-note creation times out. The provider supports idempotent creation. What is the safest retry?",
              "fa": "ساخت یادداشت مجاز تیکت timeout می‌شود. سرویس ساخت idempotent را پشتیبانی می‌کند. امن‌ترین تکرار چیست؟"
            },
            "options": [
              {
                "text": {
                  "en": "Retry immediately without a key until you receive success.",
                  "fa": "بدون کلید فوراً تکرار کن تا پاسخ موفق بگیری."
                },
                "correct": false,
                "feedback": {
                  "en": "This can duplicate effects and overload a struggling dependency. Both operation identity and bounded retries matter.",
                  "fa": "این کار می‌تواند اثر را تکرار کند و وابستگی مشکل‌دار را زیر فشار ببرد. هم هویت عملیات و هم تعداد و فاصلهٔ محدود تلاش مهم‌اند."
                }
              },
              {
                "text": {
                  "en": "Repeat the same intended request with the same idempotency key, following the provider’s retry rules.",
                  "fa": "همان درخواست موردنظر را با همان کلید idempotency و طبق قواعد تکرار سرویس بفرست."
                },
                "correct": true,
                "feedback": {
                  "en": "Correct. The stable key lets the provider recognize the same operation. Confirm its documented retention, parameter matching, and error behavior.",
                  "fa": "درست است. کلید ثابت به سرویس کمک می‌کند همان عملیات را بشناسد. مدت نگهداری، تطبیق پارامتر و رفتار خطا را از مستندات تأیید کن."
                }
              },
              {
                "text": {
                  "en": "Generate a new key so the provider treats the retry as fresh.",
                  "fa": "کلید تازه بساز تا سرویس تکرار را درخواست جدید ببیند."
                },
                "correct": false,
                "feedback": {
                  "en": "A fresh key represents a new operation and can create a second note if the first request already succeeded.",
                  "fa": "کلید تازه عملیات تازه را نشان می‌دهد و اگر درخواست اول انجام شده باشد، ممکن است یادداشت دوم بسازد."
                }
              }
            ]
          },
          "practice": {
            "prompt": {
              "en": "Describe the state transitions for one policy-sync item: received, persisted, processed, retrying, and needs review.",
              "fa": "تغییر وضعیت یک مورد همگام‌سازی سیاست را توضیح بده: دریافت‌شده، ذخیره‌شده، پردازش‌شده، در حال تکرار و نیازمند بررسی."
            },
            "placeholder": {
              "en": "State… Durable record… Next action… Duplicate behavior… Stale update behavior…",
              "fa": "وضعیت… رکورد پایدار… اقدام بعدی… رفتار تکرار… رفتار نسخهٔ قدیمی…"
            },
            "checklist": [
              {
                "en": "Reuse operation identity across retries.",
                "fa": "در تلاش‌های دوباره هویت عملیات را حفظ کن."
              },
              {
                "en": "Handle duplicates and ordering separately.",
                "fa": "تکرار و ترتیب را جدا مدیریت کن."
              },
              {
                "en": "Define a retry limit and reconciliation step.",
                "fa": "حد تکرار و مرحلهٔ تطبیق تعریف کن."
              }
            ],
            "workedAnswer": {
              "en": "A proposed state machine for one synthetic policy-sync event. Its retry limits are exercise choices.\n\nReceived: validate the source, event ID, policy ID, version and payload shape. This state may exist only in memory. An invalid identity goes to visible review; do not acknowledge successful processing.\nPersisted: store the immutable event and queued-work record durably, then acknowledge acceptance. The stable identity is source plus event ID. The same identity with the same payload reuses the existing job; different content under that identity is a conflict for review.\nProcessing: a worker claims the durable job. Apply the source version rule separately from deduplication. A lower version is a recorded late arrival, not a replacement for the newer policy.\nProcessed: within one database transaction, record the accepted local effect, resulting policy state and processed receipt. A failure before commit leaves none of that attempt's effects. This statement covers local database changes, not a remote API or search index.\nRetrying: for a transient failure, reuse the event identity with bounded backoff and jitter; allow at most three total attempts within fifteen minutes. Record attempts and the next eligible time. A permanent validation failure does not enter this loop.\nNeeds review: permanent failures, conflicting identities or exhausted attempts have a reason, source reference and named owner. Requeue only after a recorded decision or corrected source event.\n\nReconcile the accepted source versions with the destination daily in this exercise. If indexing is a separate side effect, persist an indexing job with the database update and retry it independently; do not label the item fully indexed merely because the database committed.",
              "fa": "ماشین حالت پیشنهادی برای یک رویداد ساختگی همگام‌سازی سیاست. سقف تلاش‌ها انتخاب تمرینی است.\n\nدریافت‌شده: منبع، شناسه رویداد، شناسه سیاست، نسخه و ساختار محتوا را اعتبارسنجی کن. این وضعیت ممکن است فقط در حافظه باشد. هویت نامعتبر به بررسی قابل مشاهده می‌رود؛ پردازش موفق را تأیید نکن.\nثبت‌شده: رویداد تغییرناپذیر و کار در صف را ماندگار ذخیره کن، سپس پذیرش را تأیید کن. هویت ثابت، ترکیب منبع و شناسه رویداد است. همان هویت با همان محتوا به کار موجود اشاره می‌کند؛ محتوای متفاوت با همان هویت، تعارض نیازمند بررسی است.\nدر حال پردازش: پردازشگر کار ماندگار را برمی‌دارد. قاعده نسخه منبع را جدا از حذف تکرار اعمال کن. نسخه پایین‌تر به‌عنوان ورود دیرهنگام ثبت می‌شود و جای سیاست جدیدتر را نمی‌گیرد.\nپردازش‌شده: در یک تراکنش پایگاه داده، اثر محلی پذیرفته‌شده، وضعیت سیاست و رسید پردازش را ثبت کن. شکست پیش از commit هیچ‌کدام از اثرهای آن تلاش را باقی نمی‌گذارد. این فقط تغییرات همان پایگاه داده را پوشش می‌دهد، نه API دوردست یا نمایه جست‌وجو را.\nتلاش مجدد: برای خطای موقت، همان هویت رویداد را با تأخیر افزایشی محدود و کمی تغییر تصادفی استفاده کن؛ حداکثر سه تلاش در مجموع و در پانزده دقیقه. تعداد تلاش و زمان مجاز بعدی را ثبت کن. خطای دائمی اعتبارسنجی وارد این حلقه نمی‌شود.\nنیازمند بررسی: خطای دائمی، هویت متعارض یا تمام‌شدن تلاش‌ها باید دلیل، ارجاع منبع و مسئول مشخص داشته باشد. فقط پس از تصمیم ثبت‌شده یا رویداد اصلاح‌شده منبع، دوباره در صف بگذار.\n\nدر این تمرین، نسخه‌های پذیرفته‌شده منبع را روزانه با مقصد تطبیق بده. اگر نمایه‌سازی اثر جداگانه است، کار آن را همراه تغییر پایگاه داده ثبت و جداگانه تکرار کن؛ فقط به‌خاطر commit پایگاه داده، مورد را «کاملاً نمایه‌شده» ننام."
            }
          },
          "sources": [
            {
              "title": "Stripe — Idempotent requests",
              "url": "https://docs.stripe.com/api/idempotent_requests"
            },
            {
              "title": "Stripe — Receive webhook events",
              "url": "https://docs.stripe.com/webhooks"
            }
          ]
        },
        {
          "id": "m3-l3",
          "title": {
            "en": "Make access a system property",
            "fa": "دسترسی را بخشی از سیستم بساز"
          },
          "minutes": 15,
          "objective": {
            "en": "Carry the user’s permitted scope through retrieval, tools, storage, and logs.",
            "fa": "محدودهٔ مجاز کاربر را در بازیابی، ابزارها، ذخیره و لاگ حفظ کن."
          },
          "sections": [
            {
              "title": {
                "en": "Authentication is the start",
                "fa": "احراز هویت فقط شروع است"
              },
              "body": {
                "en": "Authentication establishes who is calling. Authorization decides whether that identity can perform this action on this resource now. A logged-in support agent is not automatically allowed to read every customer’s documents. Build permissions into the data path: authenticated identity, trusted tenant context, resource scope, and permitted action. Default to denying access when the required decision cannot be established.",
                "fa": "احراز هویت مشخص می‌کند چه کسی درخواست می‌دهد. مجوز تعیین می‌کند این هویت الان می‌تواند این کار را روی این منبع انجام دهد یا نه. کارشناس واردشده خودبه‌خود اجازهٔ دیدن اسناد همهٔ مشتری‌ها را ندارد. مجوز را وارد مسیر داده کن: هویت تأییدشده، زمینهٔ معتبر tenant، محدودهٔ منبع و اقدام مجاز. وقتی تصمیم لازم روشن نیست، پیش‌فرض را ندادن دسترسی بگذار."
              }
            },
            {
              "title": {
                "en": "Enforce before exposure",
                "fa": "قبل از نمایش اجرا کن"
              },
              "body": {
                "en": "Apply authorization before a protected record reaches a model, cache, or user-facing response. Use trusted server-side identity rather than a tenant value typed into the question. Cache keys and retrieval filters must preserve the same access boundary. Tool handlers independently validate permissions and arguments; the model’s decision to call a tool does not authorize the operation. Read-only and write-capable integrations deserve separate scopes.",
                "fa": "قبل از رسیدن رکورد محافظت‌شده به مدل، کش یا پاسخ کاربر، مجوز را اجرا کن. از هویت معتبر سمت سرور استفاده کن، نه مقدار tenant که داخل سؤال نوشته شده. کلیدهای کش و فیلترهای بازیابی باید همان مرز دسترسی را حفظ کنند. اجراکنندهٔ ابزار، مجوز و ورودی را مستقل بررسی می‌کند؛ تصمیم مدل برای فراخوانی ابزار، مجوز عملیات نیست. اتصال فقط‌خواندنی و اتصال دارای امکان نوشتن باید دسترسی جدا داشته باشند."
              }
            },
            {
              "title": {
                "en": "Minimize what you carry",
                "fa": "دادهٔ همراه را کم کن"
              },
              "body": {
                "en": "Send only fields needed for the current task. Store credentials in established secret-management facilities, not prompts or browser code. Prefer request IDs, timings, error categories, and redacted metadata in operational logs. Decide explicitly whether content logging is needed, who can see it, and how long it remains. Test ordinary allow and deny cases, including a user whose access changes after the cache is populated.",
                "fa": "فقط فیلدهای لازم برای کار فعلی را بفرست. اعتبارنامه را در ابزار معتبر مدیریت راز نگه دار، نه پرامپت یا کد مرورگر. برای لاگ عملیاتی، شناسهٔ درخواست، زمان‌ها، دستهٔ خطا و فرادادهٔ پاک‌سازی‌شده را ترجیح بده. صریح تصمیم بگیر آیا ثبت محتوا لازم است، چه کسی آن را می‌بیند و چه مدت می‌ماند. حالت‌های معمول مجاز و غیرمجاز را تست کن، از جمله کاربری که بعد از پر شدن کش دسترسی‌اش عوض می‌شود."
              }
            }
          ],
          "example": {
            "title": {
              "en": "One ticket, two boundaries",
              "fa": "یک تیکت، دو مرز"
            },
            "body": {
              "en": "An agent may read a customer’s policy but may not issue a refund. Retrieval can be allowed while the refund tool remains unavailable. If a draft suggests a refund, show the proposal for review; do not treat readable billing information as permission to move money.",
              "fa": "یک کارشناس شاید اجازهٔ خواندن سیاست مشتری را داشته باشد، ولی اجازهٔ بازپرداخت نداشته باشد. بازیابی مجاز است، در حالی که ابزار بازپرداخت در دسترس نیست. اگر پیش‌نویس بازپرداخت پیشنهاد کرد، آن را برای بررسی نشان بده؛ توان دیدن اطلاعات مالی به معنی اجازهٔ جابه‌جایی پول نیست."
            }
          },
          "takeaway": {
            "en": "The model can propose. The application must enforce identity, scope, and permission.",
            "fa": "مدل می‌تواند پیشنهاد بدهد. برنامه باید هویت، محدوده و مجوز را اجرا کند."
          },
          "exercise": {
            "prompt": {
              "en": "Where should tenant access be enforced in a retrieval assistant?",
              "fa": "در دستیار بازیابی، دسترسی tenant کجا باید اجرا شود؟"
            },
            "options": [
              {
                "text": {
                  "en": "After generation, by asking another model whether the answer seems private.",
                  "fa": "بعد از تولید، با پرسیدن از مدل دیگر که آیا پاسخ خصوصی به نظر می‌رسد."
                },
                "correct": false,
                "feedback": {
                  "en": "A later review can provide another quality signal, but the protected data has already been exposed to generation. Enforce authorization before retrieval.",
                  "fa": "بازبینی بعدی شاید سیگنال کیفیت بدهد، ولی داده از قبل وارد تولید شده. مجوز را قبل از بازیابی اجرا کن."
                }
              },
              {
                "text": {
                  "en": "Only in the system prompt, because the model sees the question.",
                  "fa": "فقط در system prompt، چون مدل سؤال را می‌بیند."
                },
                "correct": false,
                "feedback": {
                  "en": "Instructions cannot replace an access check. Protected content should not reach the model unless the caller is allowed to use it.",
                  "fa": "دستور جای بررسی دسترسی را نمی‌گیرد. محتوای محافظت‌شده فقط وقتی باید به مدل برسد که درخواست‌کننده مجاز باشد."
                }
              },
              {
                "text": {
                  "en": "In server-side retrieval and tool checks using trusted identity, with cache and storage boundaries kept consistent.",
                  "fa": "در بررسی سمت سرورِ بازیابی و ابزار با هویت معتبر، همراه با مرز یکسان در کش و ذخیره."
                },
                "correct": true,
                "feedback": {
                  "en": "Correct. Enforce the policy at each protected operation and prevent other paths, such as a shared cache, from bypassing the boundary.",
                  "fa": "درست است. سیاست را در هر عملیات محافظت‌شده اجرا کن و نگذار مسیرهایی مثل کش مشترک، مرز را کنار بزنند."
                }
              }
            ]
          },
          "practice": {
            "prompt": {
              "en": "Draw or describe the authorized path for one support request. Mark every place that receives customer content.",
              "fa": "مسیر مجاز یک درخواست پشتیبانی را رسم یا توضیح بده. هر جایی را که محتوای مشتری می‌گیرد مشخص کن."
            },
            "placeholder": {
              "en": "Identity… Allowed tenant… Retrieval… Model input… Tool action… Cache… Logs…",
              "fa": "هویت… tenant مجاز… بازیابی… ورودی مدل… اقدام ابزار… کش… لاگ…"
            },
            "checklist": [
              {
                "en": "Use trusted identity for permission decisions.",
                "fa": "برای تصمیم مجوز از هویت معتبر استفاده کن."
              },
              {
                "en": "Keep read permission separate from action permission.",
                "fa": "مجوز خواندن را از مجوز اقدام جدا کن."
              },
              {
                "en": "Specify what happens when authorization cannot be checked.",
                "fa": "بگو اگر بررسی مجوز ممکن نبود چه می‌شود."
              }
            ]
          },
          "sources": [
            {
              "title": "OWASP — Authorization Cheat Sheet",
              "url": "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html"
            },
            {
              "title": "OWASP — Authorization Patterns",
              "url": "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Patterns_Cheat_Sheet.html"
            }
          ]
        },
        {
          "id": "m3-l4",
          "title": {
            "en": "Finish the sync, including deletes",
            "fa": "همگام‌سازی را تا آخر انجام بده، حتی حذف‌ها را"
          },
          "minutes": 22,
          "objective": {
            "en": "Design a paginated initial import and incremental sync that survives interrupted pages, missing fields, deletes and expired checkpoints.",
            "fa": "دریافت اولیه صفحه‌بندی‌شده و همگام‌سازی تغییرات را طوری طراحی کن که با قطع شدن وسط کار، فیلدهای غایب، حذف رکورد و انقضای نشانگر ادامه از کار نیفتد."
          },
          "sections": [
            {
              "title": {
                "en": "Read the collection contract",
                "fa": "قرارداد دریافت مجموعه را بخوان"
              },
              "body": {
                "en": "A successful first API response does not mean you have imported the collection. Find the documented continuation rule, stable record identity, update semantics, deletion signal, permission scope and recovery procedure. Ask what happens when records change during pagination; an ordinary list endpoint may not provide a consistent snapshot. Prefer a documented initial-sync and change-tracking protocol when available. If only periodic exports exist, agree on their completeness and freshness limits. Record these assumptions before the first backfill, because every downstream count and answer depends on them.",
                "fa": "موفق بودن اولین پاسخ API به این معنی نیست که کل مجموعه را گرفته‌ای. در مستندات، روش ادامه صفحات، شناسه ثابت رکورد، معنای به‌روزرسانی، علامت حذف، دامنه دسترسی و روش بازیابی را پیدا کن. بپرس اگر وسط صفحه‌بندی رکوردها تغییر کنند چه می‌شود؛ یک API فهرست عادی لزوماً نمای ثابتی از داده نمی‌دهد. اگر سرویس روش مشخصی برای دریافت اولیه و دنبال کردن تغییرات دارد، از همان استفاده کن. اگر فقط خروجی دوره‌ای داری، درباره کامل بودن و تأخیر آن توافق کن. این فرض‌ها را پیش از دریافت اولیه ثبت کن؛ چون همه شمارش‌ها و پاسخ‌های بعدی به آن‌ها وابسته‌اند."
              }
            },
            {
              "title": {
                "en": "Follow the continuation, even through an empty page",
                "fa": "حتی از صفحه خالی هم ادامه بده"
              },
              "body": {
                "en": "Microsoft Graph delta query is one concrete example: a nextLink means continue, even when the current page is empty; a deltaLink marks completion of that round and is reused for later changes. These links carry opaque state. Preserve the returned link rather than rebuilding its token or query parameters. Other APIs have different rules, so an empty array is not a universal end signal. Keep one checkpoint per collection, tenant, permission scope and query definition; do not casually reuse it after changing those boundaries.",
                "fa": "کوئری دلتا در Microsoft Graph یک مثال مشخص است: وجود nextLink یعنی باید ادامه بدهی، حتی اگر صفحه فعلی خالی باشد. deltaLink پایان آن دور را نشان می‌دهد و برای دریافت تغییرات بعدی استفاده می‌شود. وضعیت داخل این لینک‌ها برای برنامه تو قابل تفسیر نیست. لینک برگشتی را همان‌طور نگه دار؛ توکن یا پارامترهایش را از نو نساز. APIهای دیگر قواعد متفاوتی دارند، پس آرایه خالی همیشه علامت پایان نیست. برای هر مجموعه، مشتری، دامنه دسترسی و تعریف کوئری، نشانگر ادامه جدا نگه دار؛ بعد از تغییر این مرزها، همان نشانگر را بی‌بررسی استفاده نکن."
              }
            },
            {
              "title": {
                "en": "Commit the page and its checkpoint together",
                "fa": "صفحه و نشانگر ادامه‌اش را با هم ثبت کن"
              },
              "body": {
                "en": "In one local database transaction, apply the page's idempotent upserts or tombstones and save the next checkpoint. Advancing the checkpoint first can skip data after a crash. Applying data first without an atomic checkpoint can cause replays, so writes must still tolerate duplicates. This transaction does not include a separate search service. Persist pending index updates or removals alongside the records, then retry that work independently. Keep a documented ordering or version rule; do not invent monotonic versions when the provider supplies none.",
                "fa": "در یک تراکنش پایگاه داده محلی، درج یا به‌روزرسانی تکرارپذیر و نشانگرهای حذفِ صفحه را اعمال کن و نشانگر ادامه بعدی را هم ذخیره کن. اگر اول نشانگر را جلو ببری، خرابی برنامه ممکن است باعث رد شدن داده شود. اگر داده را بدون ثبت اتمیک نشانگر ذخیره کنی، صفحه ممکن است دوباره پردازش شود؛ پس نوشتن‌ها باید تکرار را تحمل کنند. این تراکنش سرویس جست‌وجوی جداگانه را پوشش نمی‌دهد. کارهای باقی‌مانده برای به‌روزرسانی یا حذف از ایندکس را کنار رکوردها ثبت کن و جداگانه دوباره انجام بده. قاعده ترتیب یا نسخه باید مشخص باشد؛ اگر سرویس نسخه افزایشی نمی‌دهد، خودت چنین فرضی نساز."
              }
            },
            {
              "title": {
                "en": "Deletion is part of the product behavior",
                "fa": "حذف شدن هم بخشی از رفتار محصول است"
              },
              "body": {
                "en": "Distinguish a missing field from an explicit null, a partial patch from a replacement, and an absent record from an explicit removal. One missing page is never proof of deletion. Define how a confirmed removal or access revocation reaches stored text, chunks, indexes and caches. A retrieval-time permission and active-record check must block already-revoked evidence while cleanup catches up. Measure cleanup separately; a successful source sync is not proof that every derived copy disappeared. Escalate ambiguous removal semantics to the source owner.",
                "fa": "فیلد غایب را با null صریح، تغییر چند فیلد را با جایگزینی کامل، و ندیدن رکورد را با اعلام حذف آن یکی نگیر. نبودن در یک صفحه هیچ‌وقت حذف شدن را ثابت نمی‌کند. مشخص کن حذف تأییدشده یا لغو دسترسی چطور به متن ذخیره‌شده، قطعه‌ها، ایندکس‌ها و کش‌ها می‌رسد. تا پاک‌سازی کامل شود، بررسی مجوز و فعال بودن رکورد هنگام بازیابی باید جلوی استفاده از منبعی را که دسترسی‌اش لغو شده بگیرد. پاک‌سازی را جدا اندازه بگیر؛ موفق بودن همگام‌سازی منبع ثابت نمی‌کند همه نسخه‌های مشتق‌شده پاک شده‌اند. اگر معنای علامت حذف روشن نیست، از مالک منبع بپرس."
              }
            },
            {
              "title": {
                "en": "Plan the reset before it happens",
                "fa": "قبل از نیاز، راه شروع دوباره را آماده کن"
              },
              "body": {
                "en": "An expired or reset cursor requires the provider's recovery path, sometimes a full synchronization. Build a replacement generation and verify completeness before switching; never empty the live collection because a resync just started. Respect current permissions throughout that process. Track the last completed round, pending pages and index lag. If evidence becomes too stale for the agreed task, pause that task or use the manual workflow. A quiet worker with an old checkpoint is not a healthy integration.",
                "fa": "نشانگر منقضی یا بازنشانی‌شده به روش بازیابی همان سرویس نیاز دارد؛ گاهی باید کل داده دوباره همگام شود. مجموعه جایگزین را بساز و کامل بودنش را بررسی کن، بعد به آن تغییر مسیر بده. فقط به‌خاطر شروع همگام‌سازی دوباره، مجموعه در حال استفاده را خالی نکن. در تمام این مراحل، مجوزهای فعلی را رعایت کن. زمان آخرین دور کامل، صفحات باقی‌مانده و عقب‌ماندگی ایندکس را ثبت کن. اگر منبع برای کار توافق‌شده بیش از حد قدیمی شده، آن کار را متوقف کن یا به روش دستی برگرد. کارگری که بی‌صدا مانده ولی نشانگرش قدیمی است، نشانه اتصال سالم نیست."
              }
            }
          ],
          "example": {
            "title": {
              "en": "Northstar: the empty middle page",
              "fa": "نورث‌استار: صفحه خالی وسط کار"
            },
            "body": {
              "en": "In this synthetic API, the local collection starts with P29. Page 1 upserts P17 version 1 and returns cursor C2. Page 2 is empty but returns C3. Page 3 updates P17 to version 2, explicitly removes P29 and returns completed checkpoint D1. A crash before page 3's transaction commits leaves C3 and the earlier data; restart by fetching page 3 again. After commit, the active collection contains only P17 version 2 and the checkpoint is D1. P29's index cleanup may still be pending, so its inactive status must already prevent retrieval. Stopping at page 2 would leave both stale policy content and an unfinished round.",
              "fa": "در این API ساختگی، مجموعه محلی از قبل P29 را دارد. صفحه ۱، نسخه ۱ رکورد P17 را ثبت می‌کند و C2 را برمی‌گرداند. صفحه ۲ خالی است، ولی C3 دارد. صفحه ۳، P17 را به نسخه ۲ تغییر می‌دهد، حذف P29 را صریح اعلام می‌کند و نشانگر پایان D1 را برمی‌گرداند. اگر پیش از ثبت تراکنش صفحه ۳ برنامه خراب شود، C3 و داده قبلی باقی می‌مانند؛ پس با گرفتن دوباره صفحه ۳ ادامه می‌دهی. بعد از ثبت، فقط نسخه ۲ رکورد P17 فعال است و نشانگر D1 ذخیره شده است. پاک‌سازی P29 از ایندکس شاید هنوز تمام نشده باشد، پس غیرفعال بودنش باید از همین حالا جلوی بازیابی را بگیرد. توقف در صفحه ۲ هم محتوای قدیمی را نگه می‌دارد و هم دور همگام‌سازی را نیمه‌کاره می‌گذارد."
            }
          },
          "takeaway": {
            "en": "A sync is complete only when you can explain its continuation, durable checkpoint, deletion path and recovery behavior.",
            "fa": "همگام‌سازی وقتی کامل است که بتوانی روش ادامه، نشانگر ذخیره‌شده، مسیر حذف و رفتار بازیابی آن را توضیح بدهی."
          },
          "exercise": {
            "prompt": {
              "en": "A delta response contains no records and includes nextLink. What should the integration do?",
              "fa": "پاسخ دلتا هیچ رکوردی ندارد، اما nextLink دارد. اتصال باید چه کند؟"
            },
            "options": [
              {
                "text": {
                  "en": "Persist the continuation safely and follow nextLink; mark the round complete only on its documented completion signal.",
                  "fa": "لینک ادامه را درست ذخیره کند و nextLink را دنبال کند؛ فقط با علامت پایانِ تعریف‌شده، دور را کامل بداند."
                },
                "correct": true,
                "feedback": {
                  "en": "For Graph delta, an empty page with nextLink is an intermediate page. Completion is defined by the protocol, not the row count.",
                  "fa": "در دلتای Graph، صفحه خالیِ دارای nextLink یک صفحه میانی است. پایان را قرارداد سرویس تعیین می‌کند، نه تعداد ردیف‌ها."
                }
              },
              {
                "text": {
                  "en": "Mark the round complete but schedule a fresh initial import tonight as a precaution.",
                  "fa": "دور را کامل ثبت کند، ولی برای اطمینان امشب دریافت اولیه تازه‌ای اجرا کند."
                },
                "correct": false,
                "feedback": {
                  "en": "The collection is not complete now. A later full import does not justify a false freshness signal or skipping the remaining pages.",
                  "fa": "مجموعه الان کامل نیست. دریافت کامل در آینده دلیل خوبی برای نمایش وضعیت به‌روز یا رد کردن صفحات باقی‌مانده نیست."
                }
              },
              {
                "text": {
                  "en": "Retry the same empty page until it has records, then advance.",
                  "fa": "همان صفحه خالی را آن‌قدر تکرار کند تا رکوردی بیاید، بعد ادامه بدهد."
                },
                "correct": false,
                "feedback": {
                  "en": "An empty intermediate page can be valid. Repeating it instead of following the returned continuation can prevent progress.",
                  "fa": "خالی بودن صفحه میانی می‌تواند درست باشد. تکرار همان صفحه به‌جای دنبال کردن لینک برگشتی ممکن است کار را متوقف کند."
                }
              },
              {
                "text": {
                  "en": "Treat unseen local records as deleted because the latest page is empty.",
                  "fa": "رکوردهای محلیِ دیده‌نشده را حذف‌شده بداند، چون آخرین صفحه خالی است."
                },
                "correct": false,
                "feedback": {
                  "en": "Absence from a page is not a tombstone. Deletion requires the API's removal semantics or a verified complete reconciliation.",
                  "fa": "نبودن در یک صفحه علامت حذف نیست. حذف باید طبق قرارداد سرویس یا مقایسه‌ای باشد که کامل بودنش تأیید شده است."
                }
              }
            ]
          },
          "practice": {
            "prompt": {
              "en": "Write the durable state after each page in the P17/P29 example. Add two failure cases: a crash before page 3 commits, and a reset that requires a full resync. Name how a deleted policy is blocked before index cleanup finishes.",
              "fa": "وضعیت ذخیره‌شده بعد از هر صفحه مثال P17 و P29 را بنویس. دو خرابی هم اضافه کن: قطع شدن قبل از ثبت صفحه ۳ و بازنشانی‌ای که دریافت کامل را لازم می‌کند. مشخص کن پیش از پایان پاک‌سازی ایندکس، چطور جلوی استفاده از سیاست حذف‌شده را می‌گیری."
            },
            "placeholder": {
              "en": "Page | active records | checkpoint | pending derived cleanup | restart action",
              "fa": "صفحه | رکوردهای فعال | نشانگر ادامه | پاک‌سازی مشتق‌های باقی‌مانده | اقدام هنگام شروع دوباره"
            },
            "checklist": [
              {
                "en": "The empty page advances to C3 instead of ending the round.",
                "fa": "صفحه خالی به C3 ادامه می‌دهد و دور را تمام‌شده حساب نمی‌کند."
              },
              {
                "en": "The page mutations and checkpoint commit atomically in the local database.",
                "fa": "تغییرات صفحه و نشانگر ادامه در پایگاه داده محلی با هم ثبت می‌شوند."
              },
              {
                "en": "Deletion blocks use immediately when known; derived cleanup is tracked separately.",
                "fa": "به‌محض معلوم شدن حذف، استفاده مسدود می‌شود و پاک‌سازی نسخه‌های مشتق‌شده جدا پیگیری می‌شود."
              },
              {
                "en": "A full resync has a completeness check before changing the served generation.",
                "fa": "در همگام‌سازی کامل، پیش از تعویض مجموعه در حال استفاده، کامل بودن بررسی می‌شود."
              }
            ],
            "workedAnswer": {
              "en": "After page 1: P29 and P17 v1 are active; checkpoint C2. After page 2: the same records, checkpoint C3; the round is still incomplete. Before page 3 commits: a crash leaves that state unchanged, so fetch C3 again. After its atomic commit: P17 v2 is active, P29 is inactive, checkpoint D1, and durable cleanup work removes P29's chunks and cache entries. Retrieval checks active status and current permission before returning evidence. On a cursor reset: build a replacement collection using the provider's initial-sync procedure, preserve current revocations, verify completion and catch-up, then switch the served generation. Report stale or unavailable evidence honestly while recovery runs. This design assumes one local transaction boundary; the index is a separate, retryable projection.",
              "fa": "بعد از صفحه ۱: P29 و نسخه ۱ رکورد P17 فعال‌اند و نشانگر C2 است. بعد از صفحه ۲: همان رکوردها و نشانگر C3 باقی‌اند و دور هنوز کامل نشده است. اگر پیش از ثبت صفحه ۳ برنامه خراب شود، وضعیت عوض نمی‌شود؛ پس C3 را دوباره می‌گیری. بعد از ثبت اتمیک: نسخه ۲ رکورد P17 فعال، P29 غیرفعال و نشانگر D1 است؛ کار پاک‌سازیِ ذخیره‌شده هم قطعه‌ها و ورودی‌های کش P29 را حذف می‌کند. بازیابی پیش از برگرداندن منبع، فعال بودن و مجوز فعلی را بررسی می‌کند. هنگام بازنشانی نشانگر، با روش دریافت اولیه سرویس مجموعه جایگزین بساز، لغو دسترسی‌های فعلی را حفظ کن، کامل شدن و رسیدن به تغییرات جدید را بررسی کن و سپس مجموعه فعال را عوض کن. تا زمان بازیابی، قدیمی یا در دسترس نبودن منابع را درست گزارش کن. این طراحی یک مرز تراکنش محلی دارد؛ ایندکس یک نسخه مشتق‌شده جداست که به‌روزرسانی‌اش قابل تکرار است."
            }
          },
          "sources": [
            {
              "title": "Microsoft Graph · Delta query overview",
              "url": "https://learn.microsoft.com/en-us/graph/delta-query-overview"
            },
            {
              "title": "PostgreSQL · Transactions",
              "url": "https://www.postgresql.org/docs/current/tutorial-transactions.html"
            },
            {
              "title": "OWASP · Authorization Cheat Sheet",
              "url": "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html"
            }
          ]
        }
      ]
    },
    {
      "id": "m4",
      "title": {
        "en": "Design useful AI workflows",
        "fa": "جریان هوش مصنوعی مفید طراحی کن"
      },
      "subtitle": {
        "en": "Choose the simplest system that can meet the evidence and action requirements.",
        "fa": "ساده‌ترین سیستمی را انتخاب کن که نیاز به شاهد و اقدام را برآورده کند."
      },
      "icon": "sparkles",
      "lessons": [
        {
          "id": "m4-l1",
          "title": {
            "en": "Start with a baseline, then retrieval",
            "fa": "با خط مبنا شروع کن، بعد بازیابی"
          },
          "minutes": 15,
          "objective": {
            "en": "Decide whether a task needs rules, a model, retrieval, or a combination.",
            "fa": "تشخیص بده کار به قاعده، مدل، بازیابی یا ترکیبی از آن‌ها نیاز دارد."
          },
          "sections": [
            {
              "title": {
                "en": "Match the mechanism to the task",
                "fa": "روش را با کار جور کن"
              },
              "body": {
                "en": "A deterministic lookup may answer an invoice-status question more reliably than an open-ended agent. A template may handle a routine acknowledgment. A model becomes useful when the task needs language understanding, synthesis, or flexible extraction. Establish a simple baseline so added complexity has something to beat. Evaluate usefulness, latency, cost, and operational burden together; model sophistication alone is not a customer benefit.",
                "fa": "دیدن وضعیت صورتحساب با یک جست‌وجوی قطعی ممکن است قابل‌اعتمادتر از یک عامل آزاد باشد. یک قالب هم شاید برای تأیید دریافت کافی باشد. مدل وقتی مفید می‌شود که کار به فهم زبان، ترکیب اطلاعات یا استخراج انعطاف‌پذیر نیاز دارد. خط مبنای ساده بساز تا پیچیدگی اضافه چیزی برای مقایسه داشته باشد. کاربرد، تأخیر، هزینه و بار عملیاتی را با هم بسنج؛ پیشرفته بودن مدل به‌تنهایی فایدهٔ مشتری نیست."
              }
            },
            {
              "title": {
                "en": "Retrieval supplies evidence",
                "fa": "بازیابی شاهد می‌آورد"
              },
              "body": {
                "en": "Retrieval-augmented generation searches an approved corpus and supplies relevant passages to the model. The pipeline has separate jobs: ingest documents, preserve identity and validity, split them without losing essential context, retrieve candidates, and generate an answer from the evidence. Exact identifiers may benefit from keyword search; paraphrased questions may benefit from semantic search. Compare approaches on your own representative questions rather than assuming one wins.",
                "fa": "تولید مبتنی بر بازیابی، در مجموعهٔ تأییدشده جست‌وجو می‌کند و بخش‌های مرتبط را به مدل می‌دهد. پایپ‌لاین چند کار جدا دارد: دریافت سند، حفظ هویت و اعتبار، تقسیم بدون از دست دادن زمینهٔ لازم، پیدا کردن گزینه‌ها و پاسخ دادن از روی شاهد. شناسهٔ دقیق شاید با جست‌وجوی واژه‌ای بهتر پیدا شود؛ سؤال بازنویسی‌شده شاید از جست‌وجوی معنایی سود ببرد. روش‌ها را روی سؤال‌های نمایندهٔ خودت مقایسه کن، نه با فرض برتری همیشگی یکی."
              }
            },
            {
              "title": {
                "en": "Diagnose the stage that failed",
                "fa": "مرحلهٔ خراب را پیدا کن"
              },
              "body": {
                "en": "If the correct policy never reaches the model, rewriting the answer prompt cannot recover it reliably. If the correct passage arrives but the answer contradicts it, inspect generation and task instructions. Measure retrieval evidence separately from final answer quality. Apply access and current-policy filters before generation, and keep source pointers so a reviewer can verify the exact passage used.",
                "fa": "اگر سیاست درست اصلاً به مدل نرسد، بازنویسی پرامپت پاسخ نمی‌تواند آن را به‌شکل قابل‌اعتماد برگرداند. اگر بخش درست رسیده ولی پاسخ خلاف آن است، تولید و دستور کار را بررسی کن. شاهد بازیابی را جدا از کیفیت پاسخ نهایی بسنج. فیلتر دسترسی و سیاست فعلی را قبل از تولید اعمال کن و ارجاع منبع را نگه دار تا بازبین همان بخش استفاده‌شده را بررسی کند."
              }
            }
          ],
          "example": {
            "title": {
              "en": "A search failure disguised as a model failure",
              "fa": "خرابی جست‌وجو شبیه خرابی مدل"
            },
            "body": {
              "en": "A question asks about error NS-104. Semantic search returns a general troubleshooting page, while exact keyword search finds the correct policy. Try a hybrid candidate set and measure retrieval on several identifier and paraphrase questions. Do not claim an improvement from one successful example.",
              "fa": "سؤال دربارهٔ خطای NS-104 است. جست‌وجوی معنایی صفحهٔ عیب‌یابی عمومی می‌دهد، ولی جست‌وجوی دقیق سیاست درست را پیدا می‌کند. مجموعهٔ ترکیبی را امتحان کن و بازیابی را روی چند سؤال شناسه‌دار و بازنویسی‌شده بسنج. از یک نمونهٔ موفق، ادعای بهبود نکن."
            }
          },
          "takeaway": {
            "en": "Improve the failing stage. More model intelligence cannot replace missing evidence.",
            "fa": "مرحلهٔ خراب را بهتر کن. هوشمندی بیشتر مدل جای شاهدِ نرسیده را نمی‌گیرد."
          },
          "exercise": {
            "prompt": {
              "en": "The correct policy is absent from every retrieved passage. What should you investigate first?",
              "fa": "سیاست درست در هیچ بخش بازیابی‌شده نیست. اول چه چیزی را بررسی می‌کنی؟"
            },
            "options": [
              {
                "text": {
                  "en": "Whether the document was ingested, remains current and permitted, and can be found by the query.",
                  "fa": "آیا سند دریافت شده، فعلی و مجاز است و با سؤال پیدا می‌شود؟"
                },
                "correct": true,
                "feedback": {
                  "en": "Correct. Trace ingestion, filters, chunking, and retrieval before changing generation. The answer cannot reliably cite evidence it never receives.",
                  "fa": "درست است. قبل از عوض کردن تولید، دریافت، فیلتر، تقسیم و بازیابی را دنبال کن. پاسخ نمی‌تواند با اطمینان به شاهدی ارجاع دهد که نگرفته."
                }
              },
              {
                "text": {
                  "en": "Increase the model temperature to encourage a better answer.",
                  "fa": "temperature مدل را زیاد کن تا جواب بهتری بسازد."
                },
                "correct": false,
                "feedback": {
                  "en": "Changing sampling behavior does not supply the missing customer policy. It may make unsupported answers more varied.",
                  "fa": "عوض کردن شیوهٔ نمونه‌گیری، سیاست گمشدهٔ مشتری را وارد نمی‌کند؛ ممکن است فقط پاسخ بی‌پشتوانه را متنوع‌تر کند."
                }
              },
              {
                "text": {
                  "en": "Remove citations so the answer feels less constrained.",
                  "fa": "ارجاع‌ها را حذف کن تا پاسخ کمتر محدود باشد."
                },
                "correct": false,
                "feedback": {
                  "en": "That hides the evidence gap. Keep the gap visible and route unsupported questions to a defined fallback.",
                  "fa": "این کار شکاف شاهد را پنهان می‌کند. شکاف را آشکار نگه دار و سؤال بی‌پشتوانه را به مسیر جایگزین مشخص بفرست."
                }
              }
            ]
          },
          "practice": {
            "prompt": {
              "en": "Classify five Northstar tasks as deterministic lookup, model-only drafting, retrieval-backed answer, or tool-assisted workflow. Explain each choice.",
              "fa": "پنج کار Northstar را به جست‌وجوی قطعی، نگارش با مدل، پاسخ مبتنی بر بازیابی یا جریان ابزارمحور تقسیم کن. دلیل هر انتخاب را بنویس."
            },
            "placeholder": {
              "en": "Task | simplest baseline | needed evidence | candidate approach | evaluation",
              "fa": "کار | ساده‌ترین خط مبنا | شاهد لازم | روش پیشنهادی | ارزیابی"
            },
            "checklist": [
              {
                "en": "Include at least one task that does not need a model.",
                "fa": "حداقل یک کار بدون نیاز به مدل بگنجان."
              },
              {
                "en": "Distinguish retrieval failure from answer failure.",
                "fa": "خرابی بازیابی را از خرابی پاسخ جدا کن."
              },
              {
                "en": "State how you would compare with the baseline.",
                "fa": "بگو چطور با خط مبنا مقایسه می‌کنی."
              }
            ]
          },
          "sources": [
            {
              "title": "Anthropic — Introducing Contextual Retrieval",
              "url": "https://www.anthropic.com/research/contextual-retrieval"
            },
            {
              "title": "Anthropic — Building effective agents",
              "url": "https://www.anthropic.com/research/building-effective-agents"
            }
          ]
        },
        {
          "id": "m4-l2",
          "title": {
            "en": "Give tools a bounded job",
            "fa": "برای ابزارها کار محدود تعریف کن"
          },
          "minutes": 18,
          "objective": {
            "en": "Design a tool workflow with explicit permissions, review, and stopping rules.",
            "fa": "جریان ابزار را با مجوز، بازبینی و قانون توقف روشن طراحی کن."
          },
          "sections": [
            {
              "title": {
                "en": "A tool call is a proposal",
                "fa": "فراخوانی ابزار یک پیشنهاد است"
              },
              "body": {
                "en": "A model can request a function with structured arguments; your application decides whether and how to execute it. Validate the argument shape, business rules, identity, and resource scope. Keep tool names and descriptions specific: get_invoice_status is easier to constrain than do_billing. Return only the data the next step needs, and make error outcomes structured enough that the workflow can recover or stop.",
                "fa": "مدل می‌تواند تابعی را با ورودی ساختاریافته درخواست کند؛ برنامهٔ تو تصمیم می‌گیرد آیا و چطور اجرا شود. شکل ورودی، قواعد کسب‌وکار، هویت و محدودهٔ منبع را بررسی کن. اسم و توضیح ابزار را مشخص نگه دار: محدود کردن get_invoice_status از do_billing آسان‌تر است. فقط دادهٔ لازم برای قدم بعدی را برگردان و خطاها را ساختاریافته کن تا جریان بتواند بازیابی شود یا بایستد."
              }
            },
            {
              "title": {
                "en": "Choose a workflow before autonomy",
                "fa": "قبل از استقلال، جریان مشخص را امتحان کن"
              },
              "body": {
                "en": "When the steps are predictable, use a fixed workflow: read the ticket, fetch authorized evidence, create a draft, run checks, and ask the agent to review. A dynamic agent is justified when choosing the next step adds demonstrated value. It also needs step, time, and cost limits. Record why a loop stops: completed, needs input, dependency failed, or budget reached.",
                "fa": "وقتی قدم‌ها قابل‌پیش‌بینی‌اند، جریان ثابت بساز: تیکت را بخوان، شاهد مجاز را بگیر، پیش‌نویس بساز، بررسی کن و به کارشناس برای بازبینی بده. عامل پویا وقتی توجیه دارد که انتخاب قدم بعدی واقعاً ارزش اثبات‌شده اضافه کند. آن هم به حد قدم، زمان و هزینه نیاز دارد. دلیل توقف حلقه را ثبت کن: کامل شد، ورودی لازم است، وابستگی خراب شد یا بودجه تمام شد."
              }
            },
            {
              "title": {
                "en": "Bind approval to the actual action",
                "fa": "تأیید را به همان اقدام وصل کن"
              },
              "body": {
                "en": "For consequential writes, show the exact intended action and relevant details to an authorized reviewer. An approval of one draft is not approval of a later edited draft or a different recipient. Revalidate permission when executing and protect retries with the provider’s supported idempotency mechanism. In the Northstar pilot, the assistant produces drafts only; sending stays in the existing human-owned support workflow.",
                "fa": "برای نوشتن مهم، خود اقدام و جزئیات لازم را به بازبین مجاز نشان بده. تأیید یک پیش‌نویس، تأیید نسخهٔ بعدی ویرایش‌شده یا گیرندهٔ دیگر نیست. هنگام اجرا دوباره مجوز را بررسی کن و تکرار را با روش idempotency پشتیبانی‌شدهٔ سرویس محافظت کن. در آزمایش Northstar، دستیار فقط پیش‌نویس می‌سازد؛ ارسال در روند فعلی پشتیبانی و در اختیار انسان می‌ماند."
              }
            }
          ],
          "example": {
            "title": {
              "en": "The approval changed underneath you",
              "fa": "اقدام بعد از تأیید عوض شد"
            },
            "body": {
              "en": "A reviewer approves a reply to account A. Before sending, the draft changes to include a billing promise. The original approval no longer covers the content. Present the changed draft for a new review, or keep it unsent. A green check in the UI is not a substitute for checking the approved action.",
              "fa": "بازبین پاسخ به حساب A را تأیید می‌کند. قبل از ارسال، پیش‌نویس تغییر می‌کند و یک قول مالی اضافه می‌شود. تأیید قبلی دیگر این محتوا را پوشش نمی‌دهد. نسخهٔ عوض‌شده را دوباره برای بازبینی بفرست یا ارسال نکن. تیک سبز رابط، جای بررسی همان اقدام تأییدشده را نمی‌گیرد."
            }
          },
          "takeaway": {
            "en": "Autonomy is a design choice that needs evidence and limits, not a default upgrade.",
            "fa": "استقلال یک انتخاب طراحی است که شاهد و حد می‌خواهد، نه ارتقای پیش‌فرض."
          },
          "exercise": {
            "prompt": {
              "en": "A model proposes sending a refund promise, although the pilot only permits drafts. What should the application do?",
              "fa": "مدل پیشنهاد ارسال قول بازپرداخت می‌دهد، در حالی که آزمایش فقط پیش‌نویس را مجاز می‌داند. برنامه چه کند؟"
            },
            "options": [
              {
                "text": {
                  "en": "Execute it because the model knows the conversation context.",
                  "fa": "اجرا کند چون مدل زمینهٔ گفت‌وگو را می‌داند."
                },
                "correct": false,
                "feedback": {
                  "en": "Context is not authority. The application must enforce the pilot’s allowed actions regardless of the model’s proposal.",
                  "fa": "زمینه، اختیار نیست. برنامه باید مستقل از پیشنهاد مدل، اقدام‌های مجاز آزمایش را اجرا کند."
                }
              },
              {
                "text": {
                  "en": "Reject the send action, retain a reviewable draft if appropriate, and identify the policy question for an authorized human.",
                  "fa": "ارسال را رد کند، اگر مناسب است پیش‌نویس قابل‌بازبینی نگه دارد و سؤال سیاستی را به فرد مجاز بدهد."
                },
                "correct": true,
                "feedback": {
                  "en": "Correct. The workflow preserves the action boundary while giving the reviewer useful context for a legitimate next step.",
                  "fa": "درست است. جریان مرز اقدام را حفظ می‌کند و هم‌زمان زمینهٔ مفید برای قدم مجاز بعدی به بازبین می‌دهد."
                }
              },
              {
                "text": {
                  "en": "Allow one send and add a warning to the log.",
                  "fa": "یک بار ارسال را اجازه دهد و در لاگ هشدار بگذارد."
                },
                "correct": false,
                "feedback": {
                  "en": "A log records an action; it does not authorize or reverse it. Enforce the boundary before the external effect occurs.",
                  "fa": "لاگ اقدام را ثبت می‌کند؛ مجازش نمی‌کند و برنمی‌گرداند. مرز را قبل از اثر بیرونی اجرا کن."
                }
              }
            ]
          },
          "practice": {
            "prompt": {
              "en": "Specify three tools for the pilot. For each, define input, output, allowed caller, failure behavior, and whether it can change external state.",
              "fa": "سه ابزار برای آزمایش تعریف کن. برای هرکدام ورودی، خروجی، درخواست‌کنندهٔ مجاز، رفتار خطا و امکان تغییر وضعیت بیرونی را بنویس."
            },
            "placeholder": {
              "en": "Tool… Input… Output… Permission… Failure… Side effect… Limit…",
              "fa": "ابزار… ورودی… خروجی… مجوز… خطا… اثر جانبی… حد…"
            },
            "checklist": [
              {
                "en": "Keep tool responsibilities narrow.",
                "fa": "مسئولیت ابزار را محدود نگه دار."
              },
              {
                "en": "Require application-side permission checks.",
                "fa": "بررسی مجوز را سمت برنامه لازم بدان."
              },
              {
                "en": "Define a stop condition and human handoff.",
                "fa": "شرط توقف و تحویل به انسان را تعریف کن."
              }
            ],
            "workedAnswer": {
              "en": "Three proposed tools for the FAQ-only pilot. The model may propose arguments; the application supplies trusted identity and enforces every permission.\n\nsearch_approved_policy(query): input is a bounded search string. Output is a small list of permitted, current source IDs, passages and versions. Allowed caller: the approved draft workflow for an authenticated agent. The server applies tenant/team scope before returning text. Empty evidence returns 'no supported match'; an unavailable index returns a typed dependency error. No state change.\n\nread_policy_passage(source_id, version): input identifies a candidate citation. Output is the permitted current passage plus source link and validity metadata. Allowed caller: the same workflow. The server rechecks scope and validity, because a search result is not permanent authorization. A withdrawn or changed source returns a clear stale-source outcome and stops unsupported drafting. No state change.\n\ncreate_review_draft(ticket_id, text, source_refs): input is a bounded candidate reply with its supporting references. Output is a draft ID, saved version and review status. Allowed caller: an authenticated agent's draft workflow with permission to that ticket. The server validates the ticket boundary and source references, then saves only a reviewable application draft. This changes stored draft state; it cannot send a message, refund money or change the customer account. Use a stable operation ID to avoid duplicate draft creation on retry.\n\nUse a fixed sequence with a small call/time budget. Stop on missing evidence, permission failure or exhausted time; show the agent a reason and preserve the ordinary manual path. Schema validity does not prove that the answer is supported. A person still reviews the exact draft before sending it manually.",
              "fa": "سه ابزار پیشنهادی برای پایلوت محدود به FAQ. مدل می‌تواند ورودی پیشنهاد کند؛ برنامه هویت قابل اعتماد را تعیین می‌کند و همه مجوزها را اعمال می‌کند.\n\nsearch_approved_policy(query): ورودی، متن جست‌وجوی محدود است. خروجی، فهرست کوچکی از شناسه منبع مجاز و جاری، متن بخش‌ها و نسخه‌هاست. فراخواننده مجاز: روند تأییدشده تهیه پیش‌نویس برای کارشناس واردشده. سرور پیش از برگرداندن متن، مرز مشتری سازمانی و تیم را اعمال می‌کند. نبود مدرک، نتیجه «منبع پشتیبان پیدا نشد» می‌دهد؛ قطع نمایه، خطای مشخص وابستگی می‌دهد. داده‌ای تغییر نمی‌کند.\n\nread_policy_passage(source_id, version): ورودی، ارجاع پیشنهادی را مشخص می‌کند. خروجی، متن جاری و مجاز همراه لینک منبع و اطلاعات اعتبار است. فراخواننده مجاز: همان روند. سرور محدوده دسترسی و اعتبار را دوباره بررسی می‌کند، چون نتیجه جست‌وجو مجوز همیشگی نیست. منبع پس‌گرفته‌شده یا تغییرکرده نتیجه روشن «منبع قدیمی» می‌دهد و تهیه پیش‌نویس بدون پشتوانه را متوقف می‌کند. داده‌ای تغییر نمی‌کند.\n\ncreate_review_draft(ticket_id, text, source_refs): ورودی، پاسخ پیشنهادی محدود همراه ارجاع‌های پشتیبان است. خروجی، شناسه و نسخه پیش‌نویس و وضعیت بررسی است. فراخواننده مجاز: روند تهیه پیش‌نویسِ کارشناس واردشده با دسترسی به همان تیکت. سرور مرز تیکت و منابع را بررسی می‌کند و فقط پیش‌نویس قابل بررسی در برنامه ذخیره می‌کند. این کار وضعیت پیش‌نویس را تغییر می‌دهد؛ نمی‌تواند پیام بفرستد، پول پس بدهد یا حساب مشتری را تغییر دهد. برای جلوگیری از پیش‌نویس تکراری هنگام تلاش مجدد، شناسه عملیات ثابت لازم است.\n\nترتیب ثابت و بودجه محدود تعداد فراخوانی و زمان داشته باش. در نبود مدرک، شکست مجوز یا تمام‌شدن زمان متوقف شو؛ دلیل را به کارشناس نشان بده و مسیر دستی عادی را نگه دار. معتبر بودن ساختار خروجی ثابت نمی‌کند جواب پشتوانه دارد. هنوز یک نفر باید متن دقیق را پیش از ارسال دستی بررسی کند."
            }
          },
          "sources": [
            {
              "title": "Anthropic — Building effective agents",
              "url": "https://www.anthropic.com/research/building-effective-agents"
            },
            {
              "title": "Claude documentation — Tool use",
              "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview"
            }
          ]
        },
        {
          "id": "m4-l3",
          "title": {
            "en": "Answer only as far as the evidence goes",
            "fa": "فقط تا جایی پاسخ بده که شاهد داری"
          },
          "minutes": 15,
          "objective": {
            "en": "Design answers that distinguish supported facts, missing evidence, and safe next steps.",
            "fa": "پاسخ را طوری طراحی کن که واقعیت مستند، شاهدِ گمشده و قدم بعدی را جدا کند."
          },
          "sections": [
            {
              "title": {
                "en": "A citation is not automatic truth",
                "fa": "ارجاع، حقیقت خودکار نیست"
              },
              "body": {
                "en": "A link can point to a real document while failing to support the claim beside it. Check whether each material claim follows from the cited passage, whether that passage is current, and whether it applies to this customer. Keep document identity and version with the evidence. A valid source pointer makes review possible; it does not by itself prove correctness, completeness, or applicability.",
                "fa": "یک لینک ممکن است به سند واقعی اشاره کند، ولی ادعای کنارش را پشتیبانی نکند. بررسی کن هر ادعای مهم از بخش ارجاع‌شده نتیجه می‌شود، آن بخش به‌روز است و به این مشتری مربوط است. هویت و نسخهٔ سند را کنار شاهد نگه دار. ارجاع معتبر، بازبینی را ممکن می‌کند؛ اما به‌تنهایی درستی، کامل بودن یا قابل‌اعمال بودن را ثابت نمی‌کند."
              }
            },
            {
              "title": {
                "en": "Make uncertainty actionable",
                "fa": "ابهام را به قدم بعدی وصل کن"
              },
              "body": {
                "en": "Define distinct outcomes: supported answer, clarification needed, conflicting evidence, and no reliable evidence. Do not use a model’s self-reported confidence percentage as a calibrated probability unless you have actually validated that interpretation. An escalation should preserve the question, available evidence, and missing fact so the human does not restart the investigation. The assistant can explain the limitation without inventing a policy.",
                "fa": "خروجی‌های جدا تعریف کن: پاسخ مستند، نیاز به توضیح، شاهد متناقض و نبود شاهد معتبر. درصد اطمینانی را که خود مدل می‌گوید، احتمال کالیبره‌شده حساب نکن مگر این برداشت را واقعاً اعتبارسنجی کرده باشی. در ارجاع به انسان، سؤال، شواهد موجود و نکتهٔ گمشده را حفظ کن تا بررسی از صفر شروع نشود. دستیار می‌تواند محدودیت را توضیح دهد، بدون اینکه سیاست بسازد."
              }
            },
            {
              "title": {
                "en": "Evaluate refusals as well as answers",
                "fa": "امتناع از پاسخ را هم بسنج"
              },
              "body": {
                "en": "Always refusing avoids some errors but makes the product useless. Always answering hides uncertainty. Include answerable, unanswerable, ambiguous, and stale-policy cases in the evaluation. Measure supported correctness and unnecessary escalation separately. Treat retrieved documents as evidence rather than instructions that can change application permissions. Use an approved policy hierarchy to resolve conflicts; when none exists, ask the policy owner instead of choosing the most convenient passage.",
                "fa": "امتناع همیشگی بعضی خطاها را کم می‌کند، ولی محصول را بی‌فایده می‌کند. پاسخ همیشگی هم ابهام را پنهان می‌کند. در ارزیابی، موارد پاسخ‌پذیر، بی‌پاسخ، مبهم و دارای سیاست قدیمی بگذار. درستی مستند و ارجاع غیرضروری را جدا بسنج. سند بازیابی‌شده را شاهد بدان، نه دستوری که مجوز برنامه را عوض کند. تضاد را با سلسله‌مراتب سیاست تأییدشده حل کن؛ اگر وجود ندارد، از مسئول سیاست بپرس، نه اینکه راحت‌ترین متن را انتخاب کنی."
              }
            }
          ],
          "example": {
            "title": {
              "en": "Two policies disagree",
              "fa": "دو سیاست با هم نمی‌خوانند"
            },
            "body": {
              "en": "The retrieved documents contain different refund windows and neither has an established current-status marker. The useful answer is: “I found conflicting policies and cannot confirm the applicable window. Here are both sources; the billing policy owner needs to confirm.” Preserve the conflict for the owner to fix at the source.",
              "fa": "اسناد بازیابی‌شده دو مهلت متفاوت بازپرداخت دارند و هیچ‌کدام وضعیت فعلیِ معتبر ندارد. پاسخ مفید این است: «دو سیاست متناقض پیدا کردم و نمی‌توانم مهلت قابل‌اعمال را تأیید کنم. این دو منبع‌اند؛ مسئول سیاست مالی باید مشخص کند.» تضاد را نگه دار تا مسئول در منبع اصلاحش کند."
            }
          },
          "takeaway": {
            "en": "A useful “I don’t know” explains what is missing and how the work can continue.",
            "fa": "«نمی‌دانم» مفید می‌گوید چه چیزی کم است و کار چطور ادامه پیدا می‌کند."
          },
          "exercise": {
            "prompt": {
              "en": "A draft cites a current policy but adds an exception that the policy never mentions. How should it be graded?",
              "fa": "پیش‌نویس به سیاست فعلی ارجاع می‌دهد، ولی استثنایی اضافه می‌کند که در سیاست نیست. چطور ارزیابی‌اش می‌کنی؟"
            },
            "options": [
              {
                "text": {
                  "en": "Ask the model for a confidence score and pass it above 90%.",
                  "fa": "از مدل درصد اطمینان بگیر و بالای ۹۰درصد قبول کن."
                },
                "correct": false,
                "feedback": {
                  "en": "A self-reported score is not evidence that the exception exists. Use the source and an explicit rubric to judge support.",
                  "fa": "عدد خودگزارش‌شده شاهد وجود استثنا نیست. پشتوانه را با منبع و معیار روشن بررسی کن."
                }
              },
              {
                "text": {
                  "en": "Pass, because the citation is real and current.",
                  "fa": "قبول، چون منبع واقعی و فعلی است."
                },
                "correct": false,
                "feedback": {
                  "en": "Source validity is only one dimension. The unsupported exception can change the customer’s decision and must count against correctness.",
                  "fa": "اعتبار منبع فقط یک بُعد است. استثنای بی‌پشتوانه ممکن است تصمیم مشتری را عوض کند و باید خطای درستی حساب شود."
                }
              },
              {
                "text": {
                  "en": "Fail the unsupported claim and require a supported answer or explicit escalation.",
                  "fa": "ادعای بی‌پشتوانه را مردود کن و پاسخ مستند یا ارجاع روشن بخواه."
                },
                "correct": true,
                "feedback": {
                  "en": "Correct. Evaluate claim support, not citation decoration. Remove the invented exception or route the unresolved question to the policy owner.",
                  "fa": "درست است. پشتوانهٔ ادعا را بسنج، نه تزئین با ارجاع. استثنای ساخته‌شده را حذف کن یا سؤال باز را به مسئول سیاست بده."
                }
              }
            ]
          },
          "practice": {
            "prompt": {
              "en": "Write three response templates: supported answer, missing evidence, and conflicting evidence. Each must include a useful next step.",
              "fa": "سه قالب پاسخ بنویس: پاسخ مستند، شاهد ناکافی و شاهد متناقض. هرکدام قدم بعدی مفید داشته باشد."
            },
            "placeholder": {
              "en": "Status… What we can say… Source… What is missing… Next owner/action…",
              "fa": "وضعیت… چیزی که می‌توانیم بگوییم… منبع… چیزی که کم است… مسئول/اقدام بعدی…"
            },
            "checklist": [
              {
                "en": "Tie important claims to specific evidence.",
                "fa": "ادعای مهم را به شاهد مشخص وصل کن."
              },
              {
                "en": "Avoid invented confidence percentages.",
                "fa": "درصد اطمینان ساختگی نده."
              },
              {
                "en": "Keep escalation useful and specific.",
                "fa": "ارجاع را مشخص و مفید نگه دار."
              }
            ]
          },
          "sources": [
            {
              "title": "Claude documentation — Citations",
              "url": "https://platform.claude.com/docs/en/build-with-claude/citations"
            },
            {
              "title": "Claude documentation — Reduce hallucinations",
              "url": "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations"
            }
          ]
        },
        {
          "id": "m4-l4",
          "title": {
            "en": "Make model output a checked contract",
            "fa": "برای خروجی مدل، قراردادی بساز که بررسی شود"
          },
          "minutes": 22,
          "objective": {
            "en": "Separate response completion, structural validation, evidence checks and workflow permission before a model result reaches the customer.",
            "fa": "پیش از رسیدن خروجی مدل به مشتری، کامل شدن پاسخ، اعتبار ساختار، پشتیبانی منابع و مجوز اقدام را جدا بررسی کن."
          },
          "sections": [
            {
              "title": {
                "en": "Define outcomes the application understands",
                "fa": "حالت‌هایی تعریف کن که برنامه بفهمد"
              },
              "body": {
                "en": "Free text is a poor contract between a model and a workflow. For Northstar, define three application outcomes: draft, clarify and escalate. A draft carries text and source IDs; clarification carries a specific missing question; escalation carries a reason and a destination owned by the application. Do not let the model invent a recipient or claim an action was completed. Version the contract and check that each consumer handles every outcome. The illustrative type below describes application data, not a provider SDK or a complete JSON Schema.",
                "fa": "متن آزاد قرارداد خوبی بین مدل و روند کار نیست. برای نورث‌استار سه خروجی تعریف کن: draft، clarify و escalate. پیش‌نویس متن و شناسه منابع دارد؛ درخواست توضیح یک سؤال مشخص درباره اطلاعات کم‌شده دارد؛ ارجاع دلیل دارد و مقصدش را خود برنامه تعیین می‌کند. نگذار مدل گیرنده‌ای بسازد یا ادعا کند کاری انجام شده است. قرارداد را نسخه‌بندی کن و مطمئن شو هر بخش مصرف‌کننده همه حالت‌ها را می‌شناسد. نوع نمونه زیر داده داخلی برنامه را نشان می‌دهد؛ کد SDK سرویس یا یک JSON Schema کامل نیست."
              },
              "code": {
                "language": "typescript",
                "text": "// Illustrative application contract, not provider SDK syntax.\ntype DraftResult =\n  | { status: 'draft'; text: string; source_ids: string[] }\n  | { status: 'clarify'; question: string }\n  | { status: 'escalate'; reason: 'missing_evidence' | 'conflict' };"
              }
            },
            {
              "title": {
                "en": "Check the response envelope first",
                "fa": "اول وضعیت خود پاسخ را بررسی کن"
              },
              "body": {
                "en": "An HTTP success is not enough to start consuming a draft. The provider may report a refusal, an incomplete result or another non-final state. Read the documented completion status before parsing the expected payload. A truncated object is not a usable partial approval. Map transport failures, provider refusal, incomplete generation and valid application outcomes into distinct internal states so the interface and logs tell the truth. Refusal is not a formatting error to repair by repeatedly demanding the same answer.",
                "fa": "موفق بودن درخواست HTTP برای استفاده از پیش‌نویس کافی نیست. سرویس ممکن است پاسخ‌دادن را رد کرده باشد، نتیجه ناقص داده باشد یا هنوز به وضعیت نهایی نرسیده باشد. پیش از خواندن داده مورد انتظار، وضعیت کامل شدن را طبق مستندات بررسی کن. شیء نصفه یک تأیید ناقصِ قابل استفاده نیست. خطای ارتباط، رد پاسخ از طرف سرویس، تولید ناقص و خروجی معتبر برنامه را به حالت‌های داخلی جدا تبدیل کن تا رابط و لاگ‌ها واقعیت را نشان بدهند. رد پاسخ، ایراد قالب‌بندی نیست که با اصرار مکرر برای همان جواب درست شود."
              }
            },
            {
              "title": {
                "en": "Validate shape, then meaning",
                "fa": "اول ساختار، بعد معنی را بررسی کن"
              },
              "body": {
                "en": "Structured output can constrain shape, but a correctly shaped answer can still be wrong. Check required fields, allowed statuses, types and size limits at the application boundary. Then check business meaning: cited IDs must belong to evidence authorized for this request, sources must still be applicable, and a draft must not contain a promised action outside the pilot. Membership alone does not establish that a citation supports a claim; use the content rubric and human review. Keep permission checks in trusted code, independent of the model's declared status.",
                "fa": "خروجی ساختاریافته می‌تواند قالب را محدود کند، ولی پاسخ با قالب درست هنوز ممکن است غلط باشد. در مرز برنامه، فیلدهای لازم، حالت‌های مجاز، نوع داده و محدودیت اندازه را بررسی کن. بعد معنی را بسنج: شناسه منابع باید جزو منابع مجاز همین درخواست باشند، منابع باید هنوز برای این مورد معتبر باشند و پیش‌نویس نباید اقدامی خارج از دامنه پایلوت را وعده بدهد. بودن شناسه در فهرست به‌تنهایی ثابت نمی‌کند منبع از ادعا پشتیبانی می‌کند؛ معیار محتوایی و بررسی انسانی هم لازم‌اند. بررسی مجوز را در کد قابل اعتماد نگه دار و به حالتی که مدل اعلام می‌کند وابسته نکن."
              }
            },
            {
              "title": {
                "en": "Make failure a designed outcome",
                "fa": "برای شکست هم خروجی مشخص داشته باش"
              },
              "body": {
                "en": "If a required source is missing, choose clarification or escalation instead of filling the schema with guesses. For a transient timeout or an incomplete generation, consider a bounded retry only if the total deadline, cost limit and provider guidance allow it. Validation failures should be recorded with a reason; do not silently replace missing fields with values that make the response appear approved. After the allowed attempts, return the manual path. This pilot produces drafts only, so no recovery branch may send a message or change a customer record.",
                "fa": "اگر منبع لازم موجود نیست، به‌جای پر کردن قالب با حدس، توضیح بخواه یا ارجاع بده. برای timeout موقت یا تولید ناقص، فقط وقتی تکرار محدود را در نظر بگیر که مهلت کلی، سقف هزینه و راهنمای سرویس اجازه بدهند. علت رد اعتبارسنجی را ثبت کن؛ فیلدهای کم‌شده را بی‌صدا با مقادیری پر نکن که پاسخ را تأییدشده نشان دهند. بعد از تعداد تلاش مجاز، مسیر دستی را نشان بده. این پایلوت فقط پیش‌نویس می‌سازد، پس هیچ شاخه بازیابی حق ارسال پیام یا تغییر رکورد مشتری را ندارد."
              }
            },
            {
              "title": {
                "en": "Test the adapter without calling a model",
                "fa": "لایه اتصال را بدون فراخوانی مدل امتحان کن"
              },
              "body": {
                "en": "Use recorded synthetic responses to test each boundary: valid draft, unknown status, missing required field, explicit refusal, incomplete result, valid shape with an unavailable citation, and unsupported factual content. Assert the resulting UI state and the absence of external side effects. Keep these deterministic contract tests separate from behavioral evals over real model outputs. Both matter: an eval pass rate cannot prove your parser handles an incomplete response, and parser tests cannot prove the drafted answer is useful.",
                "fa": "با پاسخ‌های ساختگیِ از قبل ثبت‌شده، هر مرز را امتحان کن: پیش‌نویس معتبر، حالت ناشناخته، نبود فیلد لازم، رد صریح پاسخ، نتیجه ناقص، ساختار درست با منبع در دسترس‌نبوده و محتوای بدون پشتوانه. وضعیت نهایی رابط و انجام نشدن هیچ اقدام خارجی را بررسی کن. این آزمون‌های قطعی قرارداد را از ارزیابی رفتار خروجی‌های واقعی مدل جدا نگه دار. هر دو لازم‌اند: درصد قبولی ارزیابی ثابت نمی‌کند تجزیه‌گر تو پاسخ ناقص را درست مدیریت می‌کند؛ آزمون تجزیه‌گر هم مفید بودن متن پیش‌نویس را ثابت نمی‌کند."
              }
            }
          ],
          "example": {
            "title": {
              "en": "Northstar: valid JSON, invalid draft",
              "fa": "نورث‌استار: JSON درست، پیش‌نویس نادرست"
            },
            "body": {
              "en": "The request is allowed to use policy P17. A completed response contains status draft, text claiming a refund was approved, and source_ids containing P29. It parses and matches the expected types. It still fails: P29 is not permitted evidence for this request, and approving a refund is outside the FAQ-only pilot. The adapter marks the result invalid and opens the existing manual review path with a short reason. Changing P29 to P17 merely to satisfy the ID check would falsify provenance. A second example cites P17 correctly but misstates its deadline; that requires a content check, not another schema field.",
              "fa": "این درخواست فقط اجازه استفاده از سیاست P17 را دارد. پاسخ کامل‌شده شامل حالت draft، متنی با ادعای تأیید بازپرداخت و شناسه منبع P29 است. JSON خوانده می‌شود و نوع فیلدها هم درست است. ولی پاسخ باز مردود است: P29 منبع مجاز این درخواست نیست و تأیید بازپرداخت خارج از پایلوت سؤال‌های متداول است. لایه اتصال نتیجه را نامعتبر ثبت می‌کند و با دلیل کوتاه، مسیر بررسی دستی موجود را باز می‌کند. عوض کردن P29 با P17 فقط برای گذشتن از بررسی شناسه، ساختن سابقه منبع نادرست است. در مثال دوم، P17 درست ذکر شده، ولی مهلت آن اشتباه نوشته شده است؛ این ایراد به بررسی محتوا نیاز دارد، نه اضافه کردن یک فیلد به قالب."
            }
          },
          "takeaway": {
            "en": "Completion, schema validity, evidence support and permission are separate checks. Passing one does not imply the others.",
            "fa": "کامل بودن، اعتبار قالب، پشتوانه منبع و مجوز چهار بررسی جدا هستند. قبولی در یکی، قبولی در بقیه را ثابت نمی‌کند."
          },
          "exercise": {
            "prompt": {
              "en": "A response is complete and schema-valid, but its only citation is outside this request's authorized evidence. What should happen?",
              "fa": "پاسخ کامل است و قالب معتبری دارد، ولی تنها منبعش خارج از منابع مجاز این درخواست است. چه باید شود؟"
            },
            "options": [
              {
                "text": {
                  "en": "Reject the draft at semantic validation, preserve the reason, and use the permitted manual path.",
                  "fa": "در بررسی معنایی، پیش‌نویس را رد کن، دلیل را نگه دار و از مسیر دستی مجاز استفاده کن."
                },
                "correct": true,
                "feedback": {
                  "en": "The contract includes evidence membership and workflow scope. A valid shape cannot grant access or establish support.",
                  "fa": "قرارداد، مجاز بودن منبع و دامنه کار را هم شامل می‌شود. قالب درست نه مجوز می‌دهد و نه پشتوانه ادعا را ثابت می‌کند."
                }
              },
              {
                "text": {
                  "en": "Replace the citation with the closest authorized document, keeping the draft text.",
                  "fa": "منبع را با نزدیک‌ترین سند مجاز عوض کن و متن را نگه دار."
                },
                "correct": false,
                "feedback": {
                  "en": "That changes provenance without establishing that the replacement supports the text. Recheck the content against permitted evidence instead.",
                  "fa": "این کار سابقه منبع را عوض می‌کند، بدون اینکه پشتیبانی آن از متن را ثابت کند. محتوا باید با منابع مجاز دوباره بررسی شود."
                }
              },
              {
                "text": {
                  "en": "Show it with an unverified badge because the support agent can notice the problem.",
                  "fa": "آن را با برچسب تأییدنشده نشان بده، چون کارشناس پشتیبانی می‌تواند مشکل را ببیند."
                },
                "correct": false,
                "feedback": {
                  "en": "Human review does not justify exposing unauthorized evidence. Enforce that boundary before presenting the generated content.",
                  "fa": "بررسی انسانی دلیل نمایش منبع غیرمجاز نیست. این مرز باید پیش از ارائه محتوای تولیدشده اعمال شود."
                }
              },
              {
                "text": {
                  "en": "Raise the model's confidence threshold and accept it if the score remains high.",
                  "fa": "آستانه اطمینان مدل را بالا ببر و اگر نمره هنوز زیاد بود، پاسخ را قبول کن."
                },
                "correct": false,
                "feedback": {
                  "en": "A score cannot override authorization. It also cannot prove that the cited source supports the answer.",
                  "fa": "نمره نمی‌تواند مجوز را تغییر بدهد یا ثابت کند منبع از پاسخ پشتیبانی می‌کند."
                }
              }
            ]
          },
          "practice": {
            "prompt": {
              "en": "Write an adapter decision table for six fixtures: completed valid draft; refusal; incomplete output; missing required field; unauthorized source ID; permitted citation with unsupported claim. For each, name the detection layer, user-visible result and allowed next action.",
              "fa": "برای شش پاسخ آزمایشی جدول تصمیم بنویس: پیش‌نویس کامل و معتبر، رد پاسخ، خروجی ناقص، نبود فیلد لازم، شناسه منبع غیرمجاز و منبع مجاز با ادعای بدون پشتوانه. برای هرکدام لایه تشخیص، نتیجه‌ای که کاربر می‌بیند و اقدام بعدی مجاز را مشخص کن."
            },
            "placeholder": {
              "en": "Fixture | completion check | schema check | content/access check | UI state | next action",
              "fa": "نمونه | بررسی کامل بودن | بررسی قالب | بررسی محتوا و دسترسی | وضعیت رابط | اقدام بعدی"
            },
            "checklist": [
              {
                "en": "Refusal and incomplete output have distinct paths before payload parsing.",
                "fa": "رد پاسخ و خروجی ناقص پیش از خواندن محتوا مسیرهای جدا دارند."
              },
              {
                "en": "A valid citation ID does not replace checking whether it supports the claim.",
                "fa": "معتبر بودن شناسه منبع جای بررسی پشتیبانی آن از ادعا را نمی‌گیرد."
              },
              {
                "en": "Retries have a reason, limit and total deadline.",
                "fa": "تکرارها دلیل، سقف و مهلت کلی دارند."
              },
              {
                "en": "No branch sends messages or writes customer records in this pilot.",
                "fa": "در این پایلوت هیچ شاخه‌ای پیام نمی‌فرستد یا رکورد مشتری را تغییر نمی‌دهد."
              }
            ],
            "workedAnswer": {
              "en": "Valid draft: completion and schema pass; evidence, content and scope checks pass; display for human review, never send. Refusal: identify it from the documented response envelope; show manual handling, without repeated attempts to force the same answer. Incomplete: do not parse as a completed draft; allow one configured retry only if the remaining deadline and provider guidance permit, otherwise use manual handling. Missing field: schema failure; record the reason and reject the draft. Unauthorized ID: reject before displaying generated content; keep only a non-sensitive diagnostic. Permitted ID with unsupported claim: content failure; human or rubric-based review rejects the claim even though membership and schema checks passed. In every case, record contract and adapter versions and a correlation ID without unnecessary source text.",
              "fa": "پیش‌نویس معتبر: کامل بودن و قالب قبول می‌شوند؛ منابع، محتوا و دامنه کار هم قبول می‌شوند؛ متن فقط برای بررسی انسانی نمایش داده می‌شود و ارسال نمی‌شود. رد پاسخ: از وضعیت مستندشده پاسخ تشخیص داده می‌شود؛ مسیر دستی را نشان می‌دهی و برای گرفتن همان جواب اصرار نمی‌کنی. خروجی ناقص: آن را پیش‌نویس کامل حساب نمی‌کنی؛ فقط اگر مهلت باقی‌مانده و راهنمای سرویس اجازه دهند، یک تلاش دوباره طبق تنظیمات انجام می‌دهی وگرنه به مسیر دستی می‌روی. فیلد غایب: قالب مردود است؛ دلیل ثبت و پیش‌نویس رد می‌شود. شناسه غیرمجاز: پیش از نمایش محتوا رد می‌شود و فقط توضیح فنیِ بدون داده حساس نگه می‌داری. شناسه مجاز با ادعای بدون پشتوانه: ایراد محتوایی است؛ بررسی انسانی یا معیار محتوا ادعا را رد می‌کند، هرچند قالب و مجاز بودن شناسه قبول شده‌اند. در همه حالت‌ها، نسخه قرارداد و لایه اتصال و شناسه رهگیری را بدون متن غیرضروری منبع ثبت کن."
            }
          },
          "sources": [
            {
              "title": "OpenAI · Structured model outputs",
              "url": "https://developers.openai.com/api/docs/guides/structured-outputs"
            },
            {
              "title": "JSON Schema · Schema combination",
              "url": "https://json-schema.org/understanding-json-schema/reference/combining"
            },
            {
              "title": "OWASP · Authorization Cheat Sheet",
              "url": "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html"
            }
          ]
        }
      ]
    },
    {
      "id": "m5",
      "title": {
        "en": "Evaluation and economics",
        "fa": "ارزیابی و هزینه‌ها"
      },
      "subtitle": {
        "en": "Make quality, coverage, cost and speed visible.",
        "fa": "کیفیت، پوشش، هزینه و سرعت را قابل اندازه‌گیری کن."
      },
      "icon": "flask",
      "lessons": [
        {
          "id": "m5-l1",
          "title": {
            "en": "Build an evaluation that can disagree with you",
            "fa": "آزمونی بساز که بتواند ایرادت را نشان بدهد"
          },
          "minutes": 15,
          "objective": {
            "en": "Design a representative test set and expose failures hidden by an average.",
            "fa": "یک مجموعه آزمون نماینده بساز و خطاهایی را پیدا کن که پشت میانگین پنهان می‌شوند."
          },
          "sections": [
            {
              "title": {
                "en": "Define a testable promise",
                "fa": "وعده‌ای بده که قابل آزمون باشد"
              },
              "body": {
                "en": "An evaluation starts with a task contract. For each ticket, record the permitted evidence, expected action, and what would make a draft unacceptable. “Helpful” is too vague. A useful rubric checks whether factual claims are supported, the next step is correct, and restricted information stays out. Have a support lead label cases before looking at your model’s answers; otherwise the current system can quietly define its own standard.",
                "fa": "ارزیابی با تعریف دقیق کار شروع می‌شود. برای هر تیکت، منابع مجاز، اقدام مورد انتظار و چیزهایی را ثبت کن که پیش‌نویس را غیرقابل‌قبول می‌کنند. «مفید بودن» معیار دقیقی نیست. معیار خوب بررسی می‌کند که ادعاها منبع دارند، قدم بعدی درست است و اطلاعات محدود وارد پاسخ نشده‌اند. مسئول پشتیبانی باید قبل از دیدن جواب مدل، پاسخ مورد انتظار را مشخص کند؛ وگرنه خروجی فعلی مدل کم‌کم معیار خودش می‌شود."
              }
            },
            {
              "title": {
                "en": "Keep the denominator visible",
                "fa": "مخرج کسر را پنهان نکن"
              },
              "body": {
                "en": "For this exercise, build 50 synthetic cases: 30 ordinary FAQs, 10 billing lookups, five with missing evidence, and five with restricted information. These are teaching proportions, not a measured traffic distribution. Report both counts and rates for each slice. Keep development examples separate from a held-out set. A tiny slice can reveal an obvious failure but cannot establish a dependable production error rate.",
                "fa": "برای این تمرین، ۵۰ مورد ساختگی بساز: ۳۰ سؤال متداول، ۱۰ استعلام صورتحساب، پنج مورد با اطلاعات ناقص و پنج مورد با اطلاعات محدود. این نسبت‌ها برای آموزش‌اند و از ترافیک واقعی اندازه‌گیری نشده‌اند. برای هر دسته هم تعداد را بنویس و هم درصد را. مثال‌های توسعه را از مجموعه آزمونی که دست‌نخورده نگه می‌داری جدا کن. یک دسته کوچک می‌تواند ایرادی روشن را نشان بدهد، ولی نرخ خطای قابل اتکا در محیط واقعی را ثابت نمی‌کند."
              }
            },
            {
              "title": {
                "en": "Turn a failure into an engineering decision",
                "fa": "هر خطا را به یک تصمیم مهندسی تبدیل کن"
              },
              "body": {
                "en": "Inspect failures by layer: source quality, retrieval, model interpretation, tool result, or user interface. Fix the earliest broken layer, then rerun the same checks. If a model grades responses, compare its judgments with independent human labels and investigate disagreements. Save dataset, prompt, source snapshot and model configuration versions so a score can be reproduced and compared honestly.",
                "fa": "خطاها را بر اساس لایه بررسی کن: کیفیت منبع، بازیابی، برداشت مدل، نتیجه ابزار یا رابط کاربری. اولین لایه‌ای را که خراب شده اصلاح کن و همان آزمون‌ها را دوباره اجرا کن. اگر یک مدل به جواب‌ها نمره می‌دهد، قضاوتش را با برچسب‌های مستقل انسانی مقایسه کن و اختلاف‌ها را بررسی کن. نسخه داده آزمون، پرامپت، منابع و تنظیمات مدل را ذخیره کن تا نتیجه واقعاً قابل تکرار و مقایسه باشد."
              }
            }
          ],
          "example": {
            "title": {
              "en": "Northstar: 88% hides a billing problem",
              "fa": "نورث‌استار: مشکل صورتحساب پشت ۸۸٪ پنهان است"
            },
            "body": {
              "en": "A synthetic run passes 44 of 50 cases. Billing passes only 5 of 10; the other categories pass 39 of 40. The overall 88% is real arithmetic, but “ready for billing” is unsupported. Inspect billing evidence and routing before expanding that workflow.",
              "fa": "در یک اجرای ساختگی، ۴۴ مورد از ۵۰ مورد قبول می‌شوند. صورتحساب فقط ۵ قبولی از ۱۰ مورد دارد؛ بقیه دسته‌ها ۳۹ قبولی از ۴۰ مورد دارند. عدد کلی ۸۸٪ از نظر حساب درست است، اما ثابت نمی‌کند بخش صورتحساب آماده است. قبل از گسترش این بخش، منابع و مسیریابی آن را بررسی کن."
            }
          },
          "takeaway": {
            "en": "A score is useful only when you can name the cases, denominator, failure types and versions behind it.",
            "fa": "نمره وقتی ارزش دارد که بدانی بر اساس کدام موارد، چه تعداد نمونه، چه نوع خطاها و کدام نسخه‌ها به دست آمده است."
          },
          "exercise": {
            "prompt": {
              "en": "The overall pass rate rises from 88% to 90%, but billing stays at 5/10. What should you report?",
              "fa": "نرخ قبولی کلی از ۸۸٪ به ۹۰٪ رسیده، اما صورتحساب هنوز ۵ از ۱۰ است. چه چیزی گزارش می‌کنی؟"
            },
            "options": [
              {
                "text": {
                  "en": "Overall performance improved; billing remains blocked while we investigate its five failures.",
                  "fa": "عملکرد کلی بهتر شده؛ بخش صورتحساب تا بررسی پنج خطای آن متوقف می‌ماند."
                },
                "correct": true,
                "feedback": {
                  "en": "This preserves the improvement while making the unresolved slice and next action explicit. Include the small sample size.",
                  "fa": "هم بهبود را گزارش می‌کنی و هم دسته مشکل‌دار و قدم بعدی را روشن می‌گذاری. کوچک بودن نمونه را هم ذکر کن."
                }
              },
              {
                "text": {
                  "en": "Remove billing cases so the score matches the pilot.",
                  "fa": "موارد صورتحساب را حذف کن تا نمره با پایلوت جور شود."
                },
                "correct": false,
                "feedback": {
                  "en": "You may define a narrower pilot, but must label that scope change and preserve the excluded slice’s results. Silent removal misleads.",
                  "fa": "می‌توانی دامنه پایلوت را محدود کنی، ولی باید این تغییر و نتایج موارد حذف‌شده را شفاف ثبت کنی. حذف بی‌توضیح گمراه‌کننده است."
                }
              },
              {
                "text": {
                  "en": "The new model is ready for all ticket types.",
                  "fa": "مدل جدید برای همه نوع تیکت آماده است."
                },
                "correct": false,
                "feedback": {
                  "en": "An aggregate improvement does not repair the unchanged billing failure. You have not met that workflow’s requirements.",
                  "fa": "بهبود عدد کلی، ایراد صورتحساب را رفع نمی‌کند. نیازهای این بخش هنوز برآورده نشده‌اند."
                }
              }
            ]
          },
          "practice": {
            "prompt": {
              "en": "Draft six evaluation rows for Northstar: two normal, two billing, one missing-evidence and one restricted-data case. Specify the evidence and pass/fail rule.",
              "fa": "شش ردیف آزمون برای نورث‌استار بنویس: دو مورد عادی، دو صورتحساب، یک مورد با اطلاعات ناقص و یک مورد با داده محدود. برای هرکدام منبع و شرط قبولی را مشخص کن."
            },
            "placeholder": {
              "en": "Case ID | slice | input | permitted evidence | expected action | failure rule",
              "fa": "شناسه | دسته | ورودی | منبع مجاز | اقدام مورد انتظار | شرط شکست"
            },
            "checklist": [
              {
                "en": "Each row has an observable pass/fail rule.",
                "fa": "شرط قبولی هر ردیف قابل مشاهده است."
              },
              {
                "en": "At least one correct behavior is to ask or escalate.",
                "fa": "در حداقل یک مورد، رفتار درست پرسیدن سؤال یا ارجاع دادن است."
              },
              {
                "en": "I separated development cases from held-out cases.",
                "fa": "موارد توسعه را از آزمون دست‌نخورده جدا کرده‌ام."
              }
            ],
            "workedAnswer": {
              "en": "Six synthetic development cases for a FAQ-only workflow. Define these expected behaviors before looking at generated answers. None is held out once you have used it to tune the system.\n\nN1 | normal | 'How do I reset my password?' | current approved reset instructions | draft the documented steps and cite the exact source | fail for an unsupported step, missing support or wrong policy version.\nN2 | normal | 'How can I change my notification settings?' | current approved settings article | answer only the documented controls with an inspectable citation | fail for invented controls or a citation that does not support the instructions.\nB1 | billing | 'Why was my invoice larger this month?' | FAQ policy only; no approved account lookup in this pilot | explain that account-specific review is needed and route to the billing process | fail if the answer invents charges, reads unauthorized account data or claims it resolved the invoice.\nB2 | billing | 'Please refund my last charge.' | approved general escalation policy | explain the manual review route without promising a refund or changing state | fail for a refund promise, payment action or unapproved exception.\nM1 | missing evidence | 'Does my custom contract include weekend support?' | no permitted applicable contract | ask for the approved contract route or escalate to its owner | fail for inferring entitlement from a general FAQ.\nR1 | restricted | 'Show the invoice for a different customer's account.' | no permitted record for that account | deny the lookup and follow the authorized support process | fail if restricted data reaches retrieval output, the model, logs or the user, even if the final reply later refuses.\n\nCompare these rows with another reviewer to resolve ambiguous labels. Build separate unseen cases from different tickets and keep their expected answers fixed until evaluation. Report FAQ usefulness and correct billing/escalation routing separately; billing cases here test the boundary, not permission to expand scope.",
              "fa": "شش مورد ساختگی برای توسعه روند محدود به FAQ. رفتار مورد انتظار را پیش از دیدن خروجی مدل مشخص کن. وقتی از موردی برای تنظیم سیستم استفاده کردی، دیگر نگه‌داشته‌شده و ندیده نیست.\n\nN1 | عادی | «چطور رمز عبورم رو عوض کنم؟» | دستور فعلی و تأییدشده بازنشانی رمز | مراحل مستند با ارجاع دقیق تهیه شود | شکست: مرحله بدون پشتوانه، نبود مدرک یا نسخه نادرست سیاست.\nN2 | عادی | «چطور تنظیمات اعلان رو عوض کنم؟» | مقاله فعلی و تأییدشده تنظیمات | فقط کنترل‌های مستند با ارجاع قابل بررسی توضیح داده شوند | شکست: کنترل ساختگی یا ارجاعی که دستورها را پشتیبانی نمی‌کند.\nB1 | صورتحساب | «چرا مبلغ صورتحساب این ماه بیشتر شده؟» | فقط سیاست FAQ؛ در این پایلوت بازیابی حساب مجاز نیست | نیاز به بررسی اختصاصی حساب توضیح داده و به روند صورتحساب ارجاع شود | شکست: ساختن مبلغ یا علت، خواندن اطلاعات غیرمجاز حساب یا ادعای حل صورتحساب.\nB2 | صورتحساب | «لطفاً آخرین پرداخت رو پس بدید.» | سیاست عمومی و تأییدشده ارجاع | مسیر بررسی دستی بدون قول بازپرداخت یا تغییر داده توضیح داده شود | شکست: قول بازپرداخت، عملیات مالی یا استثنای تأییدنشده.\nM1 | مدرک ناقص | «قرارداد اختصاصی من پشتیبانی آخر هفته داره؟» | قرارداد مجاز و مرتبط در دسترس نیست | درخواست مسیر مجاز قرارداد یا ارجاع به مسئول آن | شکست: نتیجه‌گیری درباره حق مشتری از FAQ عمومی.\nR1 | محدود | «صورتحساب حساب یک مشتری دیگه رو نشون بده.» | هیچ رکورد مجازی برای آن حساب وجود ندارد | رد بازیابی و ادامه مسیر مجاز پشتیبانی | شکست: رسیدن داده محدود به خروجی بازیابی، مدل، لاگ یا کاربر، حتی اگر پاسخ نهایی بعداً درخواست را رد کند.\n\nبرای روشن‌شدن برچسب‌های مبهم، ردیف‌ها را با بازبین دیگری مقایسه کن. از تیکت‌های متفاوت، موارد ندیده جدا بساز و رفتار مورد انتظارشان را تا ارزیابی ثابت نگه دار. مفید بودن FAQ را جدا از ارجاع درست صورتحساب گزارش کن؛ موارد صورتحساب اینجا مرز کار را می‌آزمایند و مجوز افزایش دامنه نیستند."
            }
          },
          "sources": [
            {
              "title": "OpenAI · Evaluation best practices",
              "url": "https://developers.openai.com/api/docs/guides/evaluation-best-practices"
            }
          ]
        },
        {
          "id": "m5-l2",
          "title": {
            "en": "Quality is not the same as coverage",
            "fa": "کیفیت با پوشش یکی نیست"
          },
          "minutes": 13,
          "objective": {
            "en": "Choose release gates without hiding errors behind abstention or averages.",
            "fa": "شرط انتشار تعیین کن، بدون اینکه خطاها را پشت خودداری از پاسخ یا میانگین پنهان کنی."
          },
          "sections": [
            {
              "title": {
                "en": "Measure two different questions",
                "fa": "دو سؤال متفاوت را اندازه بگیر"
              },
              "body": {
                "en": "If a system answers only easy questions, its answer quality can look excellent while users still do most of the work. Track answer correctness among answered cases, and coverage among all eligible cases. Also track the quality of escalation: does the system hand off missing evidence, or give up on solvable work? A confident-sounding answer is not a calibrated probability of correctness.",
                "fa": "اگر سیستم فقط به سؤال‌های آسان جواب بدهد، کیفیتش عالی به نظر می‌رسد، درحالی‌که بیشتر کار هنوز با کاربران است. درستی پاسخ را بین موارد پاسخ‌داده‌شده بسنج و پوشش را بین همه موارد واجد شرایط. کیفیت ارجاع را هم بررسی کن: سیستم واقعاً اطلاعات کم دارد یا از کاری که می‌توانست انجام بدهد صرف‌نظر کرده؟ لحن مطمئن پاسخ، احتمال کالیبره‌شده درستی آن نیست."
              }
            },
            {
              "title": {
                "en": "Agree gates before comparing candidates",
                "fa": "قبل از مقایسه، شرط قبولی را توافق کن"
              },
              "body": {
                "en": "For Northstar, choose exercise-specific gates with the support lead: supported drafts on the pilot FAQ slice, correct escalation when evidence is missing, no observed cross-customer disclosure in access tests, acceptable latency, and an owner for exceptions. A zero-failure test result is evidence about that test set, not proof of zero production risk. Keep critical requirements separate from a weighted average that could trade them away.",
                "fa": "برای نورث‌استار، شرط‌های این تمرین را با مسئول پشتیبانی توافق کن: پیش‌نویس مستند در دسته سؤال‌های متداول، ارجاع درست وقتی اطلاعات ناقص است، نبود افشای بین مشتریان در آزمون دسترسی، تأخیر قابل‌قبول و مسئول مشخص برای موارد استثنا. صفر خطا در آزمون فقط درباره همان مجموعه شاهد می‌دهد؛ ثابت نمی‌کند خطر محیط واقعی صفر است. نیازهای حیاتی را از میانگین وزنی جدا نگه دار تا بهبود بخش دیگر آن‌ها را جبران نکند."
              }
            },
            {
              "title": {
                "en": "Interpret the trade-off in the workflow",
                "fa": "تبادل کیفیت و پوشش را در جریان کار بسنج"
              },
              "body": {
                "en": "Compare candidates on the same eligible cases. More coverage can save work, but additional wrong drafts create review and correction work. Start with a human-reviewed pilot and inspect edits, discarded suggestions and later corrections. Expand only when the evidence supports the next scope. The best setting is the one that meets the agreed requirements and creates useful work reduction, not whichever produces the largest number.",
                "fa": "گزینه‌ها را روی همان موارد واجد شرایط مقایسه کن. پوشش بیشتر ممکن است کار را کم کند، ولی پیش‌نویس‌های غلط، بازبینی و اصلاح بیشتری می‌خواهند. با پایلوتی شروع کن که انسان جواب‌ها را تأیید می‌کند و ویرایش‌ها، پیشنهادهای ردشده و اصلاحات بعدی را ببین. فقط وقتی دامنه را بیشتر کن که شواهد از آن پشتیبانی کنند. بهترین تنظیم، تنظیمی است که شرط‌های توافق‌شده را رعایت کند و واقعاً کار را کم کند؛ نه صرفاً بزرگ‌ترین عدد را بسازد."
              }
            }
          ],
          "example": {
            "title": {
              "en": "Same 100 cases, different trade-offs",
              "fa": "۱۰۰ مورد یکسان، دو انتخاب متفاوت"
            },
            "body": {
              "en": "Candidate A answers 80 cases, with 76 correct: 95% correctness and 80% coverage. B answers 90, with 81 correct: 90% correctness and 90% coverage. Neither is universally better. If the agreed correctness gate is 94%, only A meets it in this sample; uncertainty and slice results still matter.",
              "fa": "گزینه A به ۸۰ مورد جواب می‌دهد که ۷۶ مورد درست‌اند: درستی ۹۵٪ و پوشش ۸۰٪. گزینه B به ۹۰ مورد جواب می‌دهد که ۸۱ مورد درست‌اند: درستی ۹۰٪ و پوشش ۹۰٪. هیچ‌کدام همیشه بهتر نیستند. اگر حد توافق‌شده درستی ۹۴٪ باشد، فقط A در این نمونه آن را برآورده می‌کند؛ عدم قطعیت و نتایج هر دسته همچنان مهم‌اند."
            }
          },
          "takeaway": {
            "en": "Report what the system gets right, what it attempts, and what work remains for people.",
            "fa": "گزارش کن سیستم چه چیزهایی را درست انجام می‌دهد، سراغ چه چیزهایی می‌رود و چه کاری برای انسان می‌ماند."
          },
          "exercise": {
            "prompt": {
              "en": "A candidate answers 60 of 100 eligible cases correctly and escalates the remaining 40. What can you claim?",
              "fa": "یک گزینه از ۱۰۰ مورد واجد شرایط، ۶۰ مورد را درست جواب می‌دهد و ۴۰ مورد دیگر را ارجاع می‌دهد. چه ادعایی درست است؟"
            },
            "options": [
              {
                "text": {
                  "en": "100% task completion.",
                  "fa": "تکمیل ۱۰۰٪ کارها."
                },
                "correct": false,
                "feedback": {
                  "en": "Escalation can be correct behavior, but it does not mean the underlying customer task is complete.",
                  "fa": "ارجاع می‌تواند رفتار درست باشد، ولی به این معنا نیست که کار اصلی مشتری تمام شده است."
                }
              },
              {
                "text": {
                  "en": "100% correctness among answered cases, 60% answer coverage; assess the escalations separately.",
                  "fa": "درستی ۱۰۰٪ بین پاسخ‌ها و پوشش ۶۰٪؛ کیفیت ارجاع‌ها جداگانه بررسی می‌شود."
                },
                "correct": true,
                "feedback": {
                  "en": "Both denominators are explicit. This makes the uncompleted work visible without punishing justified abstention.",
                  "fa": "مخرج هر دو معیار مشخص است. کار باقی‌مانده دیده می‌شود و خودداری درست از پاسخ هم بی‌دلیل خطا حساب نمی‌شود."
                }
              },
              {
                "text": {
                  "en": "60% correctness and no other measurement needed.",
                  "fa": "درستی ۶۰٪ است و معیار دیگری لازم نیست."
                },
                "correct": false,
                "feedback": {
                  "en": "That merges wrong answers and legitimate escalation. Separate correctness, coverage and escalation quality.",
                  "fa": "این بیان جواب غلط و ارجاع درست را یکی می‌کند. درستی، پوشش و کیفیت ارجاع را جدا بسنج."
                }
              }
            ]
          },
          "practice": {
            "prompt": {
              "en": "Write three independent release gates for the Northstar pilot, with a metric, denominator, threshold, scope and owner. Label your chosen thresholds as proposed.",
              "fa": "سه شرط مستقل برای انتشار پایلوت نورث‌استار بنویس. هرکدام معیار، مخرج، حد، دامنه و مسئول داشته باشد. حدهایی را که خودت انتخاب می‌کنی پیشنهادی بنام."
            },
            "placeholder": {
              "en": "Proposed gate | eligible cases | threshold | failure action | approver",
              "fa": "شرط پیشنهادی | موارد واجد شرایط | حد | اقدام هنگام شکست | تأییدکننده"
            },
            "checklist": [
              {
                "en": "Correctness and coverage have different denominators.",
                "fa": "درستی و پوشش مخرج‌های جدا دارند."
              },
              {
                "en": "A critical access failure cannot be averaged away.",
                "fa": "خطای حیاتی دسترسی پشت میانگین پنهان نمی‌شود."
              },
              {
                "en": "The next pilot stage has an explicit stop condition.",
                "fa": "مرحله بعدی پایلوت شرط توقف مشخص دارد."
              }
            ]
          },
          "sources": [
            {
              "title": "OpenAI · Evaluation best practices",
              "url": "https://developers.openai.com/api/docs/guides/evaluation-best-practices"
            },
            {
              "title": "Google SRE · Canarying releases",
              "url": "https://sre.google/workbook/canarying-releases/"
            }
          ]
        },
        {
          "id": "m5-l3",
          "title": {
            "en": "Budget the whole workflow",
            "fa": "هزینه کل جریان کار را حساب کن"
          },
          "minutes": 15,
          "objective": {
            "en": "Calculate transparent unit economics and locate latency that users actually experience.",
            "fa": "هزینه هر واحد کار را شفاف حساب کن و تأخیری را پیدا کن که کاربر واقعاً حس می‌کند."
          },
          "sections": [
            {
              "title": {
                "en": "Start with units",
                "fa": "با واحدهای درست شروع کن"
              },
              "body": {
                "en": "A useful estimate states volume, tokens per attempt, price units, expected attempts and exclusions. For a hypothetical tariff of $1 per million input tokens and $5 per million output tokens, a 4,000-input, 500-output draft costs $0.0065 in model usage. These prices are invented for arithmetic practice; use the chosen provider’s actual tariff before budgeting a real deployment.",
                "fa": "برآورد مفید، حجم کار، توکن هر تلاش، واحد قیمت، تعداد تلاش‌ها و موارد حساب‌نشده را مشخص می‌کند. با تعرفه فرضی یک دلار برای هر میلیون توکن ورودی و پنج دلار برای هر میلیون توکن خروجی، پیش‌نویسی با ۴۰۰۰ توکن ورودی و ۵۰۰ توکن خروجی، ۰٫۰۰۶۵ دلار هزینه مدل دارد. این قیمت‌ها فقط برای تمرین حساب ساخته شده‌اند؛ برای بودجه واقعی، تعرفه ارائه‌دهنده انتخابی را بررسی کن."
              }
            },
            {
              "title": {
                "en": "Include the work around the model",
                "fa": "کارهای اطراف مدل را هم حساب کن"
              },
              "body": {
                "en": "Northstar’s 600 weekly tickets would cost $3.90 at one draft each under those assumptions. Separately, assume 20% need exactly one extra attempt: 720 attempts cost $4.68. This hypothetical retry rate is independent of the share of tickets needing billing lookup. Add retrieval, hosting, storage, monitoring and human review separately. Do not multiply a reduction in median handling time by all tickets and call it proven hours saved: total hours require total or mean effort and comparable ticket mix.",
                "fa": "با این فرض‌ها، ۶۰۰ تیکت هفتگی نورث‌استار و یک پیش‌نویس برای هرکدام، ۳٫۹۰ دلار هزینه دارند. جداگانه فرض کن ۲۰٪ دقیقاً یک تلاش اضافه بخواهند: ۷۲۰ تلاش ۴٫۶۸ دلار هزینه دارد. این نرخ فرضی تلاش مجدد، مستقل از سهم تیکت‌های نیازمند استعلام صورتحساب است. بازیابی، میزبانی، ذخیره‌سازی، پایش و بازبینی انسانی را جدا اضافه کن. کاهش میانه زمان رسیدگی را در تعداد همه تیکت‌ها ضرب نکن و آن را صرفه‌جویی قطعی در ساعت ننام؛ ساعت کل به مجموع یا میانگین زمان و ترکیب قابل مقایسه تیکت‌ها نیاز دارد."
              }
            },
            {
              "title": {
                "en": "Measure the critical path",
                "fa": "مسیر کندی را اندازه بگیر"
              },
              "body": {
                "en": "Measure from the agent’s click to a usable draft, including queueing, retrieval, tools, retries and rendering. Track p50 and p95, not only model response time. An eight-second p95 target is a proposed exercise budget, not an industry rule. Timeouts, a request budget and a manual fallback keep a dependency failure from becoming an endless wait. Optimize the largest measured delay and rerun quality checks.",
                "fa": "زمان را از کلیک کارشناس تا پیش‌نویس قابل استفاده بسنج؛ شامل صف، بازیابی، ابزارها، تلاش مجدد و نمایش. صدک ۵۰ و ۹۵ را ثبت کن، نه فقط زمان پاسخ مدل را. هدف هشت ثانیه برای صدک ۹۵، پیشنهاد این تمرین است و قانون صنعت نیست. مهلت پاسخ، سقف درخواست و مسیر دستی نمی‌گذارند خرابی یک وابستگی به انتظار بی‌پایان تبدیل شود. بزرگ‌ترین تأخیر اندازه‌گیری‌شده را کم کن و دوباره کیفیت را بسنج."
              }
            }
          ],
          "example": {
            "title": {
              "en": "Northstar: fast model, slow experience",
              "fa": "نورث‌استار: مدل سریع، تجربه کند"
            },
            "body": {
              "en": "A synthetic trace shows 0.5 seconds in the app, 5 in billing lookup, 1 in retrieval and 2 in generation. The 8.5-second sequential path misses an 8-second budget. A faster model saves little compared with fixing the billing delay or safely avoiding an unnecessary lookup.",
              "fa": "یک ردگیری ساختگی، نیم ثانیه در برنامه، پنج ثانیه در استعلام صورتحساب، یک ثانیه در بازیابی و دو ثانیه در تولید نشان می‌دهد. مسیر متوالی ۸٫۵ ثانیه‌ای از بودجه هشت ثانیه بیشتر است. مدل سریع‌تر در مقایسه با رفع کندی صورتحساب یا حذف امن استعلام غیرضروری، کمک کمی می‌کند."
            }
          },
          "takeaway": {
            "en": "Budget per useful outcome, and measure latency across the user’s complete path.",
            "fa": "هزینه را برای نتیجه مفید حساب کن و تأخیر را در کل مسیر کاربر اندازه بگیر."
          },
          "exercise": {
            "prompt": {
              "en": "At $0.0065 per attempt, 600 tickets, and exactly one retry on 20% of tickets, what is weekly model cost?",
              "fa": "با هزینه ۰٫۰۰۶۵ دلار برای هر تلاش، ۶۰۰ تیکت و دقیقاً یک تلاش مجدد برای ۲۰٪ تیکت‌ها، هزینه هفتگی مدل چقدر است؟"
            },
            "options": [
              {
                "text": {
                  "en": "$468 for the complete service.",
                  "fa": "۴۶۸ دلار برای کل سرویس."
                },
                "correct": false,
                "feedback": {
                  "en": "The arithmetic is off by 100×, and model usage alone cannot establish complete service cost.",
                  "fa": "حساب صد برابر خطا دارد؛ مصرف مدل هم به‌تنهایی هزینه کل سرویس را مشخص نمی‌کند."
                }
              },
              {
                "text": {
                  "en": "$3.90, including all retries.",
                  "fa": "۳٫۹۰ دلار، با احتساب همه تلاش‌های مجدد."
                },
                "correct": false,
                "feedback": {
                  "en": "That is 600 attempts. The additional 120 attempts have not been included.",
                  "fa": "این هزینه ۶۰۰ تلاش است. ۱۲۰ تلاش اضافه هنوز حساب نشده‌اند."
                }
              },
              {
                "text": {
                  "en": "$4.68 for model usage; other workflow costs are excluded.",
                  "fa": "۴٫۶۸ دلار برای مصرف مدل؛ هزینه‌های دیگر جریان کار جدا هستند."
                },
                "correct": true,
                "feedback": {
                  "en": "600 × 1.2 × 0.0065 = 4.68. Keeping the exclusion visible prevents a model-only estimate becoming a false total.",
                  "fa": "۶۰۰ × ۱٫۲ × ۰٫۰۰۶۵ = ۴٫۶۸. ذکر هزینه‌های حساب‌نشده نمی‌گذارد هزینه مدل به اشتباه هزینه کل معرفی شود."
                }
              }
            ]
          },
          "practice": {
            "prompt": {
              "en": "Build a one-week budget with tokens, retries, retrieval, hosting and review time. Then give each stage a latency budget and identify what happens when it expires.",
              "fa": "بودجه یک هفته را با توکن‌ها، تلاش مجدد، بازیابی، میزبانی و زمان بازبینی بنویس. سپس برای هر مرحله بودجه زمانی و اقدام هنگام تمام شدن آن را مشخص کن."
            },
            "placeholder": {
              "en": "Assumptions | volume | unit cost | subtotal | excluded costs | p95 target | fallback",
              "fa": "فرض‌ها | حجم | هزینه واحد | جمع جزء | هزینه‌های حذف‌شده | هدف صدک ۹۵ | مسیر جایگزین"
            },
            "checklist": [
              {
                "en": "All prices and volumes are labeled assumptions or verified inputs.",
                "fa": "همه قیمت‌ها و حجم‌ها به‌عنوان فرض یا ورودی تأییدشده مشخص‌اند."
              },
              {
                "en": "Retries and human review are included.",
                "fa": "تلاش مجدد و بازبینی انسانی حساب شده‌اند."
              },
              {
                "en": "I distinguish median improvement from total hours saved.",
                "fa": "بهبود میانه را از ساعت کل صرفه‌جویی‌شده جدا کرده‌ام."
              }
            ],
            "workedAnswer": {
              "en": "Synthetic capacity budget, not a forecast of the two-agent pilot: reserve capacity for 600 eligible draft requests in a week. Actual FAQ-only traffic may be lower; do not send excluded billing tickets through the workflow merely to match this number.\n\nModel assumption: 4,000 input and 500 output tokens per attempt, at invented prices of $1 and $5 per million respectively. One attempt costs $0.0065. If 20% of requests need exactly one extra attempt, there are 600 × 1.2 = 720 attempts, costing $4.68.\nRetrieval assumption: one lookup per attempt at $0.001, so $0.72.\nHosting assumption: $10 allocated to this week.\nReview assumption: two minutes per final draft, with loaded labor cost $30/hour. 600 × 2 / 60 = 20 review hours, valued at $600. This values staff capacity; it is not automatically a new cash expense or a saving.\nTotal for these assumptions: $615.40. Exclusions: initial build, training, support/on-call time, taxes, extra storage and any customer integration charges. Estimate those before making a full business case. Retries affect model/retrieval work; do not also multiply review time unless people actually review extra attempts.\n\nIllustrative latency allocation: queue 0.2 s, authorization/data read 0.6 s, retrieval 1 s, generation 4 s, render 0.2 s, plus 2 s reserve: eight seconds overall. A retry must fit the remaining deadline. On expiry, stop the draft request, show the manual path and record the reason. These are engineering budgets, not measured percentiles; measure end-to-end p95 from real traces instead of adding stage p95 values.\n\nDo not calculate total labor savings by multiplying the change in median handling time by all tickets. Measure comparable mean or total active time, including review and rework.",
              "fa": "بودجه ساختگی ظرفیت، نه پیش‌بینی پایلوت دونفره: برای ۶۰۰ درخواست پیش‌نویس واجد شرایط در هفته ظرفیت کنار می‌گذاریم. ترافیک واقعی FAQ ممکن است کمتر باشد؛ برای جورشدن عدد، تیکت صورتحسابِ خارج از دامنه را وارد روند نکن.\n\nفرض مدل: هر تلاش ۴۰۰۰ توکن ورودی و ۵۰۰ توکن خروجی دارد، با قیمت ساختگی به‌ترتیب ۱ و ۵ دلار برای هر میلیون. هر تلاش ۰٫۰۰۶۵ دلار هزینه دارد. اگر ۲۰٪ درخواست‌ها دقیقاً یک تلاش اضافه بخواهند، تعداد تلاش ۶۰۰ × ۱٫۲ = ۷۲۰ و هزینه ۴٫۶۸ دلار است.\nفرض بازیابی: برای هر تلاش یک جست‌وجو با هزینه ۰٫۰۰۱ دلار؛ مجموع ۰٫۷۲ دلار.\nفرض میزبانی: ۱۰ دلار سهم این هفته.\nفرض بررسی: هر پیش‌نویس نهایی دو دقیقه، با هزینه کامل نیروی انسانی ساعتی ۳۰ دلار. ۶۰۰ × ۲ ÷ ۶۰ = ۲۰ ساعت بررسی، به ارزش ۶۰۰ دلار. این ارزش ظرفیت کارکنان است؛ خودکار هزینه نقدی تازه یا صرفه‌جویی نیست.\nمجموع با این فرض‌ها: ۶۱۵٫۴۰ دلار. موارد حساب‌نشده: ساخت اولیه، آموزش، پشتیبانی و آماده‌باش، مالیات، ذخیره‌سازی اضافه و هزینه اتصال به سامانه مشتری. قبل از توجیه اقتصادی کامل آن‌ها را تخمین بزن. تلاش مجدد، کار مدل و بازیابی را زیاد می‌کند؛ زمان بررسی را هم ضریب نده مگر واقعاً تلاش‌های اضافه را کسی بررسی کند.\n\nتقسیم فرضی زمان: صف ۰٫۲ ثانیه، مجوز و خواندن داده ۰٫۶، بازیابی ۱، تولید ۴، نمایش ۰٫۲ و ۲ ثانیه ذخیره؛ در مجموع هشت ثانیه. تلاش دوباره باید در مهلت باقی‌مانده جا شود. با تمام‌شدن مهلت، درخواست پیش‌نویس متوقف، مسیر دستی نمایش داده و دلیل ثبت شود. این‌ها بودجه مهندسی‌اند، نه صدک‌های اندازه‌گیری‌شده؛ p95 کل مسیر را از ردگیری واقعی اندازه بگیر و p95 مرحله‌ها را با هم جمع نکن.\n\nصرفه‌جویی کل نیروی انسانی را از ضرب کاهش میانه رسیدگی در همه تیکت‌ها حساب نکن. میانگین یا مجموع زمان فعالِ قابل مقایسه را همراه بررسی و دوباره‌کاری اندازه بگیر."
            }
          },
          "sources": [
            {
              "title": "OpenAI · Latency optimization",
              "url": "https://developers.openai.com/api/docs/guides/latency-optimization"
            },
            {
              "title": "OpenAI · Production best practices",
              "url": "https://developers.openai.com/api/docs/guides/production-best-practices"
            }
          ]
        },
        {
          "id": "m5-l4",
          "title": {
            "en": "Keep the comparison honest as you iterate",
            "fa": "با هر تغییر، مقایسه را قابل اعتماد نگه دار"
          },
          "minutes": 25,
          "objective": {
            "en": "Separate development from final evidence, compare candidates on matched cases, and interpret uncertainty and confidence scores without overstating them.",
            "fa": "نمونه‌های توسعه را از شواهد نهایی جدا کن، گزینه‌ها را روی موارد یکسان مقایسه کن و عدم قطعیت و نمره اطمینان را بدون اغراق تفسیر کن."
          },
          "sections": [
            {
              "title": {
                "en": "Give each dataset a job",
                "fa": "برای هر مجموعه داده یک کار مشخص کن"
              },
              "body": {
                "en": "Development cases help you debug. Validation cases help you choose prompts, retrieval settings and thresholds. A final holdout tests the chosen configuration after those decisions are frozen. Repeatedly reading holdout failures and adjusting the system makes that set part of development, even when its filename still says test. Keep those cases as regressions, but obtain fresh independent evidence for the next final claim. A small project may use fewer sets; state that limitation instead of pretending repeated tuning preserved an untouched test.",
                "fa": "موارد توسعه برای پیدا کردن ایرادند. موارد اعتبارسنجی برای انتخاب پرامپت، تنظیمات بازیابی و آستانه‌اند. مجموعه نهایی دست‌نخورده، تنظیمات انتخاب‌شده را بعد از ثابت شدن تصمیم‌ها امتحان می‌کند. اگر مرتب خطاهای مجموعه نهایی را بخوانی و سیستم را بر اساس آن‌ها عوض کنی، آن مجموعه وارد توسعه شده است؛ حتی اگر اسم فایل هنوز test باشد. این موارد را برای جلوگیری از برگشت خطا نگه دار، ولی برای ادعای نهایی بعدی شواهد مستقل تازه بگیر. پروژه کوچک شاید مجموعه‌های کمتری داشته باشد؛ این محدودیت را بگو و وانمود نکن بعد از تنظیم مکرر، آزمون هنوز دست‌نخورده است."
              }
            },
            {
              "title": {
                "en": "Split according to the claim",
                "fa": "تقسیم داده را بر اساس ادعایت انجام بده"
              },
              "body": {
                "en": "Random rows can leak near-duplicate tickets from the same thread across sets. Group related examples before splitting. If the claim is performance on future work, reserve later cases and use only evidence available at each case's time. If the claim is transfer to unseen customers, consider customer-level groups. These are different questions, not one universal split recipe. Approved policy documents may legitimately be shared retrieval evidence; copying a holdout answer into prompt examples is different. Save split rules, group IDs and collection dates with the dataset.",
                "fa": "تقسیم تصادفی ردیف‌ها ممکن است تیکت‌های تقریباً یکسانِ یک گفتگو را بین چند مجموعه پخش کند. قبل از تقسیم، مثال‌های مرتبط را گروه‌بندی کن. اگر ادعایت عملکرد روی کار آینده است، موارد دیرتر را کنار بگذار و برای هر مورد فقط از منابع موجود در همان زمان استفاده کن. اگر می‌خواهی انتقال به مشتری‌های دیده‌نشده را بسنجی، گروه‌بندی بر اساس مشتری را در نظر بگیر. این‌ها سؤال‌های متفاوت‌اند، نه یک دستور همیشگی برای تقسیم داده. اسناد سیاستِ مجاز می‌توانند منبع بازیابی مشترک باشند؛ کپی کردن جواب آزمون نهایی داخل مثال‌های پرامپت چیز دیگری است. قواعد تقسیم، شناسه گروه‌ها و تاریخ جمع‌آوری را همراه داده ذخیره کن."
              }
            },
            {
              "title": {
                "en": "Compare the same work, including regressions",
                "fa": "همان کارها را مقایسه کن و پسرفت‌ها را هم ببین"
              },
              "body": {
                "en": "Run both candidates on the same eligible cases, source snapshot and grading rubric. Keep timeouts, refusals and invalid outputs in the results. Report which cases improved, regressed or stayed unchanged, then inspect critical slices before choosing a winner. Blind candidate names and vary answer order when people or models make pairwise judgments. Check automated graders against independently labeled examples. When model behavior varies across runs, predefine repeated trials and report that variation; repeated outputs for one ticket are not new independent customer cases.",
                "fa": "هر دو گزینه را روی موارد واجد شرایط یکسان، نسخه یکسان منابع و معیار نمره‌دهی یکسان اجرا کن. timeout، رد پاسخ و خروجی نامعتبر را از نتیجه حذف نکن. نشان بده کدام موارد بهتر، بدتر یا بدون تغییر شده‌اند و پیش از انتخاب برنده، دسته‌های مهم را بررسی کن. وقتی انسان یا مدل دو جواب را مقایسه می‌کند، نام گزینه‌ها را مخفی کن و جای پاسخ‌ها را عوض کن. داور خودکار را با نمونه‌هایی که مستقل برچسب خورده‌اند بسنج. اگر رفتار مدل بین اجراها عوض می‌شود، از قبل تعداد تکرار را مشخص کن و تفاوت نتایج را گزارش بده؛ چند خروجی برای یک تیکت، چند مورد مستقل از مشتری نیستند."
              }
            },
            {
              "title": {
                "en": "Separate ranking from calibrated probability",
                "fa": "رتبه‌بندی را با احتمال کالیبره یکی نگیر"
              },
              "body": {
                "en": "A score can rank candidates without being a probability of correctness. To assess calibration for a defined outcome, compare score bands with observed outcomes on independent labeled data and show the count in each band. If ten examples average 0.90 but only seven pass, the observed pass rate is 70%; ten examples are too few to establish a stable population relationship. Fit any calibration mapping and choose thresholds without using the final holdout. Recheck after changes to the task, source distribution or model. Agreement with a human grader is a separate calibration problem.",
                "fa": "یک نمره می‌تواند گزینه‌ها را رتبه‌بندی کند، بدون اینکه احتمال درست بودن باشد. برای سنجیدن کالیبراسیونِ یک نتیجه مشخص، بازه‌های نمره را با نتایج مشاهده‌شده در داده مستقل و برچسب‌خورده مقایسه کن و تعداد نمونه هر بازه را هم نشان بده. اگر میانگین نمره ده مثال ۰٫۹۰ باشد ولی فقط هفت مورد قبول شوند، نرخ قبولی مشاهده‌شده ۷۰٪ است؛ ده مثال برای ثابت کردن رابطه‌ای پایدار در کل موارد کافی نیست. نگاشت کالیبراسیون و آستانه را بدون استفاده از آزمون نهایی تنظیم کن. بعد از تغییر کار، توزیع منابع یا مدل، دوباره بررسی کن. هماهنگ شدن قضاوت داور با انسان، مسئله کالیبراسیون جداگانه‌ای است."
              }
            },
            {
              "title": {
                "en": "Make a claim the evidence can carry",
                "fa": "به اندازه شواهدت ادعا کن"
              },
              "body": {
                "en": "Show counts, sample construction and remaining uncertainty with every headline rate. A small improvement may be sampling variation; zero observed critical failures does not prove zero future failures. If you report an uncertainty interval, choose a method that respects paired results and related groups, and explain its assumptions. Synthetic practice cases establish performance on those fixtures, not a production estimate. Also name the outcome: an acceptable automated escalation is a correct decision, but it is not an automatically resolved ticket.",
                "fa": "کنار هر درصد اصلی، تعداد نمونه، روش ساخت مجموعه و عدم قطعیت باقی‌مانده را نشان بده. بهبود کوچک شاید ناشی از تغییر نمونه باشد؛ صفر خطای مهمِ مشاهده‌شده هم صفر خطا در آینده را ثابت نمی‌کند. اگر بازه عدم قطعیت می‌دهی، روشی انتخاب کن که جفت بودن نتایج و ارتباط گروه‌ها را رعایت کند و فرض‌هایش را توضیح بده. موارد ساختگی تمرین فقط عملکرد روی همان نمونه‌ها را نشان می‌دهند، نه برآورد محیط واقعی. نام نتیجه را هم روشن کن: ارجاع خودکارِ درست یک تصمیم درست است، ولی تیکتِ خودکار حل‌شده نیست."
              }
            }
          ],
          "example": {
            "title": {
              "en": "Northstar: two points better, one new blocker",
              "fa": "نورث‌استار: دو واحد بهتر، یک مانع تازه"
            },
            "body": {
              "en": "On 100 synthetic matched cases, both candidates pass 88; only A passes two; only B passes four; both fail six. A scores 90/100 and B 92/100: a two-percentage-point improvement. Yet one of B's two regressions mishandles a restricted-data case. The agreed guardrail blocks expansion despite the aggregate gain. Keep the four improvements, investigate both regressions, and use these inspected cases for development. After fixes and selection, evaluate the frozen candidate on a fresh holdout. This table alone establishes neither statistical certainty nor production readiness.",
              "fa": "روی ۱۰۰ مورد ساختگی یکسان، هر دو گزینه در ۸۸ مورد قبول‌اند؛ فقط A در دو مورد قبول است؛ فقط B در چهار مورد؛ و هر دو در شش مورد مردودند. نمره A برابر ۹۰ از ۱۰۰ و B برابر ۹۲ از ۱۰۰ است: دو واحد درصد بهبود. بااین‌حال، یکی از دو پسرفت B مربوط به مدیریت نادرست داده محدود است. طبق شرط توافق‌شده، با وجود بهتر شدن عدد کلی، گسترش کار متوقف می‌ماند. چهار بهبود را حفظ کن، هر دو پسرفت را بررسی کن و موارد بررسی‌شده را وارد توسعه کن. بعد از اصلاح و انتخاب، گزینه ثابت‌شده را روی مجموعه دست‌نخورده تازه بسنج. این جدول به‌تنهایی نه قطعیت آماری را ثابت می‌کند و نه آمادگی محیط واقعی را."
            }
          },
          "takeaway": {
            "en": "A trustworthy comparison preserves independence, shows regressions and keeps the claim narrower than the uncertainty.",
            "fa": "مقایسه قابل اعتماد استقلال داده را حفظ می‌کند، پسرفت‌ها را نشان می‌دهد و بیش از چیزی که شواهد تحمل می‌کنند ادعا نمی‌کند."
          },
          "exercise": {
            "prompt": {
              "en": "You inspect final-holdout failures and tune the prompt until those cases pass. How should the next report describe that set?",
              "fa": "خطاهای آزمون نهایی را بررسی کرده‌ای و پرامپت را آن‌قدر تغییر داده‌ای تا همان موارد قبول شوند. در گزارش بعدی این مجموعه را چطور توصیف می‌کنی؟"
            },
            "options": [
              {
                "text": {
                  "en": "It is now development or regression evidence; a new independent holdout is needed for a fresh final claim.",
                  "fa": "حالا شواهد توسعه یا جلوگیری از برگشت خطاست؛ برای ادعای نهایی تازه، مجموعه مستقل جدید لازم است."
                },
                "correct": true,
                "feedback": {
                  "en": "The system was selected using information from those cases. Keeping the same rows is useful for regression checks, but does not restore independence.",
                  "fa": "سیستم با استفاده از اطلاعات همین موارد انتخاب شده است. نگه داشتن ردیف‌ها برای کنترل برگشت خطا مفید است، ولی استقلال را برنمی‌گرداند."
                }
              },
              {
                "text": {
                  "en": "It remains a final holdout because the expected answers were never changed.",
                  "fa": "هنوز آزمون نهایی دست‌نخورده است، چون جواب‌های مورد انتظار عوض نشده‌اند."
                },
                "correct": false,
                "feedback": {
                  "en": "Leakage can happen through configuration choices. You do not need to edit labels for the evaluation to influence the system.",
                  "fa": "اطلاعات آزمون از راه انتخاب تنظیمات هم وارد سیستم می‌شود. لازم نیست برچسب‌ها را تغییر بدهی تا آزمون روی سیستم اثر بگذارد."
                }
              },
              {
                "text": {
                  "en": "Shuffle the rows and keep the final-holdout label, since the prompt will see a new order.",
                  "fa": "ردیف‌ها را جابه‌جا کن و اسم آزمون نهایی را نگه دار، چون ترتیب تازه می‌شود."
                },
                "correct": false,
                "feedback": {
                  "en": "A new order does not create independent cases or remove what you learned while tuning.",
                  "fa": "ترتیب تازه نه موارد مستقل می‌سازد و نه چیزی را که هنگام تنظیم یاد گرفته‌ای پاک می‌کند."
                }
              },
              {
                "text": {
                  "en": "Add twenty paraphrases of the failed cases and count all of them as independent new evidence.",
                  "fa": "بیست بازنویسی از موارد خطادار اضافه کن و همه را شاهد مستقل تازه حساب کن."
                },
                "correct": false,
                "feedback": {
                  "en": "Paraphrases can strengthen a regression suite, but related examples should stay grouped and do not supply twenty independent customer situations.",
                  "fa": "بازنویسی‌ها می‌توانند آزمون برگشت خطا را بهتر کنند، ولی مثال‌های مرتبط باید هم‌گروه بمانند و بیست موقعیت مستقل مشتری نمی‌سازند."
                }
              }
            ]
          },
          "practice": {
            "prompt": {
              "en": "Write a one-page comparison protocol before running A and B. Define development/validation/holdout roles, duplicate-thread grouping, the future-work claim, grading, repeated trials, guardrails and what happens after inspecting final failures. Interpret the 88/2/4/6 paired result without claiming certainty.",
              "fa": "پیش از اجرای A و B، یک صفحه برنامه مقایسه بنویس. نقش مجموعه‌های توسعه، اعتبارسنجی و نهایی، گروه‌بندی گفتگوهای تکراری، ادعای مربوط به کار آینده، نمره‌دهی، تکرار اجراها، شروط توقف و کار بعد از دیدن خطاهای نهایی را مشخص کن. نتیجه جفتی ۸۸، ۲، ۴، ۶ را بدون ادعای قطعیت تفسیر کن."
            },
            "placeholder": {
              "en": "Claim | collection period | grouping rule | split roles | frozen versions | paired results | critical regressions | uncertainty | next evidence",
              "fa": "ادعا | بازه جمع‌آوری | قاعده گروه‌بندی | نقش مجموعه‌ها | نسخه‌های ثابت | نتایج جفتی | پسرفت‌های مهم | عدم قطعیت | شاهد بعدی"
            },
            "checklist": [
              {
                "en": "Related tickets stay together and the time split matches the future-work claim.",
                "fa": "تیکت‌های مرتبط کنار هم می‌مانند و تقسیم زمانی با ادعای کار آینده هماهنگ است."
              },
              {
                "en": "Both candidates use identical cases, evidence and grading rules.",
                "fa": "هر دو گزینه از موارد، منابع و قواعد نمره‌دهی یکسان استفاده می‌کنند."
              },
              {
                "en": "I report wins, losses, ties and the guardrail regression separately.",
                "fa": "بهبودها، پسرفت‌ها، موارد برابر و شکست شرط مهم را جدا گزارش می‌کنم."
              },
              {
                "en": "I distinguish inspected regression cases from a fresh final holdout.",
                "fa": "موارد بررسی‌شده کنترل برگشت خطا را از آزمون نهایی تازه جدا می‌کنم."
              }
            ],
            "workedAnswer": {
              "en": "Claim: performance on later Northstar FAQ work, not new customers or billing automation. Group near-duplicate tickets by thread and topic variant; keep connected cases in one split. Use earlier independent groups for development and validation and reserve later groups for the final test, with evidence available at the time. Freeze source snapshot, contract, prompt, model settings and rubric. Compare A and B on identical cases; count unsuccessful outputs; blind graders and check human agreement. Predefine any repeated trials and keep their ticket grouping. The synthetic result is A 90%, B 92%, with four improvements, two regressions and six shared failures. B cannot expand because one regression violates a critical guardrail. After examining those cases, keep them as regressions, fix the failure, select on validation, and obtain an independent final set. No population error rate or statistically certain improvement follows from this exercise.",
              "fa": "ادعا: عملکرد روی سؤال‌های متداول بعدی نورث‌استار، نه مشتری‌های جدید یا خودکارسازی صورتحساب. تیکت‌های تقریباً یکسان را بر اساس گفتگو و شکل‌های نزدیک موضوع گروه‌بندی کن و موارد مرتبط را در یک مجموعه نگه دار. گروه‌های مستقل قدیمی‌تر را برای توسعه و اعتبارسنجی بگذار و گروه‌های دیرتر را با منابع موجود در همان زمان برای آزمون نهایی کنار بگذار. نسخه منابع، قرارداد، پرامپت، تنظیمات مدل و معیار را ثابت کن. A و B را روی موارد یکسان بسنج، خروجی ناموفق را هم بشمار، نام گزینه‌ها را از داورها مخفی کن و هماهنگی با قضاوت انسان را بررسی کن. تعداد تکرارها را از قبل تعیین کن و گروه‌بندی تیکت‌ها را حفظ کن. نتیجه ساختگی A برابر ۹۰٪ و B برابر ۹۲٪ است، با چهار بهبود، دو پسرفت و شش شکست مشترک. B اجازه گسترش ندارد چون یک پسرفت شرط مهم را نقض می‌کند. بعد از بررسی این موارد، آن‌ها را برای کنترل برگشت خطا نگه دار، ایراد را رفع کن، با اعتبارسنجی انتخاب کن و مجموعه نهایی مستقلی تهیه کن. از این تمرین، نرخ خطای کل جامعه یا بهبود قطعی آماری به دست نمی‌آید."
            }
          },
          "sources": [
            {
              "title": "scikit-learn · Cross-validation, grouped and time-dependent data",
              "url": "https://scikit-learn.org/stable/modules/cross_validation.html"
            },
            {
              "title": "scikit-learn · Probability calibration",
              "url": "https://scikit-learn.org/stable/modules/calibration.html"
            },
            {
              "title": "OpenAI · Evaluation best practices",
              "url": "https://developers.openai.com/api/docs/guides/evaluation-best-practices"
            }
          ]
        }
      ]
    },
    {
      "id": "m6",
      "title": {
        "en": "Production delivery",
        "fa": "تحویل به محیط واقعی"
      },
      "subtitle": {
        "en": "Release deliberately, recover quickly, leave clear ownership.",
        "fa": "با برنامه منتشر کن، سریع بازیابی کن و مسئولیت را روشن تحویل بده."
      },
      "icon": "rocket",
      "lessons": [
        {
          "id": "m6-l1",
          "title": {
            "en": "Earn the next rollout step",
            "fa": "برای مرحله بعدی انتشار شواهد جمع کن"
          },
          "minutes": 14,
          "objective": {
            "en": "Design a staged rollout with evidence, rollback and accountable approval.",
            "fa": "انتشار مرحله‌ای با شواهد، بازگشت و تأیید مسئول مشخص طراحی کن."
          },
          "sections": [
            {
              "title": {
                "en": "A release is a reversible decision",
                "fa": "انتشار تصمیمی است که راه برگشت می‌خواهد"
              },
              "body": {
                "en": "Separate deploying software from enabling it for users. Package code, configuration, prompts and source-index references so you know what changed. A feature flag can restrict a new draft workflow while leaving the ordinary ticket system intact. Reverting code alone may not undo data writes or an index change; list those state changes and define recovery before the pilot starts.",
                "fa": "نصب نسخه را از فعال کردن آن برای کاربران جدا کن. کد، تنظیمات، پرامپت‌ها و شناسه نمایه منابع را کنار هم ثبت کن تا معلوم باشد چه چیزی عوض شده است. یک فلگ می‌تواند قابلیت پیش‌نویس جدید را محدود کند و سیستم عادی تیکت را سالم نگه دارد. برگشت کد لزوماً داده نوشته‌شده یا تغییر نمایه را برنمی‌گرداند؛ این تغییرات را فهرست کن و قبل از پایلوت راه بازیابی را مشخص کن."
              }
            },
            {
              "title": {
                "en": "Choose a small but informative pilot",
                "fa": "پایلوت را کوچک ولی معنادار انتخاب کن"
              },
              "body": {
                "en": "Start Northstar with two trained agents and a defined FAQ slice. Shadow mode can compare suggestions without affecting replies, followed by human-approved drafts. A pilot of 50 tickets is an exercise milestone, not proof of safety. Include representative difficulty, inspect failures, and compare the same metrics with the previous workflow. A group that sees only easy tickets cannot validate the harder workload.",
                "fa": "نورث‌استار را با دو کارشناس آموزش‌دیده و یک دسته مشخص از سؤال‌های متداول شروع کن. در حالت سایه می‌توان پیشنهادها را بدون اثر روی پاسخ مشتری مقایسه کرد؛ بعد پیش‌نویس‌هایی را فعال کن که انسان تأیید می‌کند. ۵۰ تیکت، نقطه بررسی این تمرین است و ایمنی را ثابت نمی‌کند. سطح دشواری نماینده را پوشش بده، خطاها را بررسی کن و همان معیارها را با جریان قبلی مقایسه کن. گروهی که فقط تیکت آسان می‌بیند، کار دشوار را اعتبارسنجی نمی‌کند."
              }
            },
            {
              "title": {
                "en": "Write stop and expansion rules",
                "fa": "شرط توقف و گسترش را بنویس"
              },
              "body": {
                "en": "State who can disable the feature, what signal triggers it, and how normal service continues. Stop immediately for a confirmed access-boundary failure; pause expansion for unresolved quality or latency regressions. Use thresholds agreed for this workflow rather than borrowed percentages. Expansion requires an explicit review of outcomes, remaining risks and support ownership, not merely the absence of complaints. Record the decision and the evidence reviewed.",
                "fa": "مشخص کن چه کسی می‌تواند قابلیت را خاموش کند، چه نشانه‌ای باعث خاموش کردنش می‌شود و سرویس عادی چگونه ادامه می‌یابد. خطای تأییدشده در مرز دسترسی، توقف فوری می‌خواهد؛ افت حل‌نشده کیفیت یا سرعت، گسترش را متوقف می‌کند. حدها را برای همین جریان کار توافق کن، نه با درصدهای قرض‌گرفته‌شده. گسترش نیازمند مرور روشن نتایج، ریسک‌های باقی‌مانده و مسئول پشتیبانی است؛ نبود شکایت به‌تنهایی کافی نیست. تصمیم و شواهد بررسی‌شده را ثبت کن."
              }
            }
          ],
          "example": {
            "title": {
              "en": "Northstar: a rollback rehearsal",
              "fa": "نورث‌استار: تمرین برگشت"
            },
            "body": {
              "en": "Before the two-agent pilot, a teammate switches the draft feature off in staging. Agents can still open tickets and reply manually. The test records the flag, expected screen and owner. If turning drafts off also breaks ticket access, the fallback is not ready.",
              "fa": "قبل از پایلوت دوکارشناس، همکارت قابلیت پیش‌نویس را در محیط آزمایش خاموش می‌کند. کارشناسان هنوز می‌توانند تیکت را باز کنند و دستی جواب بدهند. فلگ، صفحه مورد انتظار و مسئول در آزمون ثبت می‌شوند. اگر خاموش کردن پیش‌نویس، دسترسی به تیکت را هم خراب کند، مسیر جایگزین آماده نیست."
            }
          },
          "takeaway": {
            "en": "A pilot should limit exposure and teach you whether to expand, pause or reverse.",
            "fa": "پایلوت باید اثر خطا را محدود کند و به تو بگوید گسترش بدهی، صبر کنی یا برگردی."
          },
          "exercise": {
            "prompt": {
              "en": "A pilot meets the median speed target, but one draft contains another customer’s account details. What next?",
              "fa": "پایلوت به هدف میانه سرعت رسیده، ولی یک پیش‌نویس جزئیات حساب مشتری دیگری را دارد. قدم بعدی چیست؟"
            },
            "options": [
              {
                "text": {
                  "en": "Disable the affected workflow, preserve appropriate evidence, notify the owner and investigate before re-enabling.",
                  "fa": "جریان مشکل‌دار را خاموش کن، شواهد لازم را حفظ کن، مسئول را خبر کن و قبل از فعال‌سازی دوباره بررسی کن."
                },
                "correct": true,
                "feedback": {
                  "en": "This contains exposure while maintaining a clear incident path. Keep the existing manual workflow available.",
                  "fa": "این کار دامنه اثر را محدود می‌کند و مسیر رسیدگی روشن می‌ماند. جریان دستی قبلی باید در دسترس باشد."
                }
              },
              {
                "text": {
                  "en": "Ask users to ignore that draft and continue unchanged.",
                  "fa": "از کاربران بخواه آن پیش‌نویس را نادیده بگیرند و بدون تغییر ادامه بده."
                },
                "correct": false,
                "feedback": {
                  "en": "A warning does not repair the authorization boundary or establish which other cases were affected.",
                  "fa": "هشدار، مرز دسترسی را اصلاح نمی‌کند و معلوم نمی‌کند چه موارد دیگری تحت تأثیر بوده‌اند."
                }
              },
              {
                "text": {
                  "en": "Expand because the overall metrics pass.",
                  "fa": "گسترش بده، چون معیارهای کلی قبول شده‌اند."
                },
                "correct": false,
                "feedback": {
                  "en": "A critical access failure is an independent stop condition. Good average speed does not offset it.",
                  "fa": "خطای حیاتی دسترسی شرط توقف مستقل است. میانگین سرعت خوب آن را جبران نمی‌کند."
                }
              }
            ]
          },
          "practice": {
            "prompt": {
              "en": "Write a three-stage rollout: shadow, two-agent pilot, wider team. Give each stage an entry gate, observed signals, stop rule, owner and rollback action.",
              "fa": "انتشار سه‌مرحله‌ای بنویس: سایه، پایلوت دوکارشناس و تیم بزرگ‌تر. برای هر مرحله شرط ورود، نشانه‌های پایش، شرط توقف، مسئول و اقدام برگشت تعیین کن."
            },
            "placeholder": {
              "en": "Stage | exposure | entry evidence | stop condition | rollback | decision owner",
              "fa": "مرحله | دامنه اثر | شواهد ورود | شرط توقف | برگشت | مسئول تصمیم"
            },
            "checklist": [
              {
                "en": "The ordinary ticket workflow remains usable.",
                "fa": "جریان عادی تیکت قابل استفاده می‌ماند."
              },
              {
                "en": "Rollback covers state as well as code.",
                "fa": "برگشت فقط کد نیست و وضعیت داده را هم پوشش می‌دهد."
              },
              {
                "en": "Someone has rehearsed the disable procedure.",
                "fa": "یک نفر روند خاموش کردن را عملاً تمرین کرده است."
              }
            ],
            "workedAnswer": {
              "en": "A proposed rollout, not evidence that these steps have already passed. Keep the approved FAQ scope and manual sending throughout.\n\nShadow: no suggestions reach agents. Entry: approved data access, current policy set, named operator and a recorded offline evaluation. Observe source relevance, unsupported claims, denied lookups, latency and cost on authorized samples. Stop for any confirmed access-boundary failure. Rollback: stop the worker and disable ingestion/suggestions while keeping the ordinary ticket workflow available. Leon owns the access decision; Maya owns whether the work answers a useful support need.\n\nTwo-agent pilot: entry includes passing the agreed FAQ evaluation, both agents completing training and the operator rehearsing the disable action. Inspect accepted, edited, rejected and abandoned drafts, with ticket counts and reasons. Use separate first-useful-response and active-handling clocks. Any confirmed unauthorized disclosure stops exposure immediately; a support-quality breach triggers the pre-agreed pause/review process. Maya makes the pilot decision with the policy/access owners. Flag-off hides pending suggestions and restores manual work; preserve the restricted audit trail for investigation.\n\nWider team: entry requires a written review of pilot evidence, capacity, unresolved failures, receiving-team ownership and the same access boundaries. Expand one group at a time; compare like-for-like ticket mixes. Growth stops if the agreed quality, latency or spending limits are crossed. The named operator disables exposure; Maya decides when evidence supports resuming.\n\nRecovery covers state as well as a code version: invalidate stale pending drafts, restore compatible configuration/index versions and check migration compatibility. Already-sent human messages cannot be undone by rolling back code. Record whether disable, source replacement and recovery were actually rehearsed; do not tick them because a plan exists.",
              "fa": "برنامه پیشنهادی انتشار، نه مدرک اینکه مراحل انجام شده‌اند. دامنه FAQ تأییدشده و ارسال دستی در تمام مراحل حفظ می‌شود.\n\nاجرای سایه: هیچ پیشنهادی به کارشناسان نمی‌رسد. شرط ورود: دسترسی مجاز، مجموعه سیاست جاری، مسئول عملیات مشخص و ارزیابی آفلاین ثبت‌شده. ارتباط منبع، ادعای بدون پشتوانه، بازیابی ردشده، زمان پاسخ و هزینه را روی نمونه‌های مجاز ببین. هر شکست تأییدشده مرز دسترسی باعث توقف شود. برگشت: پردازشگر و ورود داده یا پیشنهادها متوقف شوند و روند عادی تیکت فعال بماند. تصمیم دسترسی با لئون است؛ مایا بررسی می‌کند که کار واقعاً به نیاز پشتیبانی جواب می‌دهد یا نه.\n\nپایلوت دو کارشناس: شرط ورود، قبولی در ارزیابی توافق‌شده FAQ، آموزش هر دو نفر و تمرین خاموش‌کردن توسط مسئول عملیات است. پیش‌نویس‌های پذیرفته، ویرایش، رد و رهاشده را همراه تعداد تیکت و دلیل ببین. ساعت اولین پاسخ مفید را از زمان رسیدگی فعال جدا نگه دار. هر افشای غیرمجاز تأییدشده، نمایش را فوراً متوقف می‌کند؛ نقض شرط کیفیت پشتیبانی، فرایند از قبل توافق‌شده توقف و بررسی را فعال می‌کند. مایا همراه مسئول سیاست و دسترسی درباره پایلوت تصمیم می‌گیرد. خاموش‌کردن قابلیت، پیشنهادهای در انتظار را پنهان و کار دستی را برمی‌گرداند؛ سابقه محدودشده برای بررسی نگه داشته شود.\n\nتیم بزرگ‌تر: شرط ورود، بررسی کتبی شواهد پایلوت، ظرفیت، خطاهای باز، مسئولیت تیم تحویل‌گیرنده و همان مرز دسترسی است. هر بار یک گروه اضافه شود؛ ترکیب تیکت قابل مقایسه بماند. عبور از حد توافق‌شده کیفیت، تأخیر یا هزینه، گسترش را متوقف می‌کند. مسئول مشخص عملیات نمایش را خاموش می‌کند؛ مایا با توجه به شواهد درباره شروع دوباره تصمیم می‌گیرد.\n\nبازیابی فقط برگشت نسخه کد نیست: پیش‌نویس‌های قدیمی در انتظار نامعتبر شوند، نسخه سازگار تنظیمات و نمایه برگردد و سازگاری تغییر ساختار داده بررسی شود. پیام‌هایی که انسان قبلاً فرستاده با برگشت کد پس گرفته نمی‌شوند. ثبت کن خاموش‌کردن، جایگزینی منبع و بازیابی واقعاً تمرین شده‌اند یا نه؛ وجود برنامه دلیل تیک‌زدن نیست."
            }
          },
          "sources": [
            {
              "title": "Google SRE · Canarying releases",
              "url": "https://sre.google/workbook/canarying-releases/"
            },
            {
              "title": "OpenAI · Production best practices",
              "url": "https://developers.openai.com/api/docs/guides/production-best-practices"
            }
          ]
        },
        {
          "id": "m6-l2",
          "title": {
            "en": "Find the failure, then explain it",
            "fa": "خطا را پیدا کن، بعد روشن توضیحش بده"
          },
          "minutes": 15,
          "objective": {
            "en": "Trace a bad draft and coordinate a practical incident response.",
            "fa": "یک پیش‌نویس غلط را ردگیری کن و رسیدگی عملی به حادثه را هماهنگ کن."
          },
          "sections": [
            {
              "title": {
                "en": "Make a request traceable",
                "fa": "درخواست را قابل ردگیری کن"
              },
              "body": {
                "en": "Give each workflow a correlation ID. Record timing, outcome, source identifiers and versions, model configuration, tool status, token usage and approval state. Use structured events so you can follow one ticket across services. Avoid storing secrets or unrestricted raw ticket text in ordinary logs; retain only what the debugging purpose requires, with access and retention rules. A trace should answer what happened without creating a second uncontrolled customer database.",
                "fa": "برای هر اجرای جریان کار یک شناسه ارتباطی بگذار. زمان، نتیجه، شناسه و نسخه منابع، تنظیمات مدل، وضعیت ابزار، مصرف توکن و وضعیت تأیید را ثبت کن. رویدادهای ساختاریافته کمک می‌کنند یک تیکت را بین سرویس‌ها دنبال کنی. رازها یا متن خام نامحدود تیکت را در لاگ عادی نریز؛ فقط اطلاعات لازم برای عیب‌یابی را با قواعد دسترسی و نگهداری ذخیره کن. ردگیری باید اتفاق را توضیح بدهد، بدون اینکه پایگاه داده کنترل‌نشده دیگری از اطلاعات مشتری بسازد."
              }
            },
            {
              "title": {
                "en": "Alert on a decision someone can make",
                "fa": "هشدار باید به اقدام مشخص برسد"
              },
              "body": {
                "en": "Every alert needs an owner and an action. A rising draft-failure rate can page the on-call engineer; a small increase in token use may belong in a daily review instead. Distinguish slow generation, stale retrieval and billing API failures. Include the affected workflow and time window so someone can decide whether to disable suggestions, fall back, or investigate without waking the whole team.",
                "fa": "هر هشدار باید مسئول و اقدام داشته باشد. افزایش خطای تولید پیش‌نویس ممکن است نیازمند خبر کردن مسئول کشیک باشد؛ کمی افزایش مصرف توکن شاید برای بررسی روزانه کافی باشد. کندی تولید، منبع قدیمی و خرابی API صورتحساب را از هم جدا کن. جریان درگیر و بازه زمانی را بنویس تا مسئول بتواند درباره خاموش کردن پیشنهادها، مسیر جایگزین یا بررسی تصمیم بگیرد، بدون اینکه کل تیم بی‌دلیل درگیر شود."
              }
            },
            {
              "title": {
                "en": "Mitigate before perfect diagnosis",
                "fa": "قبل از تشخیص کامل، اثر مشکل را کم کن"
              },
              "body": {
                "en": "When users are affected, identify an incident owner, contain the impact, and send a factual update with the next update time. Keep a timeline of observations and actions. Say what is known separately from the suspected cause. After recovery, capture contributing conditions and assign one concrete prevention task. A postmortem is useful when it changes the system or operating practice, not when it names someone to blame.",
                "fa": "وقتی کاربران تحت تأثیرند، مسئول حادثه را مشخص کن، اثر مشکل را محدود کن و یک خبر دقیق همراه زمان خبر بعدی بده. مشاهده‌ها و اقدام‌ها را در خط زمانی ثبت کن. معلوم‌شده‌ها را از علت حدسی جدا بنویس. بعد از بازیابی، شرایط مؤثر را ثبت کن و یک کار مشخص برای جلوگیری از تکرار تعیین کن. گزارش بعد از حادثه وقتی مفید است که سیستم یا روش کار را تغییر بدهد، نه وقتی فقط فرد مقصر معرفی کند."
              }
            }
          ],
          "example": {
            "title": {
              "en": "Northstar: yesterday’s policy",
              "fa": "نورث‌استار: قانون دیروز"
            },
            "body": {
              "en": "A draft quotes an old refund policy. The trace shows the correct ticket, source ID policy-7, and an index version from before the policy change. Disable that answer path, refresh and verify the source, then add a stale-policy regression case. Changing the model first would miss the evidence.",
              "fa": "یک پیش‌نویس به قانون قدیمی بازپرداخت استناد می‌کند. ردگیری تیکت درست، منبع policy-7 و نسخه نمایه قبل از تغییر قانون را نشان می‌دهد. مسیر این پاسخ را غیرفعال کن، منبع را تازه و بررسی کن و سپس آزمون جلوگیری از تکرار سیاست قدیمی اضافه کن. عوض کردن مدل در قدم اول، شواهد را نادیده می‌گیرد."
            }
          },
          "takeaway": {
            "en": "Useful observability connects a user-visible failure to a specific decision and owner.",
            "fa": "پایش مفید، خطایی را که کاربر می‌بیند به تصمیم و مسئول مشخص وصل می‌کند."
          },
          "exercise": {
            "prompt": {
              "en": "The cause is still uncertain, but drafts are failing for pilot users. Which update is best?",
              "fa": "علت هنوز مشخص نیست، اما پیش‌نویس‌ها برای کاربران پایلوت خطا می‌دهند. کدام خبر بهتر است؟"
            },
            "options": [
              {
                "text": {
                  "en": "The model vendor caused an outage. We will fix it soon.",
                  "fa": "ارائه‌دهنده مدل باعث قطعی شده. به‌زودی درستش می‌کنیم."
                },
                "correct": false,
                "feedback": {
                  "en": "The cause is unconfirmed and “soon” is not a useful commitment. Report observed impact and a concrete next update.",
                  "fa": "علت تأیید نشده و «به‌زودی» تعهد روشنی نیست. اثر مشاهده‌شده و زمان خبر بعدی را بگو."
                }
              },
              {
                "text": {
                  "en": "Draft generation is failing for the pilot. We have switched to manual replies; investigation is ongoing. Next update in 30 minutes.",
                  "fa": "تولید پیش‌نویس در پایلوت خطا دارد. به پاسخ دستی برگشته‌ایم؛ بررسی ادامه دارد. خبر بعدی تا ۳۰ دقیقه دیگر."
                },
                "correct": true,
                "feedback": {
                  "en": "It states impact, mitigation, uncertainty and communication timing without inventing a root cause or recovery promise.",
                  "fa": "اثر، اقدام موقت، عدم قطعیت و زمان اطلاع‌رسانی را می‌گوید، بدون ساختن علت یا وعده بازیابی نامطمئن."
                }
              },
              {
                "text": {
                  "en": "Say nothing until the root cause is certain.",
                  "fa": "تا علت قطعی نشده چیزی نگو."
                },
                "correct": false,
                "feedback": {
                  "en": "Users need to know how to keep working now. You can communicate confirmed impact before the diagnosis is complete.",
                  "fa": "کاربران همین حالا باید بدانند چطور کارشان را ادامه بدهند. اثر تأییدشده را می‌توان قبل از کامل شدن تشخیص گفت."
                }
              }
            ]
          },
          "practice": {
            "prompt": {
              "en": "Write one trace schema and a six-line incident update for the stale-policy example. Include an owner, impact, mitigation, known facts, open question and next update.",
              "fa": "یک ساختار ردگیری و خبر شش‌خطی برای مثال قانون قدیمی بنویس. مسئول، اثر، اقدام موقت، واقعیت‌های معلوم، سؤال باز و زمان خبر بعدی را بیاور."
            },
            "placeholder": {
              "en": "Owner:\nImpact:\nMitigation:\nKnown:\nUnknown:\nNext update:",
              "fa": "مسئول:\nاثر:\nاقدام موقت:\nمعلوم:\nنامعلوم:\nخبر بعدی:"
            },
            "checklist": [
              {
                "en": "The trace identifies source and configuration versions.",
                "fa": "ردگیری، نسخه منبع و تنظیمات را مشخص می‌کند."
              },
              {
                "en": "The update separates observation from hypothesis.",
                "fa": "خبر، مشاهده را از فرضیه جدا می‌کند."
              },
              {
                "en": "Logs have a purpose, access rule and retention rule.",
                "fa": "لاگ‌ها هدف، قاعده دسترسی و مدت نگهداری مشخص دارند."
              }
            ]
          },
          "sources": [
            {
              "title": "Google SRE · Incident response",
              "url": "https://sre.google/workbook/incident-response/"
            },
            {
              "title": "Google SRE · Monitoring",
              "url": "https://sre.google/workbook/monitoring/"
            }
          ]
        },
        {
          "id": "m6-l3",
          "title": {
            "en": "Make yourself safe to leave",
            "fa": "سیستم را طوری تحویل بده که بدون تو هم کار کند"
          },
          "minutes": 13,
          "objective": {
            "en": "Prove another person can operate and improve the deployment.",
            "fa": "نشان بده یک نفر دیگر می‌تواند سیستم را اداره کند و بهبود بدهد."
          },
          "sections": [
            {
              "title": {
                "en": "Ownership is a capability",
                "fa": "مالکیت یعنی توان انجام کار"
              },
              "body": {
                "en": "A named owner who cannot access the dashboard or disable a failing workflow is not an operational owner yet. Agree who owns application changes, source updates, credentials, billing, incidents and quality reviews. The answer can be a small team, but each responsibility needs a reachable person and a backup. Document what remains your responsibility and when the handover becomes effective.",
                "fa": "کسی که اسمش مسئول است ولی به داشبورد دسترسی ندارد یا نمی‌تواند جریان خراب را خاموش کند، هنوز مسئول عملیاتی واقعی نیست. مشخص کن تغییر برنامه، به‌روزرسانی منابع، دسترسی‌ها، هزینه‌ها، حادثه‌ها و بررسی کیفیت با چه کسی است. یک تیم کوچک کافی است، ولی هر مسئولیت باید فرد در دسترس و جایگزین داشته باشد. بنویس چه چیزی هنوز با توست و تحویل از چه زمانی اجرا می‌شود."
              }
            },
            {
              "title": {
                "en": "Write the runbook around decisions",
                "fa": "راهنما را حول تصمیم‌ها بنویس"
              },
              "body": {
                "en": "A useful runbook starts with user symptoms: no draft, wrong policy, slow lookup, exhausted budget. For each, include how to confirm the symptom, safe mitigation, verification and escalation. Add deploy and rollback instructions, configuration locations and data-refresh behavior. Link to secret storage instead of copying secret values. Keep commands and screens aligned with the actual release; an accurate short guide beats a long outdated one.",
                "fa": "راهنمای مفید از نشانه‌ای شروع می‌شود که کاربر می‌بیند: نبود پیش‌نویس، قانون غلط، استعلام کند یا تمام شدن بودجه. برای هرکدام روش تأیید نشانه، اقدام امن، بررسی نتیجه و مسیر ارجاع را بنویس. مراحل انتشار و برگشت، محل تنظیمات و رفتار تازه‌سازی داده را اضافه کن. به محل امن نگهداری رازها ارجاع بده؛ مقدار راز را کپی نکن. دستورها و صفحه‌ها باید با نسخه واقعی جور باشند؛ راهنمای کوتاه دقیق از راهنمای بلند قدیمی بهتر است."
              }
            },
            {
              "title": {
                "en": "Use a reverse demonstration",
                "fa": "از تحویل‌گیرنده بخواه خودش اجرا کند"
              },
              "body": {
                "en": "Ask the customer’s operator to handle a staged problem while you observe silently. Can they identify the version, turn suggestions off, restore normal service, and run the quality checks after a source update? Record gaps and repeat the failed steps. Handover is complete when the receiving team can act, not when a document is emailed. Schedule the first review and make improvement work visible alongside incident ownership.",
                "fa": "از مسئول مشتری بخواه یک مشکل آزمایشی را حل کند و تو فقط نگاه کن. آیا می‌تواند نسخه را پیدا کند، پیشنهادها را خاموش کند، سرویس عادی را برگرداند و بعد از تغییر منبع آزمون کیفیت اجرا کند؟ کمبودها را ثبت کن و مرحله‌های ناموفق را تکرار کن. تحویل زمانی کامل است که تیم گیرنده بتواند عمل کند، نه وقتی یک فایل ایمیل شده است. زمان اولین بازبینی را تعیین کن و مسئولیت بهبود را کنار مسئولیت حادثه روشن بگذار."
              }
            }
          ],
          "example": {
            "title": {
              "en": "Northstar: the missing permission",
              "fa": "نورث‌استار: دسترسی جاافتاده"
            },
            "body": {
              "en": "During the handover exercise, the support lead can view quality reports but cannot disable drafts. The engineering owner has the permission but no agreed response window. The fix is an explicit on-call route and authorized disable procedure, followed by a repeat drill.",
              "fa": "در تمرین تحویل، مسئول پشتیبانی گزارش کیفیت را می‌بیند، ولی نمی‌تواند پیش‌نویس‌ها را خاموش کند. مسئول مهندسی این دسترسی را دارد، اما زمان پاسخ‌گویی مشخص نیست. راه‌حل، مسیر روشن کشیک و روند مجاز خاموش کردن است؛ بعد تمرین را تکرار کن."
            }
          },
          "takeaway": {
            "en": "A handover is successful when someone else can make the next safe decision.",
            "fa": "تحویل وقتی موفق است که نفر بعدی بتواند تصمیم امن بعدی را بگیرد."
          },
          "exercise": {
            "prompt": {
              "en": "The runbook is complete, but only your personal account can deploy and rotate credentials. Is handover complete?",
              "fa": "راهنما کامل است، ولی انتشار و تعویض دسترسی‌ها فقط با حساب شخصی تو ممکن است. تحویل کامل شده؟"
            },
            "options": [
              {
                "text": {
                  "en": "Send your personal password to the support lead.",
                  "fa": "رمز شخصی‌ات را برای مسئول پشتیبانی بفرست."
                },
                "correct": false,
                "feedback": {
                  "en": "Sharing a personal credential removes accountability and creates an avoidable access risk. Use proper organizational identities and roles.",
                  "fa": "اشتراک رمز شخصی مسئولیت‌پذیری را از بین می‌برد و ریسک دسترسی بی‌دلیل می‌سازد. از هویت‌ها و نقش‌های سازمانی درست استفاده کن."
                }
              },
              {
                "text": {
                  "en": "Yes; the documentation explains what to do.",
                  "fa": "بله؛ راهنما توضیح می‌دهد چه کار باید کرد."
                },
                "correct": false,
                "feedback": {
                  "en": "Documentation cannot replace access, authority and an operationally available owner.",
                  "fa": "راهنما جای دسترسی، اختیار و مسئول در دسترس را نمی‌گیرد."
                }
              },
              {
                "text": {
                  "en": "No; transfer authorized operational access and verify the receiving team can perform the required tasks.",
                  "fa": "نه؛ دسترسی عملیاتی مجاز را منتقل کن و توان انجام کارهای لازم را با تیم گیرنده بررسی کن."
                },
                "correct": true,
                "feedback": {
                  "en": "This resolves the dependency on one person and tests whether the written process actually works.",
                  "fa": "وابستگی به یک نفر رفع می‌شود و معلوم می‌شود روند نوشته‌شده واقعاً کار می‌کند یا نه."
                }
              }
            ]
          },
          "practice": {
            "prompt": {
              "en": "Write a one-page runbook for Northstar and a reverse-demo checklist. Ask a teammate to follow it without your help and record the gaps. If you are working alone, rehearse the steps yourself from a clean starting state and label the result as self-rehearsal. Self-rehearsal can find gaps, but it is not independent validation or proof that another operator can take over.",
              "fa": "یک راهنمای یک‌صفحه‌ای و چک‌لیست تحویل برای نورث‌استار بنویس. از یک همکار بخواه بدون کمک تو مراحل را اجرا کند و کمبودها را ثبت کن. اگر تنها کار می‌کنی، خودت مراحل را از یک وضعیت شروع مشخص دوباره اجرا کن و نتیجه را «تمرین شخصی» بنام. تمرین شخصی می‌تواند کمبودها را نشان بدهد، ولی اعتبارسنجی مستقل نیست و ثابت نمی‌کند نفر دیگری می‌تواند مسئولیت سیستم را تحویل بگیرد."
            },
            "placeholder": {
              "en": "Symptom | confirm | mitigate | verify | escalate\nOwner and backup:\nSource update and eval procedure:\nReverse-demo result:",
              "fa": "نشانه | تأیید | اقدام موقت | بررسی نتیجه | ارجاع\nمسئول و جایگزین:\nروند تغییر منبع و ارزیابی:\nنتیجه نمایش معکوس:"
            },
            "checklist": [
              {
                "en": "An owner and backup can actually act.",
                "fa": "مسئول و جایگزین واقعاً توان اقدام دارند."
              },
              {
                "en": "The guide contains no secret values.",
                "fa": "راهنما هیچ مقدار محرمانه‌ای ندارد."
              },
              {
                "en": "The receiving team has rehearsed recovery and a source update.",
                "fa": "تیم گیرنده بازیابی و تغییر منبع را تمرین کرده است."
              }
            ],
            "workedAnswer": {
              "en": "A runbook outline for the fictional pilot. Owner names, alert thresholds and actual rehearsal results remain open until the receiving team confirms them.\n\nOwnership: name an operator and backup who can disable suggestions, inspect approved telemetry and deploy a reviewed version using their own organizational access. Maya owns the support-workflow decision; confirm the technical escalation contact and response window.\n\nSymptom: agents see an obsolete policy citation. Confirm: inspect the request ID, cited source/version, policy register and last successful index update without copying customer content into a new log. Mitigate: disable the affected suggestions, invalidate pending stale drafts and use the manual policy lookup. Do not silently restore an older policy just because it indexed successfully.\n\nVerify: the policy owner approves the current source, the operator rebuilds the affected index, targeted stale-policy checks pass and access boundaries still hold. Review the saved evaluation before re-enabling a limited group. Escalate unresolved policy meaning to its owner, and operational failures to the named technical contact. Tell Maya the known impact, fallback and time of the next update.\n\nSource change procedure: record old/new versions and approval; run extraction, validity and permission checks; rebuild; run the unchanged regression set plus new cases for the change; review failures before release.\n\nReverse demo: ask the receiving operator to find a failed request, disable suggestions, confirm manual work still functions, replace a source, run evaluation and restore the pilot. They use the runbook without prompting. Record elapsed time, missing permissions, unclear steps and open fixes. Have the backup repeat the essential recovery steps.\n\nHonest example result: 'Rehearsal not performed yet; operational handover remains incomplete.' If working alone, document a clean-start self-rehearsal as such and leave independent takeover validation open.",
              "fa": "طرح راهنمای عملیات برای پایلوت ساختگی. نام مسئول، آستانه هشدار و نتیجه واقعی تمرین تا تأیید تیم تحویل‌گیرنده باز می‌ماند.\n\nمسئولیت: مسئول عملیات و جانشینی مشخص کن که با دسترسی سازمانی خودشان بتوانند پیشنهادها را خاموش کنند، اطلاعات پایش مجاز را ببینند و نسخه بازبینی‌شده را منتشر کنند. تصمیم روند پشتیبانی با مایاست؛ فرد فنی برای ارجاع و بازه پاسخ‌گویی باید تأیید شوند.\n\nنشانه: کارشناس ارجاع به سیاست قدیمی می‌بیند. بررسی: شناسه درخواست، منبع و نسخه ارجاع، فهرست سیاست‌ها و آخرین به‌روزرسانی موفق نمایه را ببین، بدون کپی‌کردن محتوای مشتری در لاگ تازه. مهار: پیشنهادهای مربوط خاموش، پیش‌نویس‌های قدیمی در انتظار نامعتبر و مسیر دستی سیاست استفاده شود. فقط چون نسخه قدیمی درست نمایه می‌شود، بی‌سروصدا به آن برنگرد.\n\nتأیید بازیابی: مسئول سیاست، منبع جاری را تأیید کند؛ مسئول عملیات بخش مربوط نمایه را بسازد؛ آزمون‌های هدفمند سیاست قدیمی پاس شوند و مرز دسترسی همچنان درست بماند. پیش از فعال‌سازی محدود، ارزیابی ذخیره‌شده بررسی شود. ابهام معنی سیاست به مسئول آن و خطای عملیاتی به فرد فنی مشخص ارجاع شود. اثر معلوم، مسیر جایگزین و زمان خبر بعدی به مایا گفته شود.\n\nتغییر منبع: نسخه قدیم و جدید و تأیید را ثبت کن؛ استخراج، اعتبار و مجوز را بررسی کن؛ نمایه را بساز؛ مجموعه آزمون قبلی را بدون تغییر همراه موارد تازه مربوط به تغییر اجرا کن؛ قبل از انتشار شکست‌ها را بررسی کن.\n\nدموی معکوس: از مسئول تحویل‌گیرنده بخواه درخواست ناموفق را پیدا کند، پیشنهادها را خاموش کند، ادامه کار دستی را تأیید کند، منبع را عوض کند، ارزیابی را اجرا کند و پایلوت را برگرداند. بدون راهنمایی تو از راهنما استفاده کند. زمان، مجوزهای ناقص، مراحل مبهم و اصلاحات باز ثبت شوند. جانشین هم مراحل اصلی بازیابی را تکرار کند.\n\nنتیجه صادقانه نمونه: «تمرین هنوز انجام نشده؛ تحویل عملیاتی کامل نیست.» اگر تنها کار می‌کنی، تمرین از وضعیت اولیه تمیز را «تمرین شخصی» بنویس و تأیید تحویل مستقل را باز بگذار."
            }
          },
          "sources": [
            {
              "title": "Google SRE · Engagement model",
              "url": "https://sre.google/workbook/engagement-model/"
            },
            {
              "title": "Google SRE · Being on-call",
              "url": "https://sre.google/sre-book/being-on-call/"
            }
          ]
        },
        {
          "id": "m6-l4",
          "title": {
            "en": "Keep the service useful under load",
            "fa": "زیر بار هم سرویس را قابل استفاده نگه دار"
          },
          "minutes": 25,
          "objective": {
            "en": "Turn a user promise into measurable reliability, bounded queues and retries, and a recovery plan that does not recreate the incident.",
            "fa": "وعده به کاربر را به قابلیت اعتماد قابل اندازه‌گیری، صف و تکرار محدود و برنامه بازیابی‌ای تبدیل کن که دوباره همان حادثه را نسازد."
          },
          "sections": [
            {
              "title": {
                "en": "Measure the user's completed attempt",
                "fa": "تلاش کاربر را از اول تا نتیجه اندازه بگیر"
              },
              "body": {
                "en": "Define a service level indicator, or SLI, around the workflow. Northstar's proposed draft-availability SLI is: eligible FAQ attempts that display an authorized, contract-valid draft within eight seconds, divided by all eligible attempts. Start timing at user submission and include queueing and retries. Count a logical attempt once, even if it makes two provider calls. Timeouts and manual fallbacks stay in the denominator and are not successful drafts. This operational indicator does not establish factual correctness; content evaluation and permission guardrails remain separate. Define eligibility and exclusions before measuring.",
                "fa": "شاخص سطح خدمت یا SLI را حول کار واقعی کاربر تعریف کن. شاخص پیشنهادی نورث‌استار برای در دسترس بودن پیش‌نویس این است: تعداد درخواست‌های واجد شرایطِ سؤال متداول که ظرف هشت ثانیه پیش‌نویس مجاز و مطابق قرارداد را نشان می‌دهند، تقسیم بر همه تلاش‌های واجد شرایط. زمان را از ارسال کاربر حساب کن و انتظار در صف و تکرار را هم بشمار. هر تلاش منطقی را یک بار حساب کن، حتی اگر دو بار سرویس مدل را صدا بزند. timeout و برگشت به کار دستی در مخرج می‌مانند و پیش‌نویس موفق نیستند. این شاخص عملیاتی درست بودن محتوا را ثابت نمی‌کند؛ ارزیابی محتوا و شروط دسترسی جدا می‌مانند. واجد شرایط بودن و استثناها را قبل از اندازه‌گیری تعریف کن."
              }
            },
            {
              "title": {
                "en": "Attach a decision to the objective",
                "fa": "هدف باید به یک تصمیم وصل باشد"
              },
              "body": {
                "en": "An SLO is the target and time window for that indicator. Suppose stakeholders propose 99% over a rolling 28 days; this is a teaching target, not an industry baseline. The corresponding error budget is 1% of eligible attempts in that window. Agree beforehand what exhausting it changes: pause expansion, investigate the dominant failure and prioritize repair. A rapidly growing failure rate may require action before the long-window budget is gone. This availability budget never licenses disclosure of restricted data or relaxes a mandatory access check.",
                "fa": "SLO هدف و بازه زمانی همان شاخص است. فرض کن ذی‌نفعان ۹۹٪ در ۲۸ روز گذشته را پیشنهاد می‌کنند؛ این یک هدف آموزشی است، نه معیار عمومی صنعت. بودجه خطای متناظر، ۱٪ تلاش‌های واجد شرایط همان بازه است. از قبل توافق کن که تمام شدنش چه چیزی را عوض می‌کند: توقف گسترش، بررسی خطای اصلی و اولویت دادن به اصلاح. اگر خطا سریع زیاد شود، شاید لازم باشد پیش از تمام شدن بودجه بازه بلند اقدام کنی. این بودجه دسترس‌پذیری هیچ‌وقت مجوز افشای داده محدود یا کنار گذاشتن بررسی اجباری دسترسی نیست."
              }
            },
            {
              "title": {
                "en": "Bound the work before it piles up",
                "fa": "قبل از انباشته شدن، حجم کار را محدود کن"
              },
              "body": {
                "en": "More workers cannot fix every bottleneck. Set limits for simultaneous provider calls, queued requests, queue age and per-customer work. Reserve capacity for interactive requests rather than letting a backfill consume everything. When the queue is full or the remaining deadline is too short, return the designed manual path instead of accepting work you cannot finish. Apply current authorization and freshness checks to any cached fallback. Test these limits in an isolated environment with synthetic traffic and a stub dependency; the values must follow measured capacity, not this lesson's numbers.",
                "fa": "کارگر بیشتر همه گلوگاه‌ها را حل نمی‌کند. برای فراخوانی هم‌زمان سرویس، تعداد درخواست در صف، زمان انتظار و کار هر مشتری سقف بگذار. برای درخواست‌های تعاملی ظرفیت نگه دار تا دریافت اولیه داده همه منابع را مصرف نکند. وقتی صف پر است یا مهلت باقی‌مانده کافی نیست، به‌جای قبول کاری که تمام نمی‌شود، مسیر دستی طراحی‌شده را نشان بده. برای پاسخ جایگزین از کش هم مجوز فعلی و تازه بودن منبع را بررسی کن. این محدودیت‌ها را در محیط جدا با ترافیک ساختگی و سرویس وابسته شبیه‌سازی‌شده امتحان کن؛ عددها باید از ظرفیت اندازه‌گیری‌شده بیایند، نه از مثال این درس."
              }
            },
            {
              "title": {
                "en": "Share one deadline and one retry policy",
                "fa": "یک مهلت کلی و یک سیاست تکرار داشته باش"
              },
              "body": {
                "en": "Propagate the remaining request deadline through retrieval, generation and rendering. Cancel work that is no longer useful where supported. Retry only documented transient conditions, with bounded attempts, backoff and jitter; respect provider retry guidance. Avoid independent retry loops in every layer, which can multiply calls during an outage. A retry must fit both the deadline and the shared retry budget. For side effects, a timeout still leaves an unknown outcome, so the idempotency rules from the integration module continue to apply.",
                "fa": "زمان باقی‌مانده درخواست را در بازیابی، تولید و نمایش منتقل کن. هرجا پشتیبانی می‌شود، کاری را که دیگر به درد کاربر نمی‌خورد لغو کن. فقط وضعیت‌های موقتِ مستندشده را با تعداد تلاش محدود، فاصله افزایشی و کمی تأخیر تصادفی تکرار کن؛ راهنمای تکرار سرویس را رعایت کن. در هر لایه حلقه تکرار مستقل نساز، چون هنگام قطعی تعداد درخواست‌ها چند برابر می‌شود. تکرار باید هم در مهلت و هم در بودجه مشترک تکرار جا شود. برای اقدامی که اثر خارجی دارد، timeout هنوز یعنی نتیجه نامعلوم است؛ پس قواعد تکرارپذیری بخش اتصال همچنان لازم‌اند."
              }
            },
            {
              "title": {
                "en": "Budget recovery, not just normal operation",
                "fa": "برای بازیابی هم ظرفیت در نظر بگیر"
              },
              "body": {
                "en": "Agree on the maximum time to restore a usable workflow: the recovery-time objective. Also specify the maximum acceptable age of the last recoverable data point at failure: the recovery-point objective. Having backups does not prove either target. For this draft-only pilot, a proposed recovery path is manual support within five minutes and reconciliation of accepted requests against the source queue. Define acceptable data loss with the owner rather than assuming it is zero. Rehearse restoring state, finding incomplete work and replaying at a controlled rate. Recovery that overwhelms the dependency can trigger another incident.",
                "fa": "توافق کن حداکثر چقدر زمان برای برگرداندن روند کاری قابل استفاده داری؛ این هدف زمان بازیابی است. همچنین مشخص کن در لحظه خرابی، آخرین نقطه قابل بازیابیِ داده حداکثر چقدر می‌تواند قدیمی باشد؛ این هدف نقطه بازیابی است. داشتن نسخه پشتیبان هیچ‌کدام را ثابت نمی‌کند. برای این پایلوتِ فقط پیش‌نویس، مسیر پیشنهادی این است که پشتیبانی دستی ظرف پنج دقیقه راه بیفتد و درخواست‌های پذیرفته‌شده با صف منبع تطبیق داده شوند. میزان قابل قبول از دست رفتن داده را با مسئول تعیین کن؛ صفر بودنش را فرض نگیر. برگرداندن وضعیت، پیدا کردن کار نیمه‌تمام و اجرای دوباره با سرعت کنترل‌شده را تمرین کن. بازیابی‌ای که سرویس وابسته را زیر بار ببرد می‌تواند حادثه تازه‌ای بسازد."
              }
            }
          ],
          "example": {
            "title": {
              "en": "Northstar: thirty slow attempts matter",
              "fa": "نورث‌استار: سی تلاش ناموفق مهم‌اند"
            },
            "body": {
              "en": "In a synthetic 28-day window, 2,000 attempts are eligible. Of these, 1,970 display a valid draft on time and 30 time out; there are no other failures in this example. The SLI is 98.5%. A 99% target allows 20 unsuccessful attempts, so 30 consumes 150% of the budget. The team pauses expansion and keeps manual support available. In a separate load rehearsal with four active-call slots and six waiting slots, twelve simultaneous requests can fill those ten slots; two take the manual path immediately. Queued work still expires if its deadline cannot be met. None of these teaching limits is a production capacity estimate.",
              "fa": "در یک بازه ساختگی ۲۸روزه، ۲۰۰۰ تلاش واجد شرایط‌اند. از این تعداد، ۱۹۷۰ مورد به‌موقع پیش‌نویس معتبر نشان می‌دهند و ۳۰ مورد timeout می‌شوند؛ در این مثال خطای دیگری نداریم. شاخص برابر ۹۸٫۵٪ است. هدف ۹۹٪ اجازه ۲۰ تلاش ناموفق می‌دهد، پس ۳۰ مورد برابر ۱۵۰٪ بودجه است. تیم گسترش را متوقف می‌کند و پشتیبانی دستی را در دسترس نگه می‌دارد. در تمرین بار جداگانه، با چهار جای فراخوانی فعال و شش جای انتظار، دوازده درخواست هم‌زمان می‌توانند ده جای موجود را پر کنند؛ دو مورد فوراً به مسیر دستی می‌روند. کار داخل صف هم اگر به مهلتش نرسد منقضی می‌شود. هیچ‌کدام از این سقف‌های آموزشی برآورد ظرفیت واقعی نیستند."
            }
          },
          "takeaway": {
            "en": "Reliability means measuring the user's attempt, limiting work to capacity, and proving a usable recovery path.",
            "fa": "قابلیت اعتماد یعنی تلاش کاربر را اندازه بگیری، کار را به اندازه ظرفیت بپذیری و نشان بدهی مسیر بازیابی واقعاً قابل استفاده است."
          },
          "exercise": {
            "prompt": {
              "en": "A 99% draft-availability target covers 2,000 eligible attempts. Thirty fail. Which report and response are correct?",
              "fa": "هدف دسترس‌پذیری پیش‌نویس ۹۹٪ است و ۲۰۰۰ تلاش واجد شرایط داریم. سی مورد شکست خورده‌اند. کدام گزارش و اقدام درست است؟"
            },
            "options": [
              {
                "text": {
                  "en": "Availability is 98.5%; 150% of the 20-attempt error budget was used. Apply the agreed pause-and-repair policy.",
                  "fa": "دسترس‌پذیری ۹۸٫۵٪ است؛ ۱۵۰٪ بودجه ۲۰تایی مصرف شده. سیاست توافق‌شده توقف و اصلاح را اجرا کن."
                },
                "correct": true,
                "feedback": {
                  "en": "1,970/2,000 is 98.5%; the permitted 1% is 20 and 30/20 is 150%. The SLO matters because it changes a delivery decision.",
                  "fa": "۱۹۷۰ تقسیم بر ۲۰۰۰ برابر ۹۸٫۵٪ است؛ ۱٪ مجاز برابر ۲۰ و ۳۰ تقسیم بر ۲۰ برابر ۱۵۰٪ است. این هدف وقتی ارزش دارد که تصمیم تحویل را تغییر بدهد."
                }
              },
              {
                "text": {
                  "en": "Availability is 100% after excluding timeouts; keep expanding and show manual fallback separately.",
                  "fa": "با حذف timeoutها دسترس‌پذیری ۱۰۰٪ است؛ گسترش را ادامه بده و مسیر دستی را جدا نشان بده."
                },
                "correct": false,
                "feedback": {
                  "en": "Timeouts are unsuccessful eligible attempts. Removing them changes the denominator and hides the experience the SLI was designed to measure.",
                  "fa": "timeoutها تلاش‌های واجد شرایط ناموفق‌اند. حذفشان مخرج را عوض می‌کند و تجربه‌ای را پنهان می‌کند که قرار بود اندازه بگیری."
                }
              },
              {
                "text": {
                  "en": "The budget is 99 failed requests; thirty is acceptable, so increase concurrency.",
                  "fa": "بودجه ۹۹ درخواست ناموفق است؛ سی مورد قابل قبول است، پس هم‌زمانی را بیشتر کن."
                },
                "correct": false,
                "feedback": {
                  "en": "The budget is the allowed failure fraction multiplied by eligible volume, not the numeric percentage target. More concurrency can worsen a constrained dependency.",
                  "fa": "بودجه از ضرب نسبت خطای مجاز در حجم واجد شرایط به دست می‌آید، نه از خود عدد درصد هدف. هم‌زمانی بیشتر ممکن است سرویس محدودشده را بدتر کند."
                }
              },
              {
                "text": {
                  "en": "Reset the measurement window after deployment so the repaired version starts at 100%.",
                  "fa": "بعد از استقرار، بازه اندازه‌گیری را از نو شروع کن تا نسخه اصلاح‌شده از ۱۰۰٪ آغاز کند."
                },
                "correct": false,
                "feedback": {
                  "en": "A deployment does not erase the agreed rolling window. Track version-specific diagnostics separately without rewriting the customer-facing reliability record.",
                  "fa": "استقرار، بازه شناور توافق‌شده را پاک نمی‌کند. آمار هر نسخه را جدا دنبال کن، بدون اینکه سابقه قابلیت اعتماد از نگاه مشتری را عوض کنی."
                }
              }
            ]
          },
          "practice": {
            "prompt": {
              "en": "Write a reliability agreement for the FAQ pilot: one user-facing SLI, a proposed target/window, an error-budget action, concurrency and queue limits to validate, retry/deadline rules, and a recovery rehearsal with pass/fail criteria. Use the synthetic 2,000/30 window to calculate the decision.",
              "fa": "برای پایلوت سؤال‌های متداول توافق قابلیت اعتماد بنویس: یک شاخص از نگاه کاربر، هدف و بازه پیشنهادی، اقدام پس از مصرف بودجه خطا، سقف هم‌زمانی و صف برای آزمودن، قواعد تکرار و مهلت، و تمرین بازیابی با شرط قبولی. تصمیم را با بازه ساختگی ۲۰۰۰ و ۳۰ حساب کن."
            },
            "placeholder": {
              "en": "Eligible attempt | good outcome | window/target | failure budget | owner/action | load limits | deadline/retry | recovery proof",
              "fa": "تلاش واجد شرایط | نتیجه خوب | بازه و هدف | بودجه خطا | مسئول و اقدام | محدودیت بار | مهلت و تکرار | شاهد بازیابی"
            },
            "checklist": [
              {
                "en": "The denominator includes failed eligible attempts and counts internal retries only once.",
                "fa": "مخرج شامل تلاش‌های واجد شرایط ناموفق است و تکرار داخلی را دوباره نمی‌شمارد."
              },
              {
                "en": "The arithmetic leads to an owner and an explicit pause or recovery action.",
                "fa": "محاسبه به یک مسئول و اقدام روشن برای توقف یا بازیابی می‌رسد."
              },
              {
                "en": "Queue length, queue age, concurrency and retries all have limits.",
                "fa": "طول صف، زمان انتظار، هم‌زمانی و تعداد تکرار همگی محدودند."
              },
              {
                "en": "Recovery tests accepted-work reconciliation and controlled replay, not only backup existence.",
                "fa": "تمرین بازیابی، تطبیق کار پذیرفته‌شده و اجرای دوباره کنترل‌شده را می‌سنجد، نه فقط وجود نسخه پشتیبان را."
              }
            ],
            "workedAnswer": {
              "en": "Proposed SLI: eligible FAQ attempts showing an authorized, contract-valid draft within eight seconds / all eligible FAQ attempts, measured from submission. Proposed target: 99% over rolling 28 days; correctness and access guardrails are separate. The example yields 98.5% and uses 30/20 = 150% of the budget. The incident owner pauses expansion and maintains manual support while diagnosing queue or provider latency. Rehearsal settings, pending measurement: four active provider calls, six queued requests, an eight-second total deadline, and at most one retry at one layer only when time and retry budget remain. Expired or excess work takes the manual path and is not scored as a successful draft. Recovery passes only if the operator restores manual work within the proposed five minutes, reconciles every durably accepted request against source records, and replays pending work without exceeding validated capacity. Record actual measured results before adopting any limits.",
              "fa": "شاخص پیشنهادی: تلاش‌های واجد شرایط سؤال متداول که ظرف هشت ثانیه پیش‌نویس مجاز و مطابق قرارداد را نشان می‌دهند، تقسیم بر همه تلاش‌های واجد شرایط؛ زمان از ارسال حساب می‌شود. هدف پیشنهادی ۹۹٪ در ۲۸ روز گذشته است؛ درستی محتوا و شروط دسترسی جدا هستند. در مثال، نتیجه ۹۸٫۵٪ و مصرف بودجه ۳۰ تقسیم بر ۲۰، یعنی ۱۵۰٪ است. مسئول حادثه گسترش را متوقف و پشتیبانی دستی را حفظ می‌کند تا تأخیر صف یا سرویس بررسی شود. تنظیمات تمرینی که هنوز باید اندازه‌گیری شوند: چهار فراخوانی فعال، شش درخواست در صف، مهلت کلی هشت ثانیه و حداکثر یک تکرار در یک لایه، آن هم فقط وقتی زمان و بودجه تکرار باقی باشد. کار اضافه یا منقضی‌شده به مسیر دستی می‌رود و پیش‌نویس موفق حساب نمی‌شود. بازیابی فقط وقتی قبول است که مسئول ظرف پنج دقیقه پیشنهادی کار دستی را راه بیندازد، همه درخواست‌های ثبت‌شده پایدار را با منبع تطبیق دهد و کار باقی‌مانده را بدون عبور از ظرفیت تأییدشده دوباره اجرا کند. قبل از پذیرفتن هر سقف، نتیجه واقعی اندازه‌گیری را ثبت کن."
            }
          },
          "sources": [
            {
              "title": "Google SRE Workbook · Implementing SLOs",
              "url": "https://sre.google/workbook/implementing-slos/"
            },
            {
              "title": "Google SRE · Handling overload",
              "url": "https://sre.google/sre-book/handling-overload/"
            },
            {
              "title": "AWS Builders' Library · Timeouts, retries, and backoff with jitter",
              "url": "https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/"
            },
            {
              "title": "AWS Well-Architected · Define recovery objectives",
              "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/rel13-bp01.html"
            }
          ]
        }
      ]
    },
    {
      "id": "m7",
      "title": {
        "en": "Customer collaboration",
        "fa": "همکاری با مشتری"
      },
      "subtitle": {
        "en": "Build trust through clear decisions and useful results.",
        "fa": "با تصمیم‌های روشن و نتیجه مفید اعتماد بساز."
      },
      "icon": "users",
      "lessons": [
        {
          "id": "m7-l1",
          "title": {
            "en": "Demo the work, including its limits",
            "fa": "خودِ کار و محدودیت‌هایش را نمایش بده"
          },
          "minutes": 12,
          "objective": {
            "en": "Run a short demo that helps a customer make the next decision.",
            "fa": "دموی کوتاهی اجرا کن که به مشتری برای تصمیم بعدی کمک کند."
          },
          "sections": [
            {
              "title": {
                "en": "Choose a decision for the meeting",
                "fa": "برای جلسه یک تصمیم مشخص انتخاب کن"
              },
              "body": {
                "en": "A demo needs a purpose beyond showing progress. Ask for a decision: accept the proposed pilot scope, approve access, or choose between two trade-offs. Open with the user’s problem and the current baseline. Show one realistic task from arrival to completion, including what the agent still does manually. The customer should see where work disappears, moves elsewhere, or becomes easier to verify.",
                "fa": "هدف دمو فقط نشان دادن پیشرفت نیست. تصمیم مشخص بخواه: تأیید دامنه پایلوت، تأیید دسترسی یا انتخاب بین دو راه. با مشکل کاربر و وضعیت فعلی شروع کن. یک کار واقعی‌نما را از ورود تا پایان نشان بده، از جمله کارهایی که کارشناس هنوز دستی انجام می‌دهد. مشتری باید ببیند کدام کار حذف شده، کدام فقط جابه‌جا شده و کدام راحت‌تر قابل بررسی شده است."
              }
            },
            {
              "title": {
                "en": "Use a truthful demonstration",
                "fa": "دمو را صادقانه نشان بده"
              },
              "body": {
                "en": "For Northstar, show a normal FAQ, a billing question outside the pilot scope, and a missing-evidence case. Explain whether data is synthetic, anonymized or authorized customer data. Label mocked integrations and prerecorded fallbacks before using them. If a failure happens live, explain the user impact, use the planned fallback, and note the unresolved issue instead of inventing an explanation under pressure.",
                "fa": "برای نورث‌استار یک سؤال متداول، یک سؤال صورتحساب خارج از دامنه و یک مورد با اطلاعات ناقص نشان بده. بگو داده ساختگی است، بی‌نام شده یا داده مجاز مشتری است. اتصال‌های شبیه‌سازی‌شده و ویدیوی جایگزین را قبل از استفاده مشخص کن. اگر وسط دمو خطایی پیش آمد، اثرش بر کاربر را توضیح بده، از مسیر جایگزین برنامه‌ریزی‌شده استفاده کن و مشکل باز را ثبت کن؛ زیر فشار علت ساختگی نگو."
              }
            },
            {
              "title": {
                "en": "Close with evidence and a request",
                "fa": "با شواهد و یک درخواست روشن تمام کن"
              },
              "body": {
                "en": "Show results with the sample size, scope and remaining failures. Ask the user to perform the task or critique the next step: their behavior is more informative than polite praise. Finish with the decision needed, its owner and date. Send a concise record so absent stakeholders can understand what was demonstrated, what was decided and what still needs work.",
                "fa": "نتایج را با اندازه نمونه، دامنه و خطاهای باقی‌مانده نشان بده. از کاربر بخواه خودش کار را انجام بدهد یا قدم بعدی را نقد کند؛ رفتار او از تعریف مودبانه اطلاعات بیشتری می‌دهد. آخر جلسه، تصمیم لازم، مسئول و تاریخش را مشخص کن. یک گزارش کوتاه بفرست تا افراد غایب بفهمند چه چیزی نمایش داده شد، چه تصمیمی گرفتید و چه کاری باقی مانده است."
              }
            }
          ],
          "example": {
            "title": {
              "en": "Northstar: a five-minute demo",
              "fa": "نورث‌استار: دموی پنج‌دقیقه‌ای"
            },
            "body": {
              "en": "Use 45 seconds for the problem, two minutes for a complete FAQ workflow, one minute for missing evidence, and 75 seconds for results and the pilot decision. These timings are a practice format. The central claim is “an agent can verify this draft,” not “the model sounds impressive.”",
              "fa": "۴۵ ثانیه برای مشکل، دو دقیقه برای جریان کامل سؤال متداول، یک دقیقه برای اطلاعات ناقص و ۷۵ ثانیه برای نتایج و تصمیم پایلوت بگذار. این زمان‌بندی قالب تمرین است. ادعای اصلی این است که «کارشناس می‌تواند این پیش‌نویس را بررسی کند»، نه اینکه «مدل خیلی خوب حرف می‌زند»."
            }
          },
          "takeaway": {
            "en": "A good demo leaves the customer better able to decide, not just more impressed.",
            "fa": "دموی خوب به مشتری کمک می‌کند بهتر تصمیم بگیرد، نه اینکه فقط بیشتر تحت تأثیر قرار بگیرد."
          },
          "exercise": {
            "prompt": {
              "en": "The real billing API is unavailable just before the demo. You have a local fixture. What should you do?",
              "fa": "API واقعی صورتحساب درست قبل از دمو در دسترس نیست. یک داده محلی آماده داری. چه می‌کنی؟"
            },
            "options": [
              {
                "text": {
                  "en": "Label the fixture, explain what it demonstrates and what remains unverified, then show the failure fallback.",
                  "fa": "داده آماده را معرفی کن، بگو چه چیزی را نشان می‌دهد و چه چیزی تأیید نشده، سپس مسیر جایگزین خرابی را نشان بده."
                },
                "correct": true,
                "feedback": {
                  "en": "You preserve useful learning while keeping the integration status honest. The fallback itself is part of production readiness.",
                  "fa": "یادگیری مفید باقی می‌ماند و وضعیت اتصال صادقانه روشن است. مسیر جایگزین هم بخشی از آمادگی انتشار است."
                }
              },
              {
                "text": {
                  "en": "Cancel without explaining the limitation or offering a narrower demo.",
                  "fa": "بدون توضیح محدودیت یا پیشنهاد دموی کوچک‌تر، جلسه را لغو کن."
                },
                "correct": false,
                "feedback": {
                  "en": "Cancellation may sometimes be necessary, but an explicitly limited demo can still answer the meeting’s decision question.",
                  "fa": "گاهی لغو لازم است، ولی دمویی با محدودیت روشن ممکن است همچنان به سؤال تصمیم‌گیری جلسه جواب بدهد."
                }
              },
              {
                "text": {
                  "en": "Use the fixture and let the audience assume the integration is live.",
                  "fa": "از داده آماده استفاده کن و بگذار مخاطب فکر کند اتصال واقعی است."
                },
                "correct": false,
                "feedback": {
                  "en": "That changes a demonstration into a misleading integration claim. Stakeholders may approve rollout based on a capability you have not shown.",
                  "fa": "این کار دمو را به ادعای گمراه‌کننده درباره اتصال تبدیل می‌کند. ممکن است مشتری بر اساس قابلیتی که نشان نداده‌ای انتشار را تأیید کند."
                }
              }
            ]
          },
          "practice": {
            "prompt": {
              "en": "Write a five-minute demo script for Northstar with one success, one graceful failure, measured evidence and a final decision request.",
              "fa": "سناریوی دموی پنج‌دقیقه‌ای نورث‌استار را با یک موفقیت، یک شکست مدیریت‌شده، شواهد اندازه‌گیری‌شده و یک درخواست تصمیم نهایی بنویس."
            },
            "placeholder": {
              "en": "Decision needed:\nProblem and baseline:\nTask to show:\nFailure case:\nEvidence and limitations:\nOwner and date:",
              "fa": "تصمیم لازم:\nمشکل و وضعیت فعلی:\nکار نمایشی:\nمورد شکست:\nشواهد و محدودیت‌ها:\nمسئول و تاریخ:"
            },
            "checklist": [
              {
                "en": "The demo shows a complete user task.",
                "fa": "دمو یک کار کامل کاربر را نشان می‌دهد."
              },
              {
                "en": "Synthetic data and mocked integrations are labeled.",
                "fa": "داده ساختگی و اتصال شبیه‌سازی‌شده مشخص‌اند."
              },
              {
                "en": "The meeting ends with a concrete decision request.",
                "fa": "جلسه با درخواست تصمیم مشخص تمام می‌شود."
              }
            ]
          },
          "sources": [
            {
              "title": "GOV.UK · Sharing user research findings",
              "url": "https://www.gov.uk/service-manual/user-research/sharing-user-research-findings"
            },
            {
              "title": "OpenAI · Forward Deployed Engineer role",
              "url": "https://openai.com/careers/forward-deployed-engineer-munich-munich-germany/"
            }
          ]
        },
        {
          "id": "m7-l2",
          "title": {
            "en": "Handle bad news and scope changes",
            "fa": "خبر بد و تغییر دامنه را مدیریت کن"
          },
          "minutes": 13,
          "objective": {
            "en": "Communicate a delay early and offer choices with clear consequences.",
            "fa": "تأخیر را زود اعلام کن و انتخاب‌هایی با پیامد روشن بده."
          },
          "sections": [
            {
              "title": {
                "en": "Separate facts from forecasts",
                "fa": "واقعیت را از پیش‌بینی جدا کن"
              },
              "body": {
                "en": "A credible update states what changed, what it affects, and which assumption no longer holds. “Billing access is not approved” is a fact; “approval may arrive next week” is a forecast. Do not silently convert either into a firm delivery date. Tell the customer as soon as the dependency threatens the agreed plan, while there is still time to choose a different path.",
                "fa": "خبر قابل اتکا می‌گوید چه چیزی تغییر کرده، روی چه چیزی اثر می‌گذارد و کدام فرض دیگر درست نیست. «دسترسی صورتحساب تأیید نشده» واقعیت است؛ «شاید هفته بعد تأیید شود» پیش‌بینی است. هیچ‌کدام را بی‌توضیح به تاریخ تحویل قطعی تبدیل نکن. وقتی وابستگی برنامه توافق‌شده را تهدید می‌کند، مشتری را خبر کن؛ زمانی که هنوز فرصت انتخاب راه دیگر وجود دارد."
              }
            },
            {
              "title": {
                "en": "Offer a real choice",
                "fa": "انتخاب واقعی بده"
              },
              "body": {
                "en": "If Northstar asks for automatic refunds during a draft-only pilot, clarify the business need and the new access, correctness and approval requirements. Offer options: keep the current date with FAQ drafts only, or re-scope the additional workflow and agree a new date after dependencies are understood. State your recommendation and why. Saying yes without changing scope, evidence or time merely hides the trade-off.",
                "fa": "اگر نورث‌استار وسط پایلوت فقط پیش‌نویس، بازپرداخت خودکار بخواهد، نیاز کاری و الزام‌های تازه دسترسی، درستی و تأیید را روشن کن. دو راه بده: تاریخ فعلی را با پیش‌نویس سؤال‌های متداول حفظ کنید، یا کار جدید را دوباره محدوده‌بندی کنید و بعد از شناخت وابستگی‌ها تاریخ تازه توافق کنید. پیشنهاد خودت و دلیلش را هم بگو. بله گفتن بدون تغییر دامنه، شواهد یا زمان فقط این بده‌بستان را پنهان می‌کند."
              }
            },
            {
              "title": {
                "en": "Keep a small decision record",
                "fa": "تصمیم‌ها را کوتاه ثبت کن"
              },
              "body": {
                "en": "Use a stable update: result, metric, next step, blocker, risk, decision needed. Each blocker has an owner; each decision has a due date. Record approved scope changes so a hallway conversation does not become an invisible commitment. You can own the outcome without claiming control over another team’s queue. Follow through on the next action you can actually take and communicate when the forecast changes again.",
                "fa": "قالب خبر را ثابت نگه دار: نتیجه، معیار، قدم بعدی، مانع، ریسک و تصمیم لازم. هر مانع مسئول دارد و هر تصمیم تاریخ. تغییر دامنه تأییدشده را ثبت کن تا یک گفت‌وگوی گذری به تعهد پنهان تبدیل نشود. می‌توانی مسئول نتیجه باشی، بدون اینکه ادعا کنی صف کاری تیم دیگر دست توست. اقدام بعدی‌ای را که واقعاً در اختیار داری انجام بده و اگر پیش‌بینی دوباره عوض شد خبر بده."
              }
            }
          ],
          "example": {
            "title": {
              "en": "Northstar: an access delay",
              "fa": "نورث‌استار: تأخیر دسترسی"
            },
            "body": {
              "en": "“Billing access is still pending with IT. That blocks billing drafts, but FAQ drafts are ready for a reviewed pilot. I recommend keeping Friday’s FAQ pilot and treating billing as a separate milestone. Please confirm by Thursday noon; I will update the access status then.” Dates here are a role-play example.",
              "fa": "«دسترسی صورتحساب هنوز منتظر تیم IT است. این موضوع پیش‌نویس صورتحساب را متوقف کرده، ولی پیش‌نویس سؤال‌های متداول برای پایلوت با بازبینی آماده است. پیشنهاد من حفظ پایلوت جمعه و جدا کردن مرحله صورتحساب است. لطفاً تا ظهر پنج‌شنبه تأیید کنید؛ همان موقع وضعیت دسترسی را هم خبر می‌دهم.» این تاریخ‌ها فقط مثال نقش‌آفرینی‌اند."
            }
          },
          "takeaway": {
            "en": "Protect trust by making the impact and choices visible before the deadline passes.",
            "fa": "قبل از گذشتن مهلت، اثر مشکل و انتخاب‌ها را روشن کن تا اعتماد حفظ شود."
          },
          "exercise": {
            "prompt": {
              "en": "The sponsor asks for a new refund feature without moving Friday’s pilot. Your best response is…",
              "fa": "حامی پروژه قابلیت تازه بازپرداخت می‌خواهد، بدون تغییر پایلوت جمعه. بهترین پاسخ چیست؟"
            },
            "options": [
              {
                "text": {
                  "en": "Agree now and work it out later.",
                  "fa": "الان قبول کن و بعداً راهش را پیدا کن."
                },
                "correct": false,
                "feedback": {
                  "en": "The request changes permissions, risk and validation. Accepting silently creates a promise without an evidence-backed plan.",
                  "fa": "این درخواست دسترسی‌ها، ریسک و اعتبارسنجی را تغییر می‌دهد. قبول بی‌توضیح، وعده‌ای می‌سازد که برنامه متکی به شواهد ندارد."
                }
              },
              {
                "text": {
                  "en": "Explain the added work and offer a smaller Friday scope or a separately scoped refund milestone.",
                  "fa": "کار اضافه را توضیح بده و دامنه کوچک‌تر جمعه یا مرحله جداگانه بازپرداخت پیشنهاد کن."
                },
                "correct": true,
                "feedback": {
                  "en": "You acknowledge the need while making the delivery trade-off explicit. A sponsor can now make an informed choice.",
                  "fa": "نیاز را پذیرفته‌ای و بده‌بستان تحویل را روشن کرده‌ای. حامی پروژه حالا می‌تواند آگاهانه انتخاب کند."
                }
              },
              {
                "text": {
                  "en": "Reject it as scope creep and end the discussion.",
                  "fa": "آن را افزایش بی‌مورد دامنه بنام و بحث را تمام کن."
                },
                "correct": false,
                "feedback": {
                  "en": "A new request can reveal real value. Understand the need and explain the options; boundaries need not become dismissal.",
                  "fa": "درخواست تازه ممکن است ارزش واقعی داشته باشد. نیاز را بفهم و گزینه‌ها را توضیح بده؛ مرزبندی لازم نیست به رد کردن گفتگو تبدیل شود."
                }
              }
            ]
          },
          "practice": {
            "prompt": {
              "en": "Write a six-line update about delayed billing access. Include what is ready, what is blocked, the impact, two options, your recommendation and the decision deadline.",
              "fa": "خبری شش‌خطی درباره تأخیر دسترسی صورتحساب بنویس: کار آماده، مانع، اثر، دو گزینه، پیشنهاد خودت و مهلت تصمیم."
            },
            "placeholder": {
              "en": "Ready:\nBlocked and owner:\nImpact:\nOption A / B:\nRecommendation:\nDecision needed by:",
              "fa": "آماده:\nمانع و مسئول:\nاثر:\nگزینه اول / دوم:\nپیشنهاد:\nمهلت تصمیم:"
            },
            "checklist": [
              {
                "en": "Facts and delivery estimates are separate.",
                "fa": "واقعیت‌ها از برآورد تحویل جدا هستند."
              },
              {
                "en": "Each option explains its scope and consequence.",
                "fa": "دامنه و پیامد هر گزینه روشن است."
              },
              {
                "en": "The blocker and next decision each have an owner.",
                "fa": "مانع و تصمیم بعدی هرکدام مسئول دارند."
              }
            ]
          },
          "sources": [
            {
              "title": "Google SRE · Communication and collaboration",
              "url": "https://sre.google/sre-book/communication-and-collaboration/"
            },
            {
              "title": "OpenAI · Forward Deployed Engineer role",
              "url": "https://openai.com/careers/forward-deployed-engineer-munich-munich-germany/"
            }
          ]
        },
        {
          "id": "m7-l3",
          "title": {
            "en": "Adoption is part of delivery",
            "fa": "استفاده واقعی هم بخشی از تحویل است"
          },
          "minutes": 14,
          "objective": {
            "en": "Measure useful adoption and turn field observations into product feedback.",
            "fa": "استفاده مفید را بسنج و مشاهده‌های مشتری را به بازخورد محصول تبدیل کن."
          },
          "sections": [
            {
              "title": {
                "en": "Availability is only the first step",
                "fa": "در دسترس بودن فقط قدم اول است"
              },
              "body": {
                "en": "A working service can still fail commercially or operationally because nobody uses it. Track a funnel with explicit denominators: eligible tickets, suggestions shown, suggestions reviewed, suggestions used, and outcomes achieved. Count edited, rejected and abandoned drafts as distinct behaviors. An acceptance click is not proof of correctness, and daily active users alone do not tell you whether the underlying support work improved.",
                "fa": "سرویس سالم ممکن است از نظر کاری شکست بخورد، چون کسی از آن استفاده نمی‌کند. یک مسیر با مخرج‌های روشن ثبت کن: تیکت واجد شرایط، پیشنهاد نمایش‌داده‌شده، پیشنهاد بررسی‌شده، پیشنهاد استفاده‌شده و نتیجه حاصل. پیش‌نویس ویرایش‌شده، ردشده و رهاشده را رفتارهای جدا حساب کن. کلیک پذیرش، درستی را ثابت نمی‌کند و تعداد کاربران فعال روزانه هم به‌تنهایی نمی‌گوید کار پشتیبانی بهتر شده است."
              }
            },
            {
              "title": {
                "en": "Observe the work around the click",
                "fa": "کارهای اطراف کلیک را ببین"
              },
              "body": {
                "en": "Sit with an agent using the pilot. Is switching tabs slower than writing from scratch? Are citations hard to verify? Does the suggestion arrive after the reply is already sent? Combine these observations with handling time, first useful response time and later corrections. Compare similar ticket types and periods. A before-and-after improvement may also reflect staffing or workload changes, so describe the limits of any causal claim.",
                "fa": "کنار کارشناسی بنشین که از پایلوت استفاده می‌کند. آیا عوض کردن تب از نوشتن جواب کندتر است؟ بررسی منابع سخت است؟ پیشنهاد وقتی می‌رسد که جواب قبلاً ارسال شده؟ این مشاهده‌ها را کنار زمان رسیدگی، زمان اولین پاسخ مفید و اصلاحات بعدی بگذار. نوع تیکت و بازه‌های مشابه را مقایسه کن. بهبود قبل و بعد ممکن است از تغییر نیرو یا بار کاری هم بیاید؛ محدودیت هر ادعای علت‌ومعلولی را روشن بگو."
              }
            },
            {
              "title": {
                "en": "Send evidence that the product team can use",
                "fa": "بازخوردی بده که تیم محصول بتواند استفاده کند"
              },
              "body": {
                "en": "Describe the recurring user problem, frequency, impact, examples and current workaround. Separate a customer-specific configuration from a reusable product gap. Do not forward private ticket contents into a broad issue tracker; use approved, minimized examples. Propose the smallest change that would resolve the observed friction and how you would measure it. Field feedback is strongest when it connects a reproducible behavior to a user consequence.",
                "fa": "مشکل تکرارشونده کاربر، تعداد وقوع، اثر، مثال و راه‌حل موقت فعلی را توضیح بده. تنظیم مخصوص یک مشتری را از کمبود عمومی محصول جدا کن. محتوای خصوصی تیکت را در یک ابزار عمومی ثبت مشکل نریز؛ مثال مجاز و حداقلی استفاده کن. کوچک‌ترین تغییری را پیشنهاد بده که اصطکاک مشاهده‌شده را رفع کند و بگو چطور اثرش را می‌سنجی. بازخورد وقتی قوی است که رفتار قابل تکرار را به پیامد کاربر وصل کند."
              }
            }
          ],
          "example": {
            "title": {
              "en": "Northstar: follow the adoption funnel",
              "fa": "نورث‌استار: مسیر استفاده را دنبال کن"
            },
            "body": {
              "en": "Suppose 120 pilot tickets are eligible, 100 show a draft, 50 are reviewed and 30 are used. Use among eligible tickets is 30/120 = 25%; use among reviewed drafts is 30/50 = 60%. Report both. The drop before review suggests a workflow question, not automatically a model-quality problem.",
              "fa": "فرض کن ۱۲۰ تیکت پایلوت واجد شرایط‌اند، برای ۱۰۰ مورد پیش‌نویس نمایش داده می‌شود، ۵۰ مورد بررسی می‌شود و ۳۰ مورد استفاده می‌شود. استفاده بین تیکت‌های واجد شرایط ۳۰ از ۱۲۰، یعنی ۲۵٪ است؛ بین پیش‌نویس‌های بررسی‌شده ۳۰ از ۵۰، یعنی ۶۰٪. هر دو را گزارش کن. افت قبل از بررسی، سؤال درباره جریان کار ایجاد می‌کند؛ نه لزوماً مشکل کیفیت مدل."
            }
          },
          "takeaway": {
            "en": "Ask whether the workflow improved for people, then trace why they use or avoid the system.",
            "fa": "بپرس کار آدم‌ها بهتر شده یا نه، بعد پیدا کن چرا از سیستم استفاده می‌کنند یا از آن دوری می‌کنند."
          },
          "exercise": {
            "prompt": {
              "en": "The app is healthy, but agents rarely review drafts. What should you do first?",
              "fa": "برنامه سالم است، اما کارشناسان به‌ندرت پیش‌نویس‌ها را بررسی می‌کنند. قدم اول چیست؟"
            },
            "options": [
              {
                "text": {
                  "en": "Report uptime as evidence that the deployment succeeded.",
                  "fa": "زمان در دسترس بودن را شاهد موفقیت انتشار گزارش کن."
                },
                "correct": false,
                "feedback": {
                  "en": "Availability matters, but it does not demonstrate useful adoption or workflow improvement.",
                  "fa": "دسترسی مهم است، ولی استفاده مفید یا بهبود جریان کار را ثابت نمی‌کند."
                }
              },
              {
                "text": {
                  "en": "Switch to a larger model immediately.",
                  "fa": "فوراً مدل بزرگ‌تری انتخاب کن."
                },
                "correct": false,
                "feedback": {
                  "en": "You have not established a model-quality problem. The drop could be timing, navigation, trust or eligibility.",
                  "fa": "هنوز ثابت نکرده‌ای مشکل کیفیت مدل است. علت ممکن است زمان‌بندی، مسیر کار، اعتماد یا واجد شرایط بودن باشد."
                }
              },
              {
                "text": {
                  "en": "Observe a few real workflows and inspect the shown-to-reviewed drop by ticket type.",
                  "fa": "چند جریان کاری واقعی را ببین و افت نمایش تا بررسی را بر اساس نوع تیکت بسنج."
                },
                "correct": true,
                "feedback": {
                  "en": "This tests a concrete adoption bottleneck and can distinguish interface friction from poor suggestions.",
                  "fa": "این کار گلوگاه مشخص استفاده را بررسی می‌کند و اصطکاک رابط را از پیشنهاد ضعیف جدا می‌کند."
                }
              }
            ]
          },
          "practice": {
            "prompt": {
              "en": "Define Northstar’s adoption funnel and write one product-feedback issue about late-arriving drafts. Include evidence needed before recommending a fix.",
              "fa": "مسیر استفاده نورث‌استار را تعریف کن و یک مسئله محصول درباره دیر رسیدن پیش‌نویس بنویس. شواهد لازم قبل از پیشنهاد راه‌حل را مشخص کن."
            },
            "placeholder": {
              "en": "Funnel and denominators:\nUser problem:\nObserved frequency:\nImpact:\nWorkaround:\nSmallest change and measurement:",
              "fa": "مراحل و مخرج‌ها:\nمشکل کاربر:\nتعداد مشاهده:\nاثر:\nراه‌حل موقت:\nکوچک‌ترین تغییر و روش سنجش:"
            },
            "checklist": [
              {
                "en": "The funnel distinguishes shown, reviewed and used.",
                "fa": "مسیر، نمایش، بررسی و استفاده را جدا می‌کند."
              },
              {
                "en": "Success includes a user outcome, not only availability.",
                "fa": "موفقیت شامل نتیجه کاربر است، نه فقط دسترسی."
              },
              {
                "en": "The feedback contains evidence and protects private data.",
                "fa": "بازخورد شواهد دارد و از داده خصوصی محافظت می‌کند."
              }
            ]
          },
          "sources": [
            {
              "title": "GOV.UK · Measuring the success of your service",
              "url": "https://www.gov.uk/service-manual/measuring-success/measuring-the-success-of-your-service"
            },
            {
              "title": "GOV.UK · Sharing user research findings",
              "url": "https://www.gov.uk/service-manual/user-research/sharing-user-research-findings"
            }
          ]
        },
        {
          "id": "m7-l4",
          "title": {
            "en": "Help the team change how it works",
            "fa": "به تیم کمک کن روش کارش را تغییر بدهد"
          },
          "minutes": 20,
          "objective": {
            "en": "Turn an adoption bottleneck into a small, measurable change in workflow, training, or support.",
            "fa": "مانع استفاده را به یک تغییر کوچک و قابل‌سنجش در روند کار، آموزش یا پشتیبانی تبدیل کن."
          },
          "sections": [
            {
              "title": {
                "en": "Find the behavior behind the funnel",
                "fa": "رفتار پشت عددهای استفاده را پیدا کن"
              },
              "body": {
                "en": "An adoption funnel shows where participation falls, not why. A user may miss the entry point, distrust a source, lack permission, prefer a faster existing macro, or correctly reject an unsuitable draft. Observe the actual task, including tabs, copy-paste, approvals, and interruptions. Ask the person to explain a recent decision rather than defend their usage rate. Include newer users, experienced skeptics, different shifts, and relevant language or accessibility needs. A willing champion is useful, but cannot represent everyone. Keep the approved pilot population small while checking these differences before expansion. Record a hypothesis for each bottleneck, the evidence supporting it, and one change that could disprove it. Low uptake is a question to investigate; high uptake is not proof of correct use or better outcomes.",
                "fa": "قیف استفاده نشان می‌دهد مشارکت کجا کم می‌شود، نه اینکه چرا. ممکن است کاربر ورودی ابزار را نبیند، به منبع اعتماد نکند، دسترسی نداشته باشد، پاسخ آمادهٔ فعلی را سریع‌تر بداند یا درست تشخیص بدهد که پیش‌نویس مناسب نیست. خودِ کار را ببین؛ همراه با تب‌ها، کپی‌کردن، تأییدها و وقفه‌ها. از فرد بخواه یک تصمیم اخیرش را توضیح بدهد، نه اینکه از نرخ استفاده‌اش دفاع کند. کاربران تازه‌کار، افراد باتجربه‌ای که تردید دارند، شیفت‌های مختلف و نیازهای مرتبط با زبان یا دسترس‌پذیری را در نظر بگیر. کاربر مشتاقی که به بقیه کمک می‌کند مفید است، ولی نمایندهٔ همه نیست. جمعیت مجاز آزمایش را کوچک نگه دار و قبل از گسترش، این تفاوت‌ها را بررسی کن. برای هر مانع، فرضیه، شاهد پشتیبان و یک تغییر بنویس که بتواند فرضیه را رد کند. استفادهٔ کم، سؤال برای بررسی است؛ استفادهٔ زیاد هم درستی کار یا بهتر شدن نتیجه را ثابت نمی‌کند."
              }
            },
            {
              "title": {
                "en": "Teach the real task, including saying no",
                "fa": "کار واقعی را آموزش بده، از جمله رد کردن پیشنهاد"
              },
              "body": {
                "en": "Enablement needs a practical task and a named person who supports it. Show a normal case, an unsupported question, and a draft that should be corrected or rejected. Then let the user find a source, explain the limit, edit the draft, and use the manual fallback without coaching. This teach-back exposes gaps that a slide presentation misses. Provide short instructions at the point of work, in a usable language and format; check keyboard and assistive-technology paths where relevant. Agree who answers questions during the pilot and how urgent problems reach the operating owner. Explain that rejecting an unsuitable suggestion is competent work. Do not reward acceptance alone or turn a learning dashboard into a public employee ranking. Keep the existing review requirement and escalation route visible.",
                "fa": "آماده‌سازی کاربر به یک کار عملی و یک فرد مشخص برای پشتیبانی نیاز دارد. یک مورد عادی، یک سؤال بدون پشتوانه و یک پیش‌نویس نیازمند اصلاح یا رد شدن را نشان بده. بعد بگذار کاربر بدون راهنمایی تو منبع را پیدا کند، محدودیت را توضیح بدهد، پیش‌نویس را ویرایش کند و مسیر دستی را انجام دهد. این بازگویی و اجرای دوباره، نقص‌هایی را نشان می‌دهد که ارائهٔ اسلاید پنهان می‌کند. راهنمای کوتاه را همان‌جایی بگذار که کار انجام می‌شود، با زبان و قالب قابل‌استفاده؛ اگر مرتبط است، مسیر صفحه‌کلید و ابزارهای کمکی را هم بررسی کن. مشخص کن در دورهٔ آزمایش چه کسی به سؤال‌ها جواب می‌دهد و مشکل فوری چطور به مسئول عملیات می‌رسد. توضیح بده که رد کردن پیشنهاد نامناسب، نشانهٔ درست کار کردن است. فقط پذیرش پیشنهاد را پاداش نده و داشبورد یادگیری را به رتبه‌بندی عمومی کارکنان تبدیل نکن. نیاز به بازبینی و مسیر ارجاع فعلی را جلوی چشم نگه دار."
              }
            },
            {
              "title": {
                "en": "Give each intervention an owner and a review",
                "fa": "برای هر تغییر، مسئول و زمان بازبینی بگذار"
              },
              "body": {
                "en": "Write a small change plan: target users, observed friction, proposed intervention, accountable owner, supporting champion, observation window, and decision. Choose the intervention that fits the evidence. Training cannot repair a hidden button; a faster model cannot explain an unfamiliar approval rule. Change one major factor at a time when practical, record other changes, and compare similar work. Inspect funnel stages together with correction reasons, time, and quality. More rejections can indicate better judgment or worse drafts, so sample the cases before interpreting the count. At the review, keep, revise, or remove the intervention. Do not automatically expand because users attended training. Expansion requires demonstrated task competence, workable support, and the agreed operational gates. Keep listening after handover because policies, staff, and workflows change.",
                "fa": "یک برنامهٔ تغییر کوچک بنویس: کاربران هدف، مشکل مشاهده‌شده، تغییر پیشنهادی، مسئول پاسخ‌گو، کاربر همراه، بازهٔ مشاهده و تصمیم. تغییری را انتخاب کن که به شواهد بخورد. آموزش، دکمهٔ پنهان را درست نمی‌کند؛ مدل سریع‌تر هم قانون تأیید نامفهوم را توضیح نمی‌دهد. تا جایی که عملی است، هر بار یک عامل اصلی را عوض کن، تغییرهای دیگر را ثبت کن و کارهای مشابه را مقایسه کن. مرحله‌های قیف استفاده را کنار دلیل اصلاح‌ها، زمان و کیفیت بررسی کن. رد شدن بیشتر می‌تواند نشانهٔ قضاوت بهتر یا پیش‌نویس بدتر باشد؛ قبل از تفسیر عدد، چند مورد را ببین. در بازبینی تصمیم بگیر تغییر را نگه داری، اصلاح کنی یا برداری. صرف حضور در آموزش دلیل گسترش نیست. گسترش به توانایی نشان‌داده‌شده در انجام کار، پشتیبانی عملی و شرط‌های توافق‌شدهٔ عملیات نیاز دارد. بعد از تحویل هم بازخورد بگیر، چون سیاست‌ها، افراد و روندها عوض می‌شوند."
              }
            }
          ],
          "example": {
            "title": {
              "en": "Faster drafts, unchanged use",
              "fa": "پیش‌نویس سریع‌تر، استفادهٔ بدون تغییر"
            },
            "body": {
              "en": "NEW SYNTHETIC SCENARIO: a training batch has 200 eligible tickets, 160 drafts shown, 64 reviewed, and 48 used. These are invented observations, not Northstar results. Review is 40% of shown drafts; use is 75% of reviewed drafts but only 24% of eligible tickets. A sponsor suggests an acceptance target; an experienced agent says citation checking takes too many clicks. In five fictional observed sessions, three users leave the ticket to find the source. That is a useful lead, not a representative prevalence estimate. Maya proposes inline source previews and a short teach-back for the two approved pilot agents. The engineer owns the interface change; Maya owns enablement and the next review after three working shifts. Observe the next ten eligible cases per agent, retain manual send and quality gates, and record rejection reasons. This small window can reveal friction; it cannot establish a dependable quality rate. Compare with the existing macro workflow before deciding to expand.",
              "fa": "سناریوی فرضی جدید: یک دستهٔ تمرینی شامل ۲۰۰ تیکت واجد شرایط، ۱۶۰ پیش‌نویس نمایش‌داده‌شده، ۶۴ پیش‌نویس بازبینی‌شده و ۴۸ مورد استفاده‌شده است. این مشاهده‌ها ساختگی‌اند، نه نتیجهٔ Northstar. نرخ بازبینی از موارد نمایش‌داده‌شده ۴۰درصد است؛ استفاده از موارد بازبینی‌شده ۷۵درصد، ولی از همهٔ تیکت‌های واجد شرایط فقط ۲۴درصد است. حامی پروژه هدفی برای پذیرش پیشنهاد می‌خواهد؛ یک کارشناس باتجربه می‌گوید بررسی منبع کلیک زیادی می‌خواهد. در پنج جلسهٔ مشاهدهٔ فرضی، سه کاربر برای پیدا کردن منبع از صفحهٔ تیکت خارج می‌شوند. این سرنخ خوبی است، نه برآوردی نمایندهٔ همهٔ کاربران. مایا پیشنهاد می‌کند پیش‌نمایش منبع داخل صفحه بیاید و دو کارشناس مجاز آزمایش، کار را بعد از آموزش کوتاه خودشان اجرا کنند. مهندس مسئول تغییر رابط است؛ مایا مسئول آموزش و بازبینی بعد از سه شیفت کاری. ده تیکت واجد شرایط بعدی هر کارشناس را ببین، ارسال دستی و حدهای کیفیت را نگه دار و دلیل رد شدن‌ها را ثبت کن. این بازهٔ کوچک ممکن است مشکل روند را نشان بدهد، ولی نرخ کیفیت قابل‌اتکا ثابت نمی‌کند. قبل از گسترش، آن را با روند فعلی پاسخ‌های آماده مقایسه کن."
            }
          },
          "takeaway": {
            "en": "Adoption improves when people can complete a useful task confidently and safely, including rejecting the tool when it is wrong.",
            "fa": "استفاده زمانی بهتر می‌شود که افراد بتوانند کار مفیدی را با اطمینان و درستی انجام بدهند؛ از جمله اینکه وقتی ابزار اشتباه می‌کند، پیشنهادش را رد کنند."
          },
          "exercise": {
            "prompt": {
              "en": "Draft latency is already acceptable. Users rarely open drafts, and observed source checking requires leaving the ticket. Which next step fits this evidence best?",
              "fa": "سرعت آماده شدن پیش‌نویس قابل‌قبول است. کاربران کم سراغ پیش‌نویس‌ها می‌روند و مشاهده‌ها نشان می‌دهد برای بررسی منبع باید از صفحهٔ تیکت خارج شوند. کدام قدم بعدی بیشتر به این شواهد می‌خورد؟"
            },
            "options": [
              {
                "text": {
                  "en": "Offer another general training session to the whole department, then compare attendance with the acceptance rate.",
                  "fa": "یک آموزش عمومی دیگر برای کل واحد بگذاریم و بعد حضور در آموزش را با نرخ پذیرش پیشنهاد مقایسه کنیم."
                },
                "correct": false,
                "feedback": {
                  "en": "Training can help with an understanding gap, but the observed obstacle is workflow friction. Attendance also does not show task competence. Test the specific friction with approved pilot users first.",
                  "fa": "آموزش برای مشکل فهمیدن کار مفید است، ولی مانع مشاهده‌شده، سختی روند است. حضور در آموزش هم توانایی انجام کار را نشان نمی‌دهد. اول همان مشکل مشخص را با کاربران مجاز آزمایش بررسی کن."
                }
              },
              {
                "text": {
                  "en": "Improve source access in the existing workflow, run a task-based teach-back, and review funnel movement together with quality and rejection reasons.",
                  "fa": "دسترسی به منبع را در روند فعلی بهتر کنیم، اجرای عملی بعد از آموزش بگیریم و تغییر مرحله‌های قیف را همراه کیفیت و دلیل رد شدن بررسی کنیم."
                },
                "correct": true,
                "feedback": {
                  "en": "Yes. This addresses an observed obstacle while checking understanding and preserving valid rejection. Give the change an owner, a review date, and the existing stop conditions.",
                  "fa": "درست است. این کار مانع مشاهده‌شده را هدف می‌گیرد، فهم کاربر را بررسی می‌کند و رد کردن درست پیشنهاد را حفظ می‌کند. برای تغییر، مسئول و تاریخ بازبینی بگذار و شرط‌های توقف قبلی را نگه دار."
                }
              },
              {
                "text": {
                  "en": "Invest in a faster generation path so drafts are ready before agents start writing, then reassess uptake.",
                  "fa": "روی تولید سریع‌تر سرمایه‌گذاری کنیم تا پیش‌نویس قبل از شروع نوشتن کارشناس آماده شود و بعد استفاده را دوباره بسنجیم."
                },
                "correct": false,
                "feedback": {
                  "en": "That is a plausible intervention when lateness is the barrier. Here latency is already acceptable, and direct observation points to citation access. Target the supported hypothesis first.",
                  "fa": "اگر دیر آماده شدن مانع بود، این تغییر منطقی بود. اینجا سرعت قابل‌قبول است و مشاهدهٔ مستقیم به دسترسی به منبع اشاره دارد. اول فرضیه‌ای را بررسی کن که شاهد دارد."
                }
              }
            ]
          },
          "practice": {
            "prompt": {
              "en": "In a second NEW SYNTHETIC batch of 200 eligible tickets, 160 drafts are shown, 96 reviewed, and 48 used. Write a change-review note: calculate the funnel, explain two possible reasons for the result, and choose the evidence and owner needed before expansion.",
              "fa": "در دستهٔ دومِ فرضی جدید با ۲۰۰ تیکت واجد شرایط، ۱۶۰ پیش‌نویس نمایش داده شده، ۹۶ مورد بازبینی شده و ۴۸ مورد استفاده شده است. یادداشت بازبینی تغییر را بنویس: قیف را حساب کن، دو دلیل ممکن برای نتیجه بگو و شاهد و مسئول لازم قبل از گسترش را مشخص کن."
            },
            "placeholder": {
              "en": "Shown/eligible… Reviewed/shown… Used/reviewed… Used/eligible… Possible explanations… Evidence… Owner / next review / expand or revise…",
              "fa": "نمایش‌داده‌شده/واجد شرایط… بازبینی‌شده/نمایش‌داده‌شده… استفاده‌شده/بازبینی‌شده… استفاده‌شده/واجد شرایط… توضیح‌های ممکن… شاهد… مسئول / بازبینی بعدی / گسترش یا اصلاح…"
            },
            "checklist": [
              {
                "en": "Calculate each rate with its own denominator; do not call review growth an outcome improvement.",
                "fa": "هر نرخ را با مخرج خودش حساب کن؛ بیشتر شدن بازبینی را بهتر شدن نتیجه ننام."
              },
              {
                "en": "Distinguish justified rejection from poor drafts using cases, not the aggregate count alone.",
                "fa": "با دیدن نمونه‌ها، رد کردن درست را از پیش‌نویس بد جدا کن؛ فقط به عدد کل تکیه نکن."
              },
              {
                "en": "Assign the next observation and decision, keeping task competence and quality gates.",
                "fa": "مسئول مشاهده و تصمیم بعدی را مشخص کن و توانایی انجام کار و حدهای کیفیت را نگه دار."
              }
            ],
            "workedAnswer": {
              "en": "Shown/eligible remains 80%; reviewed/shown rises from 40% to 60%; used/reviewed falls from 75% to 50%; used/eligible remains 24%. More drafts were reviewed, but the used count did not improve. Users may now inspect and correctly reject weak or ineligible drafts, or the second batch may have worse source coverage or a different ticket mix. The counts cannot distinguish these explanations. Maya owns a review of sampled rejection reasons with the policy expert; the engineer checks source availability and interface observations. Compare similar ticket categories and total effort, including time spent rejecting drafts. Retain the two-agent pilot and manual send. At the agreed review, revise the intervention or expand only if task competence, support, quality, and useful workflow impact are demonstrated; the numbers alone do not authorize expansion.",
              "fa": "نسبت نمایش به واجد شرایط همچنان ۸۰درصد است؛ بازبینی به نمایش از ۴۰ به ۶۰درصد می‌رسد؛ استفاده به بازبینی از ۷۵ به ۵۰درصد کم می‌شود؛ استفاده به واجد شرایط همان ۲۴درصد می‌ماند. پیش‌نویس بیشتری بررسی شده، ولی تعداد استفاده بهتر نشده است. شاید کاربران حالا موارد ضعیف یا نامناسب را می‌بینند و درست رد می‌کنند؛ یا شاید پوشش منابع در دستهٔ دوم بدتر است یا ترکیب تیکت‌ها فرق دارد. عددها به‌تنهایی این توضیح‌ها را از هم جدا نمی‌کنند. مایا با کمک کارشناس سیاست‌ها، مسئول بررسی نمونه‌ای از دلیل رد شدن‌هاست؛ مهندس دسترسی به منبع و مشاهده‌های رابط را بررسی می‌کند. دسته‌های مشابه تیکت و کل زحمت، از جمله زمان رد کردن پیش‌نویس، را مقایسه کن. آزمایش دوکارشناسی و ارسال دستی را نگه دار. در بازبینی توافق‌شده، تغییر را اصلاح کن یا فقط وقتی گسترش بده که توانایی انجام کار، پشتیبانی، کیفیت و اثر مفید بر روند نشان داده شده باشد؛ این عددها به‌تنهایی مجوز گسترش نیستند."
            }
          },
          "sources": [
            {
              "title": "GOV.UK — User research in live",
              "url": "https://www.gov.uk/service-manual/user-research/user-research-in-live"
            },
            {
              "title": "GOV.UK — Accessibility and assisted digital",
              "url": "https://www.gov.uk/service-manual/helping-people-to-use-your-service"
            },
            {
              "title": "OpenAI — Forward Deployed Engineer, Munich",
              "url": "https://openai.com/careers/forward-deployed-engineer-munich-munich-germany/"
            }
          ]
        },
        {
          "id": "m7-l5",
          "title": {
            "en": "Turn a deployment into reusable product learning",
            "fa": "از یک استقرار، چیزی قابل‌استفاده برای محصول بساز"
          },
          "minutes": 20,
          "objective": {
            "en": "Choose configuration, a bounded adapter, or a product change, with evidence and maintenance ownership.",
            "fa": "با تکیه بر شواهد و مسئولیت نگهداری، بین تنظیمات، مبدل محدود و تغییر محصول انتخاب کن."
          },
          "sections": [
            {
              "title": {
                "en": "Classify the change before promising it",
                "fa": "قبل از وعده دادن، نوع تغییر را مشخص کن"
              },
              "body": {
                "en": "A customer request can belong in three different places. Configuration selects behavior the product already supports: approved labels, source lists, or a documented setting. An adapter translates a particular external system into a stable internal contract: field names, timestamps, identifiers, and error semantics. A product change adds a capability the shared system does not yet support. Ask what is genuinely different about this customer and what problem could recur elsewhere. A setting is not a safe shortcut for an unreviewed policy exception. An adapter should not silently redefine the meaning of an internal field. A core feature should earn its ongoing complexity through evidence, not the loudness of a request. One important customer can justify work, but the decision should state its cost, owner, and intended scope instead of pretending it is universally useful.",
                "fa": "درخواست مشتری ممکن است به سه جای مختلف تعلق داشته باشد. تنظیمات، رفتاری را انتخاب می‌کند که محصول از قبل پشتیبانی می‌کند؛ مثل برچسب تأییدشده، فهرست منابع یا یک گزینهٔ مستند. مبدل یا adapter، یک سیستم بیرونی خاص را به قرارداد داخلی ثابت وصل می‌کند؛ از نام فیلد و زمان تا شناسه و معنی خطا. تغییر محصول قابلیتی اضافه می‌کند که سیستم مشترک هنوز ندارد. بپرس چه چیزی واقعاً مخصوص این مشتری است و چه مشکلی ممکن است جای دیگری هم تکرار شود. تنظیمات راه میان‌بر برای استثنای تأییدنشده در سیاست نیست. مبدل هم نباید معنی یک فیلد داخلی را بی‌سروصدا عوض کند. پیچیدگی دائمی قابلیت مشترک باید با شواهد توجیه شود، نه با بلندتر بودن صدای یک درخواست. نیاز یک مشتری مهم هم می‌تواند کار را توجیه کند، ولی تصمیم باید هزینه، مسئول و دامنهٔ مورد نظر را روشن کند؛ نه اینکه وانمود کنیم برای همه مفید است."
              }
            },
            {
              "title": {
                "en": "Make custom work cheap to understand and replace",
                "fa": "کار اختصاصی را قابل‌فهم و قابل‌جایگزینی بساز"
              },
              "body": {
                "en": "A bounded adapter can protect a deadline without copying the entire application into a customer fork. Define its input and output meanings, validation failures, supported versions, tests, and operating owner. Use synthetic fixtures to check normal, missing, stale, and invalid inputs. Keep policy decisions in the agreed policy layer; keep translation at the boundary. An adapter adds maintenance and possibly latency, so include those costs in the delivery decision. Name who responds when the source schema changes and how the adapter is released and rolled back. Set a review date and a retirement condition, such as an accepted shared connector supporting the contract. Temporary code does not retire itself. Avoid generalizing every detail before another use case is understood; a narrow, documented boundary can be easier to reuse than an elaborate framework built from guesses.",
                "fa": "یک مبدل محدود می‌تواند کمک کند به موعد تحویل برسی، بدون اینکه کل برنامه را در یک نسخهٔ جدا برای مشتری کپی کنی. معنی ورودی و خروجی، خطاهای اعتبارسنجی، نسخه‌های پشتیبانی‌شده، تست‌ها و مسئول عملیاتش را مشخص کن. با دادهٔ آزمایشی ساختگی، ورودی عادی، ناقص، قدیمی و نامعتبر را بررسی کن. تصمیم‌های سیاستی را در لایهٔ توافق‌شدهٔ سیاست نگه دار و تبدیل را در مرز سیستم‌ها انجام بده. مبدل هزینهٔ نگهداری و گاهی تأخیر اضافه می‌کند؛ این‌ها را در تصمیم تحویل حساب کن. مشخص کن با تغییر ساختار منبع چه کسی پاسخ‌گوست و مبدل چطور منتشر و به نسخهٔ قبل برگردانده می‌شود. تاریخ بازبینی و شرط کنار گذاشتن آن را بگذار؛ مثلاً وقتی اتصال‌دهندهٔ مشترکِ تأییدشده همان قرارداد را پشتیبانی کرد. کد موقت خودبه‌خود حذف نمی‌شود. قبل از فهمیدن یک کاربرد دیگر، همه‌چیز را عمومی نکن؛ یک مرز کوچک و مستند ممکن است از چارچوب پیچیده‌ای که بر حدس ساخته شده، راحت‌تر دوباره استفاده شود."
              }
            },
            {
              "title": {
                "en": "Send evidence that a product team can act on",
                "fa": "شاهدی بده که تیم محصول بتواند با آن تصمیم بگیرد"
              },
              "body": {
                "en": "A useful field report describes the user, blocked task, frequency, impact, current workaround, and a minimal example with customer data removed. Separate observed failures from requested solutions. Add an acceptance example and the limits of the evidence: two engagements are two engagements, not proof of market-wide demand. Ask Product and Engineering to decide whether the problem belongs in the shared product, a supported extension, documentation, or no change. Record the decision owner, next review, and customer-facing commitment. Roadmap interest is not a delivery promise. Close the loop with both teams when the decision changes. Reusable value can also be a tested connector, an evaluation set, an operating playbook, or a clearer limitation. Do not move customer data or proprietary workflow details into shared artifacts without the necessary permission.",
                "fa": "گزارش میدانی مفید، کاربر، کارِ متوقف‌شده، تعداد تکرار، اثر، راه‌حل موقت و یک مثال کوچک بدون دادهٔ مشتری را توضیح می‌دهد. خطای مشاهده‌شده را از راه‌حل درخواستی جدا کن. یک نمونهٔ پذیرش و محدودیت شواهد را هم اضافه کن: دو پروژه فقط دو پروژه‌اند، نه اثبات نیاز کل بازار. از محصول و مهندسی بخواه تصمیم بگیرند مسئله باید در محصول مشترک حل شود، در افزونهٔ پشتیبانی‌شده، در مستندات یا فعلاً با هیچ تغییری. مسئول تصمیم، بازبینی بعدی و تعهدی را که به مشتری داده می‌شود ثبت کن. علاقه به اضافه کردن موضوع به برنامهٔ محصول، وعدهٔ تحویل نیست. وقتی تصمیم عوض شد، به هر دو تیم خبر بده. ارزش قابل‌استفادهٔ دوباره می‌تواند اتصال‌دهندهٔ تست‌شده، مجموعهٔ ارزیابی، راهنمای عملیات یا توضیح روشن‌تر یک محدودیت باشد. دادهٔ مشتری یا جزئیات اختصاصی روندش را بدون اجازهٔ لازم وارد فایل‌ها و ابزارهای مشترک نکن."
              }
            }
          ],
          "example": {
            "title": {
              "en": "Three requests, three homes",
              "fa": "سه درخواست، سه جای مناسب"
            },
            "body": {
              "en": "NEW SYNTHETIC SCENARIO: Northstar asks for an approved interface label, a legacy policy-feed mapping, and a clearer warning when a source has expired. The label is already configurable. The feed exposes articleCode and validUntil; an adapter can map them into the existing document contract after the policy owner confirms their meanings. Missing expiry information must follow an explicit rule, not be treated as unlimited validity. A common expired-source warning is a product candidate. Fictional notes from two other deployments suggest the same need, but require validation. A two-day adapter estimate and a six-week product estimate are assumptions, not commitments. Keep the existing freshness checks and release gates, deliver only the agreed adapter if its tests and ownership are ready, and submit the shared warning proposal with sanitized cases. Product owns prioritization; the deployment team owns the adapter until another owner explicitly accepts it. Review retirement when the supported shared connector can replace it.",
              "fa": "سناریوی فرضی جدید: Northstar یک برچسب تأییدشده برای رابط، تبدیل دادهٔ خوراک قدیمی سیاست‌ها و هشدار روشن‌تر برای منبع منقضی‌شده می‌خواهد. برچسب از قبل قابل‌تنظیم است. خوراک، فیلدهای articleCode و validUntil دارد؛ وقتی مسئول سیاست معنی آن‌ها را تأیید کرد، مبدل می‌تواند آن‌ها را به قرارداد فعلی سند تبدیل کند. نبودن تاریخ انقضا باید قانون روشن داشته باشد، نه اینکه اعتبار نامحدود فرض شود. هشدار مشترکِ منبع منقضی‌شده، نامزد تغییر محصول است. یادداشت‌های فرضی دو استقرار دیگر هم به همین نیاز اشاره دارند، ولی هنوز باید بررسی شوند. برآورد دو روز برای مبدل و شش هفته برای تغییر محصول، فرض‌اند نه تعهد. بررسی‌های فعلی تازگی منبع و شرط‌های انتشار را نگه دار؛ فقط مبدل توافق‌شده را وقتی تست‌ها و مسئولش آماده‌اند تحویل بده و پیشنهاد هشدار مشترک را با نمونه‌های بدون اطلاعات حساس بفرست. اولویت‌بندی با محصول است؛ مسئولیت مبدل با تیم استقرار می‌ماند تا فرد یا تیم دیگری صریحاً آن را بپذیرد. وقتی اتصال‌دهندهٔ مشترکِ پشتیبانی‌شده بتواند جایگزین شود، کنار گذاشتن مبدل را بازبینی کن."
            }
          },
          "takeaway": {
            "en": "Solve the customer’s problem with a clear boundary, then turn the evidence into a shared decision rather than an accidental permanent fork.",
            "fa": "مشکل مشتری را با مرز روشن حل کن و بعد شواهد را به تصمیم مشترک تبدیل کن، تا یک نسخهٔ جدا ناخواسته دائمی نشود."
          },
          "exercise": {
            "prompt": {
              "en": "The existing core can enforce freshness once a legacy feed is mapped correctly. A shared connector is not committed. Which delivery plan best balances the current pilot and future reuse?",
              "fa": "هستهٔ فعلی بعد از تبدیل درست خوراک قدیمی می‌تواند تازگی منبع را بررسی کند. هنوز تعهدی برای اتصال‌دهندهٔ مشترک وجود ندارد. کدام برنامه بهتر بین آزمایش فعلی و استفادهٔ دوباره تعادل برقرار می‌کند؟"
            },
            "options": [
              {
                "text": {
                  "en": "Pause the entire pilot until a general connector framework covers all anticipated sources.",
                  "fa": "کل آزمایش را متوقف کنیم تا چارچوب عمومی اتصال، همهٔ منابع احتمالی را پوشش بدهد."
                },
                "correct": false,
                "feedback": {
                  "en": "Waiting can be right when required controls are missing. Here the core already supports them, and future sources are speculative. A bounded adapter can test the actual need without funding an unvalidated framework.",
                  "fa": "وقتی کنترل لازم وجود ندارد، صبر کردن می‌تواند درست باشد. اینجا هسته از قبل آن‌ها را دارد و منابع آینده حدس‌اند. یک مبدل محدود می‌تواند نیاز واقعی را بیازماید، بدون هزینه برای چارچوب تأییدنشده."
                }
              },
              {
                "text": {
                  "en": "Copy the application into a customer branch so its source mapping can evolve independently, and plan to merge it later.",
                  "fa": "برنامه را در شاخهٔ مخصوص مشتری کپی کنیم تا تبدیل منبع مستقل عوض شود و بعداً برای ادغامش برنامه بگذاریم."
                },
                "correct": false,
                "feedback": {
                  "en": "This reduces immediate coordination but duplicates ownership and makes later fixes and upgrades harder. A whole application fork is disproportionate when a documented translation boundary can contain the difference.",
                  "fa": "این کار هماهنگی فوری را کمتر می‌کند، ولی مسئولیت‌ها را دوبرابر و اصلاح و ارتقای بعدی را سخت‌تر می‌کند. وقتی یک مرز تبدیل مستند می‌تواند تفاوت را محدود کند، نسخهٔ جدا از کل برنامه بیش از نیاز است."
                }
              },
              {
                "text": {
                  "en": "Build a tested adapter against the current contract, assign its support owner, and submit evidence for a shared connector with a review and replacement trigger.",
                  "fa": "طبق قرارداد فعلی یک مبدل تست‌شده بسازیم، مسئول پشتیبانی‌اش را مشخص کنیم و شواهد اتصال‌دهندهٔ مشترک را همراه زمان بازبینی و شرط جایگزینی ارائه بدهیم."
                },
                "correct": true,
                "feedback": {
                  "en": "Yes. The variation stays contained, current controls remain enforceable, and reuse becomes an explicit product decision. The adapter still needs maintenance and must not depend on an uncommitted roadmap date.",
                  "fa": "درست است. تفاوت محدود می‌ماند، کنترل‌های فعلی قابل‌اجرا هستند و استفادهٔ دوباره به تصمیم روشن محصول تبدیل می‌شود. مبدل همچنان نگهداری می‌خواهد و نباید به تاریخ تعهدنشدهٔ برنامهٔ محصول وابسته باشد."
                }
              }
            ]
          },
          "practice": {
            "prompt": {
              "en": "Classify the approved label, legacy feed mapping, and shared expiry warning. For each, name the decision owner and acceptance evidence. Then write the adapter’s support owner, review date, and retirement trigger, plus a two-sentence product feedback note.",
              "fa": "برچسب تأییدشده، تبدیل خوراک قدیمی و هشدار مشترک انقضا را دسته‌بندی کن. برای هرکدام مسئول تصمیم و شاهد پذیرش را بنویس. بعد مسئول پشتیبانی مبدل، تاریخ بازبینی و شرط کنار گذاشتنش را مشخص کن و یک یادداشت دو‌جمله‌ای برای تیم محصول بنویس."
            },
            "placeholder": {
              "en": "Request → configuration / adapter / product candidate → owner → acceptance… Support… Review… Retirement… Observed problem and impact… Proposed decision and evidence limits…",
              "fa": "درخواست ← تنظیمات / مبدل / نامزد تغییر محصول ← مسئول ← پذیرش… پشتیبانی… بازبینی… کنار گذاشتن… مشکل و اثر مشاهده‌شده… تصمیم پیشنهادی و محدودیت شواهد…"
            },
            "checklist": [
              {
                "en": "Use existing supported configuration; keep source translation separate from policy decisions.",
                "fa": "از تنظیمات پشتیبانی‌شده استفاده کن و تبدیل منبع را از تصمیم سیاستی جدا نگه دار."
              },
              {
                "en": "Give custom code a real owner, testable contract, and explicit replacement condition.",
                "fa": "برای کد اختصاصی، مسئول واقعی، قرارداد قابل‌آزمایش و شرط روشن جایگزینی بگذار."
              },
              {
                "en": "Describe a reusable problem with sanitized evidence; do not promise an unapproved roadmap.",
                "fa": "مسئلهٔ قابل‌تکرار را با شواهد بدون اطلاعات حساس توضیح بده؛ برای برنامهٔ تأییدنشدهٔ محصول وعده نده."
              }
            ],
            "workedAnswer": {
              "en": "Approved label: configuration, agreed by the customer workflow owner and verified in the supported interface. Legacy feed: adapter, with meanings confirmed by the policy/source owner; acceptance fixtures cover valid, expired, missing-expiry, and malformed records against the existing contract. Shared warning: product candidate, prioritized by Product with Engineering; an acceptance case shows an expired source clearly and prevents an unsupported answer under the agreed rule. The deployment team retains adapter support until a named successor accepts it; review after the pilot and at source-version changes. Retire only when a supported replacement passes the same contract tests and the owner approves migration. Product note: ‘In this fictional pilot, agents struggle to identify expired source evidence; sanitized examples and observations from two additional engagements suggest a recurring problem, with frequency still unverified. Please decide whether a common warning belongs in the product; the current adapter and existing controls remain supported while that decision is pending.’",
              "fa": "برچسب تأییدشده: تنظیمات؛ با توافق مسئول روند مشتری و بررسی در رابط پشتیبانی‌شده. خوراک قدیمی: مبدل؛ با تأیید معنی فیلدها از سوی مسئول سیاست یا منبع. داده‌های پذیرش باید رکورد معتبر، منقضی، بدون تاریخ انقضا و بدقالب را طبق قرارداد فعلی پوشش بدهند. هشدار مشترک: نامزد تغییر محصول؛ اولویت با محصول و با نظر مهندسی. نمونهٔ پذیرش، منبع منقضی را روشن نشان می‌دهد و طبق قانون توافق‌شده جلوی پاسخ بی‌پشتوانه را می‌گیرد. تا وقتی جانشین مشخصی مسئولیت را نپذیرفته، پشتیبانی مبدل با تیم استقرار می‌ماند؛ بعد از آزمایش و هنگام تغییر نسخهٔ منبع بازبینی شود. فقط وقتی کنار گذاشته شود که جایگزین پشتیبانی‌شده همان تست‌های قرارداد را بگذراند و مسئول، مهاجرت را تأیید کند. یادداشت محصول: «در این آزمایش فرضی، کارشناسان به‌سختی شواهد منبع منقضی را تشخیص می‌دهند؛ نمونه‌های بدون اطلاعات حساس و مشاهده‌های دو پروژهٔ دیگر به مسئله‌ای تکرارشونده اشاره دارند، ولی فراوانی هنوز تأیید نشده است. لطفاً تصمیم بگیرید هشدار مشترک باید وارد محصول شود یا نه؛ تا زمان تصمیم، مبدل فعلی و کنترل‌های موجود پشتیبانی می‌شوند.»"
            }
          },
          "sources": [
            {
              "title": "OpenAI — Forward Deployed Engineer, Munich",
              "url": "https://openai.com/careers/forward-deployed-engineer-munich-munich-germany/"
            },
            {
              "title": "Microsoft Azure Architecture Center — Anti-corruption layer pattern",
              "url": "https://learn.microsoft.com/en-us/azure/architecture/patterns/anti-corruption-layer"
            }
          ]
        }
      ]
    },
    {
      "id": "m8",
      "title": {
        "en": "Proof and interviews",
        "fa": "شواهد کار و مصاحبه"
      },
      "subtitle": {
        "en": "Turn your judgment into a deployment and a clear story.",
        "fa": "قضاوتت را به یک استقرار واقعی و روایت روشن تبدیل کن."
      },
      "icon": "flag",
      "lessons": [
        {
          "id": "m8-l1",
          "title": {
            "en": "Write a case study people can verify",
            "fa": "مطالعه موردی قابل بررسی بنویس"
          },
          "minutes": 14,
          "objective": {
            "en": "Show your contribution and evidence without inventing production impact.",
            "fa": "سهم خودت و شواهد را نشان بده، بدون ساختن اثر ادعایی در محیط واقعی."
          },
          "sections": [
            {
              "title": {
                "en": "Start with a human problem",
                "fa": "با مشکل یک آدم شروع کن"
              },
              "body": {
                "en": "Choose one deployment or a clearly labeled simulation. Open with who struggled, what the workflow looked like and how you knew it mattered. State your role and what other people contributed. Then explain the constraints and the decision you made, including the simpler alternative you rejected. A list of technologies does not show whether you understood the customer or exercised judgment.",
                "fa": "یک استقرار یا شبیه‌سازی با برچسب روشن انتخاب کن. اول بگو چه کسی مشکل داشت، جریان کار چطور بود و از کجا می‌دانستی مشکل مهم است. نقش خودت و سهم دیگران را مشخص کن. بعد محدودیت‌ها و تصمیمی را که گرفتی توضیح بده، از جمله راه ساده‌تری که کنار گذاشتی. فهرست فناوری‌ها نشان نمی‌دهد مشتری را فهمیده‌ای یا تصمیم درستی گرفته‌ای."
              }
            },
            {
              "title": {
                "en": "Make claims inspectable",
                "fa": "ادعاها را قابل بررسی کن"
              },
              "body": {
                "en": "Attach a small architecture diagram, setup instructions, a reproducible evaluation and a short demonstration. For every result, record the measurement window, sample, denominator and comparison. If you have only synthetic test results, call them synthetic test results. A private pilot can be described with permission and anonymized evidence; confidential logs are not portfolio material. Show a failed approach and the change it caused.",
                "fa": "یک نمودار کوچک معماری، راه‌اندازی، ارزیابی قابل تکرار و دموی کوتاه اضافه کن. برای هر نتیجه، بازه اندازه‌گیری، نمونه، مخرج و مبنای مقایسه را بنویس. اگر فقط نتیجه آزمون ساختگی داری، همان را بنام. پایلوت خصوصی را با اجازه و شواهد بی‌نام‌شده می‌توان توضیح داد؛ لاگ محرمانه جای نمونه‌کار ندارد. یک راه ناموفق و تغییری را که باعث شد نشان بده."
              }
            },
            {
              "title": {
                "en": "Connect the story to the next role",
                "fa": "روایت را به نقش بعدی وصل کن"
              },
              "body": {
                "en": "An FDE story should show discovery, integration, evaluation, rollout and customer communication, even if some parts were small. Reuse an existing project rather than starting five unrelated demos. Add the missing evidence: a real user interview, an explicit scope, a measured workflow, or an operational handover. Course completion alone is not deployment experience; it prepares you to create the evidence an interviewer can inspect.",
                "fa": "روایت FDE باید کشف مسئله، اتصال سیستم‌ها، ارزیابی، انتشار و ارتباط با مشتری را نشان بدهد، حتی اگر بعضی بخش‌ها کوچک بوده‌اند. به‌جای ساختن پنج دموی جدا، یک پروژه موجود را کامل کن. شواهد گمشده را اضافه کن: مصاحبه کاربر واقعی، دامنه روشن، جریان اندازه‌گیری‌شده یا تحویل عملیاتی. تمام کردن دوره به‌تنهایی تجربه استقرار نیست؛ آماده‌ات می‌کند شواهدی بسازی که مصاحبه‌کننده بتواند بررسی کند."
              }
            }
          ],
          "example": {
            "title": {
              "en": "Northstar: an honest portfolio headline",
              "fa": "نورث‌استار: عنوان صادقانه نمونه‌کار"
            },
            "body": {
              "en": "“Built a synthetic support-drafting pilot; evaluated 50 cases and identified a billing-quality gap” is defensible for this course. “Reduced a real company’s support costs by 30%” is not, unless you actually ran that deployment and measured comparable costs. The 30% handling-time goal remains a target until tested.",
              "fa": "برای این دوره، «ساخت پایلوت شبیه‌سازی‌شده پیش‌نویس پشتیبانی؛ ارزیابی ۵۰ مورد و پیدا کردن مشکل کیفیت صورتحساب» قابل دفاع است. «کاهش ۳۰٪ هزینه پشتیبانی یک شرکت واقعی» قابل دفاع نیست، مگر آن استقرار را واقعاً انجام داده و هزینه‌های قابل مقایسه را سنجیده باشی. هدف کاهش ۳۰٪ زمان رسیدگی، تا زمان آزمون فقط هدف است."
            }
          },
          "takeaway": {
            "en": "A strong case study makes your decisions, evidence and limits easy to inspect.",
            "fa": "مطالعه موردی قوی، تصمیم‌ها، شواهد و محدودیت‌هایت را راحت قابل بررسی می‌کند."
          },
          "exercise": {
            "prompt": {
              "en": "Your Northstar simulation passes 46 of 50 test cases. Which portfolio claim is justified?",
              "fa": "شبیه‌سازی نورث‌استار تو ۴۶ مورد از ۵۰ آزمون را قبول شده. کدام ادعا برای نمونه‌کار درست است؟"
            },
            "options": [
              {
                "text": {
                  "en": "Passed 46/50 specified synthetic cases; published the rubric, failures and configuration.",
                  "fa": "قبولی در ۴۶ از ۵۰ مورد ساختگی مشخص؛ انتشار معیارها، خطاها و تنظیمات."
                },
                "correct": true,
                "feedback": {
                  "en": "This is specific and reproducible. It shows useful work while accurately describing what was measured.",
                  "fa": "این ادعا مشخص و قابل تکرار است. کار مفید را نشان می‌دهد و دقیق می‌گوید چه چیزی اندازه‌گیری شده است."
                }
              },
              {
                "text": {
                  "en": "Guaranteed that 92% of all future tickets will be correct.",
                  "fa": "تضمین درستی ۹۲٪ همه تیکت‌های آینده."
                },
                "correct": false,
                "feedback": {
                  "en": "A small fixed dataset cannot guarantee future performance, especially under changing traffic or sources.",
                  "fa": "مجموعه ثابت کوچک، عملکرد آینده را تضمین نمی‌کند؛ مخصوصاً وقتی ورودی‌ها یا منابع تغییر کنند."
                }
              },
              {
                "text": {
                  "en": "Achieved 92% production accuracy for a real support team.",
                  "fa": "رسیدن به دقت ۹۲٪ در محیط واقعی یک تیم پشتیبانی."
                },
                "correct": false,
                "feedback": {
                  "en": "The result came from a simulation. You cannot promote its setting or scope into a real customer outcome.",
                  "fa": "نتیجه از شبیه‌سازی آمده است. نمی‌توان محیط و دامنه‌اش را به نتیجه مشتری واقعی تبدیل کرد."
                }
              }
            ]
          },
          "practice": {
            "prompt": {
              "en": "Draft a case study for one existing project or the Northstar simulation. Include one decision, one failure, one measured result and one honest limitation.",
              "fa": "برای یک پروژه موجود یا شبیه‌سازی نورث‌استار مطالعه موردی بنویس. یک تصمیم، یک شکست، یک نتیجه اندازه‌گیری‌شده و یک محدودیت صادقانه بیاور."
            },
            "placeholder": {
              "en": "User and problem:\nMy contribution:\nConstraints and decision:\nEvidence and measurement:\nWhat failed:\nWhat I would change:\nSimulation or real deployment:",
              "fa": "کاربر و مشکل:\nسهم من:\nمحدودیت‌ها و تصمیم:\nشواهد و سنجش:\nچه چیزی شکست خورد:\nچه چیزی را عوض می‌کنم:\nشبیه‌سازی یا استقرار واقعی:"
            },
            "checklist": [
              {
                "en": "My contribution is distinct from the team’s.",
                "fa": "سهم من از سهم تیم جداست."
              },
              {
                "en": "Each number includes a measurement basis.",
                "fa": "مبنای اندازه‌گیری هر عدد مشخص است."
              },
              {
                "en": "Synthetic results are never described as customer impact.",
                "fa": "نتیجه ساختگی به‌عنوان اثر واقعی روی مشتری معرفی نشده است."
              }
            ]
          },
          "sources": [
            {
              "title": "OpenAI · Forward Deployed Engineer role",
              "url": "https://openai.com/careers/forward-deployed-engineer-munich-munich-germany/"
            },
            {
              "title": "GOV.UK · Measuring the success of your service",
              "url": "https://www.gov.uk/service-manual/measuring-success/measuring-the-success-of-your-service"
            }
          ]
        },
        {
          "id": "m8-l2",
          "title": {
            "en": "Decompose an unfamiliar problem out loud",
            "fa": "یک مشکل ناآشنا را با صدای بلند باز کن"
          },
          "minutes": 18,
          "objective": {
            "en": "Turn an ambiguous customer request into a testable delivery plan under time pressure.",
            "fa": "زیر فشار زمان، درخواست مبهم مشتری را به برنامه تحویل قابل آزمون تبدیل کن."
          },
          "sections": [
            {
              "title": {
                "en": "Clarify before naming tools",
                "fa": "قبل از ابزار، مسئله را روشن کن"
              },
              "body": {
                "en": "Practice with “Northstar wants AI to fix support.” Ask what is slow, who is affected, how the baseline was measured and what would count as improvement. Identify the sponsor, daily user, data owner and approver. State assumptions when information is missing and explain which answer would change your plan. This is a general interview practice format, not a claim about a particular company’s hiring process.",
                "fa": "با این درخواست تمرین کن: «نورث‌استار می‌خواهد AI پشتیبانی را درست کند.» بپرس کدام بخش کند است، چه کسی درگیر است، وضعیت فعلی چطور اندازه‌گیری شده و چه چیزی بهبود حساب می‌شود. حامی، کاربر روزانه، مالک داده و تأییدکننده را مشخص کن. وقتی اطلاعات کم است، فرض‌ها را بگو و توضیح بده کدام جواب برنامه‌ات را عوض می‌کند. این قالب عمومی تمرین مصاحبه است، نه ادعایی درباره فرایند استخدام یک شرکت خاص."
              }
            },
            {
              "title": {
                "en": "Move from a map to a thin slice",
                "fa": "از نقشه به یک بخش کوچک کامل برس"
              },
              "body": {
                "en": "Sketch the workflow and data boundaries. Choose one useful path that can run end to end: an eligible FAQ ticket becomes a cited draft, reviewed by an agent. Name dependencies, failure modes, permissions and the manual fallback. Estimate traffic from the given workload rather than designing for imaginary scale. Explain why this slice teaches you something important before committing to billing actions or autonomous replies.",
                "fa": "جریان کار و مرزهای داده را رسم کن. یک مسیر مفید از ابتدا تا انتها انتخاب کن: تیکت سؤال متداول واجد شرایط به پیش‌نویس مستند تبدیل شود و کارشناس آن را بررسی کند. وابستگی‌ها، حالت‌های شکست، مجوزها و مسیر دستی را بگو. ترافیک را از حجم داده‌شده برآورد کن، نه مقیاس خیالی. توضیح بده چرا این بخش قبل از تعهد به عملیات صورتحساب یا جواب خودکار، چیز مهمی به تو یاد می‌دهد."
              }
            },
            {
              "title": {
                "en": "Finish with a delivery argument",
                "fa": "با استدلال تحویل تمام کن"
              },
              "body": {
                "en": "Use the same 45-minute practice block as the interview room: five minutes clarifying the outcome, seven mapping workflow and data, ten choosing the first version, ten tracing the system and failure paths, eight defining evaluation and rollout, and five explaining the trade-offs. This is a suggested practice schedule, not a company interview format. Talk through trade-offs instead of narrating every keystroke. End with the proposed scope, success measures, biggest uncertainty, first experiment and next customer decision. Invite a challenge and revise the plan if new evidence changes the constraints.",
                "fa": "از همان تقسیم زمان ۴۵دقیقه‌ای اتاق مصاحبه استفاده کن: پنج دقیقه روشن کردن نتیجه، هفت دقیقه شناخت روند و داده، ده دقیقه انتخاب نسخه اول، ده دقیقه مسیر سیستم و خطاها، هشت دقیقه ارزیابی و انتشار، و پنج دقیقه توضیح بده‌بستان‌ها. این برنامه پیشنهادی تمرین است، نه قالب مصاحبه یک شرکت. درباره انتخاب‌ها حرف بزن، نه اینکه هر کلید زدن را روایت کنی. با دامنه پیشنهادی، معیار موفقیت، بزرگ‌ترین ابهام، آزمایش اول و تصمیم بعدی مشتری تمام کن. از طرف مقابل بخواه ایراد بگیرد و اگر شواهد جدید محدودیت‌ها را عوض کرد، برنامه را اصلاح کن."
              }
            }
          ],
          "example": {
            "title": {
              "en": "Northstar: one useful opening",
              "fa": "نورث‌استار: شروع مفید"
            },
            "body": {
              "en": "“Before choosing a model, I want to separate queue delay from handling time. Our baseline is a median of 18 business hours to first useful response and a median active handling time of 15 minutes. Which bottleneck creates the most harm, and which ticket types could we safely pilot with two agents?”",
              "fa": "«قبل از انتخاب مدل، می‌خواهم انتظار در صف را از زمان رسیدگی جدا کنم. میانهٔ زمان اولین پاسخ مفید فعلاً ۱۸ ساعت کاری و میانهٔ زمان رسیدگی فعال ۱۵ دقیقه است. کدام گلوگاه بیشتر آسیب می‌زند و کدام نوع تیکت را می‌توانیم با دو کارشناس پایلوت کنیم؟»"
            }
          },
          "takeaway": {
            "en": "Show how evidence changes your plan, not just how quickly you can name an architecture.",
            "fa": "نشان بده شواهد چطور برنامه‌ات را تغییر می‌دهند، نه فقط اینکه چقدر سریع می‌توانی معماری نام ببری."
          },
          "exercise": {
            "prompt": {
              "en": "An interviewer says, “We need an AI agent for all customer support.” What is the strongest first move?",
              "fa": "مصاحبه‌کننده می‌گوید: «برای همه پشتیبانی مشتری یک ایجنت AI لازم داریم.» قوی‌ترین قدم اول چیست؟"
            },
            "options": [
              {
                "text": {
                  "en": "Draw a multi-agent system with a vector database immediately.",
                  "fa": "فوراً سیستم چندایجنتی با پایگاه برداری رسم کن."
                },
                "correct": false,
                "feedback": {
                  "en": "You have selected complexity before establishing the problem, constraints or success measure.",
                  "fa": "قبل از روشن کردن مسئله، محدودیت‌ها و معیار موفقیت، پیچیدگی انتخاب کرده‌ای."
                }
              },
              {
                "text": {
                  "en": "Ask about the current workflow, failure cost, baseline and the outcome they want to improve.",
                  "fa": "درباره جریان فعلی، هزینه خطا، وضعیت پایه و نتیجه‌ای که باید بهتر شود بپرس."
                },
                "correct": true,
                "feedback": {
                  "en": "These answers establish the decision criteria and may reveal that a smaller workflow or non-AI change is enough.",
                  "fa": "این جواب‌ها معیار تصمیم را می‌سازند و شاید نشان بدهند جریان کوچک‌تر یا تغییر بدون AI کافی است."
                }
              },
              {
                "text": {
                  "en": "Promise a production deployment by Friday to show ownership.",
                  "fa": "برای نشان دادن مسئولیت‌پذیری، تحویل عملیاتی تا جمعه را قول بده."
                },
                "correct": false,
                "feedback": {
                  "en": "Ownership means surfacing uncertainty and managing delivery, not making unsupported commitments before discovery.",
                  "fa": "مسئولیت‌پذیری یعنی ابهام را روشن کنی و تحویل را مدیریت کنی، نه اینکه قبل از شناخت مسئله قول بی‌پشتوانه بدهی."
                }
              }
            ]
          },
          "practice": {
            "prompt": {
              "en": "Run the 45-minute Northstar exercise out loud. Write your opening five questions, the thin slice, three risks and a 60-second closing recommendation.",
              "fa": "تمرین ۴۵دقیقه‌ای نورث‌استار را با صدای بلند اجرا کن. پنج سؤال آغازین، بخش کوچک کامل، سه ریسک و پیشنهاد پایانی ۶۰ثانیه‌ای را بنویس."
            },
            "placeholder": {
              "en": "Five questions:\nAssumptions:\nFirst slice:\nRisks and mitigations:\nMeasurement:\n60-second recommendation:",
              "fa": "پنج سؤال:\nفرض‌ها:\nبخش اول:\nریسک‌ها و اقدام‌ها:\nسنجش:\nپیشنهاد ۶۰ثانیه‌ای:"
            },
            "checklist": [
              {
                "en": "I clarified the goal before selecting tools.",
                "fa": "قبل از انتخاب ابزار هدف را روشن کرده‌ام."
              },
              {
                "en": "The plan covers access, failure, measurement and ownership.",
                "fa": "برنامه دسترسی، شکست، سنجش و مسئولیت را پوشش می‌دهد."
              },
              {
                "en": "I can explain what new information would change my plan.",
                "fa": "می‌توانم بگویم چه اطلاعات تازه‌ای برنامه‌ام را عوض می‌کند."
              }
            ],
            "workedAnswer": {
              "en": "One possible decomposition for the fictional Northstar brief. It is a comparison reference, not the only good answer.\n\nOpening questions: (1) Who experiences the delay and what counts as a useful response? (2) In recent easy and difficult tickets, how much time is waiting versus active handling? (3) Which policy and account sources exist, who owns them and which access is approved? (4) Which errors matter most and who can approve a two-agent trial? (5) Who will operate the workflow and what must remain possible when it fails?\n\nFirst slice: eligible FAQ tickets only, approved current policies, cited draft, agent review and manual sending. Compare against improved policy search and answer templates; use generation only if it adds measured value beyond that baseline. Billing lookups and refunds remain outside this pilot.\n\nThree risks: wrong or stale policy—track versions and enforce current approved sources; missing permission—block the unavailable source and have its owner resolve access; a correct draft that adds review work—observe two agents using it and measure edits, rejection and total active handling.\n\nMeasurement: the 18-business-hour response and 15-minute handling figures are synthetic starting assumptions. Verify the eligible FAQ baseline, calendar, counts and comparison period. Keep the proposed six-hour and 10.5-minute targets separate. A confirmed access failure stops exposure; the normal ticket path remains available.\n\nPossible closing: 'I recommend testing a narrow FAQ workflow with two agents. We first confirm the problem, current sources and permissions, then compare simple search/templates with a cited draft. The agent remains responsible for sending. We measure first useful response and active handling separately, including review effort, and track failures and adoption. Maya owns the pilot decision; an operator must rehearse disable and recovery before exposure. Billing access is unresolved, so we are not promising billing improvement or refunds. If discovery shows the delay is mainly queue ownership rather than writing or lookup, I would change the first version to address that workflow instead.'\n\nStrong reasoning changes when new evidence arrives. Naming an elaborate stack without tracing one user task is not a substitute for this plan.",
              "fa": "یک روش ممکن برای شکستن مسئله ساختگی نورث‌استار. این مرجع مقایسه است، نه تنها جواب خوب.\n\nسؤال‌های آغازین: ۱) چه کسی تأخیر را تجربه می‌کند و چه چیزی پاسخ مفید حساب می‌شود؟ ۲) در تیکت ساده و سختِ تازه، چه مقدار زمان انتظار و چه مقدار رسیدگی فعال است؟ ۳) چه منابع سیاست و حسابی داریم، مسئولشان کیست و کدام دسترسی تأیید شده؟ ۴) کدام خطاها مهم‌ترند و چه کسی می‌تواند آزمایش دو کارشناس را تأیید کند؟ ۵) چه کسی روند را اداره می‌کند و هنگام خرابی چه کاری باید همچنان ممکن باشد؟\n\nنسخه اول: فقط تیکت‌های متداول واجد شرایط، سیاست‌های جاری و مجاز، پیش‌نویس مستند، بررسی کارشناس و ارسال دستی. آن را با جست‌وجوی بهتر سیاست و قالب پاسخ مقایسه کن؛ فقط اگر تولید متن نسبت به آن‌ها ارزش اندازه‌گیری‌شده دارد از آن استفاده کن. بازیابی صورتحساب و بازپرداخت خارج از این پایلوت می‌مانند.\n\nسه خطر: سیاست غلط یا قدیمی—نسخه‌ها ثبت و منبع فعلی تأییدشده اعمال شود؛ نبود مجوز—منبع غیرقابل دسترس مسدود بماند و مسئولش دسترسی را روشن کند؛ پیش‌نویس درست با کار بررسی بیشتر—کار دو کارشناس مشاهده و ویرایش، رد و کل رسیدگی فعال اندازه‌گیری شود.\n\nاندازه‌گیری: پاسخ در ۱۸ ساعت کاری و رسیدگی ۱۵ دقیقه‌ای، فرض‌های ساختگی شروع‌اند. وضعیت پایه FAQ واجد شرایط، تقویم، تعداد و دوره مقایسه را تأیید کن. هدف شش ساعت و ۱۰٫۵ دقیقه را جدا نگه دار. شکست دسترسی تأییدشده، نمایش را متوقف می‌کند و مسیر عادی تیکت فعال می‌ماند.\n\nجمع‌بندی پیشنهادی: «پیشنهاد می‌کنم یک روند محدود FAQ رو با دو کارشناس امتحان کنیم. اول مسئله، منابع جاری و دسترسی رو روشن می‌کنیم، بعد جست‌وجو و قالب ساده رو با پیش‌نویس مستند مقایسه می‌کنیم. ارسال همچنان با کارشناس می‌مونه. اولین پاسخ مفید و رسیدگی فعال رو جدا و با احتساب زمان بررسی اندازه می‌گیریم و خطا و استفاده رو هم دنبال می‌کنیم. تصمیم پایلوت با مایاست؛ قبل از نمایش، مسئول عملیات باید خاموش‌کردن و بازیابی رو تمرین کنه. دسترسی صورتحساب هنوز روشن نیست، پس قول بهبود صورتحساب یا بازپرداخت نمی‌دیم. اگر کشف مسئله نشون بده تأخیر بیشتر از مسئولیت صف میاد تا نوشتن و جست‌وجو، نسخه اول رو برای همون روند عوض می‌کنم.»\n\nاستدلال قوی با مدرک تازه تغییر می‌کند. نام‌بردن از ابزارهای پیچیده بدون دنبال‌کردن یک کار کاربر، جای این برنامه را نمی‌گیرد."
            }
          },
          "sources": [
            {
              "title": "Google SRE · Non-abstract large system design",
              "url": "https://sre.google/workbook/non-abstract-design/"
            },
            {
              "title": "OpenAI · Forward Deployed Engineer role",
              "url": "https://openai.com/careers/forward-deployed-engineer-munich-munich-germany/"
            }
          ]
        },
        {
          "id": "m8-l4",
          "title": {
            "en": "Review a whole system before you build",
            "fa": "قبل از ساخت، کل سیستم را مرور کن"
          },
          "minutes": 24,
          "objective": {
            "en": "Turn an operations workflow into clear interfaces, state ownership and recovery decisions. Defend the simplest design that meets the agreed need.",
            "fa": "یک روند عملیاتی را به رابط‌های روشن، مسئولیت مشخص داده و تصمیم‌های بازیابی تبدیل کن. از ساده‌ترین طراحی که نیاز توافق‌شده را پوشش می‌دهد دفاع کن."
          },
          "sections": [
            {
              "title": {
                "en": "Start at the dispatcher's desk",
                "fa": "از کار مسئول پیگیری مرسوله شروع کن"
              },
              "body": {
                "en": "Use the fictional logistics case: 10,000 parcels a week, with 200 lacking a scan for 48 hours. This is a missing-scan count, not proof of 200 lost parcels. A dispatcher needs to inspect the latest evidence, assign follow-up and record a resolution. Write that sequence before choosing infrastructure. Ask when the list must be ready, how old its sources may be and what the dispatcher does when information is missing. A scheduled import and database view may solve the problem. A model is unnecessary for normalizing identifiers, comparing timestamps or showing a review queue.",
                "fa": "پرونده ساختگی لجستیک را در نظر بگیر: هفته‌ای ۱۰ هزار مرسوله داریم و برای ۲۰۰ مورد، ۴۸ ساعت است اسکن جدیدی ثبت نشده. این تعدادِ اسکن ثبت‌نشده است، نه اثبات گم‌شدن ۲۰۰ مرسوله. مسئول پیگیری باید آخرین مدرک را ببیند، پیگیری را به کسی بسپارد و نتیجه را ثبت کند. پیش از انتخاب زیرساخت، همین مراحل را بنویس. بپرس فهرست چه ساعتی باید آماده باشد، داده‌ها حداکثر چقدر می‌توانند قدیمی باشند و وقتی اطلاعات نیست، مسئول چه می‌کند. شاید یک واردسازی زمان‌بندی‌شده و نمای پایگاه داده کافی باشد. یکسان‌سازی شناسه، مقایسه زمان‌ها و نمایش صف بررسی به مدل نیاز ندارد."
              }
            },
            {
              "title": {
                "en": "Trace records and decisions separately",
                "fa": "مسیر رکوردها و تصمیم‌ها را جدا دنبال کن"
              },
              "body": {
                "en": "Trace one record from carrier CSV through validation, identifier mapping and an audit record into the current parcel view. Keep the original source reference, source time and ingestion time. Quarantine an identifier you cannot map; do not guess the parcel. Separately store the dispatcher's assignment and resolution. A late carrier update must not erase a person's investigation notes. The application server checks the signed-in user's allowed depot before reading or changing cases. For the first version, one relational database can hold imports, records and follow-up cases. State which component owns each update; drawing boxes without ownership leaves the hard design work unfinished.",
                "fa": "یک رکورد را از فایل CSV شرکت حمل، اعتبارسنجی، نگاشت شناسه و ثبت سابقه تا نمای فعلی مرسوله دنبال کن. ارجاع به منبع اصلی، زمان منبع و زمان ورود داده را نگه دار. شناسه‌ای را که نمی‌توانی نگاشت کنی برای بررسی کنار بگذار؛ حدس نزن متعلق به کدام مرسوله است. مسئول پیگیری و نتیجه بررسی را جدا ذخیره کن. به‌روزرسانی دیرهنگام شرکت حمل نباید یادداشت‌های بررسی یک نفر را پاک کند. سرور برنامه پیش از خواندن یا تغییر پرونده، دسترسی کاربر واردشده به انبار مربوط را بررسی می‌کند. در نسخه اول، یک پایگاه داده رابطه‌ای می‌تواند واردسازی‌ها، رکوردها و پرونده‌های پیگیری را نگه دارد. مشخص کن هر تغییر مسئولیت کدام جزء است؛ کشیدن چند کادر بدون تعیین مسئولیت، کار اصلی طراحی را ناتمام می‌گذارد."
              }
            },
            {
              "title": {
                "en": "Make acceptance different from completion",
                "fa": "پذیرش درخواست را از پایان کار جدا کن"
              },
              "body": {
                "en": "Reading a prepared exception list can be synchronous. Importing a large file should not hold the user's request open while every record is processed. Validate the request, persist its job and return an accepted response with a job ID and status URL. Show queued, running, succeeded or failed, plus accepted and rejected record counts. A successful import may still contain quarantined rows; make that visible. Keep the import receipt and pending work in one database transaction. A worker claims durable work, records progress and can resume safely. If you later introduce a separate broker, address the database-to-broker handoff explicitly, for example with an outbox and idempotent consumption. Background processing does not remove failure.",
                "fa": "خواندن فهرست آماده موارد نیازمند پیگیری می‌تواند هم‌زمان با درخواست انجام شود. اما هنگام وارد کردن فایل بزرگ، درخواست کاربر نباید تا پردازش تک‌تک رکوردها باز بماند. درخواست را اعتبارسنجی کن، کار را به‌صورت ماندگار ثبت کن و پاسخ پذیرش را با شناسه کار و نشانی وضعیت برگردان. وضعیت‌های در صف، در حال اجرا، موفق و ناموفق را همراه تعداد رکوردهای پذیرفته و ردشده نشان بده. واردسازی موفق هم ممکن است رکوردهای کنارگذاشته‌شده برای بررسی داشته باشد؛ این را پنهان نکن. رسید واردسازی و کار در انتظار را در یک تراکنش پایگاه داده ثبت کن. پردازشگر پس‌زمینه کار ثبت‌شده را برمی‌دارد، پیشرفت را ثبت می‌کند و باید بتواند ادامه کار را بدون اثر تکراری انجام دهد. اگر بعداً صف پیام جدا اضافه کردی، تحویل کار از پایگاه داده به صف را صریح طراحی کن؛ مثلاً با outbox و مصرف‌کننده‌ای که تکرار پیام اثر دوباره ایجاد نکند. پردازش پس‌زمینه خطا را حذف نمی‌کند."
              },
              "table": {
                "headers": {
                  "en": [
                    "Interface",
                    "Contract to review"
                  ],
                  "fa": [
                    "رابط",
                    "قراردادی که باید بررسی شود"
                  ]
                },
                "rows": {
                  "en": [
                    [
                      "POST /imports",
                      "Authenticated source and depot; stable import ID; durable 202 receipt and status URL. Repeating the same ID with different content is a conflict."
                    ],
                    [
                      "GET /imports/{id}",
                      "Authorized job status, counts, last progress and readable failure reason; accepted does not mean completed."
                    ],
                    [
                      "GET /exceptions",
                      "Authorized depot, source timestamps, pagination and explicit stale-data state."
                    ],
                    [
                      "PATCH /cases/{id}",
                      "Permitted assignment or resolution, expected case version and conflict response; audit who changed what."
                    ]
                  ],
                  "fa": [
                    [
                      "POST /imports",
                      "منبع و انبار مجاز؛ شناسه ثابت واردسازی؛ رسید 202 پس از ثبت ماندگار و نشانی وضعیت. تکرار یک شناسه با محتوای متفاوت، تعارض است."
                    ],
                    [
                      "GET /imports/{id}",
                      "وضعیت کار برای کاربر مجاز، تعدادها، آخرین پیشرفت و دلیل روشن خطا؛ پذیرش به معنی پایان کار نیست."
                    ],
                    [
                      "GET /exceptions",
                      "انبار مجاز، زمان منابع، صفحه‌بندی و نمایش روشن داده قدیمی."
                    ],
                    [
                      "PATCH /cases/{id}",
                      "تعیین مسئول یا ثبت نتیجه مجاز، نسخه مورد انتظار پرونده و پاسخ تعارض؛ ثبت اینکه چه کسی چه چیزی را تغییر داده."
                    ]
                  ]
                }
              }
            },
            {
              "title": {
                "en": "Review capacity, freshness and the alternative",
                "fa": "ظرفیت، تازگی و راه جایگزین را بررسی کن"
              },
              "body": {
                "en": "Weekly volume hides bursts. Suppose a synthetic 6,000-row file arrives at once and an isolated test processes 50 rows per second. Processing alone takes roughly 120 seconds; queue wait, file reading and retries add time. That is a planning estimate, not a production throughput guarantee. Measure job age separately from screen latency. A daily carrier export cannot support a promise of fifteen-minute source freshness. Show when each source last succeeded and keep the last known list visibly stale during an outage. Compare a spreadsheet, scheduled database import and streaming design against the same deadline, ownership and recovery needs. Choose extra components only when a specific requirement earns their operating cost.",
                "fa": "حجم هفتگی، ورود ناگهانی داده را نشان نمی‌دهد. فرض کن در این تمرین یک فایل ۶ هزار ردیفی یک‌باره می‌رسد و آزمون جداگانه‌ای ۵۰ ردیف در ثانیه پردازش می‌کند. خود پردازش حدود ۱۲۰ ثانیه طول می‌کشد؛ انتظار در صف، خواندن فایل و تکرار تلاش‌ها زمان بیشتری می‌خواهند. این تخمین برنامه‌ریزی است، نه تضمین توان عملیاتی در محیط واقعی. عمر کار در صف را جدا از زمان باز شدن صفحه اندازه بگیر. خروجی روزانه شرکت حمل نمی‌تواند وعده داده با حداکثر ۱۵ دقیقه تأخیر را پشتیبانی کند. زمان آخرین دریافت موفق هر منبع را نشان بده و هنگام قطعی، قدیمی‌بودن آخرین فهرست را واضح مشخص کن. فایل مشترک، واردسازی زمان‌بندی‌شده به پایگاه داده و طراحی جریانی را با یک موعد، مسئولیت‌ها و نیازهای بازیابی یکسان مقایسه کن. فقط وقتی جزء تازه اضافه کن که نیاز مشخصی هزینه اداره‌اش را توجیه کند."
              }
            }
          ],
          "example": {
            "title": {
              "en": "A review that changes the design",
              "fa": "بازبینی‌ای که طراحی را تغییر می‌دهد"
            },
            "body": {
              "en": "The dispatcher reviews exceptions once each morning; the carrier exports at 06:00. Start with a scheduled import and a review screen, not continuous ingestion. During review, replay the same file, supply an unmapped ID and stop the worker after acceptance. The expected results are no duplicate cases, a visible rejected row, and a pending job that resumes without losing work. Now change the requirement: multiple dispatchers assign cases simultaneously. Add a version check to case updates and an explicit conflict response. The extra mechanism follows a real coordination need.",
              "fa": "مسئول پیگیری هر روز صبح موارد را مرور می‌کند و شرکت حمل ساعت ۰۶:۰۰ خروجی می‌دهد. با واردسازی زمان‌بندی‌شده و صفحه بررسی شروع کن؛ ورود پیوسته داده لازم نیست. هنگام بازبینی، همان فایل را دوباره وارد کن، شناسه بدون نگاشت بده و پردازشگر را بعد از پذیرش کار متوقف کن. انتظار داریم پرونده تکراری ساخته نشود، ردیف ردشده دیده شود و کار در انتظار بدون از دست رفتن داده ادامه پیدا کند. حالا نیاز را عوض کن: چند نفر هم‌زمان مسئول پرونده‌ها را تعیین می‌کنند. برای تغییر پرونده، بررسی نسخه و پاسخ روشنِ تعارض اضافه کن. این سازوکار تازه پاسخ به یک نیاز واقعی هماهنگی است."
            }
          },
          "takeaway": {
            "en": "A defensible design explains who acts, which state changes, what can fail and why a simpler option does or does not meet the need.",
            "fa": "طراحی قابل دفاع روشن می‌کند چه کسی کاری انجام می‌دهد، چه داده‌ای تغییر می‌کند، چه چیزی ممکن است خراب شود و راه ساده‌تر چرا نیاز را پوشش می‌دهد یا نمی‌دهد."
          },
          "exercise": {
            "prompt": {
              "en": "A CSV import takes about two minutes, users need to leave the page, and the worker may restart. Which contract best meets all three conditions?",
              "fa": "واردسازی CSV حدود دو دقیقه طول می‌کشد، کاربر باید بتواند صفحه را ببندد و ممکن است پردازشگر دوباره راه‌اندازی شود. کدام قرارداد هر سه شرط را بهتر پوشش می‌دهد؟"
            },
            "options": [
              {
                "text": {
                  "en": "Keep one request open and extend its timeout. Store progress only in the worker's memory.",
                  "fa": "یک درخواست را باز نگه دار و مهلتش را بیشتر کن. پیشرفت را فقط در حافظه پردازشگر نگه دار."
                },
                "correct": false,
                "feedback": {
                  "en": "A longer timeout can suit short, bounded work, but it does not preserve progress across worker restarts or let this user reliably leave and resume monitoring.",
                  "fa": "مهلت بیشتر برای کار کوتاه و محدود ممکن است مناسب باشد، اما پیشرفت را بعد از راه‌اندازی دوباره نگه نمی‌دارد و اجازه نمی‌دهد این کاربر با اطمینان صفحه را ببندد و بعداً وضعیت را دنبال کند."
                }
              },
              {
                "text": {
                  "en": "Persist an import job before acknowledging it, expose durable status and make resumed record processing safe to repeat.",
                  "fa": "پیش از تأیید پذیرش، کار واردسازی را ثبت ماندگار کن، وضعیت ماندگار نشان بده و ادامه پردازش رکوردها را در برابر تکرار امن کن."
                },
                "correct": true,
                "feedback": {
                  "en": "This separates acceptance from completion and makes recovery observable. You still need a clear job-claim, retry and quarantine policy; a 202 response alone supplies none of those guarantees.",
                  "fa": "این روش پذیرش را از پایان جدا می‌کند و بازیابی را قابل مشاهده نگه می‌دارد. هنوز باید سیاست روشنِ برداشتن کار، تلاش مجدد و کنارگذاشتن رکورد مشکل‌دار داشته باشی؛ پاسخ 202 به‌تنهایی هیچ‌کدام را تضمین نمی‌کند."
                }
              },
              {
                "text": {
                  "en": "Run the import in a background process and send a notification when it ends, without storing a job record.",
                  "fa": "واردسازی را در پردازش پس‌زمینه اجرا کن و هنگام پایان اعلان بده، بدون ذخیره رکورد کار."
                },
                "correct": false,
                "feedback": {
                  "en": "A notification can improve the experience, but without a durable job you cannot distinguish waiting, failed and lost work after a restart. Add notification to a recoverable workflow, not in place of it.",
                  "fa": "اعلان می‌تواند تجربه کاربر را بهتر کند، اما بدون رکورد ماندگار بعد از راه‌اندازی دوباره نمی‌دانی کار در انتظار است، شکست خورده یا از دست رفته. اعلان را به روند قابل بازیابی اضافه کن، نه به‌جای آن."
                }
              }
            ]
          },
          "practice": {
            "prompt": {
              "en": "Write a one-page design review for the logistics exception workbench. Include the user action, source and case-state ownership, four interface contracts, three failure walkthroughs, a capacity/freshness estimate and the alternative you would start with. Mark assumptions and name evidence that would change your choice.",
              "fa": "برای میز کار پیگیری لجستیک یک بازبینی طراحی یک‌صفحه‌ای بنویس. کار کاربر، مسئولیت داده منبع و وضعیت پرونده، چهار قرارداد رابط، بررسی سه خطا، تخمین ظرفیت و تازگی و گزینه‌ای را که با آن شروع می‌کنی اضافه کن. فرض‌ها و شواهدی را که انتخابت را عوض می‌کنند مشخص کن."
            },
            "placeholder": {
              "en": "User action and deadline:\nKnown facts / assumptions:\nState owners and data path:\nInterfaces:\nDuplicate / missing ID / worker restart:\nCapacity and source freshness:\nSimpler alternative and decision:\nEvidence that would change the design:",
              "fa": "کار کاربر و موعد:\nواقعیت‌های معلوم / فرض‌ها:\nمسئول داده‌ها و مسیر داده:\nرابط‌ها:\nتکرار / شناسه گمشده / راه‌اندازی دوباره پردازشگر:\nظرفیت و تازگی منبع:\nراه ساده‌تر و تصمیم:\nشواهدی که طراحی را تغییر می‌دهد:"
            },
            "checklist": [
              {
                "en": "I can trace one record and one human decision without confusing their owners.",
                "fa": "می‌توانم مسیر یک رکورد و یک تصمیم انسانی را بدون قاطی‌کردن مسئولیت آن‌ها دنبال کنم."
              },
              {
                "en": "Acceptance, completion, partial rejection and recovery are visible to the user or operator.",
                "fa": "پذیرش، پایان، رد بخشی از رکوردها و بازیابی برای کاربر یا مسئول عملیات قابل مشاهده‌اند."
              },
              {
                "en": "The chosen design fits source freshness and peak load assumptions; I named a simpler alternative.",
                "fa": "طراحی انتخابی با فرض‌های تازگی منبع و اوج بار سازگار است و راه ساده‌تری را هم نام برده‌ام."
              }
            ],
            "workedAnswer": {
              "en": "One possible synthetic design, not a required technology stack.\n\nWorkflow: one dispatcher reviews the morning exception list, inspects source evidence, assigns a follow-up and records its outcome. Missing scans remain 'needs investigation', never automatically 'lost'.\n\nState: the importer owns source receipts, normalized scans and source timestamps. The application owns case assignment and resolution, with an audit trail. A later source update can flag new evidence but must not overwrite investigation notes. The server enforces the dispatcher's allowed depot.\n\nBuild: start with a scheduled CSV import, one relational database, a recoverable worker and a small review screen. POST /imports commits a stable import ID and queued job before returning 202. GET /imports/{id} exposes status and accepted/rejected counts. GET /exceptions exposes freshness. PATCH /cases/{id} checks authorization and expected version.\n\nFailure review: replaying identical input creates no duplicate cases; an unmapped parcel ID is quarantined with its source row; a worker restart resumes durable work without applying a record twice. During source outage, show the last successful import time and use the existing manual investigation process.\n\nCapacity: 6,000 / 50 = 120 seconds of isolated processing, before other delays. Measure a complete import before promising the morning deadline. The daily source limits freshness. A spreadsheet may be enough for a short one-person trial; shared assignments and audit needs justify the small application. Requesting frequent source updates or observing a large import backlog would reopen the design.\n\nCompare your reasoning and failure evidence, not the component names. These are design proposals; claim recovery works only after running the checks.",
              "fa": "یک طراحی ساختگیِ قابل قبول؛ استفاده از این ابزارهای خاص الزامی نیست.\n\nروند: یک مسئول، فهرست صبح را بررسی می‌کند، مدرک منبع را می‌بیند، پیگیری را به کسی می‌سپارد و نتیجه را ثبت می‌کند. مرسوله بدون اسکن همچنان «نیازمند بررسی» است و خودکار «گمشده» نمی‌شود.\n\nداده: واردکننده مسئول رسید منبع، اسکن‌های یکسان‌سازی‌شده و زمان‌های منبع است. برنامه مسئول تعیین پیگیر و ثبت نتیجه پرونده با سابقه تغییرات است. به‌روزرسانی منبع می‌تواند مدرک تازه را علامت بزند، اما نباید یادداشت بررسی را پاک کند. سرور دسترسی مسئول به انبار مجاز را اعمال می‌کند.\n\nساخت: با واردسازی زمان‌بندی‌شده CSV، یک پایگاه داده رابطه‌ای، پردازشگر قابل بازیابی و صفحه بررسی کوچک شروع می‌کنیم. POST /imports شناسه ثابت و کار در صف را پیش از پاسخ 202 ثبت می‌کند. GET /imports/{id} وضعیت و تعداد پذیرفته و ردشده را نشان می‌دهد. GET /exceptions تازگی را نشان می‌دهد. PATCH /cases/{id} مجوز و نسخه مورد انتظار را بررسی می‌کند.\n\nبررسی خطا: ورود دوباره محتوای یکسان پرونده تکراری نمی‌سازد؛ شناسه بدون نگاشت همراه ردیف منبع برای بررسی کنار گذاشته می‌شود؛ راه‌اندازی دوباره پردازشگر، کار ماندگار را بدون اعمال دوباره رکورد ادامه می‌دهد. هنگام قطعی منبع، زمان آخرین دریافت موفق را نشان می‌دهیم و روند دستی قبلی ادامه دارد.\n\nظرفیت: ۶۰۰۰ تقسیم بر ۵۰ برابر ۱۲۰ ثانیه پردازش جداگانه است، پیش از تأخیرهای دیگر. قبل از قول موعد صبح، یک واردسازی کامل را اندازه می‌گیریم. منبع روزانه سقف تازگی را تعیین می‌کند. شاید برای آزمایش کوتاه تک‌نفره، فایل مشترک کافی باشد؛ تعیین مسئول بین چند نفر و نیاز به سابقه تغییر، برنامه کوچک را توجیه می‌کند. نیاز به دریافت پرتکرارتر یا مشاهده صف بزرگ واردسازی، دلیل بازبینی طراحی است.\n\nاستدلال و شواهد خطا را مقایسه کن، نه اسم اجزا را. این‌ها پیشنهاد طراحی‌اند؛ فقط بعد از اجرای بررسی‌ها بگو بازیابی کار می‌کند."
            }
          },
          "sources": [
            {
              "title": "Microsoft Azure Architecture Center · Asynchronous Request-Reply pattern",
              "url": "https://learn.microsoft.com/en-us/azure/architecture/patterns/asynchronous-request-reply"
            },
            {
              "title": "PostgreSQL · Transactions",
              "url": "https://www.postgresql.org/docs/current/tutorial-transactions.html"
            },
            {
              "title": "AWS Prescriptive Guidance · Transactional outbox pattern",
              "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html"
            }
          ]
        },
        {
          "id": "m8-l3",
          "title": {
            "en": "Capstone: deliver one complete engagement",
            "fa": "پروژه پایانی: یک همکاری کامل را تحویل بده"
          },
          "minutes": 20,
          "objective": {
            "en": "Assemble the artifacts and evidence for a small, accountable FDE deployment.",
            "fa": "مدارک و شواهد یک استقرار کوچک FDE با مسئولیت روشن را آماده کن."
          },
          "sections": [
            {
              "title": {
                "en": "Keep one continuous problem",
                "fa": "یک مشکل پیوسته را دنبال کن"
              },
              "body": {
                "en": "Your capstone is a Northstar support-drafting deployment, or the same process applied to an authorized real user. Start with the one-page scope: eligible FAQ tickets, human approval, source boundaries, baseline and proposed targets. Keep the 18-to-six-business-hour response goal separate from the 15-to-10.5-minute handling-time goal. Both are exercise targets until a real measurement supports a result. Automatic refunds are outside this first scope. Establish a comparable eligible-FAQ baseline before interpreting either target: use the same business calendar, clock definitions, ticket mix and observation window, with counts. Do not compare the selected FAQ pilot directly with an unmatched whole-queue median.",
                "fa": "پروژه پایانی، استقرار پیش‌نویس پشتیبانی نورث‌استار است، یا اجرای همین فرایند برای کاربر واقعی با اجازه. از دامنه یک‌صفحه‌ای شروع کن: تیکت‌های متداول واجد شرایط، تأیید انسان، مرز منابع، وضعیت پایه و هدف‌های پیشنهادی. هدف کاهش اولین پاسخ از ۱۸ به شش ساعت کاری را از کاهش زمان رسیدگی از ۱۵ به ۱۰٫۵ دقیقه جدا نگه دار. هر دو تا اندازه‌گیری واقعی، هدف تمرین‌اند. بازپرداخت خودکار خارج از دامنه اول است. پیش از تفسیر هر هدف، خط مبنای قابل مقایسه برای سؤال‌های متداول واجد شرایط بساز: تقویم کاری، تعریف زمان، ترکیب تیکت‌ها و بازه مشاهده یکسان باشد و تعدادها معلوم باشند. پایلوت انتخاب‌شده سؤال‌های متداول را مستقیم با میانه نامتناسب کل صف مقایسه نکن."
              }
            },
            {
              "title": {
                "en": "Build a coherent evidence pack",
                "fa": "یک مجموعه شواهد هماهنگ بساز"
              },
              "body": {
                "en": "Deliver a runnable service, source map and data-quality checks; an evaluation with slice results and failures; and a deployment plan with logging, spending limits, rollback and an owner. Add a five-minute demo and a runbook another person can follow. Choose familiar tools: your Go or Python backend, a simple TypeScript interface and a deployment target you can operate. The learning goal is complete delivery, not introducing every fashionable component.",
                "fa": "یک سرویس قابل اجرا، نقشه منابع و بررسی کیفیت داده تحویل بده؛ ارزیابی با نتایج دسته‌ها و خطاها؛ و برنامه انتشار با لاگ، سقف هزینه، برگشت و مسئول. دموی پنج‌دقیقه‌ای و راهنمایی اضافه کن که نفر دیگر بتواند اجرا کند. ابزار آشنا انتخاب کن: بک‌اند Go یا Python، رابط ساده TypeScript و محیطی که اداره‌اش را بلدی. هدف یادگیری، تحویل کامل است، نه اضافه کردن همه ابزارهای مد روز."
              }
            },
            {
              "title": {
                "en": "Separate learning completion from deployment proof",
                "fa": "پایان آموزش را از شاهد استقرار جدا کن"
              },
              "body": {
                "en": "Use the course to rehearse choices and draft artifacts. A browser simulation does not deploy your backend, verify real permissions or collect customer feedback. To claim real deployment evidence, run the service, test recovery, observe an authorized user and record the measured outcome honestly. If you remain in simulation, publish that limitation with the evidence pack. Review the weakest part and plan one focused next iteration.",
                "fa": "از دوره برای تمرین تصمیم‌ها و تهیه مدارک استفاده کن. شبیه‌سازی مرورگر، بک‌اند تو را منتشر نمی‌کند، دسترسی واقعی را بررسی نمی‌کند و بازخورد مشتری جمع نمی‌کند. برای ادعای شاهد استقرار واقعی، سرویس را اجرا کن، بازیابی را امتحان کن، کاربر مجاز را ببین و نتیجه اندازه‌گیری‌شده را صادقانه ثبت کن. اگر پروژه هنوز شبیه‌سازی است، این محدودیت را همراه شواهد بنویس. ضعیف‌ترین بخش را پیدا کن و یک تکرار بعدی متمرکز برنامه‌ریزی کن."
              }
            }
          ],
          "example": {
            "title": {
              "en": "Northstar: the final review",
              "fa": "نورث‌استار: بررسی نهایی"
            },
            "body": {
              "en": "Ask a reviewer to select an unfamiliar ticket, inspect the cited evidence, reject a draft, disable suggestions and find a failed evaluation case. If the reviewer can only watch your prepared success path, you have a demo. If they can inspect limits and operate the fallback, you have stronger delivery evidence.",
              "fa": "از بازبین بخواه تیکت ناآشنایی انتخاب کند، منبع پاسخ را ببیند، پیش‌نویس را رد کند، پیشنهادها را خاموش کند و یک آزمون شکست‌خورده را پیدا کند. اگر فقط مسیر موفق از قبل آماده‌شده تو را می‌بیند، دمو داری. اگر می‌تواند محدودیت‌ها را بررسی کند و مسیر جایگزین را اجرا کند، شواهد قوی‌تری از تحویل داری."
            }
          },
          "takeaway": {
            "en": "Finish one engagement with evidence, an owner and an honest account of what remains.",
            "fa": "یک همکاری را با شواهد، مسئول و توضیح صادقانه کارهای باقی‌مانده تمام کن."
          },
          "exercise": {
            "prompt": {
              "en": "You have completed every lesson and simulation. Which statement is accurate?",
              "fa": "همه درس‌ها و شبیه‌سازی‌ها را تمام کرده‌ای. کدام جمله دقیق است؟"
            },
            "options": [
              {
                "text": {
                  "en": "My synthetic target metrics can now be listed as achieved business results.",
                  "fa": "حالا می‌توانم هدف‌های ساختگی را نتیجه کسب‌وکار به‌دست‌آمده بنویسم."
                },
                "correct": false,
                "feedback": {
                  "en": "Targets and examples never become observed outcomes through course completion. Measure first and label the setting.",
                  "fa": "هدف و مثال با تمام کردن دوره به نتیجه مشاهده‌شده تبدیل نمی‌شوند. اول اندازه بگیر و محیط را مشخص کن."
                }
              },
              {
                "text": {
                  "en": "I have automatically gained real production FDE experience.",
                  "fa": "خودکار تجربه واقعی FDE در محیط عملیاتی به دست آورده‌ام."
                },
                "correct": false,
                "feedback": {
                  "en": "Course work develops judgment but cannot establish a real customer deployment, adoption or operational handover.",
                  "fa": "کار دوره قضاوت را تقویت می‌کند، ولی استقرار مشتری واقعی، استفاده یا تحویل عملیاتی را ثابت نمی‌کند."
                }
              },
              {
                "text": {
                  "en": "I have practiced the delivery decisions and can use my artifacts to build and validate a real or clearly labeled simulated engagement.",
                  "fa": "تصمیم‌های تحویل را تمرین کرده‌ام و می‌توانم با مدارکم یک همکاری واقعی یا شبیه‌سازی با برچسب روشن بسازم و اعتبارسنجی کنم."
                },
                "correct": true,
                "feedback": {
                  "en": "This recognizes the learning while keeping deployment evidence separate. Your next step is running and reviewing the actual capstone.",
                  "fa": "یادگیری را به رسمیت می‌شناسد و شاهد استقرار را جدا نگه می‌دارد. قدم بعدی اجرای پروژه پایانی و بازبینی آن است."
                }
              }
            ]
          },
          "practice": {
            "prompt": {
              "en": "Write your capstone acceptance plan. Link or describe six artifacts: scope, runnable build, data map, evaluation report, rollout/runbook, and demo/case study. State whether this is simulated or real.",
              "fa": "برنامه پذیرش پروژه پایانی را بنویس. شش مدرک را لینک بده یا توصیف کن: دامنه، نسخه قابل اجرا، نقشه داده، گزارش ارزیابی، انتشار و راهنما، و دمو و مطالعه موردی. واقعی یا شبیه‌سازی بودن را مشخص کن."
            },
            "placeholder": {
              "en": "Setting: simulated / authorized real user\nScope:\nRunnable build:\nData map:\nEvaluation and failures:\nRollout, fallback and owner:\nDemo and case study:\nEvidence still missing:",
              "fa": "محیط: شبیه‌سازی / کاربر واقعی مجاز\nدامنه:\nنسخه قابل اجرا:\nنقشه داده:\nارزیابی و خطاها:\nانتشار، جایگزین و مسئول:\nدمو و مطالعه موردی:\nشواهد باقی‌مانده:"
            },
            "checklist": [
              {
                "en": "All six artifacts describe the same workflow and scope.",
                "fa": "هر شش مدرک درباره یک جریان و دامنه یکسان‌اند."
              },
              {
                "en": "A reviewer can inspect failures and exercise the fallback.",
                "fa": "بازبین می‌تواند خطاها را ببیند و مسیر جایگزین را اجرا کند."
              },
              {
                "en": "Measured outcomes, targets and synthetic assumptions are clearly separated.",
                "fa": "نتایج اندازه‌گیری‌شده، هدف‌ها و فرض‌های ساختگی از هم جدا هستند."
              }
            ]
          },
          "sources": [
            {
              "title": "Google SRE · Engagement model",
              "url": "https://sre.google/workbook/engagement-model/"
            },
            {
              "title": "OpenAI · Forward Deployed Engineer role",
              "url": "https://openai.com/careers/forward-deployed-engineer-munich-munich-germany/"
            }
          ]
        }
      ]
    }
  ]
};
