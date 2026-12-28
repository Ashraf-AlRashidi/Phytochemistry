/* ==========================================================================
   منصة البشمهندس أشروووف - مادة Phytochemistry (PPC 303)
   قاعدة البيانات الرئيسية: الإعدادات، الشرح الكامل، أطلس الـ 45 Structure، والبصمجة
   ========================================================================== */

const COURSE_DATA = {
  config: {
    siteTitle: "مراجعة الفاينال",
    subjectName: "Phytochemistry (PPC 303)",
    university: "جامعة العلمين الدولية (AIU) - كلية الصيدلة",
    professors: "أ.د. هالة حمودة | د. هند داوود",
    developerName: "البشمهندس أشروووف",
    duaText: "أسألكم دعوة حلوة من القلب",
    notifications: {
      enabled: true,
      notifyOncePerSession: true,
      ntfyTopic: "ashraf_climate_midterm_2026",
      emailWeb3FormsKey: "",
      emailFormSubmitAddress: "",
      telegramBotToken: "",
      telegramChatId: "",
      customWebhookUrl: ""
    }
  },

  meta: {
    pdfs: [
      { title: "Volatile Oils - Lec 1 (Intro & Extraction)", file: "Lec 1 V.O (Intro) Phytochemistry AIU.pdf" },
      { title: "Volatile Oils - Lec 2 (Hydrocarbons & Alcohols)", file: "Lec 2 V.O (HC, alc) Phytochemistry AIU.pdf" },
      { title: "Volatile Oils - Lec 3 (Esters to Peroxides)", file: "Lec 3  V.O (Ester, ald, Keto, Phen, ...) Phytochemistry AIU.pdf" },
      { title: "Alkaloids - Revision Dashboard (Dr. Hend)", file: "Alkaloids_Revision_Dashboard.pdf" },
      { title: "Alkaloids - Compiled Slides Collection", file: "Alkaloids Slides Collection (3).pdf" },
      { title: "Final Structures (45 Compounds - Dr. Hend & Dr. Hala)", file: "Final Structures Dr Hend and Dr Hala (1).pdf" },
      { title: "High-Yield Summary Tables (Carbs & Alkaloids)", file: "Pharmacognosy_High-Yield_Summary_Tables.pdf" }
    ]
  },

  /* ========================================================================
     1. وحدات الشرح والتلخيص الكامل (6 وحدات شاملة مرتبة)
     ======================================================================== */
  units: [
    {
      id: "vo1",
      code: "V.O. 1",
      group: "vo",
      doctor: "أ.د. هالة حمودة",
      title: "الزيوت الطيارة - المحاضرة 1: المقدمة، الاستخدامات، الاستخلاص، والخواص",
      subtitle: "Definition, Occurrence, External/Internal Uses, Side Effects, 5 Preparation Methods, Physical Constants & Biosynthesis",
      blocks: [
        {
          heading: "1. التعريف، أماكن التواجد، وأشكال الزيوت الطيارة في النبات",
          bullets: [
            "<strong>التعريف (Definition):</strong> الزيوت الطيارة (<span class='en'>Volatile / Essential / Ethereal Oils</span>) تُستخلص من النباتات بالتقطير بالبخار (<span class='en'>Steam distillation</span>) أو بطرق أخرى غير التقطير المباشر.",
            "<strong>الاستثناء الحيواني (مهم في الامتحان):</strong> كل الزيوت الطيارة من أصل نباتي ما عدا اثنين من أصل حيواني: <strong>زيت المسك (<span class='en'>Oil of Musk</span>)</strong> من ذكر الغزال (<span class='en'>Male deer</span>)، و<strong>العنبر (<span class='en'>Ambergris / Anber</span>)</strong> من حوت العنبر (<span class='en'>Sperm Whale</span>).",
            "<strong>أماكن التواجد في أنسجة النبات (<span class='en'>Occurrence</span>):</strong> في كل أنسجة النبات مثل الصنوبر (<span class='en'>Pinaceae</span>)، أو متركزة في عضو محدد: بتلات الأزهار (<span class='en'>Rose</span>)، القلف والأوراق (<span class='en'>Cinnamon</span>)، غلاف الثمرة (<span class='en'>Pericarp of Umbelliferous fruits</span>)، الشعيرات الغدية في الساق والأوراق (<span class='en'>Glandular hairs of Mentha</span>)، البتلات وقشرة الثمرة والأوراق (<span class='en'>Orange</span>).",
            "<strong>أشكال تواجدها (<span class='en'>Forms &amp; Combination</span>):</strong> إما في صورة حرة (<span class='en'>Free form</span>)، أو مرتبطة بسكر على هيئة جليكوسيد (<span class='en'>Glycoside</span>) وتُحرر بالتحلل الإنزيمي (<span class='en'>Enzymatic hydrolysis</span>)، أو متحدة مع صمغ (<span class='en'>Oleo-gums</span>) أو راتينج (<span class='en'>Oleo-resins</span>) أو كليهما (<span class='en'>Oleo-gum resins</span>)."
          ]
        },
        {
          heading: "2. الاستخدامات العلاجية (خارجية وداخلية) ومعامل الفينول",
          subBlocks: [
            {
              subTitle: "أ. الاستخدامات الخارجية (External Application) - تمتص بسهولة عبر الجلد بسبب ذوبانها في الدهون",
              bullets: [
                "<strong>1) التأثير المحمّر / المنشّط للدورة الدموية (<span class='en'>Hyperaemic effect</span>):</strong> ينقسم حسب شدة التهيج إلى <strong>Rubefacients</strong> (يزود تدفق الدم والأكسجين والغذاء فقط) و<strong>Vesicants</strong> (تهيج أشد وقد يسبب بثور <span class='en'>blisters</span>). فوائده: مراهم للقلب لتخفيف ألم الذبحة الصدرية (<span class='en'>Angina pectoris</span>)، تخفيف آلام العضلات الهيكلية (مثل زيوت <span class='en'>Eucalyptus, Gaultheria, Camphor</span>)، وتحفيز نمو الشعر وتقليل تساقطه بالتوتر (مثل <span class='en'>Clove bud oil, Rosemary oil</span> - تدليك فروة الرأس بـ 3-4 نقط قبل الغسيل).",
                "<strong>2) مضاد للالتهاب (<span class='en'>Anti-inflammatory</span>):</strong> مثل زيت البابونج (<span class='en'>Chamomile oil</span>) وزيت زهرة الأرنيكا (<span class='en'>Arnica flower oil</span>) وجزء من مفعوله يرجع لتأثيره المضاد للميكروبات.",
                "<strong>3) مطهّر وقاتل للبكتيريا (<span class='en'>Antiseptic effect</span>):</strong> الآلية: ذوبان الزيت الطيار في دهون جدار الخلية البكتيرية (<span class='en'>dissolve fats on bacterial cell wall</span>). يُقاس بـ <strong>معامل الفينول (<span class='en'>Phenol coefficient</span>)</strong> مقارنةً بالفينول (= 1)؛ كلما زاد الرقم عن 1 زادت الفاعلية: <span class='en'>Thyme oil = 13.2</span> | <span class='en'>Thymol = 20.6</span> (أفضل مكوّن طيار مطهر طبيعي) | <span class='en'>Chlorothymol (synthetic) = 75</span>.",
                "<strong>4) طارد للحشرات (<span class='en'>Insect repellent</span>):</strong> زيت السترونيلا (<span class='en'>Citronella oil / Lemon grass</span>) كطارد للناموس (<span class='en'>mosquito repellent</span>)."
              ]
            },
            {
              subTitle: "ب. الاستخدامات الداخلية (Internal Application) - تصل للدم بالاستنشاق أسرع من الفم",
              bullets: [
                "<strong>1) طارد للبلغم (<span class='en'>Expectorant</span>):</strong> بتأثير مذيب للإفرازات (<span class='en'>Secretolytic</span>) ومحرك لها (<span class='en'>Secretomotor</span>) مع تأثير خفيف موسّع للشعب (<span class='en'>Bronchospasmolytic</span>). أمثلة: <span class='en'>Peppermint, Anise, Thyme oils</span>.",
                "<strong>2) فاتح للشهية ومنشط للإفرازات الهضمية:</strong> يحفز اللعاب وإنزيمات المعدة وإفراز العصارة الصفراوية (<span class='en'>Choleretic effect</span>).",
                "<strong>3) طارد للغازات (<span class='en'>Carminative</span>):</strong> <span class='en'>Anise, Basil, Fennel, Chamomile, Coriander, Caraway, Peppermint</span>.",
                "<strong>4) مضاد للتقلصات (<span class='en'>Spasmolytic</span>):</strong> يريح عضلات الأمعاء والمرارة: <span class='en'>Chamomile, Caraway, Fennel, Orange, Peppermint</span>.",
                "<strong>5) منشط للتنفس والدورة الدموية (<span class='en'>Circulation &amp; Respiration stimulating</span>):</strong> <span class='en'>Camphor, Rosemary, Lavender, Peppermint</span>."
              ]
            }
          ]
        },
        {
          heading: "3. الآثار الجانبية والسمّية للزيوت الطيارة (4 مخاطر أساسية في الامتحان)",
          table: {
            headers: ["التأثير الضار", "السبب / المركب المسؤول", "تفاصيل وملاحظات الامتحان"],
            rows: [
              ["1. الحساسية (Allergic effect)", "Terpene hydroperoxides", "الزيت الطيار الطازج (terpene hydrocarbons ذات الروابط المزدوجة) لا يسبب حساسية؛ لكن بالتخزين يتأكسد إلى hydroperoxides مسببة للحساسية."],
              ["2. السمية الضوئية (Phototoxic / Photosensitizing)", "Furanocoumarins (مثل Bergapten في Ammi majus وBergamot)", "تستخدم في علاج البهاق (Vitiligo / Leukoderma)، لكنها تسبب احمرار الجلد (Erythema) وبثور (Blisters) مع الشمس."],
              ["3. تحفيز الإجهاض (Abortion provoking)", "Thujone-containing oils (Junipers العرعر، Chenopodium، Parsley fruit البقدونس)", "بجرعات عالية تسبب احتقان أوعية الحوض وانقباض قوي للرحم وقد تكون قاتلة (fatal)."],
              ["4. التأثير المسرطن (Carcinogenic / Mutagenic)", "beta-Asarone | Safrole | Estragole", "beta-Asarone يدمر كروموسومات كرات الدم البيضاء (lymphocytes) | Safrole (زيت Sassafras) يسبب سرطان الكبد (liver carcinoma) | Estragole (methyl chavicol في bitter fennel) مسرطن ومطفّر ويجب تجنبه خاصة للأطفال."]
            ]
          }
        },
        {
          heading: "4. طرق تحضير واستخلاص الزيوت الطيارة (5 طرق رئيسية)",
          bullets: [
            "<strong>1) التقطير المائي (<span class='en'>Hydrodistillation</span>):</strong> يعتمد على أن خليط الماء والسائل غير الممتزج (الزيت) يغلي عند درجة <strong>أقل من 100 مئوية</strong> (مثال: زيت التربنتين يغلي عند 160°C، ومع الماء يغلي عند <strong>95.6°C</strong>).",
            "<strong>خطوة ما قبل التقطير:</strong> تكسير/تصغير حجم النبات (<span class='en'>Comminution</span>) يتم <strong>قبل</strong> التقطير (وليس بعده!) لكشف أكبر عدد من غدد الزيت وتسهيل التعامل مع النبات.",
            "<strong>عيوب التقطير:</strong> الحرارة مع الماء تسبب تحلل الإسترات (<span class='en'>hydrolysis of esters</span>) ونزع الماء من الكحولات الثالثية (<span class='en'>dehydration of 3ry alcohols</span>)، وتلوث الزيت بالأمينات الطيارة ونواتج تحلل الكربوهيدرات مثل <strong>Furfural</strong>، وفقد المكونات الذائبة في الماء.",
            "<strong>مصطلحات ذهبية:</strong> <strong>Cohobation</strong> = إعادة تقطير الماء المقطر الناتج من الفاصل لاسترجاع الزيت الذائب فيه | <strong>Rectification</strong> = إعادة تقطير الزيت الطيار لإزالة اللون أو تنقيته | <strong>Defleurage</strong> = إزالة الأزهار المستنفدة واستبدالها بأخرى طازجة في الـ Enfleurage.",
            "<strong>2) التجريح والعصر (<span class='en'>Scarification &amp; Expression</span>):</strong> للزيوت الحساسة للحرارة (<span class='en'>thermolabile</span>) والموجودة بكميات كبيرة في غدد سطحية بقشرة الثمرة الطازجة مثل <strong>زيت البرتقال والليمون</strong> (<span class='en'>Orange &amp; Lemon</span>).",
            "<strong>3) الاستخلاص بالمذيبات (<span class='en'>Solvent Extraction</span>):</strong> للزيوت الحساسة للحرارة والموجودة بكميات <strong>ضئيلة جداً</strong> في الأزهار (<span class='en'>Jasmine, Violet, Roses</span>). تشمل: (أ) <strong>مذيب طيار</strong> مثل <span class='en'>Light petroleum</span> بالترشيح المستمر (<span class='en'>Percolation</span>). (ب) <strong>مذيب غير طيار - الدهن البارد (<span class='en'>Enfleurage</span>):</strong> للأزهار التي تستمر في إنتاج العطر بعد القطف مثل <strong>الياسمين (<span class='en'>Jasmine</span>)</strong>؛ يُفرد دهن (<span class='en'>Lard = Corps</span>) على لوح زجاج بإطار خشبي (<span class='en'>Chassis</span>)، تُزال الأزهار المستنفدة (<span class='en'>Defleurage</span>) حتى يشبع الدهن فيسمى <strong>Pomade</strong> (أعلى تشبع هو <strong>Pomade 36</strong> = 36 مرة تبديل)، ثم استخلاص ثلاثي بكحول 95% (<span class='en'>Triple extraction</span>) يعطي <span class='en'>Extracts</span>، وبالتركيز على حرارة منخفضة يعطي <strong>Absolute of enfleurage / Absolute of pomade / Liquid concretes</strong>. (ج) <strong>الدهن الساخن (<span class='en'>Hot fat</span>):</strong> للأزهار التي يتوقف نشاطها الفسيولوجي بالقطف مثل <strong>الورد (<span class='en'>Roses</span>)</strong> فينفجر جدار الخلية ويمتص الدهن الساخن الزيت.",
            "<strong>4) التحلل الإنزيمي (<span class='en'>Enzymatic Hydrolysis</span>):</strong> عندما يكون الزيت في صورة جليكوسيد غير طيار: <strong>Amygdalin</strong> + إنزيم <strong>Emulsin</strong> ← <span class='en'>Benzaldehyde</span> (زيت اللوز المر) + HCN + Glucose | <strong>Gaultherin</strong> + إنزيم <strong>Gaultherase</strong> ← <span class='en'>Methyl salicylate</span> (زيت Wintergreen) + Glucose + Xylose | <strong>Sinigrin</strong> + <span class='en'>Myrosinase</span> ← <span class='en'>Allyl isothiocyanate</span> (زيت الخردل الأسود).",
            "<strong>5) الاستخلاص بالمائع فوق الحرج (<span class='en'>Supercritical Fluid Extraction - SFE</span>):</strong> باستخدام غاز مسال مثل <strong>SC CO2</strong> فوق النقطة الحرجة؛ يجمع بين <strong>قوة اختراق الغاز (<span class='en'>High penetration power</span>)</strong> و<strong>قوة إذابة السائل (<span class='en'>High solubilizing power</span>)</strong> لعزل زيوت عالية الجودة."
          ]
        },
        {
          heading: "5. الفحص الفيزيائي وكيمياء وتصنيع الزيوت الطيارة الحيوي",
          bullets: [
            "<strong>اللون (<span class='en'>Color</span>):</strong> معظمها عديم اللون طازجاً ويتلون بالهواء (ويُزال اللون بـ <span class='en'>Rectification</span>). الاستثناء: اللون <strong>الأزرق الطبيعي</strong> لزيت البابونج (<span class='en'>Chamomile</span>) حتى وهو طازج بسبب مركب <strong>Chamazulene</strong>.",
            "<strong>الكثافة النوعية (<span class='en'>Specific gravity</span>):</strong> <strong>أخف من الماء</strong> (غنية بالهيدروكربونات الأليفاتية والكحولات والإسترات والكيتونات): <span class='en'>Caraway, Coriander, Orange, Lemon, Turpentine</span>. <strong>أثقل من الماء</strong> (غنية بالألدهيدات والفينولات ومشتقاتها وبعض الإسترات العطرية): <span class='en'>Anise, Cinnamon, Clove</span>.",
            "<strong>النشاط الضوئي (<span class='en'>Optical activity</span>):</strong> مهم لكشف الغش (<span class='en'>Adulteration</span>)؛ مثال: زيت الليمون (<span class='en'>+57° to +65.6°</span>) المغشوش بزيت التربنتين (<span class='en'>+25° to -40°</span>).",
            "<strong>معامل الانكسار (<span class='en'>Refractive index</span>):</strong> يكشف وجود مواد غريبة (<span class='en'>extraneous matter</span>).",
            "<strong>نقطة التجمد (<span class='en'>Congealing point</span>):</strong> للزيوت الغنية بمكونات قابلة للتبلور مثل <strong>Anise oil (Anethole)</strong> و<strong>Eucalyptus oil (Cineole/Eucalyptol)</strong>؛ انخفاضها بشكل غير طبيعي يدل على سحب جزء من المادة الفعالة أو إضافة مادة غريبة كالكحول.",
            "<strong>الكيمياء والمسارات الحيوية (سؤال مضمون في الفاينال):</strong> (1) <strong>التربينات (<span class='en'>Terpenes</span>):</strong> تتكون من وحدات أيزوبرين (<span class='en'>Isoprene unit C5H8</span> - سلسلة متفرعة 5 كربون ورابطتين مزدوجتين تتصل <span class='en'>Head-to-Tail</span>) عبر مسار <strong>Mevalonic acid pathway</strong>. تصنيفها: <span class='en'>Monoterpene (2 units, C10)</span>، <span class='en'>Sesquiterpene (3 units, C15)</span>، <span class='en'>Diterpene (4, C20)</span>، <span class='en'>Triterpene (6, C30)</span>، <span class='en'>Tetraterpene (8, C40)</span>، <span class='en'>Polyterpene (&gt;8)</span>. الأشهر في الزيوت الطيارة هما <strong>Mono- &amp; Sesquiterpenes</strong>. (2) <strong>المركبات العطرية (<span class='en'>Phenylpropanoids C6-C3</span>):</strong> تُصنّع عبر مسار <strong>Shikimic acid pathway</strong> من الحمضين الأمينيين <strong>Phenylalanine &amp; Tyrosine</strong> عبر حمضي <span class='en'>Cinnamic acid &amp; p-Hydroxycinnamic acid</span> (وقد تُختصر السلسلة الجانبية لتعطي C6-C1 أو C6-C2)."
          ],
          note: "أسئلة Test Yourself من نهاية المحاضرة 1 (شريحة 67): (1) أفضل مكوّن طيار مطهر: Thymol. (2) المركبات المسببة للسمية الضوئية: Furanocoumarins. (3) Comminution is carried out after hydrodistillation: False (قبل التقطير وليس بعده)."
        }
      ]
    },
    {
      id: "vo2",
      code: "V.O. 2",
      group: "vo",
      doctor: "أ.د. هالة حمودة",
      title: "الزيوت الطيارة - المحاضرة 2: الهيدروكربونات التربينية والكحولات",
      subtitle: "Terpene Hydrocarbons (Mono- & Sesquiterpenes, Aromatic p-Cymene) & Alcohols (Separation, Identification, 1ry/2ry/3ry Assay)",
      blocks: [
        {
          heading: "1. الهيدروكربونات التربينية: الفصل والتصنيف (Terpene Hydrocarbons)",
          bullets: [
            "<strong>طريقة الفصل والتعرف (<span class='en'>Separation</span>):</strong> بالإضافة على الرابطة المزدوجة مع <strong>NOCl</strong> تتكون مشتقات بلورية <strong>Nitrosochloride derivatives</strong> (تُقارن درجة انصهارها <span class='en'>m.p.</span> بعينة قياسية للتعرف، ثم تُفكك للحصول على الهيدروكربون النقي).",
            "<strong>قاعدة الحالة الفيزيائية:</strong> كل المونوتربينات سوائل في درجة حرارة الغرفة <strong>ما عدا Camphene</strong> (الهيدروكربون التربيني الصلب البلوري الوحيد). أما الـ Sesquiterpenes فتكوّن الجزء الأعلى غلياناً (<span class='en'>250-280°C</span>) والأكثر لزوجة."
          ],
          table: {
            headers: ["المركب", "التصنيف / التركيب", "المصدر", "أهم الملاحظات والاستخدامات"],
            rows: [
              ["Myrcene", "Acyclic monoterpene HC (C10)", "Hop oil, Bay oil (ورق اللورا)", "رائحته لطيفة لكنه نادراً ما يستخدم في العطور لأنه غير مستقر ويتبلمر في الهواء (تستغل بلمرته لصنع مطاط صناعي). له تأثير مسكن (Analgesic)."],
              ["Limonene", "Monocyclic monoterpene (p-menthane)", "Lemon, Bergamot, Orange oils", "عامل نكهة (Flavoring agent) في الأدوية ومستحضرات التجميل. الراسيميك dl-(±)-limonene يسمى Dipentene."],
              ["Sylvestrene", "Monocyclic monoterpene (m-menthane)", "Swedish pine needle oil", "المونوتربين أحادي الحلقة الطبيعي الوحيد بتركيب m-menthane. الراسيميك dl-(±) يسمى Carvestrene."],
              ["alpha-Pinene", "Bicyclic monoterpene - Class II (6+4 ring)", "Turpentine oil (Coniferae)", "المكون الرئيسي لزيت التربنتين. مادة بادئة لتصنيع Borneol وCamphor وalpha-Terpineol. موجود في Rowachol."],
              ["Camphene", "Bicyclic monoterpene - Class III (6+5 ring)", "Nutmeg oil (جوزة الطيب)", "المثال الوحيد لهيدروكربون تربيني صلب بلوري (Solid crystalline). يستخدم في العطور والمضافات الغذائية وRowachol. (ملاحظة: جوزة الطيب بها Myristicin المسبب للهلوسة)."],
              ["alpha-Farnesene", "Acyclic sesquiterpene HC (C15)", "قشرة التفاح الأخضر (Coat of apple)", "مسؤول عن الرائحة المميزة للتفاح الأخضر (Green apple odor)."],
              ["Zingiberene", "Monocyclic sesquiterpene HC (C15)", "Ginger oil (الزنجبيل)", "هاضم، طارد للغازات، طارد للبلغم، مطهر، مضاد للالتهاب؛ للروماتيزم، الغثيان ودوار السفر والبحر، السعال والمغص."],
              ["Chamazulene", "Bicyclic sesquiterpene (Azulene C10H8)", "Chamomile oil", "مركب عطري غير بنزيني (Non-benzenoid aromatic) يعطي اللون الأزرق للبابونج؛ مضاد للالتهاب ومزيل للرائحة ومضاد للأكسدة."],
              ["p-Cymene", "Aromatic hydrocarbon (Shikimic acid)", "Lemon & Thyme oils", "هيدروكربون عطري (ملحوظة السلايد 45: يوضع تحت Aromatic / Shikimic acid مقابل Terpenes / Mevalonic acid)."]
            ]
          },
          note: "تركيبة كبسولات Rowachol (سؤال متكرر): تحتوي على 6 مكونات هي Pinene, Camphene, Cineole, Menthone, Menthol, Borneol؛ تستخدم لإذابة حصوات المرارة الكوليسترولية، تقليل كوليسترول الصفراء، زيادة إفراز الصفراء، وإرخاء تقلصات القنوات المرارية."
        },
        {
          heading: "2. الكحولات في الزيوت الطيارة: طرق الفصل والتفريق والقياس",
          subBlocks: [
            {
              subTitle: "أ. طرق الفصل والتفريق بين الكحول الأولي والثانوي والثالثي (مهم جداً)",
              bullets: [
                "<strong>1) كلوريد الكالسيوم اللامائي (<span class='en'>Anhydrous CaCl2</span> في إيثير أو بنزين):</strong> يعطي معقداً بلورياً مع الكحولات الأولية مثل <strong>Geraniol (+)</strong> ويُسترجع الكحول بإضافة الماء، <strong>ما عدا Nerol (-) وCitronellol (-)</strong> فلا يعطيان معقداً (وسيلة تفريق ذهبية بين Geraniol وNerol!).",
                "<strong>2) تكوين الإسترات (مع <span class='en'>Phthalic anhydride</span> لفصل 1ry و2ry و3ry):</strong><br>- <strong>1ry alcohol</strong> + Phthalic anhydride (حمام بخار <span class='en'>Steam bath</span> في بنزين مخفف) ← يعطي Phthalic acid ester.<br>- <strong>2ry alcohol</strong> + Phthalic anhydride (عند <strong>120-130°C</strong>) ← يعطي Phthalic acid ester.<br>- <strong>3ry alcohol</strong> + Phthalic anhydride ← <strong>لا يكوّن إستر</strong> بل يحدث له <strong>نزع ماء (<span class='en'>Dehydration</span>)</strong> (وتستغل نواتج نزع الماء للتعرف عليه).",
                "<strong>3) فصل Menthol عن Thymol:</strong> إذابة الخليط في كلوروفورم (<span class='en'>CHCl3</span>) ثم إضافة قلوي مائي ثابت (<span class='en'>NaOH / KOH</span>) ← <strong>الطبقة المائية</strong> تحتوي على <strong>Thymol</strong> في صورة <span class='en'>Sodium phenate</span> ذائب في الماء (لأنه فينول)، و<strong>طبقة الكلوروفورم</strong> تحتوي على <strong>Menthol</strong>."
              ]
            },
            {
              subTitle: "ب. تقدير نسبة الكحولات في الزيوت الطيارة (Assay)",
              bullets: [
                "<strong>الكحولات الأولية والثانوية (1ry &amp; 2ry):</strong> بالأسْتَلة (<span class='en'>Acetylation</span>) بالغلي مع <span class='en'>Acetic anhydride</span> لتحويلها لإستر أسيتات ثم حساب رقم التصبن (<span class='en'>Saponification value</span>).",
                "<strong>الكحولات الثالثية (3ry - مثل Linalool وalpha-Terpineol):</strong> تتحلل وتفقد ماء مع <span class='en'>Acetic anhydride</span>، لذا تُقدّر بـ 3 طرق خاصة: (1) <strong>Formylation</strong> باستخدام <span class='en'>Acetoformic acid</span> (خاصة لـ Linalool وalpha-Terpineol). (2) <strong>Acetylation مع مخفف (<span class='en'>Diluent</span>)</strong> مثل التربنتين أو الزيلين لتقليل نزع الماء. (3) <strong>Dehydration method</strong> بقياس كمية الماء المنفصلة وحساب نسبة الكحول الثالثي."
              ]
            }
          ]
        },
        {
          heading: "3. أمثلة الكحولات المطلوبة (Terpene & Aromatic Alcohols)",
          table: {
            headers: ["الكحول", "التصنيف والدرجة", "المصدر", "الاستخدامات والمميزات"],
            rows: [
              ["Citronellol", "Acyclic monoterpene (1ry)", "Citronella oil (Lemon grass)", "لا يعطي معقداً مع CaCl2. مطهر، قاتل للبكتيريا، مزيل للرائحة، وطارد للناموس في الشموع والبخاخات."],
              ["Geraniol", "Acyclic monoterpene (1ry, trans)", "Geranium, Neroli, Lemon oils", "يعطي معقداً بلورياً مع CaCl2. يستخدم بكثرة في العطور خاصة رائحة الورد الصناعية."],
              ["Nerol", "Acyclic monoterpene (1ry, cis)", "Neroli (النارنج), Geranium, Lemon", "الأيزومر الـ cis للـ Geraniol؛ لا يعطي معقداً مع CaCl2. يستخدم في عطور الورد."],
              ["Linalool", "Acyclic monoterpene (3ry)", "Lavender, Lemon, Rose oils", "كحول ثالثي (يُقدّر بـ Formylation). يستخدم في العطور ومستحضرات التجميل والصابون."],
              ["Menthol", "Monocyclic monoterpene (2ry)", "Japanese peppermint oil", "يُفصل بالتبريد 3 مرات (+15, +5, -10°C) ثم طرد مركزي. مضاد للحكة (Antipruritic بتأثيره المبرد)، محمّر موضعي، مطهر، مزيل للاحتقان وطارد للبلغم لالتهاب الشعب والجيوب."],
              ["alpha-Terpineol", "Monocyclic monoterpene (3ry)", "Oil of Camphor (الكافور)", "كحول ثالثي (يُقدّر بـ Formylation). واسع الاستخدام في العطور ومستحضرات التجميل."],
              ["Borneol", "Bicyclic monoterpene (2ry)", "Borneo Camphor (يُحضّر من alpha-Pinene)", "لتعطير المستحضرات التقنية، معطرات الجو، المستنشقات، والصابون؛ وموجود في Rowachol."],
              ["Benzyl alcohol", "Aromatic alcohol (Shikimic)", "Balsam Peru, Balsam Tolu, Storax", "مثبت للعطور (Fixative: يقلل التطاير ويزيد الثبات) ومخفف عام لمخاليط العطور."]
            ]
          }
        }
      ]
    },
    {
      id: "vo3",
      code: "V.O. 3",
      group: "vo",
      doctor: "أ.د. هالة حمودة",
      title: "الزيوت الطيارة - المحاضرة 3: الإسترات، الألدهيدات، الكيتونات، الفينولات، الإيثرات، الأكاسيد، والبيروكسيدات",
      subtitle: "Esters, Aldehydes, Ketones, Natural vs Synthetic Camphor, Phenols, Phenolic Ethers, Oxides, Peroxides, Sulphides & Bergapten",
      blocks: [
        {
          heading: "1. الإسترات (Esters) - التعرف عبر Saponification Value",
          bullets: [
            "<strong>التعرف والقياس:</strong> بتصبّن الإستر (<span class='en'>Saponification</span>) إلى كحول وحمض وتقدير <span class='en'>Saponification value</span>.",
            "<strong>إسترات أحماض أليفاتية:</strong> <strong>Menthyl acetate</strong> (المصدر: <span class='en'>Peppermint oil</span>).",
            "<strong>إسترات أحماض عطرية:</strong> (1) <strong>Benzyl benzoate</strong> (المصدر: <span class='en'>Balsam Peru</span>؛ الاستخدام: مثبت عطور <span class='en'>Fixative</span> وطبياً لعلاج الجرب <span class='en'>Scabies</span>). (2) <strong>Methyl salicylate</strong> (المصدر: <span class='en'>Oil of Wintergreen</span> ناتج تحلل جليكوسيد <strong>Gaultherin</strong>؛ الاستخدام: محمّر موضعي ومضاد للروماتيزم <span class='en'>Local irritant, Antirheumatic, Rubefacient</span>؛ يدخل مع <span class='en'>Camphor &amp; Menthol</span> في كريم <span class='en'>Moov</span>)."
          ]
        },
        {
          heading: "2. الألدهيدات والكيتونات (Aldehydes & Ketones) وطرق تقديرها",
          bullets: [
            "<strong>تفاعلات مجموعة الكربونيل:</strong> مع <span class='en'>Hydroxylamine HCl</span> تعطي <strong>Oxime</strong> + <span class='en'>HCl</span>؛ ومع <span class='en'>Semicarbazide HCl</span> تعطي <strong>Semicarbazone</strong> + <span class='en'>HCl</span>.",
            "<strong>الألدهيدات المونوتربينية الأليفاتية:</strong> (1) <strong>Citronellal</strong> (للعطور والصابون ونكهة الحمضيات الصناعية <span class='en'>artificial citrus flavor</span>). (2) <strong>Citral a (Geranial - trans) &amp; Citral b (Neral - cis)</strong> من <span class='en'>Lemon grass oil</span> (لنكهات الليمون الصناعية والعطور).",
            "<strong>الألدهيدات العطرية:</strong> (1) <strong>Benzaldehyde</strong> من اللوز المر ونوى المشمش في صورة جليكوسيد <strong>Amygdalin</strong> بتأثير إنزيم <strong>Emulsin</strong> (نكهة غذائية). <strong>إزالة HCN السام (معادلات مهمة):</strong> يُرج الزيت مع لبن الجير (<span class='en'>Milk of lime, Ca(OH)2</span>) وكبريتات الحديدوز (<span class='en'>FeSO4</span>) ويُترك طويلاً فيتحول HCN إلى <strong>Calcium ferrocyanide</strong> غير المتطاير، ثم يُقطر الـ Benzaldehyde النقي بالبخار. (2) <strong>Vanillin</strong> من قرون الفانيليا (<span class='en'>Vanilla pods</span>) كمادة نكهة (ويمكن تصنيعه من <span class='en'>Eugenol</span>).",
            "<strong>الكيتونات:</strong> (1) <strong>Carvone</strong> (أحادي الحلقة من <span class='en'>Caraway oil</span>؛ نكهة للأغذية وغسول الفم والمعاجين). (2) <strong>Diosphenol (Buchu camphor)</strong> (أحادي الحلقة برائحة تشبه الكافور من <span class='en'>Oil of Buchu</span>؛ <strong>مدر للبول <span class='en'>Diuretic</span></strong> ومشروبات عشبية لمشاكل الكلى والمثانة). (3) <strong>Camphor</strong> (ثنائي الحلقة من خشب وأوراق شجرة الكافور؛ موضعي مطهر ضعيف، مخدر خفيف، ومحمر <span class='en'>Rubefacient</span>؛ يدخل في <strong>Paregoric</strong> = <span class='en'>Camphorated Opium tincture</span> يحتوي على <strong>0.4 mg/mL morphine</strong> كمضاد للإسهال ومسكن).",
            "<strong>طرق التقدير (Assay):</strong> (1) <strong>طريقة البيسلفيت (<span class='en'>Bisulphite method</span>):</strong> رج الزيت مع محلول ساخن من <span class='en'>Sodium bisulphite</span> لتكوين معقد ذائب في الماء، وتنفصل الطبقة الزيتية غير الألدهيدية وتُقاس في <strong>Cassia flask</strong>. (2) <strong>طريقة الهيدروكسيل أمين (<span class='en'>Hydroxylamine HCl method</span>):</strong> تُستخدم عندما تكون كمية الألدهيد صغيرة جداً أو عند وجود مكونات أخرى تتفاعل مع البيسلفيت؛ يُعاير حمض <span class='en'>HCl</span> المتحرر بقلوي قياسي."
          ],
          table: {
            headers: ["وجه المقارنة", "الكافور الطبيعي (Natural Camphor)", "الكافور الصناعي (Synthetic Camphor)"],
            rows: [
              ["النشاط الضوئي", "d (Dextrorotatory)", "dl (Racemic)"],
              ["آثار الكلوريد (Cl-)", "لا يحتوي على Cl- (No traces)", "يحتوي على آثار Cl- (Traces of Cl-)"],
              ["اختبار 1% Vanillin / HCl مع التسخين", "أصفر ← أزرق/أخضر ← أزرق نيلي (Indigo blue) بسبب شوائب زيت الكافور", "لا يعطي تفاعلاً (لون أصفر فقط - Yellow only)"]
            ]
          }
        },
        {
          heading: "3. الفينولات، الإيثرات الفينولية، الأكاسيد، البيروكسيدات، والكبريتات",
          table: {
            headers: ["المجموعة والمركب", "المصدر", "الاستخدامات وطرق الفصل / التقدير"],
            rows: [
              ["Phenols: Thymol", "Thyme oil", "فصل الفينولات وتقديرها: بالرج مع قلوي مائي ثابت لتكوين Phenolates ذائبة في الماء، وقياس الزيت غير الذائب في Cassia flask والفرق هو نسبة الفينول. Thymol مطهر للفم والأمعاء ومادة بادئة لتصنيع Menthol الصناعي."],
              ["Phenols: Eugenol", "Clove oil & Cinnamon leaf oil", "مطهر ومسكن ومخدر موضعي لآلام الأسنان؛ يُخلط مع ZnO لعمل حشو مؤقت للأسنان (Zinc oxide eugenol paste)؛ ومادة بادئة لتصنيع Vanillin."],
              ["Phenolic Ether: Anethole", "Anise, Fennel, Star anise", "نكهة لغسول الفم والأغذية؛ يحدد بنقطة التجمد (Congealing point)."],
              ["Phenolic Ether: Estragole", "Bitter fennel oil", "أيزومر للـ Anethole (يختلف في موضع الرابطة المزدوجة)؛ يشتبه في كونه مسرطناً ومطفراً خاصة للأطفال."],
              ["Phenolic Ether: Safrole", "Sassafras oil", "ممنوع من الـ FDA والـ IFRA (في الغذاء والعطور والصابون) بسبب سرطان الكبد."],
              ["Phenolic Ether: Myristicin", "Oil of Nutmeg (جوزة الطيب)", "مادة نفسية مهلوسة (Psychoactive) تعبر الحاجز الدموي الدماغي وتؤثر على المزاج والإدراك والوعي."],
              ["Oxide: Cineole (Eucalyptol)", "Oil of Eucalyptus", "طارد للبلغم داخلياً، استنشاق في التهاب الشعب، ومطهر موضعي للأنف والحلق والجلد. التقدير: معقد صلب مع H3PO4 (يخفض نقطة التجمد) ← يحرر بالماء الساخن ← يقاس حجمه في Cassia flask."],
              ["Peroxide: Ascaridole", "Chenopodium oil", "طارد للديدان (Anthelmintic) ضد الديدان الخطافية والأسطوانية (Hookworm & Roundworm). التقدير: Iodometrically (مع KI محمض ومعايرة اليود بـ Na2S2O3) عند درجة حرارة منخفضة (-3°C) لأن التفاعل عنيف ومتفجر!"],
              ["Sulphides & Isothiocyanate", "Onion/Garlic (Diallyl disulphide) | Black mustard (Sinigrin → Allyl isothiocyanate)", "توجد غالباً كجليكوسيدات تتحلل بالتقطير (H2S, CS2, (CH3)2S, Diallyl disulphide). Allyl isothiocyanate: نكهة غذائية ومحمّر موضعي ولصقات طبية (Plasters, Rubefacient)."],
              ["Furanocoumarin: Bergapten", "Bergamot oil & Ammi majus fruits", "Methoxy furanocoumarin يستخدم لعلاج البهاق / فقد الصبغة الموضعي (Leukoderma / Vitiligo)."]
            ]
          }
        }
      ]
    },
    {
      id: "alk1",
      code: "Alk. 1",
      group: "alk",
      doctor: "د. هند داوود",
      title: "القلويدات - الجزء 1: الأساسيات، التسمية، التصنيف، طرق الفصل، البروتوقلويدات، وعائلة البيريدين",
      subtitle: "Nomenclature, Classification, Basicity, Optical Activity, Separation Schemes, Protoalkaloids & Pyridine Family",
      blocks: [
        {
          heading: "1. التعريف، التسمية، الأشكال في النبات، والخواص الأساسية (أسئلة الميدتيرم والفاينال)",
          bullets: [
            "<strong>التعريف:</strong> مركبات قاعدية (<span class='en'>Basic</span>)، نشطة فسيولوجياً، تحتوي على نيتروجين (غالباً داخل حلقة غير متجانسة)، وتعد أكبر فئة من نواتج الأيض الثانوي (<span class='en'>Secondary metabolites</span>).",
            "<strong>التسمية (<span class='en'>Nomenclature</span>):</strong> تُشتق من اسم الجنس النباتي (<span class='en'>Atropine ← Atropa, Ephedrine ← Ephedra</span>)، أو المفعول الفسيولوجي (<span class='en'>Emetine = emetic, Narcotine = narcotic</span>)، أو خاصية فيزيائية (<span class='en'>Hygrine = hygroscopic</span>)، أو اسم المكتشف (<span class='en'>Pelletierine ← Pelletier</span>).",
            "<strong>اللاحقات (<span class='en'>Suffixes</span>):</strong> <span class='en'>-ine</span> للأساسي | <span class='en'>-dine</span> للأيزومر (<span class='en'>Quinine / Quinidine</span>) | <span class='en'>-inine</span> للأيزومر الأقل نشاطاً (<span class='en'>Ergometrine / Ergometrinine</span>).",
            "<strong>البادئات (<span class='en'>Prefixes</span> - سؤال ميدتيرم):</strong> <span class='en'>iso-</span> = أيزومر (<span class='en'>Pilocarpine / Isopilocarpine</span>) | <span class='en'>nor-</span> = فقد مجموعة N-methyl (<span class='en'>Ephedrine → Norephedrine, Nicotine → Nornicotine</span>) | <span class='en'>apo-</span> = فقد جزيء ماء <span class='en'>H2O</span> (<span class='en'>Morphine → Apomorphine</span>) | <span class='en'>pseudo-</span> = أيزومر فراغي (<span class='en'>Pseudoephedrine</span>).",
            "<strong>أشكال تواجدها في النبات:</strong> نادراً حرة؛ غالباً أملاح لأحماض عضوية (ستريك، أوكساليك، تانيك)، أو غير عضوية (H2SO4, HCl)، أو أحماض خاصة مثل <strong>Meconic acid (Opium)</strong> و<strong>Quinic acid (Cinchona)</strong>، أو جليكوسيدات (Solanine)، أو <strong>N-oxides</strong> (مميزات N-oxides عن القلويدات الثالثية: تذوب في الحمض والقلوي، تحرر بطيء <span class='en'>delayed release</span>، سمية أقل، وإدمان أقل).",
            "<strong>الذوبانية (فخ ميدتيرم 2):</strong> <strong>الأملاح (<span class='en'>Alkaloidal salts</span>)</strong> تذوب في الماء والمذيبات العضوية الممتزجة بالماء (كالكحول) <strong>ولا تذوب</strong> في المذيبات العضوية غير الممتزجة بالماء (كالكلوروفورم والإيثر)؛ أما <strong>القواعد الحرة (<span class='en'>Free bases</span>)</strong> فالعكس.",
            "<strong>القاعدية (<span class='en'>Basicity</span> - سؤال ميدتيرم 2):</strong> تنشأ من زوج الإلكترونات الحر على النيتروجين. <strong>المجموعات المانحة للإلكترونات (<span class='en'>Electron-donating groups, EDG</span> مثل Alkyl) تزيد القاعدية</strong>، بينما <strong>المجموعات الساحبة للإلكترونات (<span class='en'>EWG</span> مثل C=O في الأميدات) تُضعفها</strong> فتجعل القلويد متعادلاً أو غير قاعدي (مثل: <strong>Capsaicin, Colchicine, Ricinine, Piperine</strong>). فوائد القاعدية: (1) فصل القلويدات عن المواد الخاملة بالاستخلاص حمض-قاعدة، (2) فصل القلويدات المختلفة في pKa بطريقة <strong>pH-gradient</strong> (مثل قلويدات الـ Solanaceae).",
            "<strong>النشاط الضوئي (<span class='en'>Optical activity</span>):</strong> الأغلبية يسارية الدوران <span class='en'>(-) laevorotatory</span> وأنشط بكثير من <span class='en'>(+)</span> (مثال: <span class='en'>l-ephedrine</span> أنشط <strong>3.5 مرة</strong> من <span class='en'>d-ephedrine</span>). <strong>الاستثناءات:</strong> (أ) <strong>يمينية الدوران (+)</strong> وتستخدم طبياً: <strong>Pilocarpine, d-Tubocurarine</strong> (وكذلك Quinidine مضاد لاضطراب النظم مقابل Quinine (l) للملاريا، وCathine وL-(+)-Pseudoephedrine). (ب) <strong>غير نشطة ضوئياً لكنها فعالة طبياً:</strong> <strong>Papaverine, Ricinine, Narceine, Racemic dl-Atropine</strong>."
          ]
        },
        {
          heading: "2. التصنيف الكيميائي ومخططات الفصل (Separation Schemes)",
          bullets: [
            "<strong>التصنيف الكيميائي (3 أقسام):</strong> (1) <strong>True alkaloids</strong> (من أحماض أمينية؛ إما N في حلقة غير متجانسة: في نفس النواة كالبيريدين والتروبان والكينولين والأيزوكينولين والإندول، أو ليس في نفس النواة كالمورفين والثيبائين والكودايين؛ أو N ليس في حلقة = <strong>Protoalkaloids</strong> مثل Phenylalkylamines: Ephedra, Peyote, Catha, Capsicum وTropolone: Colchicine). (2) <strong>Pseudoalkaloids</strong> (ليست من أحماض أمينية: Purine, Terpenoidal, Steroidal). (3) <strong>False alkaloids</strong> (مواد غير قلويدية تعطي نتيجة إيجابية كاذبة مع كواشف القلويدات العامة كـ Mayer's).",
            "<strong>فصل خليط (1ry / 2ry / 3ry) بـ p-Toluenesulphonyl chloride:</strong> الأولي (1ry) يكوّن سلفوناميد به H حمضية فيذوب في NaOH | الثانوي (2ry) يكوّن سلفوناميد بدون H حمضية فلا يذوب في NaOH | الثالثي (3ry) لا يتفاعل ويبقى في الطبقة العضوية.",
            "<strong>فصل خليط (4ry + N-oxide) بـ Ammonium reineckate:</strong> الراشح (<span class='en'>Filtrate</span>) = N-oxide (يختزل بـ Zn dust + حمض إلى 3ry) | الراسب (<span class='en'>Residue</span>) = 4ry reineckate (يعالج بـ Ag sulphate لترسيب Ag-reineckate والتخلص منه، والراشح + قلوي يعطي القاعدة الحرة).",
            "<strong>فصل قلويدات التبغ (2ry عن 3ry):</strong> بـ <strong>Cold saturated NaNO2 + dil. HCl</strong> ← تتحول القلويدات الثانوية (Nornicotine &amp; Anabasine) إلى مشتقات N-nitroso، بينما Nicotine (ثالثي 3ry) لا يتفاعل.",
            "<strong>فصل Ephedrine عن Pseudoephedrine:</strong> (1) التقطير بالبخار (<span class='en'>Steam distillation</span>). (2) التبلور الجزئي (<span class='en'>Fractional crystallization</span>): <strong>Pseudoephedrine HCl أكثر ذوباناً</strong> في CHCl3 والكحول من Ephedrine HCl، و<strong>Pseudoephedrine oxalate أكثر ذوباناً</strong> في الماء من Ephedrine oxalate."
          ]
        },
        {
          heading: "3. البروتوقلويدات (Protoalkaloids - النيتروجين خارج الحلقة)",
          table: {
            headers: ["المركب", "المجموعة والمصدر", "الخواص والتفاعلات والاختبارات", "الاستخدامات والمحاذير"],
            rows: [
              ["Ephedrine D-(-)", "Phenylalkylamine (من Phenylalanine) | Ephedra spp. (30-90% من القلويدات)", "ذرتا كربون غير متماثلتين (4 أيزومرات)؛ الطبيعي (1R,2S) erythro الأنشط. القاعدة الحرة صلبة طيارة بالبخار (Steam-volatile solid). لا يترسب مع Mayer's إلا في المحاليل المركزة. مع CHCl3 يعطي Ephedrine HCl + غاز Phosgene السام! يتحول لـ ψ-ephedrine بـ 25% HCl.", "أقوى فموياً وأطول مفعولاً من الأدرينالين (لا يوجد catechol OHs وبه CH3 إضافية). موسّع شعب للربو، حمى القش، مزيل احتقان الأنف (التخسيس أصبح مهجوراً). المحاذير: ضغط الدم والذبحة الصدرية؛ يمنع مع MAOIs ومضادات الاكتئاب والديجوكسين والكينيدين والكافيين."],
              ["Pseudoephedrine L-(+)", "Phenylalkylamine | (1S,2S) threo isomer | Ephedra & Catha", "أملاحه (HCl في CHCl3/كحول، وOxalate في الماء) أكثر ذوباناً من الإيفيدرين.", "تأثير أقل بكثير على مستقبلات beta ونفس تأثير alpha على أوعية الأنف ← مزيل احتقان في أدوية البرد (Congestal, Panadol Cold & Flu, Brufen Cold)."],
              ["Cathine", "(+)-Nor-ψ-ephedrine | Catha edulis (القات) & Ephedra vulgaris", "نفس Pseudoephedrine بدون مجموعة N-CH3 (يحتوي على NH2 بدلاً من NHCH3).", "تُمضغ الأوراق والأغصان الطازجة؛ منشّط للجهاز العصبي المركزي (CNS stimulant) ويُساء استخدامه."],
              ["Mescaline", "3,4,5-trimethoxy-beta-phenylethylamine | Peyote cactus (Mescal buttons)", "Marquis reagent ← لون برتقالي (Orange) | Ammonium molybdate ← أخضر إلى أزرق.", "مهلوس (Hallucinogenic) ذو تأثيرات معقدة على الجهاز العصبي المركزي."],
              ["Capsaicin", "Vanillyl amide of isodecenoic acid | Capsicum fruits (Solanaceae)", "غير قاعدي (Amide) ← يُستخلص بالإيثر من وسط حمضي أو قلوي. الطعم الحار يدمر بالأكسدة. الاختبارات: FeCl3 ← أخضر (Phenolic OH) | H2SO4 مركز + قطعة Sucrose ← بنفسجي (Violet).", "محمّر ومهيج موضعي خارجي (Counter-irritant) في مراهم ولصقات الروماتيزم."],
              ["Colchicine & Demecolcine", "Tropolone protoalkaloid | Colchicum autumnale (Liliaceae)", "Colchicine متعادل (Amide N). تحلل مائي خفيف (فقد OCH3) ← Colchiceine | رج قوي مع أحماض قوية ← Allocolchicine. Demecolcine: استبدال Acetyl بـ CH3 (NHCH3) وهو أقل سمية.", "Colchicine: (1) النقرس (Gout) يقلل بلورات اليوريك، (2) الوقاية من حمى البحر المتوسط (يقلل Amyloid A)، (3) مضاد للوكيميا (يرتبط بالـ Tubulin). Demecolcine: مضاد للسرطان أقل سمية."]
            ]
          }
        },
        {
          heading: "4. القلويدات الحقيقية - عائلة البيريدين والبيبيريدين (Pyridine Family)",
          table: {
            headers: ["المركب", "الفئة الفرعية والمصدر", "الخواص والتفاعلات والاختبارات", "الاستخدامات"],
            rows: [
              ["Trigonelline", "Pyridine ring only (Zwitterion / Betaine) | Fenugreek (الحلبة), Coffee, Strophanthus", "أيون مزدوج (N موجب وCOO- سالب).", "خافض للدهون (Anti-hyperlipidemic) وخافض لسكر الدم (Hypoglycemic) برفع إنزيمات تنظيم الجلوكوز مثل Glucokinase."],
              ["L-Nicotine", "Pyridine + Pyrrolidine (3ry, 2 N atoms = قاعدة قوية) | Tobacco (~75%)", "سائل طيار بالبخار وشديد الامتصاص للرطوبة (Hygroscopic). Van Urk (PDMAB) ← أحمر ثم بنفسجي | اليود في الإيثر ← زيت ثم بلورات زرقاء في الضوء المنعكس.", "استخدام طبي ضئيل لشدة سميته؛ يستخدم أساساً كمبيد حشري (Insecticide/pesticide) رشاً أو بخاراً."],
              ["L-Nornicotine & L-Anabasine", "Tobacco alkaloids (2ry amines)", "سوائل طيارة بالبخار؛ تعطي مركبات Nitroso مع NaNO2 البارد + dil. HCl (تُفصل بها عن Nicotine).", "قواعد تبغ طيارة بالبخار (L-Nicoteine: سائل غير طيار بالبخار | Nicotelline: صلب)."],
              ["Arecoline", "Tetrahydropyridine | Areca nut", "FeCl3 ← أحمر | K ferrocyanide ← أخضر | K ferricyanide ← أزرق.", "طارد للديدان في الطب البيطري (Anthelmintic in veterinary medicine)."],
              ["Piperine", "Piperidine (Amide) | Piper nigrum (الفلفل الأسود)", "طعم لاذع، قاعدة ضعيفة جداً (أملاح مع الأحماض القوية فقط). KOH كحولي ← Piperidine + Piperic acid. اختبار H2SO4 مركز ← أحمر.", "واقي للكبد (Anti-hepatotoxic) ومضاد للالتهاب في خشونة المفاصل (Osteoarthritis)."],
              ["Coniine", "Piperidine (2ry: 2-propylpiperidine) | Hemlock (الشوكران)", "الثمار لها رائحة الفئران (Mice odor) عند سحقها أو مع قلوي. Na nitroprusside ← أحمر (+ Acetaldehyde ← بنفسجي أو أزرق).", "خارجياً كمرهم (أملاح الكونين) كمسكن موضعي للحكة (Pruritus) والبواسير والشق الشرجي."],
              ["Lobeline", "Piperidine | Lobelia herb (Indian tobacco)", "غير مستقر (يستخدم فوراً). به C=O (يكوّن Oxime) وOH (يكوّن Ester). اختبار Marquis أو Froehde ← أحمر.", "طارد للبلغم ومنشط للتنفس؛ وبجرعة 0.5-1.5 mg للمساعدة في الإقلاع عن التدخين."],
              ["Pelletierine & Isopelletierine", "Piperidine | قلف وقشرة ثمرة الرمان (Pomegranate)", "Pelletierine (سائل طيار بالبخار، ألدهيد حسب السلايد) مقابل Isopelletierine (سائل غير طيار، كيتون).", "Pelletierine tannate (جرعة 250 mg) طارد للديدان الشريطية (Taenifuge / Vermifuge)؛ ملح التانات ضعيف الامتصاص فيعمل في الأمعاء بسمية جهازية أقل."],
              ["Ricinine", "Pyridone (Cyanopyridine طبيعي وحيد) | Castor seeds (الخروع)", "غير نشط ضوئياً، يذوب في الماء والمذيبات العضوية، متعادل (Amide) لا يكوّن أملاحاً ولا يترسب مع Mayer's.", "سام نسبياً، لكنه واعد كمحسّن للقدرات الإدراكية وعلاج محتمل لفقدان الذاكرة (Amnesia - pre-clinical)."]
            ]
          }
        }
      ]
    },
    {
      id: "alk2",
      code: "Alk. 2",
      group: "alk",
      doctor: "د. هند داوود",
      title: "القلويدات - الجزء 2: التروبان، الأفيون، الإندول، الإيميدازول، البيورين، والستيرويدية",
      subtitle: "Tropane (Hyoscine, Cocaine), Opium, Indole (Ergot, Physostigmine, Vinca, Carboline, Melatonin), Pilocarpine, Solanum & Caffeine",
      blocks: [
        {
          heading: "1. قلويدات التروبان (Tropane Alkaloids - Solanaceae & Coca)",
          bullets: [
            "<strong>Scopolamine (Hyoscine):</strong> من <span class='en'>Duboisia, Scopolia, Datura metel</span>؛ إستر لـ <span class='en'>l-Tropic acid + Scopine</span>. سائل شراب يساري الدوران. <strong>يختلف عن Atropine وHyoscyamine</strong> في أنه لا ينشط CNS بل يغلب عليه التأثير المهدئ/المخدر (<span class='en'>Sedative / Narcotic</span>).",
            "<strong>استخدامات ومشتقات Hyoscine:</strong> <strong>Hyoscine HBr</strong> = مهدئ (<span class='en'>Sedative</span>) | <strong>Hyoscine base (لصقة جلدية transdermal)</strong> = مضاد للقيء بعد الجراحة (<span class='en'>Antiemetic</span>) | <strong>Benzoate ester</strong> = لفرط التعرق (<span class='en'>Hyperhidrosis</span>) | <strong>Hyoscine N-butylbromide (Buscopan - نيتروجين رباعي)</strong> = لتقلصات الجهاز الهضمي والبولي، الإمساك التشنجي (<span class='en'>Spastic constipation</span>)، وقيء ما بعد الجراحة.",
            "<strong>موانع استخدام كل قلويدات Solanaceae:</strong> ارتفاع ضغط الدم، الجلوكوما (<span class='en'>Glaucoma</span>)، تضخم البروستاتا (<span class='en'>BPH</span>)، الشلل المعوي (<span class='en'>Paralytic ileus</span>)، ومع مضادات الكولين أو محاكيات السمبثاوي.",
            "<strong>مخطط فصل Hyoscine عن Atropine وHyoscyamine حسب القاعدية:</strong> (1) إضافة <span class='en'>NaHCO3 + Ether</span> ← طبقة الإيثر: <strong>Hyoscine</strong> (أضعف قاعدة فلا يكون ملحاً)، والطبقة المائية: Atropine + Hyoscyamine. (2) قلوي + CHCl3 ثم تبخير وإضافة <span class='en'>Oxalic acid + Acetone-Ether</span> ← الطبقة العضوية: <strong>Atropine oxalate</strong> (شحيح الذوبان)، والطبقة المائية: <strong>Hyoscyamine oxalate</strong> (سهل الذوبان).",
            "<strong>Cocaine (Coca tropane - Diester alkaloid):</strong> بلورات منشورية عديمة اللون يسارية الدوران ذات طعم مر يتبعه تنميل. <strong>سهل التحلل المائي لأنه Diester للـ Ecgonine</strong>: التحلل الكامل (بحمض أو قلوي) يعطي <strong>Ecgonine + Methanol + Benzoic acid</strong>؛ التحلل الجزئي (بالماء المغلي) يعطي <strong>Methanol + Benzoyl ecgonine</strong>. الاستخدام: مخدر موضعي (<span class='en'>Local anaesthetic</span>) في العمليات الصغيرة."
          ]
        },
        {
          heading: "2. قلويدات الأفيون (Opium - Papaver somniferum, Papaveraceae)",
          bullets: [
            "<strong>تعريف الأفيون الخام:</strong> العصارة اللبنية المجففة بالهواء (<span class='en'>Air-dried latex</span>) الناتجة عن تشريط الكبسولة غير الناضجة لـ <span class='en'>Papaver somniferum</span>.",
            "<strong>الاختبار الرسمي للأفيون الخام (<span class='en'>Meconic acid test</span>):</strong> استخلاص بالماء + ترشيح + <span class='en'>FeCl3</span> ← <strong>لون أحمر لا يختفي بإضافة 0.25 ml dil. HCl</strong>.",
            "<strong>(أ) مجموعة Phenanthrene - الكودايين (<span class='en'>(-) Codeine</span>):</strong> هو الميثيل إيثر للمورفين (غير فينولي). لا يكوّن Phenates مع القلويات، <strong>ولا يعطي لوناً مع FeCl3</strong> (تفريق عن المورفين)، ويبقى ذائباً في الطبقة المائية بعد القلونة لأن قاعدته ذائبة في الماء. الاستخدام: شراب للسعال الجاف غير المصحوب ببلغم (تنشيط مستقبلات <span class='en'>mu-opioid</span> في CNS).",
            "<strong>(ب) مجموعة Benzylisoquinoline:</strong> (1) <strong>Papaverine:</strong> غير نشط ضوئياً، بلوري؛ <strong>Papaverine oxalate غير ذائب في الماء</strong> (لفصله عن باقي قلويدات الأفيون). يُستخدم كـ HCl كموسّع أوعية (يخفض الضغط) ومرخي للعضلات الملساء (<span class='en'>Antispasmodic / Duspatalin</span>). (2) <strong>Noscapine (Narcotine):</strong> يساري الدوران، يحتوي على <strong>حلقة لاكتون (<span class='en'>Lactone ring</span>)</strong> فلا يذوب في القلوي البارد ولكنه <strong>يذوب في القلوي الساخن</strong> لانفتاح حلقة اللاكتون. <strong>ليس له خصائص مخدرة</strong> (لذا يسمى Anarcotine / Noscapine). مضاد للسعال (مستقبلات <span class='en'>sigma-opioid</span>) وله نشاط مضاد للأورام محتمل.",
            "<strong>(ج) مجموعة Phenylethylamine - النارسين (<span class='en'>Narceine</span>):</strong> غير نشط ضوئياً، يحتوي على <strong>-COOH حرة</strong> (يذوب في القلوي ويكوّن إسترات) و<strong>مجموعة كيتون</strong> (يعطي Hydrazones/Oximes). اختباره: بلورة نارسين + <span class='en'>Resorcinol / conc. H2SO4</span> ← أصفر ← بالتسخين في حمام مائي ← قرمزي أحمر ← بالتبريد ← أحمر دموي إلى أصفر برتقالي."
          ]
        },
        {
          heading: "3. قلويدات الإندول (Indole Alkaloids - من Tryptophan)",
          table: {
            headers: ["المجموعة والمركب", "المصدر والتركيب", "الخواص والتفاعلات والاختبارات", "الاستخدامات والمحاذير"],
            rows: [
              ["Ergot Alkaloids (Simple & Polypeptide)", "فطر Claviceps purpurea | Simple lysergic amides (ذائبة في الماء): Ergonovine, Methergine, LSD | Polypeptide (غير ذائبة في الماء): Ergotamine", "Van Urk's test ← أزرق غامق (Deep blue). فلورة بالأشعة فوق البنفسجية UV (لكشف تلوث الدقيق).", "Ergonovine & Methergine: قابض للرحم (Oxytocic) لمنع نزيف ما بعد الولادة (Methergine ممنوع في الحمل والضغط!). Ergotamine (Migrainil): للصداع النصفي (قابض أوعية) وقابض للرحم. LSD: مهلوس."],
              ["Physostigmine (Eserine)", "بذور Physostigma venenosum (Leguminosae)", "بلورات عديمة اللون تذوب في الماء وغير ممتزجة بالإيثر البترولي. غير مستقر جداً خاصة في القلوي ← يتحلل إلى Eseroline (فينولي) + Methylamine + CO2. بالأكسدة/الضوء/الهواء ← Rubreserine (مادة حمراء) لذا يحفظ بعيداً عن الضوء والهواء.", "محاكي للباراسمبثاوي (مثبط لإنزيم Cholinesterase)؛ قابض لحدقة العين (Miotic)، ترياق للتسمم بالأتروبين، وعلاج ألزهايمر."],
              ["Vinca Alkaloids (Catharanthus)", "Monomeric: Vincamine (Oxybral) | Dimeric: Vinblastine (R = CH3) & Vincristine (R = CHO)", "Vinblastine: Vanillin/HCl ← وردي (Pink). Vincristine: Vanillin/HCl ← أصفر برتقالي (Orange-yellow). كلاهما مع Van Urk/H2SO4 ← بني محمر.", "تتداخل مع تصنيع DNA. Vincamine: ينشط الدورة الدموية المخية وتصلب الشرايين لكبار السن. Vinblastine: مرض هودجكن والسرطانات المقاومة. Vincristine: لوكيميا الأطفال."],
              ["Carboline: Harmine & Harmaline", "بذور Peganum harmala (Zygophyllaceae, 2-7%)", "Harmaline = 5,6-dihydroharmine (أقل رابطة مزدوجة واحدة من Harmine).", "الجرعات الصغيرة: مهدئة (Tranquillizing) | الجرعات الكبيرة: مهلوسة (Hallucinogenic)."],
              ["Carboline: Yohimbine & Reserpine", "Yohimbine: قلف Coryanthe yohimba (Rubiaceae) | Reserpine: جذور Rauwolfia serpentina (Apocynaceae)", "كلاهما ضمن الـ Diester alkaloids (مع Cocaine). تحلل Reserpine يعطي Reserpic acid + Trimethoxybenzoic acid + Methanol.", "Yohimbine: منشط جنسي (Aphrodisiac)."],
              ["Indole Amines: Psilocin, Psilocybin & Melatonin", "Psilocin (R=OH) & Psilocybin (R=OPO3H2) من فطر Psilocybe mexicana | Melatonin = N-acetyl-5-methoxytryptamine", "مشتقات التريبتامين البسيطة.", "Psilocin/Psilocybin: قلويدات مخدرة مهلوسة (Psychedelic). Melatonin: هرمون تنظيم الساعة البيولوجية وفارق التوقيت (Jet-lag)."]
            ]
          }
        },
        {
          heading: "4. الإيميدازول، الستيرويدية، البيورين، وBis-isoquinoline",
          bullets: [
            "<strong>Pilocarpine (Imidazole alkaloid من Histidine):</strong> من أوراق <span class='en'>Pilocarpus</span>. <strong>يميني الدوران (+)</strong>، سائل شراب زيتي ممتص للرطوبة، يمتزج بالماء والكحول والكلوروفورم. هو لاكتون حمض <span class='en'>Pilocarpic acid</span>: مع قلوي كاوٍ ← <span class='en'>Pilocarpic acid</span> | مع الأحماض ← <span class='en'>Pilocarpidine</span> | مع KMnO4 ← <span class='en'>Pilopic acid + Methylamine + NH3</span>. <strong>الاستخدامات:</strong> منبه مسكاريني مباشر غير انتقائي؛ في العيون يقلل الوهج الليلي بعد الليزك وزراعة العدسات، ويقبض الحدقة لعلاج <strong>Acute angle-closure glaucoma</strong>، ويوسّع شبكة التربيق لتصريف السائل المائي لعلاج <strong>Chronic open-angle glaucoma</strong>؛ وداخلياً معرّق (<span class='en'>Diaphoretic</span> في التهاب الكلى) ومحفز للعاب لعلاج جفاف الفم (<span class='en'>Dry mouth</span>).",
            "<strong>Solanum Steroidal Glycoalkaloids (Pseudoalkaloids - Solanaceae):</strong> مثل <strong>Solanine</strong> (Solanidine + ثلاثي السكر Solanose = glucose + galactose + rhamnose) و<strong>Solasodine</strong> (المماثل النيتروجيني <span class='en'>N-analogue</span> للـ <strong>Diosgenin</strong>). أهميتها التجارية: مواد بادئة (<span class='en'>Precursors</span>) لتصنيع الهرمونات الجنسية الستيرويدية والكورتيكويدات.",
            "<strong>Caffeine (Purine Pseudoalkaloid - 1,3,7-trimethylxanthine):</strong> من الشاي والقهوة والكولا. مسحوق/إبر بيضاء مرة وعديمة الرائحة، <strong>يتسامى بالحرارة بدون تحلل (<span class='en'>Sublimable without decomposition</span>)</strong>، يذوب في الماء والكلوروفورم. <strong>لا يترسب مع Mayer's reagent</strong> ويعطي <strong>Murexide test إيجابي (لون بنفسجي <span class='en'>Purple</span>)</strong>. يُفصل عن Theobromine وTheophylline باختلاف الذوبانية في الكلوروفورم والبنزين. الاستخدام: أشهر منشط CNS عالمياً، ومذيب للدهون (<span class='en'>Lipolytic</span>) في كريمات السيلوليت وشد الجلد وانتفاخ تحت العين.",
            "<strong>Ipecacuanha (Bis-isoquinoline):</strong> <strong>Emetine</strong> و<strong>2,3-(±)-Dehydroemetine (DHE)</strong> لعلاج الدوسنتاريا الأميبية (<span class='en'>Amoebic dysentery</span>) وعيبها الخطير هو <strong>السمية القلبية (<span class='en'>Cardiotoxicity</span>)</strong>."
          ]
        }
      ]
    },
    {
      id: "carb_glyc",
      code: "Carbs & Glyc",
      group: "carb_glyc",
      doctor: "د. هند داوود و أ.د. هالة حمودة",
      title: "الكربوهيدرات والجليكوسيدات (مراجعة الفاينال والميدتيرم عالية الأهمية)",
      subtitle: "All High-Yield Carbohydrates, Sugar Derivatives, GI Agents & All 8 Final Glycosides",
      blocks: [
        {
          heading: "1. الكربوهيدرات ومشتقاتها وعوامل الجهاز الهضمي (د. هند)",
          table: {
            headers: ["المركب", "النوع / المصدر / التحضير", "الاستخدامات والملاحظات الحاسمة"],
            rows: [
              ["Xylitol", "Pentose sugar alcohol | هدرجة Xylose", "صديق للأسنان: يعزز إعادة تمعدن المينا بنقل كالسيوم اللعاب (Tridentate ligand يرتبط بـ Ca2+) ويثبط بكتيريا Streptococcus mutans المسببة للتسوس."],
              ["Aurothioglucose vs Auranofin", "مشتقات الجلوكوز والذهب (رابطة S-Au)", "Aurothioglucose: حقن عضلي (I.M.) لالتهاب المفاصل الروماتويدي | Auranofin (Thio-beta-D-glucopyranosyl triethylphosphine gold tetra-acetate): فموي (Oral) لالتهاب المفاصل الروماتويدي."],
              ["Mannitol ومشتقاته", "Sugar alcohol من Manna | هدرجة تحفيزية لـ Mannose (CHO → CH2OH)", "لا يُمتص من الأمعاء ولا يعاد امتصاصه بالكلى. مدر بول أسموزي (Osmotic diuretic)، تشخيص وظائف الكلى، ملين فموي، سواغ للأقراص القابلة للمضغ. المشتقات: Mannitol hexanitrate (فموي 30 mg، موسع شرايين تاجية) | Mannitol nitrogen mustard (وريدي 50-100 mg، مضاد للأورام Antineoplastic)."],
              ["Glucosamine", "Amino sugar | القشريات والغضاريف ونخاع العظم (التحلل الحمضي للـ Chitin)", "سؤال ميدتيرم 2: علاج خشونة المفاصل (Osteoarthritis) فموياً ومنع تآكل الغضاريف؛ مادة بادئة للـ Glycosaminoglycans."],
              ["Calcium gluconate", "ملح الكالسيوم لحمض الجلوكونيك | أكسدة الجلوكوز عند C1 (تحليل كهربائي أو تخمر بكتيري تجاري مع CaCO3)", "سؤال ميدتيرم 2: مصدر للكالسيوم في حالات نقص الكالسيوم والتكزز (Tetany) وقصور الغدة الجاردرقية ونقص النساء والأطفال (فموي أو عضلي أو وريدي)."],
              ["Ferrous gluconate", "ملح الحديدوز (Fe2+) لحمض الجلوكونيك", "مقوٍ للدم (Haematinic) لأنيميا نقص الحديد؛ يتميز بأعراض معدية أقل (Less gastric distress) من أملاح الحديدوز الأخرى."],
              ["Glucuronic acid", "Sugar acid | أكسدة إنزيمية انتقائية للجلوكوز عند C6 (عكس Gluconic عند C1!)", "مكوّن في كبسولة المفصل والأوتار والسائل المفصلي؛ لتخفيف حالات التهاب المفاصل."],
              ["Ascorbic acid (Vit. C)", "الحمضيات والطماطم والبطاطس | يُحضّر صناعياً من الجلوكوز", "تصنيع الكولاجين والغضاريف، منع هشاشة الشعيرات الدموية، امتصاص الحديد غير الهيمي (Chelation)، المناعة (لا يعالج نزلات البرد الشائعة!)، ومضاد أكسدة غذائي ودوائي."],
              ["Lactose vs Lactulose", "Lactose: سكر ثنائي مختزل (beta-D-galactose 1→4 D-glucose) من شرش اللبن (Whey) | Lactulose: إعادة ترتيب قلوية لللاكتوز (تحويل الجلوكوز لفركتوز)", "Lactose: مخفف للأقراص وغذاء للرضع. Lactulose (سؤال ميدتيرم 2): يصل للقولون دون تغيير فتخمره البكتيريا لحمض لاكتيك وأسيتيك ← ملين أسموزي للإمساك المزمن ويخفض أمونيا الدم في الاعتلال الدماغي الكبدي."],
              ["Gum Tragacanth", "يتكون من Tragacanthin (ذائب في الماء، بدون methoxyl) وBassorin (غير ذائب، به methoxyl)", "عامل تعليق (Suspending agent)، رابط للحبوب، مستحلب، وملطف تجميلي. كلما زاد Bassorin زادت لزوجة المحلول."],
              ["Pectin / Chitosan / Sucralfate / Aminoglycosides / Inulin", "Pectin (قشر الحمضيات وتفل التفاح) | Chitosan (نزع أسيتيل الكيتين) | Sucralfate (ملح ألومنيوم لسكروز مكبرت) | Inulin (Compositae: linear beta-1,2 fructosan)", "Pectin: للدوسنتاريا والإسهال مع الكاولين (Kapect) وملين حجمي (يمتز السموم غروانياً). Chitosan: رابط للدهون للتخسيس (Chitocal, Merti). Sucralfate: لقرحة المعدة والاثنى عشر وأشهر عرض جانبي له هو الإمساك (Constipation). Aminoglycosides: قطبية جداً لا تُمتص فتعمل كمطهر معوي موضعي (Streptoquin)."]
            ]
          }
        },
        {
          heading: "2. الجليكوسيدات المطلوبة للفاينال (8 جليكوسيدات - د. هالة)",
          bullets: [
            "<strong>الاختبارات العامة للجليكوسيدات:</strong> اختبار <strong>Molisch إيجابي (+)</strong> دائماً؛ واختبار <strong>Fehling سلبي (-) قبل التحلل المائي</strong> ويصبح <strong>إيجابياً (+) بعد التحلل المائي</strong> لتحرر السكر المختزل."
          ],
          table: {
            headers: ["الجليكوسيد", "التصنيف والمصدر", "التفاعلات والاختبارات المميزة", "الاستخدامات"],
            rows: [
              ["Salicin", "Phenolic O-glycoside (beta-glucoside, monoside, primary) | Salix fragilis", "إنزيم Emulsin ← Saligenin + Glucose. مع الحمض قد يكوّن Saliretin. في الجسم يتأكسد إلى Salicylic acid.", "مسكن وخافض حرارة؛ ليس مسيّلاً للدم (Not blood thinner) ومفعوله أثبت ونزيفه المعدي أقل من الأسبرين."],
              ["Arbutin", "Phenolic O-glycoside (Hydroquinone beta-D-glucoside) | Bearberry leaves (Uva Ursi)", "بالتحلل المائي يعطي Hydroquinone + Glucose.", "أحد أهم الجليكوسيدات الفينولية (Genin = Hydroquinone)."],
              ["Sinigrin", "Thioglycoside / S-glycoside (ملح K+؛ عكس Sinalbin ملح Sinapine) | Black mustard", "اختبار AgNO3 ← راسب أسود (Black ppt). إنزيم Myrosinase ← Allyl isothiocyanate (زيت طيار لاذع) + Glucose + K acid sulphate.", "محمّر ومهيج موضعي (Rubefacient / Counterirritant)."],
              ["Amygdalin", "Cyanogenic glycoside (D-mandelonitrile gentiobioside: 2 beta-glucose 1→6) | Bitter almond (Prunus amygdalus)", "اختبار Guignard: ورقة بيكرات صفراء ← أحمر طوبي (Brick-red) بسبب HCN. إنزيم Amygdalase ← Glucose + Prunasin ← Prunase ← Glucose + Benzaldehyde + HCN. (أو Prunase مباشرة ← Gentiobiose + Benzaldehyde + HCN؛ أو Emulsin/حمض ← 2 Glucose + Benzaldehyde + HCN).", "مصدر زيت اللوز المر (بعد إزالة HCN السام)."],
              ["Diosgenin", "Steroidal sapogenin (27 C) | جذور Dioscorea (السكر يرتبط عادة عند C3)", "النظير غير النيتروجيني للـ Solasodine.", "مادة بادئة (Starting material) لتصنيع الكورتيكوستيرويدات والهرمونات الجنسية."],
              ["Glycyrrhizin", "Triterpenoid saponin (Genin: beta-glycyrrhetinic acid + 2 glucuronic acid; أملاح Ca/K/Na) | Liquorice (العرقسوس)", "مشتق Carbenoxolone = إستر حمض السكسينيك مع glycyrrhetinic acid (لعلاج قرحة المعدة).", "ملطف (Demulcent)، طارد للبلغم، مضاد للتقلصات، لقرحة المعدة والروماتيزم والالتهابات."],
              ["Diosmin", "Flavone glycoside (رابطة مزدوجة C2=C3؛ Genin: Diosmetin + Rutinose = glucose + rhamnose)", "اختبارات الفلافونويدات: أصفر كثيف مع القلوي وفلورة قوية تحت UV.", "فيتامين P: هشاشة الشعيرات الدموية، نزيف الأنف، البواسير، والدوالي."],
              ["Hesperidin", "Flavanone glycoside (رابطة مشبعة C2-C3؛ Genin: Hesperetin + Rutinose) | Citrus (Rutaceae)", "أصفر كثيف مع القلوي وفلورة قوية تحت UV.", "فيتامين P: هشاشة الشعيرات، البواسير، الدوالي، نزيف الأنف، واضطرابات التجلط ونقص الصفائح."]
            ]
          }
        }
      ]
    }
  ],

  /* ========================================================================
     2. أطلس الـ 45 Final Structure المطلوبين للفاينال (بصورهم المستخرجة بدقة)
     ======================================================================== */
  structures: [
    // --- 1. Carbohydrates (11) ---
    {
      id: "s01", name: "Xylitol", group: "carbs", groupLabel: "Carbohydrates (Dr. Hend)",
      ref: "Lec 1 | S8-9", img: "assets/structures/xylitol.png",
      chemClass: "Pentose sugar alcohol", pathway: "-", source: "-",
      props: "5-carbon open-chain polyol (5 OH groups).",
      uses: "Tooth-friendly: promotes enamel remineralization by salivary Ca2+ transport; inhibits Streptococcus mutans (tooth decay).",
      tests: "-",
      reactions: "Prepared by hydrogenation of xylose. Acts as a tridentate ligand binding Ca2+."
    },
    {
      id: "s02", name: "Aurothioglucose", group: "carbs", groupLabel: "Carbohydrates (Dr. Hend)",
      ref: "Lec 1 | S12", img: "assets/structures/aurothioglucose.png",
      chemClass: "Gold thioglucose (S-Au linkage)", pathway: "-", source: "-",
      props: "Glucose ring linked directly to -S-Au at C1.",
      uses: "I.M. treatment of rheumatic arthritis (contrast oral Auranofin).",
      tests: "-", reactions: "-"
    },
    {
      id: "s03", name: "Auranofin", group: "carbs", groupLabel: "Carbohydrates (Dr. Hend)",
      ref: "Lec 1 | S13", img: "assets/structures/auranofin.png",
      chemClass: "Thio-beta-D-glucopyranosyl (triethylphosphine) gold 2,3,4,6-tetra-acetate", pathway: "-", source: "-",
      props: "Acetylated glucose + S-Au <- P(C2H5)3 group.",
      uses: "Oral treatment of rheumatic arthritis (contrast I.M. Aurothioglucose).",
      tests: "-", reactions: "-"
    },
    {
      id: "s04", name: "Mannitol", group: "carbs", groupLabel: "Carbohydrates (Dr. Hend)",
      ref: "Lec 1 | S17-21", img: "assets/structures/mannitol.png",
      chemClass: "Hexose sugar alcohol", pathway: "-", source: "Manna",
      props: "Not reabsorbed in renal tubules (excreted unchanged); not absorbed from GIT.",
      uses: "Osmotic diuretic; diagnostic kidney function agent; oral laxative; excipient in chewable tablets.",
      tests: "-",
      reactions: "Catalytic hydrogenation of mannose (CHO -> CH2OH). Derivatives: Mannitol hexanitrate (coronary vasodilator, oral 30 mg); Mannitol nitrogen mustard (antineoplastic, I.V. 50-100 mg)."
    },
    {
      id: "s05", name: "Glucosamine", group: "carbs", groupLabel: "Carbohydrates (Dr. Hend)",
      ref: "Lec 1 | S24-25", img: "assets/structures/glucosamine.png",
      chemClass: "Amino sugar (-NH2 at C2)", pathway: "-", source: "Shellfish, cartilage and bone marrow",
      props: "Pyranose ring with -NH2 at C2.",
      uses: "Oral osteoarthritis treatment; prevention of cartilage degeneration.",
      tests: "-",
      reactions: "Prepared by acidic hydrolysis of chitin. Precursor of glycosaminoglycans."
    },
    {
      id: "s06", name: "Calcium gluconate", group: "carbs", groupLabel: "Carbohydrates (Dr. Hend)",
      ref: "Lec 1 | S26-28, 37", img: "assets/structures/calcium-gluconate.png",
      chemClass: "Calcium salt of gluconic acid", pathway: "-", source: "-",
      props: "Two gluconate anions complexed with Ca2+.",
      uses: "Calcium source in deficiency (tetany, parathyroid deficiency, women & children); oral, I.M., or I.V.",
      tests: "-",
      reactions: "Oxidation of glucose at C1: electrolytic oxidation with CaCO3, or commercial bacterial fermentation with CaCO3."
    },
    {
      id: "s07", name: "Ferrous gluconate", group: "carbs", groupLabel: "Carbohydrates (Dr. Hend)",
      ref: "Lec 1 | S29, 37", img: "assets/structures/ferrous-gluconate.png",
      chemClass: "Ferrous (Fe2+) salt of gluconic acid", pathway: "-", source: "-",
      props: "Two gluconate anions complexed with Fe2+.",
      uses: "Haematinic for iron-deficiency anaemia; causes less gastric distress than other ferrous salts.",
      tests: "-", reactions: "-"
    },
    {
      id: "s08", name: "Glucuronic acid", group: "carbs", groupLabel: "Carbohydrates (Dr. Hend)",
      ref: "Lec 1 | S30-31, 37", img: "assets/structures/glucuronic-acid.png",
      chemClass: "Sugar acid (uronic acid: -COOH at C6, -CHO at C1)", pathway: "-", source: "Component of joint capsule, tendon and joint fluid",
      props: "Aldehyde at C1 and carboxylic acid at C6.",
      uses: "Relief of arthritic conditions.",
      tests: "-",
      reactions: "Selective enzymatic oxidation of glucose at C6 (contrast gluconic acid: oxidation at C1)."
    },
    {
      id: "s09", name: "Ascorbic acid (Vitamin C)", group: "carbs", groupLabel: "Carbohydrates (Dr. Hend)",
      ref: "Lec 1 | S32-34", img: "assets/structures/ascorbic-acid.png",
      chemClass: "Ascorbic acid (lactone enediol)", pathway: "-", source: "Citrus fruits, tomatoes, potatoes",
      props: "5-membered unsaturated lactone with enediol group.",
      uses: "Collagen synthesis; cartilage development; prevents capillary fragility; non-heme iron absorption (chelation); immunity (does NOT cure common cold); food/pharma antioxidant.",
      tests: "-",
      reactions: "Synthetic preparation from glucose."
    },
    {
      id: "s10", name: "Lactose", group: "carbs", groupLabel: "Carbohydrates (Dr. Hend)",
      ref: "Lec 1 | S41-43", img: "assets/structures/lactose.png",
      chemClass: "Reducing disaccharide (beta-D-galactose 1->4 D-glucose)", pathway: "-", source: "Whey (milk by-product)",
      props: "Free anomeric carbon on glucose; crystallizes on evaporation.",
      uses: "Diluent in tablets and powders; nutrient in infant formula.",
      tests: "-", reactions: "-"
    },
    {
      id: "s11", name: "Lactulose", group: "carbs", groupLabel: "Carbohydrates (Dr. Hend)",
      ref: "Lec 1 | S44-47", img: "assets/structures/lactulose.png",
      chemClass: "Semisynthetic disaccharide (galactose + fructose)", pathway: "-", source: "Semisynthetic from lactose",
      props: "Reaches colon unchanged.",
      uses: "Osmotic laxative for chronic constipation; lowers blood ammonia in portal-systemic encephalopathy.",
      tests: "-",
      reactions: "Prepared by alkaline rearrangement of lactose (glucose -> fructose). Colon bacteria form lactic & acetic acids, increasing osmotic pressure."
    },

    // --- 2. Alkaloids (12) ---
    {
      id: "s12", name: "Ephedrine", group: "alkaloids", groupLabel: "Alkaloids (Dr. Hend)",
      ref: "Lec 1 | S14-22", img: "assets/structures/ephedrine.png",
      chemClass: "Phenylalkylamine protoalkaloid; erythro (1R,2S)", pathway: "Phenylalanine", source: "Ephedra species (30-90% with isomers)",
      props: "Natural D-(-) most active; free base is the only steam-volatile solid alkaloid. HCl less soluble in CHCl3/alcohol & oxalate less soluble in water than pseudoephedrine.",
      uses: "Bronchodilator (asthma), hay fever, nasal decongestant; orally active & longer acting than adrenaline. Avoid in hypertension/angina and with MAOIs, digoxin, quinidine, caffeine.",
      tests: "Mayer's: no ppt except in concentrated solutions.",
      reactions: "Base + CHCl3 -> ephedrine HCl + toxic phosgene; interconverts with pseudoephedrine using 25% HCl."
    },
    {
      id: "s13", name: "Pseudoephedrine", group: "alkaloids", groupLabel: "Alkaloids (Dr. Hend)",
      ref: "Lec 1 | S14-22", img: "assets/structures/pseudoephedrine.png",
      chemClass: "Phenylalkylamine protoalkaloid; threo (1S,2S), L-(+)", pathway: "Phenylalanine", source: "Ephedra species & Catha",
      props: "Diastereomer of ephedrine; HCl more soluble in CHCl3/alcohol & oxalate more soluble in water than ephedrine.",
      uses: "Nasal decongestant in cold/flu preparations (Congestal, Panadol Cold & Flu, Brufen Cold); much less beta effect, similar alpha effect on nasal vessels.",
      tests: "-",
      reactions: "Separated from ephedrine by steam distillation and fractional crystallization of HCl or oxalate salts."
    },
    {
      id: "s14", name: "Nicotine", group: "alkaloids", groupLabel: "Alkaloids (Dr. Hend)",
      ref: "Lec 1 | S41-44", img: "assets/structures/nicotine.png",
      chemClass: "Pyridine + N-methylpyrrolidine (3ry amine, 2 N atoms)", pathway: "True alkaloid", source: "Nicotiana tabacum leaves (~75% of total alkaloids)",
      props: "Strong base, very hygroscopic steam-volatile liquid, highly toxic.",
      uses: "Little medicinal use; mainly insecticide/pesticide (spray or vapour).",
      tests: "Van Urk (PDMAB): red then violet. Iodine in ether: oily periodide -> crystals blue in reflected light.",
      reactions: "Tertiary amine -> does NOT form nitroso derivative with cold sat. NaNO2 + dil. HCl (unlike nornicotine & anabasine)."
    },
    {
      id: "s15", name: "Nornicotine", group: "alkaloids", groupLabel: "Alkaloids (Dr. Hend)",
      ref: "Lec 1 | S42-43", img: "assets/structures/nornicotine.png",
      chemClass: "Tobacco alkaloid; 2ry amine (N-H replaces N-CH3)", pathway: "True alkaloid", source: "Nicotiana tabacum leaves",
      props: "Steam-volatile liquid, secondary amine.",
      uses: "Minor tobacco alkaloid; key exam example of nor- nomenclature (loss of N-CH3).",
      tests: "Cold sat. NaNO2 + dil. HCl -> forms N-nitroso derivative (separation from 3ry nicotine).",
      reactions: "-"
    },
    {
      id: "s16", name: "Caffeine", group: "alkaloids", groupLabel: "Alkaloids (Dr. Hend)",
      ref: "Lec 2 | S49-56", img: "assets/structures/caffeine.png",
      chemClass: "Purine pseudoalkaloid (1,3,7-trimethylxanthine)", pathway: "Not from amino acids (Pseudoalkaloid)", source: "Tea, coffee, kola",
      props: "Bitter odorless white powder/needles; sublimes without decomposition; soluble in water & CHCl3; weak base.",
      uses: "CNS stimulant (most widely consumed psychoactive substance); lipolytic in cellulite/slimming & eye creams.",
      tests: "Mayer's: NO ppt. Murexide test: purple color.",
      reactions: "Separated from theobromine & theophylline using chloroform/benzene solubility."
    },
    {
      id: "s17", name: "Physostigmine (Eserine)", group: "alkaloids", groupLabel: "Alkaloids (Dr. Hend)",
      ref: "Lec 3 | S15-18", img: "assets/structures/physostigmine.png",
      chemClass: "Indole alkaloid (carbamate ester)", pathway: "Tryptophan", source: "Physostigma venenosum seeds (Leguminosae)",
      props: "Colorless water-soluble crystals (immiscible in petroleum ether); very unstable in alkaline solution; protect from air & light.",
      uses: "Indirect parasympathomimetic (cholinesterase inhibitor); miotic; antidote to atropine intoxication; Alzheimer's disease.",
      tests: "Photo-oxidation / air / light -> Rubreserine (red coloring matter).",
      reactions: "Alkaline hydrolysis -> eseroline (phenolic) + methylamine + CO2."
    },
    {
      id: "s18", name: "Vincristine", group: "alkaloids", groupLabel: "Alkaloids (Dr. Hend)",
      ref: "Lec 3 | S20-24", img: "assets/structures/vincristine.png",
      chemClass: "Dimeric indole alkaloid (R = CHO formyl)", pathway: "Tryptophan", source: "Catharanthus roseus (Vinca)",
      props: "Dimeric indole differing from vinblastine ONLY in R = CHO (formyl) instead of CH3.",
      uses: "Antineoplastic (interferes with DNA synthesis): childhood leukaemia.",
      tests: "Vanillin/HCl: orange-yellow. Van Urk (PDAB) / conc. H2SO4: reddish-brown.",
      reactions: "Contrast Vinblastine (R = CH3, Vanillin/HCl pink) and monomeric Vincamine (Oxybral)."
    },
    {
      id: "s19", name: "Vinblastine", group: "alkaloids", groupLabel: "Alkaloids (Dr. Hend)",
      ref: "Lec 3 | S20-24", img: "assets/structures/vinblastine.png",
      chemClass: "Dimeric indole alkaloid (R = CH3 methyl)", pathway: "Tryptophan", source: "Catharanthus roseus (Vinca)",
      props: "Dimeric indole with R = CH3 (methyl).",
      uses: "Antineoplastic: Hodgkin's disease and carcinoma resistant to other therapy.",
      tests: "Vanillin/HCl: pink. Van Urk: reddish-brown.",
      reactions: "Contrast Vincristine (R = CHO, Vanillin/HCl orange-yellow)."
    },
    {
      id: "s20", name: "Harmine", group: "alkaloids", groupLabel: "Alkaloids (Dr. Hend)",
      ref: "Lec 3 | S30-31", img: "assets/structures/harmine.png",
      chemClass: "beta-Carboline indole alkaloid (fully aromatic ring)", pathway: "Tryptophan", source: "Peganum harmala seeds (Zygophyllaceae, 2-7%)",
      props: "More unsaturated than harmaline (extra double bond at C5=C6).",
      uses: "Small doses: tranquillizing; large doses: hallucinogenic.",
      tests: "-", reactions: "-"
    },
    {
      id: "s21", name: "Harmaline", group: "alkaloids", groupLabel: "Alkaloids (Dr. Hend)",
      ref: "Lec 3 | S30-31", img: "assets/structures/harmaline.png",
      chemClass: "beta-Carboline indole alkaloid (5,6-dihydroharmine)", pathway: "Tryptophan", source: "Peganum harmala seeds (Zygophyllaceae)",
      props: "One fewer double bond than harmine (saturated C5-C6).",
      uses: "Small doses: tranquillizing; large doses: hallucinogenic.",
      tests: "-", reactions: "-"
    },
    {
      id: "s22", name: "Yohimbine", group: "alkaloids", groupLabel: "Alkaloids (Dr. Hend)",
      ref: "Lec 3 | S32", img: "assets/structures/yohimbine.png",
      chemClass: "Carboline/indole alkaloid (methyl ester + free OH; listed in diester note)", pathway: "Tryptophan", source: "Coryanthe yohimba bark (Rubiaceae)",
      props: "Stereochemistry distinguishes it from related alkaloids.",
      uses: "Aphrodisiac.",
      tests: "-", reactions: "-"
    },
    {
      id: "s23", name: "Pilocarpine", group: "alkaloids", groupLabel: "Alkaloids (Dr. Hend)",
      ref: "Lec 3 | S43-46", img: "assets/structures/pilocarpine.png",
      chemClass: "Imidazole alkaloid (lactone of pilocarpic acid)", pathway: "Histidine", source: "Pilocarpus leaves",
      props: "Dextrorotatory (+); hygroscopic oily/syrupy liquid; miscible with water, alcohol, CHCl3.",
      uses: "Direct nonselective muscarinic agonist; miotic for acute angle-closure & chronic open-angle glaucoma; reduces night glare after eye surgery; diaphoretic (nephritis); dry mouth.",
      tests: "-",
      reactions: "Caustic alkali -> pilocarpic acid; acids -> pilocarpidine; KMnO4 -> pilopic acid + methylamine + NH3."
    },

    // --- 3. Glycosides (8) ---
    {
      id: "s24", name: "Salicin", group: "glycosides", groupLabel: "Glycosides (Dr. Hala)",
      ref: "Lec 1 | S21-25", img: "assets/structures/salicin.png",
      chemClass: "Phenolic O-glycoside (beta-glucoside, monoside, primary)", pathway: "-", source: "Salix fragilis (Willow bark)",
      props: "Ortho-hydroxymethyl phenyl beta-D-glucoside.",
      uses: "Analgesic, antipyretic; NOT a blood thinner; steadier action & less gastric haemorrhage than aspirin.",
      tests: "General glycosides: Molisch (+); Fehling (-) before hydrolysis, (+) after.",
      reactions: "Emulsin -> saligenin + glucose. Acid -> may form saliretin. In body: oxidation -> salicylic acid."
    },
    {
      id: "s25", name: "Arbutin", group: "glycosides", groupLabel: "Glycosides (Dr. Hala)",
      ref: "Lec 1 | S28", img: "assets/structures/arbutin.png",
      chemClass: "Phenolic O-glycoside (hydroquinone beta-D-glucoside)", pathway: "-", source: "Bearberry leaves (Uva Ursi)",
      props: "Para-hydroxyphenyl beta-D-glucoside (genin = hydroquinone).",
      uses: "Urinary antiseptic phenolic glycoside (hydroquinone genin).",
      tests: "Molisch (+); Fehling (+) after hydrolysis.",
      reactions: "Hydrolysis -> hydroquinone + glucose."
    },
    {
      id: "s26", name: "Sinigrin", group: "glycosides", groupLabel: "Glycosides (Dr. Hala)",
      ref: "Lec 1 | S34-40; VO 1 S42", img: "assets/structures/sinigrin.png",
      chemClass: "Thioglycoside (S-glycoside, K+ salt)", pathway: "-", source: "Black mustard seeds",
      props: "Potassium salt (contrast sinalbin: sinapine salt).",
      uses: "Rubefacient / counterirritant (mustard oil, plasters).",
      tests: "AgNO3: black precipitate.",
      reactions: "Myrosinase + H2O -> allyl isothiocyanate (pungent volatile oil) + glucose + KHSO4."
    },
    {
      id: "s27", name: "Amygdalin", group: "glycosides", groupLabel: "Glycosides (Dr. Hala)",
      ref: "Lec 1 | S41-46; VO 1 S40", img: "assets/structures/amygdalin.png",
      chemClass: "Cyanogenic glycoside (D-mandelonitrile gentiobioside)", pathway: "-", source: "Bitter almond (Prunus amygdalus) & apricot kernels",
      props: "2 beta-glucose units linked (1->6) [gentiobiose] attached to mandelonitrile.",
      uses: "Source of bitter almond oil (benzaldehyde after removing toxic HCN).",
      tests: "Guignard test: yellow sodium picrate paper -> brick-red (HCN).",
      reactions: "Amygdalase -> glucose + prunasin -> prunase -> glucose + benzaldehyde + HCN. Direct prunase -> gentiobiose + benzaldehyde + HCN. Emulsin/acid -> 2 glucose + benzaldehyde + HCN."
    },
    {
      id: "s28", name: "Diosgenin", group: "glycosides", groupLabel: "Glycosides (Dr. Hala)",
      ref: "Lec 2 | S11-12", img: "assets/structures/diosgenin.png",
      chemClass: "Steroidal sapogenin (27 carbons)", pathway: "-", source: "Dioscorea rhizome",
      props: "Spirostane steroidal skeleton; saponin sugar normally attached at C3-OH.",
      uses: "Starting material for synthesis of corticosteroids and sex hormones.",
      tests: "-",
      reactions: "Compare Solasodine (N-analogue of diosgenin)."
    },
    {
      id: "s29", name: "Glycyrrhizin", group: "glycosides", groupLabel: "Glycosides (Dr. Hala)",
      ref: "Lec 2 | S13-17", img: "assets/structures/glycyrrhizin.png",
      chemClass: "Triterpenoid saponin (beta-glycyrrhetinic acid + 2 glucuronic acids)", pathway: "-", source: "Liquorice (sweet principle; Ca/K/Na salts)",
      props: "Pentacyclic triterpenoid linked to 2 glucuronic acid units.",
      uses: "Demulcent, expectorant, antispasmodic; gastric ulcer, rheumatic arthritis, inflammation.",
      tests: "-",
      reactions: "Carbenoxolone = succinic acid ester of glycyrrhetinic acid (used for gastric ulcer)."
    },
    {
      id: "s30", name: "Diosmin", group: "glycosides", groupLabel: "Glycosides (Dr. Hala)",
      ref: "Lec 2 | S21-29", img: "assets/structures/diosmin.png",
      chemClass: "Flavone glycoside (unsaturated C2=C3 double bond)", pathway: "-", source: "-",
      props: "Genin = diosmetin; sugar = rutinose (glucose + rhamnose).",
      uses: "Vitamin P: capillary fragility, nosebleed, haemorrhoids, varicose veins.",
      tests: "Flavonoids: intense yellow color with alkali; strong UV fluorescence.",
      reactions: "Compare Hesperidin (flavanone: saturated C2-C3)."
    },
    {
      id: "s31", name: "Hesperidin", group: "glycosides", groupLabel: "Glycosides (Dr. Hala)",
      ref: "Lec 2 | S26-30", img: "assets/structures/hesperidin.png",
      chemClass: "Flavanone glycoside (saturated C2-C3 single bond)", pathway: "-", source: "Citrus (Rutaceae)",
      props: "Genin = hesperetin; sugar = rutinose (glucose + rhamnose).",
      uses: "Vitamin P: capillary fragility, haemorrhoids, varicose veins, nosebleed, coagulation/thrombopenia.",
      tests: "Flavonoids: intense yellow with alkali; strong UV fluorescence.",
      reactions: "Compare Diosmin (flavone: C2=C3 double bond)."
    },

    // --- 4. Volatile Oils (14) ---
    {
      id: "s32", name: "Anethole", group: "vo", groupLabel: "Volatile Oils (Dr. Hala)",
      ref: "Lec 1 | S49-55, 64-65; Lec 3 | S26", img: "assets/structures/anethole.png",
      chemClass: "Aromatic phenolic ether (phenylpropanoid C6-C3)", pathway: "Shikimic acid", source: "Anise, fennel & star anise oils",
      props: "Anise oil is heavier than water; readily crystallizable (congeals on cooling). Conjugated propenyl double bond (contrast estragole).",
      uses: "Flavoring for mouthwashes, gargles, foods and beverages.",
      tests: "Congealing point assesses crystallizable anethole content.",
      reactions: "Isomer of estragole (differ in double bond location)."
    },
    {
      id: "s33", name: "Safrole", group: "vo", groupLabel: "Volatile Oils (Dr. Hala)",
      ref: "Lec 1 | S24, 64-65; Lec 3 | S29", img: "assets/structures/safrole.png",
      chemClass: "Aromatic methylenedioxy phenylpropanoid (allyl side chain)", pathway: "Shikimic acid", source: "Sassafras oil (lemon odor)",
      props: "Benzodioxole (methylenedioxy) ring + allyl side chain.",
      uses: "Formerly flavoring; BANNED by FDA & IFRA (food, soap, perfumes) due to liver carcinogenicity.",
      tests: "-", reactions: "-"
    },
    {
      id: "s34", name: "Myrcene", group: "vo", groupLabel: "Volatile Oils (Dr. Hala)",
      ref: "Lec 2 | S4-5", img: "assets/structures/myrcene.png",
      chemClass: "Acyclic monoterpene hydrocarbon (C10, 2 isoprene units)", pathway: "Mevalonic acid", source: "Hop oil & bay oil (ورق اللورا)",
      props: "Liquid; unstable in air, readily polymerizes to rubber-like polymers.",
      uses: "Rarely used in perfumery (unstable); rubber-like polymers industrially; analgesic activity.",
      tests: "NOCl -> crystalline nitrosochloride adduct.", reactions: "-"
    },
    {
      id: "s35", name: "alpha-Pinene", group: "vo", groupLabel: "Volatile Oils (Dr. Hala)",
      ref: "Lec 2 | S11-12; VO 1 S49-59", img: "assets/structures/alpha-pinene.png",
      chemClass: "Bicyclic monoterpene HC - Class II (6 + 4 membered ring, C10)", pathway: "Mevalonic acid", source: "Turpentine oil of Coniferae",
      props: "Turpentine oil lighter than water; susceptible to oxidation in storage (forms allergenic hydroperoxides).",
      uses: "Starting material for borneol, camphor and alpha-terpineol; component of Rowachol.",
      tests: "NOCl -> nitrosochloride adduct.", reactions: "-"
    },
    {
      id: "s36", name: "Camphene", group: "vo", groupLabel: "Volatile Oils (Dr. Hala)",
      ref: "Lec 2 | S13, 15", img: "assets/structures/camphene.png",
      chemClass: "Bicyclic monoterpene HC - Class III (6 + 5 membered ring, C10)", pathway: "Mevalonic acid", source: "Nutmeg oil",
      props: "ONLY solid crystalline terpene hydrocarbon.",
      uses: "Fragrances, food additive; component of Rowachol (dissolves cholesterol gallstones & reduces biliary spasm).",
      tests: "-",
      reactions: "Rowachol contains: pinene, camphene, cineole, menthone, menthol, borneol."
    },
    {
      id: "s37", name: "alpha-Farnesene", group: "vo", groupLabel: "Volatile Oils (Dr. Hala)",
      ref: "Lec 2 | S17", img: "assets/structures/alpha-farnesene.png",
      chemClass: "Acyclic sesquiterpene hydrocarbon (C15, 3 isoprene units)", pathway: "Mevalonic acid", source: "Coat of green apples",
      props: "Higher boiling fraction (sesquiterpene); characteristic green-apple smell.",
      uses: "Responsible for green apple aroma.",
      tests: "-", reactions: "-"
    },
    {
      id: "s38", name: "Zingiberene", group: "vo", groupLabel: "Volatile Oils (Dr. Hala)",
      ref: "Lec 2 | S18-19", img: "assets/structures/zingiberene.png",
      chemClass: "Monocyclic sesquiterpene hydrocarbon (C15, 3 isoprene units)", pathway: "Mevalonic acid", source: "Ginger root oil",
      props: "Monocyclic C15 hydrocarbon with conjugated ring diene.",
      uses: "Carminative, digestive, expectorant, antiseptic, anti-inflammatory; rheumatism, nausea, travel/sea sickness, cough, sore throat, colic.",
      tests: "-", reactions: "-"
    },
    {
      id: "s39", name: "Geraniol", group: "vo", groupLabel: "Volatile Oils (Dr. Hala)",
      ref: "Lec 2 | S25, 31-32", img: "assets/structures/geraniol.png",
      chemClass: "Acyclic primary monoterpene alcohol (trans isomer)", pathway: "Mevalonic acid", source: "Geranium, neroli & lemon oils",
      props: "Primary alcohol, trans configuration at C2=C3.",
      uses: "Perfumery, especially synthetic rose scents.",
      tests: "Anhydrous CaCl2 -> crystalline addition product (water regenerates geraniol). Nerol & citronellol are NEGATIVE.",
      reactions: "1ry alcohol + phthalic anhydride on steam bath in dil. benzene -> phthalate ester."
    },
    {
      id: "s40", name: "Nerol", group: "vo", groupLabel: "Volatile Oils (Dr. Hala)",
      ref: "Lec 2 | S25, 31-32", img: "assets/structures/nerol.png",
      chemClass: "Acyclic primary monoterpene alcohol (cis isomer of geraniol)", pathway: "Mevalonic acid", source: "Neroli, geranium & lemon oils",
      props: "Primary alcohol, cis configuration at C2=C3.",
      uses: "Perfumery, synthetic rose scents.",
      tests: "Anhydrous CaCl2 -> NO crystalline addition product (contrast geraniol).",
      reactions: "1ry alcohol + phthalic anhydride on steam bath in dil. benzene -> phthalate ester."
    },
    {
      id: "s41", name: "Menthol", group: "vo", groupLabel: "Volatile Oils (Dr. Hala)",
      ref: "Lec 2 | S34-37", img: "assets/structures/menthol.png",
      chemClass: "Monocyclic secondary monoterpene alcohol (p-menthane)", pathway: "Mevalonic acid", source: "Japanese peppermint oil",
      props: "Cooling effect; isolated by cooling 3 times (+15, +5, -10°C) + centrifugation. Separated from thymol in CHCl3 layer after NaOH.",
      uses: "Local antipruritic, counterirritant, antiseptic, decongestant & expectorant (bronchitis, sinusitis); in Rowachol & Moov.",
      tests: "-",
      reactions: "2ry alcohol + phthalic anhydride at 120-130°C (contrast 1ry on steam bath)."
    },
    {
      id: "s42", name: "Camphor", group: "vo", groupLabel: "Volatile Oils (Dr. Hala)",
      ref: "Lec 3 | S15-18", img: "assets/structures/camphor.png",
      chemClass: "Bicyclic monoterpene ketone (C10)", pathway: "Mevalonic acid", source: "Camphor tree wood and leaves",
      props: "Natural: d (dextrorotatory), no Cl-. Synthetic: dl (racemic), traces of Cl-.",
      uses: "Rubefacient, counterirritant, weak antiseptic, mild local anaesthetic; in Paregoric (0.4 mg/mL morphine, antidiarrheal/analgesic).",
      tests: "1% Vanillin/HCl + heat: Natural -> yellow -> blue/green -> indigo blue; Synthetic -> yellow only.",
      reactions: "General ketone assay: Na bisulphite (Cassia flask) or hydroxylamine HCl."
    },
    {
      id: "s43", name: "Eugenol", group: "vo", groupLabel: "Volatile Oils (Dr. Hala)",
      ref: "Lec 3 | S23-24; VO 1 S52, 64", img: "assets/structures/eugenol.png",
      chemClass: "Aromatic phenol (free phenolic OH, phenylpropanoid)", pathway: "Shikimic acid", source: "Clove oil & cinnamon leaf oil",
      props: "Clove oil is heavier than water; acidic phenol dissolves in aq. fixed alkali (phenolate).",
      uses: "Dental local antiseptic, analgesic & anaesthetic; ZnO + eugenol temporary filling paste; starting material for vanillin.",
      tests: "Phenol assay: shaken with aq. caustic alkali in Cassia flask (volume by difference).",
      reactions: "-"
    },
    {
      id: "s44", name: "Cineole (Eucalyptol)", group: "vo", groupLabel: "Volatile Oils (Dr. Hala)",
      ref: "Lec 3 | S31-33; VO 1 S54-55", img: "assets/structures/cineole.png",
      chemClass: "Monoterpene oxide / cyclic ether (1,8-oxide)", pathway: "Mevalonic acid", source: "Eucalyptus oil",
      props: "Readily crystallizable; assessed by congealing point.",
      uses: "Internal expectorant, inhalation in bronchitis, local antiseptic (nose, throat, skin); in Rowachol.",
      tests: "Assay: forms solid loose complex with H3PO4 (lowering freezing point); hot water liberates cineole -> measured in Cassia flask.",
      reactions: "-"
    },
    {
      id: "s45", name: "Ascaridole", group: "vo", groupLabel: "Volatile Oils (Dr. Hala)",
      ref: "Lec 3 | S34-35", img: "assets/structures/ascaridole.png",
      chemClass: "Monoterpene peroxide (O-O bridge)", pathway: "Mevalonic acid", source: "Chenopodium oil",
      props: "Endoperoxide bridge; explosive reaction with acidified KI if not cooled.",
      uses: "Anthelmintic against hookworm and roundworm (medical & veterinary).",
      tests: "Iodometric assay: acidified KI liberates I2 -> titrated with Na2S2O3; MUST keep at -3°C (vigorous & explosive!).",
      reactions: "-"
    }
  ],

  /* ========================================================================
     3. قسم البصمجة (شفرات سريعة + مقارنات + أرقام وعائلات + فخاخ صح وغلط)
     ======================================================================== */
  basmaga: {
    triggers: [
      // --- Chemical Tests & Color Reactions ---
      { group: "tests", clue: "Marquis reagent -> Orange color", answer: "Mescaline (Protoalkaloid from Peyote / mescal buttons)" },
      { group: "tests", clue: "Marquis OR Froehde reagent -> Red color", answer: "Lobeline (Piperidine alkaloid from Indian tobacco)" },
      { group: "tests", clue: "FeCl3 -> Green color + (Conc. H2SO4 + sucrose -> Violet)", answer: "Capsaicin (Pungent phenolic amide from Capsicum)" },
      { group: "tests", clue: "FeCl3 -> Red (does NOT disappear with 0.25 ml dil. HCl)", answer: "Meconic acid test (Official test for raw Opium)" },
      { group: "tests", clue: "FeCl3 -> NO color (distinction from Morphine)", answer: "Codeine (Non-phenolic methyl ether of morphine)" },
      { group: "tests", clue: "FeCl3 -> Red | K ferrocyanide -> Green | K ferricyanide -> Blue", answer: "Arecoline (Tetrahydropyridine from Areca nut)" },
      { group: "tests", clue: "Van Urk (PDMAB) -> Red then Violet (+ Iodine in ether -> blue crystals in reflected light)", answer: "L-Nicotine (Tobacco alkaloid)" },
      { group: "tests", clue: "Van Urk -> Deep Blue color (+ UV fluorescence detects contaminated flour)", answer: "Ergot alkaloids (Claviceps purpurea)" },
      { group: "tests", clue: "Vanillin/HCl -> Pink vs Orange-Yellow", answer: "Vinblastine (R=CH3) = Pink | Vincristine (R=CHO) = Orange-Yellow" },
      { group: "tests", clue: "1% Vanillin/HCl + heat -> Yellow -> Blue/Green -> Indigo blue vs Yellow only", answer: "Natural Camphor = Indigo blue | Synthetic Camphor = Yellow only" },
      { group: "tests", clue: "Conc. H2SO4 -> Red color (Piperidine amide)", answer: "Piperine (Black pepper - Piper nigrum)" },
      { group: "tests", clue: "Na nitroprusside -> Red (+ acetaldehyde -> Violet or Blue)", answer: "Coniine (Hemlock - mice odor fruits)" },
      { group: "tests", clue: "Murexide test -> Purple + NO precipitate with Mayer's reagent", answer: "Caffeine (1,3,7-trimethylxanthine - Purine pseudoalkaloid)" },
      { group: "tests", clue: "Oxidation / air / light -> Rubreserine (Red coloring matter)", answer: "Physostigmine / Eserine (Alkaline hydrolysis -> Eseroline + CH3NH2 + CO2)" },
      { group: "tests", clue: "Resorcinol / conc. H2SO4 + warming -> crimson red -> cooling blood red to orange-yellow", answer: "Narceine (Phenylethylamine opium alkaloid)" },
      { group: "tests", clue: "Guignard test: Yellow picrate paper -> Brick-red", answer: "Amygdalin (Cyanogenic glycoside liberating HCN)" },
      { group: "tests", clue: "AgNO3 -> Black precipitate (S-glycoside)", answer: "Sinigrin (Black mustard thioglycoside)" },
      { group: "tests", clue: "Intense yellow with alkali + strong UV fluorescence", answer: "Flavonoids: Diosmin (flavone C2=C3) & Hesperidin (flavanone C2-C3)" },
      { group: "tests", clue: "Molisch (+) | Fehling (-) before hydrolysis, (+) after hydrolysis", answer: "General test for Glycosides" },
      { group: "tests", clue: "Anhydrous CaCl2 -> Crystalline adduct (+) vs Negative (-)", answer: "Geraniol (+) | Nerol & Citronellol (-)" },
      { group: "tests", clue: "Solid loose complex with H3PO4 -> hot water -> Cassia flask", answer: "Determination of Cineole (Eucalyptol)" },
      { group: "tests", clue: "Iodometric assay (acidified KI + Na2S2O3) at -3°C (explosive!)", answer: "Determination of Ascaridole (Chenopodium peroxide)" },
      { group: "tests", clue: "Cold saturated NaNO2 + dil. HCl -> N-nitroso derivatives", answer: "Separates 2ry tobacco alkaloids (Nornicotine, Anabasine) from 3ry Nicotine" },
      { group: "tests", clue: "NOCl -> Crystalline nitrosochloride adducts", answer: "Separation & identification of Terpene Hydrocarbons" },

      // --- Volatile Oils ---
      { group: "vo", clue: "Animal-source volatile oils (the ONLY 2 exceptions)", answer: "Oil of Musk (Male deer) & Ambergris / Anber (Sperm Whale)" },
      { group: "vo", clue: "Best natural antiseptic V.O. constituent & highest synthetic phenol coeff.", answer: "Thymol (20.6) | Thyme oil (13.2) | Chlorothymol synthetic (75)" },
      { group: "vo", clue: "Allergic effect of V.O. upon storage", answer: "Oxidation of terpene hydrocarbons -> Terpene hydroperoxides" },
      { group: "vo", clue: "Phototoxic / Photosensitizing + Vitiligo / Leukoderma", answer: "Furanocoumarins (e.g., Bergapten in Bergamot oil & Ammi majus)" },
      { group: "vo", clue: "Abortion-provoking essential oils (high doses)", answer: "Thujone-containing oils: Junipers, Chenopodium, Parsley fruit" },
      { group: "vo", clue: "Carcinogenic V.O. constituents (3 names)", answer: "beta-Asarone (lymphocytes) | Safrole (liver carcinoma, Sassafras) | Estragole (bitter fennel, children)" },
      { group: "vo", clue: "Cohobation vs Rectification vs Comminution vs Defleurage", answer: "Cohobation = redistill water | Rectification = redistill V.O. to decolorize | Comminution = size reduction BEFORE distillation | Defleurage = replace exhausted flowers" },
      { group: "vo", clue: "Enfleurage (Cold fat) vs Hot fat", answer: "Enfleurage = Jasmine (continues perfume after picking; Corps, Chassis, Pomade 36) | Hot fat = Roses (activity stops after picking)" },
      { group: "vo", clue: "Oils LIGHTER than water vs HEAVIER than water", answer: "Lighter: Caraway, Coriander, Orange, Lemon, Turpentine | Heavier: Anise, Cinnamon, Clove" },
      { group: "vo", clue: "Inherent BLUE color even when freshly distilled", answer: "Chamazulene in Chamomile oil (bicyclic sesquiterpene, Azulene C10H8)" },
      { group: "vo", clue: "ONLY solid crystalline terpene hydrocarbon", answer: "Camphene (Nutmeg oil, bicyclic Class III 6+5)" },
      { group: "vo", clue: "ONLY natural monocyclic monoterpene with m-menthane skeleton", answer: "Sylvestrene (Swedish pine needle oil; racemic = Carvestrene)" },
      { group: "vo", clue: "Racemic dl-(±)-Limonene", answer: "Dipentene (p-menthane; Lemon, Bergamot, Orange)" },
      { group: "vo", clue: "Green apple characteristic odor", answer: "alpha-Farnesene (Acyclic sesquiterpene C15)" },
      { group: "vo", clue: "Psychoactive / hallucinogenic constituent of Nutmeg oil", answer: "Myristicin (crosses blood-brain barrier)" },
      { group: "vo", clue: "Rowachol capsules (gallstones) 6 constituents", answer: "Pinene, Camphene, Cineole, Menthone, Menthol, Borneol" },
      { group: "vo", clue: "Separation of Menthol from Thymol", answer: "CHCl3 + aq. NaOH -> Aqueous layer = Thymol (phenate) | CHCl3 layer = Menthol" },
      { group: "vo", clue: "Assay of 3ry alcohols (Linalool, alpha-Terpineol)", answer: "Formylation (acetoformic acid), Acetylation with diluent (turpentine/xylene), or Dehydration" },
      { group: "vo", clue: "Removal of toxic HCN from Bitter Almond oil (Benzaldehyde)", answer: "Milk of lime Ca(OH)2 + FeSO4 -> non-volatile Calcium ferrocyanide, then steam distill" },
      { group: "vo", clue: "Scabies treatment + perfume fixative (aromatic ester)", answer: "Benzyl benzoate (Balsam Peru)" },
      { group: "vo", clue: "Buchu camphor (diuretic, urinary bladder/kidney herbal tea)", answer: "Diosphenol (monocyclic monoterpene ketone)" },
      { group: "vo", clue: "Temporary dental filling paste + starting material for vanillin", answer: "Eugenol (Clove & Cinnamon leaf oil; ZnO + eugenol)" },
      { group: "vo", clue: "Garlic & Onion sulphide volatile oil", answer: "Diallyl disulphide" },

      // --- Biosynthetic Pathways ---
      { group: "biosyn", clue: "Mevalonic acid pathway (Isoprene C5H8 head-to-tail)", answer: "All Terpenes & Terpenoids (Myrcene, Pinene, Camphene, Farnesene, Zingiberene, Geraniol, Nerol, Menthol, Camphor, Cineole, Ascaridole, Thymol...)" },
      { group: "biosyn", clue: "Shikimic acid pathway (Phenylpropanoids C6-C3 from Phe & Tyr)", answer: "Anethole, Estragole, Safrole, Myristicin, Eugenol, Vanillin, Benzaldehyde, Methyl salicylate, Benzyl alcohol, Benzyl benzoate, p-Cymene" },
      { group: "biosyn", clue: "Alkaloid amino acid precursors (3 key examples)", answer: "Phenylalanine -> Ephedrine/Protoalkaloids | Tryptophan -> Indole alkaloids | Histidine -> Pilocarpine (Imidazole)" },

      // --- Alkaloids ---
      { group: "alk", clue: "Prefixes: Nor- | Apo- | Iso- | Pseudo-", answer: "Nor- = loss of N-CH3 | Apo- = loss of H2O | Iso- = isomer | Pseudo- = stereoisomer" },
      { group: "alk", clue: "Suffixes: -dine vs -inine", answer: "-dine = isomer (quinine/quinidine) | -inine = less active isomer (ergometrine/ergometrinine)" },
      { group: "alk", clue: "Steam-volatile SOLID alkaloid", answer: "Ephedrine free base (only solid steam-volatile alkaloid)" },
      { group: "alk", clue: "Steam-volatile LIQUID alkaloids", answer: "L-Nicotine, L-Nornicotine, L-Anabasine, Pelletierine (and Coniine volatile)" },
      { group: "alk", clue: "NON-steam-volatile alkaloids (exam traps)", answer: "L-Nicoteine (liquid), Nicotelline (solid), Isopelletierine (liquid ketone)" },
      { group: "alk", clue: "Neutral / Non-basic (Amide) alkaloids", answer: "Capsaicin, Colchicine, Ricinine (+ Piperine very weak base)" },
      { group: "alk", clue: "Optically INACTIVE but medicinally active alkaloids", answer: "Papaverine, Ricinine, Narceine, Racemic dl-Atropine" },
      { group: "alk", clue: "Dextrorotatory (+) medicinal alkaloids", answer: "Pilocarpine & d-Tubocurarine (plus Quinidine, Cinchonine, Cathine, L-(+)-Pseudoephedrine)" },
      { group: "alk", clue: "3 Diester alkaloids (Dr. Hend Important Notes)", answer: "Cocaine, Reserpine, Yohimbine" },
      { group: "alk", clue: "Ephedrine base + CHCl3 -> toxic gas", answer: "Ephedrine HCl + Phosgene (toxic fumes)" },
      { group: "alk", clue: "Colchicine: mild hydrolysis vs vigorous strong acid", answer: "Mild hydrolysis (loss of OCH3) -> Colchiceine | Vigorous strong acid -> Allocolchicine" },
      { group: "alk", clue: "Colchicine 3 uses + Demecolcine advantage", answer: "Gout, Mediterranean fever (FMF, lowers amyloid A), anti-leukaemic (binds tubulin) | Demecolcine = anticancer, LESS toxic" },
      { group: "alk", clue: "Only naturally-occurring cyano-pyridine (pre-clinical amnesia)", answer: "Ricinine (Castor seeds; optically inactive; no ppt with Mayer's)" },
      { group: "alk", clue: "No CNS stimulation (sedative/narcotic dominates) + Buscopan", answer: "Hyoscine / Scopolamine (N-butylbromide = Buscopan for GI/urinary spasm & spastic constipation)" },
      { group: "alk", clue: "Lactone ring insoluble in cold alkali, dissolves in HOT alkali (non-narcotic)", answer: "Noscapine / Narcotine (Antitussive via sigma-opioid; NO narcotic properties)" },
      { group: "alk", clue: "Complete vs Partial hydrolysis of Cocaine", answer: "Complete (acid/alkali) -> Ecgonine + Methanol + Benzoic acid | Partial (boiling water) -> Methanol + Benzoyl ecgonine" },
      { group: "alk", clue: "Methergine contraindications", answer: "Pregnancy & Hypertension (used ONLY postpartum to prevent hemorrhage)" },
      { group: "alk", clue: "Solasodine vs Diosgenin", answer: "Solasodine is the N-analogue of Diosgenin (both precursors of steroidal sex hormones & corticoids)" },

      // --- Carbohydrates & Glycosides ---
      { group: "carb_glyc", clue: "Aurothioglucose vs Auranofin (Rheumatic arthritis)", answer: "Aurothioglucose = I.M. | Auranofin = Oral" },
      { group: "carb_glyc", clue: "Gluconic acid vs Glucuronic acid (Glucose oxidation site)", answer: "Gluconic acid = oxidation at C1 | Glucuronic acid = selective enzymatic oxidation at C6" },
      { group: "carb_glyc", clue: "Calcium gluconate commercial preparation", answer: "Bacterial fermentation of glucose with CaCO3 (or electrolytic oxidation)" },
      { group: "carb_glyc", clue: "Lactulose preparation & 2 key uses", answer: "Alkaline rearrangement of lactose (glucose -> fructose) | Osmotic laxative + lowers blood ammonia in hepatic encephalopathy" },
      { group: "carb_glyc", clue: "Most frequent side effect of Sucralfate", answer: "Constipation (Note: Spastic constipation is an INDICATION for Buscopan, NOT a side effect)" },
      { group: "carb_glyc", clue: "Gum Tragacanth higher viscosity fraction", answer: "Bassorin (water-insoluble, has methoxyl) -> higher bassorin = higher viscosity | Tragacanthin = water-soluble, no methoxyl" },
      { group: "carb_glyc", clue: "Carbenoxolone (gastric ulcer)", answer: "Succinic acid ester of beta-glycyrrhetinic acid (from Glycyrrhizin / Liquorice)" },
      { group: "carb_glyc", clue: "Salicin vs Aspirin", answer: "Salicin is NOT a blood thinner; steadier action & less gastric haemorrhage than aspirin" }
    ],

    comparisons: [
      {
        title: "1. Ephedrine vs Pseudoephedrine vs Cathine",
        headers: ["الخاصية", "Ephedrine", "Pseudoephedrine", "Cathine"],
        rows: [
          ["التسمية والفراغية", "D-(-)-erythro (1R,2S)", "L-(+)-threo (1S,2S)", "(+)-Nor-ψ-ephedrine (NH2 بدل NHCH3)"],
          ["ذوبانية الأملاح", "HCl أقل في CHCl3/كحول؛ Oxalate أقل في الماء", "HCl أكثر في CHCl3/كحول؛ Oxalate أكثر في الماء", "-"],
          ["التأثير الدوائي", "أقوى beta & alpha (ربو + احتقان الأنف)", "أقل بكثير على beta ونفس alpha (أدوية البرد)", "منشط CNS (مضغ القات Catha edulis)"]
        ]
      },
      {
        title: "2. التبغ (Tobacco) والرمان (Pomegranate): التطاير بالبخار",
        headers: ["المجموعة", "طيار بالبخار (Steam-Volatile)", "غير طيار بالبخار (Non-Volatile)"],
        rows: [
          ["Tobacco (سوائل)", "L-Nicotine (3ry), L-Nornicotine (2ry), L-Anabasine (2ry)", "L-Nicoteine (سائل غير طيار)"],
          ["Tobacco (صلب)", "-", "Nicotelline (صلب غير طيار)"],
          ["Pomegranate (الرمان)", "Pelletierine (سائل ألدهيد حسب السلايد)", "Isopelletierine (سائل كيتون)"],
          ["Ephedra (استثناء صلب)", "Ephedrine free base (الصلب الطيار الوحيد)", "-"]
        ]
      },
      {
        title: "3. قلويدات الأفيون الثلاثة (Opium Alkaloids)",
        headers: ["المجموعة", "الأمثلة", "النشاط الضوئي", "الخواص والاختبار والاستخدام"],
        rows: [
          ["Phenanthrene", "Morphine, Codeine", "(-) Laevorotatory", "Codeine: غير فينولي، لا يعطي لوناً مع FeCl3، شراب للسعال الجاف (mu-opioid)."],
          ["Benzylisoquinoline", "Papaverine, Noscapine (Narcotine)", "Papaverine: غير نشط | Noscapine: (-)", "Papaverine: oxalate غير ذائب بالماء، موسع أوعية ومضاد تقلصات. Noscapine: لاكتون يذوب في القلوي الساخن، غير مخدر، مضاد سعال (sigma-opioid)."],
          ["Phenylethylamine", "Narceine", "غير نشط ضوئياً", "به -COOH (يذوب في القلوي) وكيتون؛ اختبار Resorcinol/H2SO4 قرمزي ← أحمر دموي."]
        ]
      },
      {
        title: "4. قلويدات الـ Vinca (Catharanthus roseus)",
        headers: ["وجه المقارنة", "Vincamine (Oxybral)", "Vinblastine", "Vincristine"],
        rows: [
          ["النوع والمجموعة R", "Monomeric indole", "Dimeric indole (R = CH3)", "Dimeric indole (R = CHO)"],
          ["اختبار Vanillin / HCl", "-", "وردي (Pink)", "أصفر برتقالي (Orange-yellow)"],
          ["الاستخدام السريري", "الدورة الدموية المخية وتصلب الشرايين لكبار السن", "مرض هودجكن والسرطانات المقاومة", "لوكيميا الأطفال (Childhood leukaemia)"]
        ]
      },
      {
        title: "5. الكافور الطبيعي مقابل الكافور الصناعي (Natural vs Synthetic Camphor)",
        headers: ["الاختبار / الخاصية", "Natural Camphor", "Synthetic Camphor"],
        rows: [
          ["النشاط الضوئي", "d (Dextrorotatory)", "dl (Racemic)"],
          ["وجود Cl-", "لا يوجد (No traces)", "يوجد آثار Cl-"],
          ["1% Vanillin / HCl + تسخين", "أصفر ← أزرق/أخضر ← Indigo blue", "لون أصفر فقط (No reaction)"]
        ]
      },
      {
        title: "6. تفريق الكحولات في الزيوت الطيارة (1ry vs 2ry vs 3ry)",
        headers: ["الدرجة والأمثلة", "Phthalic anhydride", "Anhydrous CaCl2", "طريقة التقدير (Assay)"],
        rows: [
          ["1ry (Geraniol, Nerol, Citronellol)", "إستر على حمام بخار في بنزين مخفف", "Geraniol (+) | Nerol & Citronellol (-)", "Acetylation + Saponification value"],
          ["2ry (Menthol, Borneol)", "إستر عند 120-130°C", "سلبي", "Acetylation + Saponification value"],
          ["3ry (Linalool, alpha-Terpineol)", "لا يكوّن إستر (يحدث Dehydration!)", "سلبي", "Formylation أو Acetylation بمخفف أو Dehydration"]
        ]
      },
      {
        title: "7. Geraniol vs Nerol | Citral a vs Citral b",
        headers: ["المركب", "التركيب الفراغي", "التفريق الكيميائي", "الاستخدام"],
        rows: [
          ["Geraniol / Nerol", "Geraniol = trans | Nerol = cis", "Geraniol (+) مع CaCl2 | Nerol (-)", "كحولات أولية لعطور الورد الصناعية"],
          ["Citral a / Citral b", "Citral a (Geranial) = trans | Citral b (Neral) = cis", "ألدهيدات من Lemon grass oil", "نكهات الليمون الصناعية والعطور"]
        ]
      },
      {
        title: "8. مقارنة طرق استخلاص الزيوت الطيارة (متى نختار كل طريقة؟)",
        headers: ["الطريقة", "نوع النبات / الزيت المناسب", "الأمثلة والمصطلحات"],
        rows: [
          ["Hydrodistillation", "زيوت مستقرة نسبياً للحرارة", "تُسبق بـ Comminution؛ تليها Cohobation لاسترجاع الذائب في الماء"],
          ["Scarification & Expression", "حساس للحرارة + بكميات كبيرة في غدد القشرة السطحية", "قشرة البرتقال والليمون الطازجة (Orange & Lemon)"],
          ["Enfleurage (Cold fat)", "حساس للحرارة + كمية ضئيلة + يستمر في العطر بعد القطف", "الياسمين (Jasmine) ← Corps, Chassis, Defleurage, Pomade 36, Absolute"],
          ["Hot fat extraction", "كمية ضئيلة + يتوقف نشاط الزهرة بعد القطف", "الورد (Roses)"],
          ["Enzymatic hydrolysis", "الزيت موجود كجليكوسيد غير طيار", "Amygdalin (Emulsin), Gaultherin (Gaultherase), Sinigrin (Myrosinase)"],
          ["Supercritical (SC CO2)", "جودة عالية بدون حرارة عالية أو بقايا مذيبات", "اختراق الغاز + إذابة السائل فوق النقطة الحرجة"]
        ]
      },
      {
        title: "9. مقارنة الفروق الحاسمة في الكربوهيدرات والجليكوسيدات",
        headers: ["الزوج المتشابه", "المركب الأول", "المركب الثاني"],
        rows: [
          ["أملاح الذهب للروماتويد", "Aurothioglucose (حقن عضلي I.M.)", "Auranofin (فموي Oral؛ به P(C2H5)3 و4 أسيتات)"],
          ["مشتقات Mannitol", "Mannitol hexanitrate (فموي 30 mg، موسع تاجي)", "Mannitol nitrogen mustard (وريدي 50-100 mg، مضاد أورام)"],
          ["أكسدة الجلوكوز", "Gluconic acid (أكسدة عند C1 ← أملاح Ca وFe)", "Glucuronic acid (أكسدة إنزيمية عند C6 ← المفاصل)"],
          ["السكر الثنائي ومشتقه", "Lactose (Gal + Glu، مختزل، من شرش اللبن)", "Lactulose (Gal + Fru، إعادة ترتيب قلوية، ملين + خافض أمونيا)"],
          ["فلافونويدات فيتامين P", "Diosmin (Flavone: رابطة مزدوجة C2=C3)", "Hesperidin (Flavanone: رابطة مشبعة C2-C3)"]
        ]
      },
      {
        title: "10. فصل قلويدات الـ Tropane (Hyoscine / Atropine / Hyoscyamine)",
        headers: ["الخطوة والكاشف", "الطبقة العضوية", "الطبقة المائية"],
        rows: [
          ["1. إضافة NaHCO3 + Ether", "Hyoscine (أضعف قاعدة فلا يكون ملحاً)", "Atropine + Hyoscyamine"],
          ["2. قلوي + CHCl3، تبخير، ثم Oxalic acid + Acetone-Ether", "Atropine oxalate (شحيح الذوبان)", "Hyoscyamine oxalate (سهل الذوبان)"]
        ]
      }
    ],

    numbers: [
      { value: "13.2 / 20.6 / 75", label: "Phenol Coefficient: Thyme oil = 13.2 | Thymol = 20.6 | Chlorothymol (synthetic) = 75 (Phenol = 1)" },
      { value: "95.6°C vs 160°C", label: "غليان زيت التربنتين وحده 160°C، ومع الماء في التقطير المائي يغلي عند 95.6°C" },
      { value: "Pomade 36 / 95%", label: "أعلى تشبع في الـ Enfleurage هو 36 مرة تبديل أزهار، ويُستخلص 3 مرات بكحول 95%" },
      { value: "+57° to +65.6°", label: "النشاط الضوئي لزيت الليمون (يكشف غشه بزيت التربنتين +25° إلى -40°)" },
      { value: "C5H8 / C10 / C15", label: "وحدة الأيزوبرين C5H8 | المونوتربين C10 (وحدتان) | السيسكويتربين C15 (3 وحدات، غليان 250-280°C)" },
      { value: "+15, +5, -10°C", label: "درجات التبريد الثلاث المتتالية لعزل بلورات Menthol من زيت النعناع الياباني" },
      { value: "120 - 130°C", label: "درجة تفاعل الكحول الثانوي (Menthol) مع Phthalic anhydride (الأولي على حمام بخار)" },
      { value: "0.4 mg/mL", label: "تركيز المورفين في Camphorated Opium Tincture (Paregoric)" },
      { value: "-3°C", label: "درجة الحرارة الإلزامية لتقدير Ascaridole باليودوميتري لأن التفاعل عنيف ومتفجر" },
      { value: "30 - 90%", label: "نسبة Ephedrine وأيزومراته من إجمالي قلويدات نبات Ephedra" },
      { value: "3.5x", label: "l-Ephedrine أنشط 3.5 مرة من d-Ephedrine" },
      { value: "25% HCl", label: "تركيز حمض الهيدروكلوريك للتحويل المتبادل بين Ephedrine وPseudoephedrine" },
      { value: "~75%", label: "نسبة L-Nicotine من إجمالي قلويدات أوراق التبغ (Nicotiana tabacum)" },
      { value: "0.5 - 1.5 mg", label: "جرعة Lobeline للمساعدة في الإقلاع عن التدخين" },
      { value: "250 mg", label: "الجرعة المعتادة من Pelletierine tannate كطارد للديدان الشريطية (قلف الرمان به حتى 1%)" },
      { value: "0.25 ml dil. HCl", label: "الكمية المضافة في اختبار Meconic acid مع FeCl3 ولا يختفي اللون الأحمر" },
      { value: "2 - 7%", label: "نسبة قلويدات Harmala في بذور Peganum harmala (عائلة Zygophyllaceae)" },
      { value: "27 C / C3", label: "عدد ذرات كربون Diosgenin (27 C) وموضع ارتباط السكر المعتاد في السابونين (C3)" },
      { value: "30 mg / 50-100 mg", label: "Mannitol hexanitrate فموي 30 mg يومياً | Mannitol nitrogen mustard وريدي 50-100 mg" },
      { value: "Solanaceae", label: "عائلة: Capsicum (Capsaicin), Tropane (Atropa, Hyoscyamus, Datura, Duboisia, Scopolia), Solanum (Solanine, Solasodine)" },
      { value: "Papaveraceae", label: "عائلة الأفيون: Papaver somniferum (Morphine, Codeine, Papaverine, Noscapine, Narceine)" },
      { value: "Liliaceae / Rutaceae", label: "Liliaceae: Colchicum autumnale (Colchicine) | Rutaceae: Citrus (Hesperidin, Orange, Lemon)" },
      { value: "Leguminosae / Rubiaceae", label: "Leguminosae: Physostigma venenosum (Eserine) | Rubiaceae: Coryanthe yohimba (Yohimbine)" },
      { value: "Zygophyllaceae / Apocynaceae / Compositae", label: "Zygophyllaceae: Peganum harmala | Apocynaceae: Rauwolfia serpentina | Compositae: Inulin (Inula elecampane)" }
    ],

    traps: [
      {
        statement: "Alkaloidal salts can be extracted by both water-miscible and water-immiscible organic solvents. (Midterm 2)",
        answer: "خطأ (False)",
        fix: "الأملاح (Salts) تذوب في الماء والمذيبات الممتزجة بالماء فقط، ولا تذوب في المذيبات غير الممتزجة بالماء (تلك تذيب القواعد الحرة Free bases)."
      },
      {
        statement: "Comminution is carried out after hydrodistillation. (Lec 1 V.O. Slide 67)",
        answer: "خطأ (False)",
        fix: "تتم خطوة Comminution (تصغير حجم النبات) قبل التقطير (BEFORE hydrodistillation) لكشف أكبر عدد من غدد الزيت."
      },
      {
        statement: "All volatile oils are obtained exclusively from plant sources.",
        answer: "خطأ (False)",
        fix: "يوجد استثناءان من أصل حيواني: زيت المسك (Oil of Musk) من ذكر الغزال، والعنبر (Ambergris) من حوت العنبر."
      },
      {
        statement: "Fresh volatile oils directly cause skin allergy because terpene hydrocarbons are allergenic.",
        answer: "خطأ (False)",
        fix: "الـ Terpene hydrocarbons نفسها ليست مسببة للحساسية؛ بل تتأكسد بالتخزين إلى Terpene hydroperoxides وهي التي تسبب الحساسية."
      },
      {
        statement: "Roses are extracted by cold fat (enfleurage) because they continue producing perfume after picking.",
        answer: "خطأ (False)",
        fix: "العكس: الياسمين (Jasmine) يستمر بعد القطف فيُستخلص بالدهن البارد (Enfleurage)؛ أما الورد (Roses) فيتوقف نشاطه بالقطف فيُستخلص بالدهن الساخن (Hot fat)."
      },
      {
        statement: "The blue color of fresh chamomile oil is due to oxidation on exposure to air.",
        answer: "خطأ (False)",
        fix: "اللون الأزرق صفة أصلية في زيت البابونج حتى وهو طازج بسبب مركب Chamazulene (أزولين ثنائي الحلقة)."
      },
      {
        statement: "Anise, cinnamon, and clove oils are lighter than water.",
        answer: "خطأ (False)",
        fix: "هي أثقل من الماء (Heavier than water) لغناها بالألدهيدات والفينولات ومشتقاتها؛ الأخف من الماء هي Caraway, Coriander, Orange, Lemon, Turpentine."
      },
      {
        statement: "All monoterpene hydrocarbons are liquids at room temperature without exception.",
        answer: "خطأ (False)",
        fix: "Camphene هو الاستثناء الوحيد: هيدروكربون تربيني صلب بلوري (Solid crystalline)."
      },
      {
        statement: "Sylvestrene has a p-menthane skeleton like limonene.",
        answer: "خطأ (False)",
        fix: "Sylvestrene هو المونوتربين أحادي الحلقة الطبيعي الوحيد ذو تركيب m-menthane (بينما Limonene هو p-menthane)."
      },
      {
        statement: "All primary terpene alcohols form crystalline addition products with anhydrous CaCl2.",
        answer: "خطأ (False)",
        fix: "Geraniol يعطي معقداً (+)، بينما Nerol وCitronellol لا يعطيان معقداً (-) مع CaCl2 رغم كونهما كحولات أولية!"
      },
      {
        statement: "Tertiary alcohols react readily with phthalic anhydride to give phthalate esters.",
        answer: "خطأ (False)",
        fix: "الكحولات الثالثية (مثل Linalool وalpha-Terpineol) لا تكوّن إسترات بل يحدث لها نزع ماء (Dehydration)."
      },
      {
        statement: "When separating menthol and thymol using CHCl3 and NaOH, menthol goes to the aqueous layer.",
        answer: "خطأ (False)",
        fix: "العكس: Thymol (فينول) يذوب في الطبقة المائية كـ phenate، بينما Menthol يبقى في طبقة الكلوروفورم."
      },
      {
        statement: "Synthetic camphor is dextrorotatory, Cl-free, and gives an indigo blue color with 1% vanillin/HCl.",
        answer: "خطأ (False)",
        fix: "هذه صفات الكافور الطبيعي (Natural)؛ أما الصناعي (Synthetic) فـ racemic (dl)، به آثار Cl-، ويعطي أصفر فقط."
      },
      {
        statement: "Ascaridole iodometric assay is performed by boiling with acidified KI.",
        answer: "خطأ (False)",
        fix: "يجب إجراؤه عند درجة حرارة منخفضة جداً (-3°C) لأن التفاعل عنيف ومتفجر!"
      },
      {
        statement: "Electron-withdrawing groups adjacent to N increase alkaloid basicity.",
        answer: "خطأ (False)",
        fix: "المجموعات المانحة (Electron-donating) هي التي تزيد القاعدية؛ أما الساحبة (مثل C=O في الأميدات) فتقللها وتجعل القلويد متعادلاً."
      },
      {
        statement: "Colchicine is a true heterocyclic alkaloid because it has a complex tricyclic ring.",
        answer: "خطأ (False)",
        fix: "Colchicine هو Protoalkaloid (تروبولون) لأن ذرة النيتروجين خارج الحلقة (في السلسلة الجانبية كأميد متعادل)."
      },
      {
        statement: "Pseudoephedrine has stronger beta-adrenoceptor stimulation than ephedrine.",
        answer: "خطأ (False)",
        fix: "تأثيره على مستقبلات beta أقل بكثير من الإيفيدرين مع نفس تأثير alpha على أوعية الأنف، لذا يُفضّل في أدوية البرد."
      },
      {
        statement: "Caffeine and Ricinine give heavy precipitates with Mayer's reagent.",
        answer: "خطأ (False)",
        fix: "كلاهما لا يعطي راسباً مع Mayer's reagent (وEphedrine لا يترسب إلا في المحاليل المركزة)."
      },
      {
        statement: "L-Nicoteine and Isopelletierine are steam-volatile liquids.",
        answer: "خطأ (False)",
        fix: "كلاهما سائل غير طيار بالبخار (Non-steam-volatile)، عكس Nicotine/Nornicotine/Anabasine وPelletierine."
      },
      {
        statement: "Hyoscine (Scopolamine) causes strong CNS stimulation like atropine.",
        answer: "خطأ (False)",
        fix: "لا يسبب تنشيطاً للـ CNS بل يغلب عليه التأثير المهدئ والمخدر (Sedative/Narcotic)."
      },
      {
        statement: "Spastic constipation is the main side effect of Buscopan (Hyoscine N-butylbromide).",
        answer: "خطأ (False)",
        fix: "Spastic constipation هو داعي استعمال (Indication) لـ Buscopan؛ أما الإمساك كعرض جانبي فأشهره لـ Sucralfate."
      },
      {
        statement: "Codeine forms water-soluble phenates with NaOH and gives a blue/violet color with FeCl3.",
        answer: "خطأ (False)",
        fix: "Codeine غير فينولي (ميثيل إيثر للمورفين) فلا يكون Phenates ولا يعطي أي لون مع FeCl3."
      },
      {
        statement: "Noscapine (Narcotine) is a strong narcotic alkaloid soluble in cold alkali.",
        answer: "خطأ (False)",
        fix: "ليس له أي تأثير مخدر (Anarcotine) ولا يذوب في القلوي البارد، بل يذوب في القلوي الساخن فقط لانفتاح حلقة اللاكتون."
      },
      {
        statement: "Methergine is safe to use during pregnancy and in hypertensive patients.",
        answer: "خطأ (False)",
        fix: "ممنوع تماماً (Contraindicated) في الحمل وارتفاع ضغط الدم؛ يُستخدم بعد الولادة لمنع النزيف."
      },
      {
        statement: "Vincristine has R = CH3 and gives a pink color with Vanillin/HCl.",
        answer: "خطأ (False)",
        fix: "هذه صفات Vinblastine (لهودجكن)؛ أما Vincristine (للوكيميا الأطفال) فـ R = CHO ويعطي أصفر برتقالي."
      },
      {
        statement: "Auranofin is given intramuscularly (I.M.) while Aurothioglucose is given orally.",
        answer: "خطأ (False)",
        fix: "العكس تماماً: Auranofin فموي (Oral)، وAurothioglucose حقن عضلي (I.M.)."
      },
      {
        statement: "Glucuronic acid is prepared by oxidation of glucose at C1.",
        answer: "خطأ (False)",
        fix: "أكسدة C1 تعطي Gluconic acid؛ أما Glucuronic acid فيحضر بأكسدة إنزيمية انتقائية عند C6."
      },
      {
        statement: "Salicin acts as a strong blood thinner like aspirin and causes more gastric bleeding.",
        answer: "خطأ (False)",
        fix: "Salicin ليس مسيّلاً للدم (Not blood thinner) ويسبب نزيفاً معديّاً أقل من الأسبرين."
      },
      {
        statement: "Vitamin C (Ascorbic acid) cures the common cold.",
        answer: "خطأ (False)",
        fix: "بنص الملاحظات: يدعم المناعة لكنه لا يعالج نزلات البرد الشائعة (Does NOT cure common cold)."
      },
      {
        statement: "Glycosides give a positive Fehling's test before acid/enzymatic hydrolysis.",
        answer: "خطأ (False)",
        fix: "اختبار Fehling سلبي (-) قبل التحلل المائي، ويصبح إيجابياً (+) فقط بعد التحلل وتحرر السكر المختزل."
      }
    ]
  },

  /* ========================================================================
     4. مختبر الفايتو المتخصص (Color-Test Visual Lab + Pathway Classifier + Separation Flowcharts)
     ======================================================================== */
  lab: {
    colorTests: [
      {
        family: "van_urk",
        reagent: "Van Urk's Reagent (PDMAB)",
        compound: "L-Nicotine",
        resultText: "Red -> Violet",
        swatchBg: "linear-gradient(90deg, #DC2626 0%, #7C3AED 100%)",
        note: "أحمر ثم يتحول إلى بنفسجي (وعند إضافة اليود في الإيثر تتكون بلورات زرقاء في الضوء المنعكس)."
      },
      {
        family: "van_urk",
        reagent: "Van Urk's Reagent (PDMAB)",
        compound: "Ergot Alkaloids (Claviceps purpurea)",
        resultText: "Deep Blue (+ UV Fluorescence)",
        swatchBg: "#1D4ED8",
        note: "أزرق غامق مميز جداً للإرجوت (والفلورة تحت UV تكشف تلوث الدقيق)."
      },
      {
        family: "van_urk",
        reagent: "Van Urk (PDAB) / Conc. H2SO4",
        compound: "Vinblastine & Vincristine (Vinca)",
        resultText: "Reddish-Brown",
        swatchBg: "#9A3412",
        note: "بني محمر مع Van Urk لكليهما؛ للتفريق بينهما نستخدم Vanillin/HCl!"
      },
      {
        family: "vanillin",
        reagent: "Vanillin / HCl",
        compound: "Vinblastine (R = CH3)",
        resultText: "Pink",
        swatchBg: "#EC4899",
        note: "لون وردي (Pink) لـ Vinblastine المستخدم في مرض هودجكن."
      },
      {
        family: "vanillin",
        reagent: "Vanillin / HCl",
        compound: "Vincristine (R = CHO)",
        resultText: "Orange-Yellow",
        swatchBg: "linear-gradient(90deg, #EA580C 0%, #EAB308 100%)",
        note: "لون أصفر برتقالي (Orange-yellow) لـ Vincristine المستخدم في لوكيميا الأطفال."
      },
      {
        family: "vanillin",
        reagent: "1% Vanillin / HCl + Heating",
        compound: "Natural Camphor (d, no Cl-)",
        resultText: "Yellow -> Blue/Green -> Indigo Blue",
        swatchBg: "linear-gradient(90deg, #EAB308 0%, #0D9488 50%, #312E81 100%)",
        note: "يتدرج من الأصفر للأزرق/الأخضر حتى الأزرق النيلي (Indigo blue) بسبب آثار زيت الكافور."
      },
      {
        family: "vanillin",
        reagent: "1% Vanillin / HCl + Heating",
        compound: "Synthetic Camphor (dl, traces Cl-)",
        resultText: "Yellow Only (No reaction)",
        swatchBg: "#FACC15",
        note: "يعطي لوناً أصفر فقط بدون تفاعل (الفرق الحاسم عن الكافور الطبيعي)."
      },
      {
        family: "fecl3",
        reagent: "FeCl3",
        compound: "Capsaicin (Phenolic amide)",
        resultText: "Green",
        swatchBg: "#15803D",
        note: "أخضر بسبب مجموعة OH الفينولية (ومع H2SO4 مركز + Sucrose يعطي لوناً بنفسجياً)."
      },
      {
        family: "fecl3",
        reagent: "FeCl3 (+ 0.25 ml dil. HCl)",
        compound: "Meconic Acid (Raw Opium official test)",
        resultText: "Persistent Red (does NOT disappear)",
        swatchBg: "#B91C1C",
        note: "لون أحمر لا يختفي بإضافة 0.25 ml من HCl المخفف (الاختبار الرسمي للأفيون الخام)."
      },
      {
        family: "fecl3",
        reagent: "FeCl3 (and K ferro/ferricyanide)",
        compound: "Arecoline (Areca nut)",
        resultText: "FeCl3: Red | Ferro: Green | Ferri: Blue",
        swatchBg: "linear-gradient(90deg, #DC2626 0%, #16A34A 50%, #2563EB 100%)",
        note: "3 ألوان مميزة: أحمر مع FeCl3، أخضر مع Ferrocyanide، وأزرق مع Ferricyanide."
      },
      {
        family: "fecl3",
        reagent: "FeCl3",
        compound: "Codeine (Methyl ether of morphine)",
        resultText: "NO Color (Negative)",
        swatchBg: "repeating-linear-gradient(45deg, #F3F4F6, #F3F4F6 6px, #E5E7EB 6px, #E5E7EB 12px)",
        note: "لا يعطي أي لون مع FeCl3 لأنه غير فينولي (وسيلة تفريق أساسية عن المورفين)."
      },
      {
        family: "marquis",
        reagent: "Marquis Reagent",
        compound: "Mescaline (Peyote)",
        resultText: "Orange",
        swatchBg: "#EA580C",
        note: "برتقالي مع Marquis (وأخضر إلى أزرق مع Ammonium molybdate)."
      },
      {
        family: "marquis",
        reagent: "Marquis OR Froehde Reagent",
        compound: "Lobeline (Indian tobacco)",
        resultText: "Red",
        swatchBg: "#DC2626",
        note: "أحمر مع Marquis أو Froehde."
      },
      {
        family: "marquis",
        reagent: "Conc. H2SO4",
        compound: "Piperine (Black pepper)",
        resultText: "Red",
        swatchBg: "#B91C1C",
        note: "أحمر مباشر مع حمض الكبريتيك المركز."
      },
      {
        family: "marquis",
        reagent: "Resorcinol / Conc. H2SO4 + Warm -> Cool",
        compound: "Narceine (Opium phenylethylamine)",
        resultText: "Yellow -> Crimson Red -> Blood Red / Orange",
        swatchBg: "linear-gradient(90deg, #EAB308 0%, #BE123C 55%, #EA580C 100%)",
        note: "تدرج لوني خاص بالـ Narceine عند التسخين ثم التبريد."
      },
      {
        family: "other",
        reagent: "Murexide Test (and Mayer's)",
        compound: "Caffeine (1,3,7-trimethylxanthine)",
        resultText: "Purple (Mayer's: NO ppt)",
        swatchBg: "#7E22CE",
        note: "لون بنفسجي في اختبار Murexide ولا يعطي راسباً مع Mayer's."
      },
      {
        family: "other",
        reagent: "Na Nitroprusside (+ Acetaldehyde)",
        compound: "Coniine (Hemlock)",
        resultText: "Red -> Violet / Blue",
        swatchBg: "linear-gradient(90deg, #DC2626 0%, #6D28D9 60%, #1D4ED8 100%)",
        note: "أحمر مع Na nitroprusside ويتحول لبنفسجي أو أزرق بإضافة Acetaldehyde."
      },
      {
        family: "other",
        reagent: "Air / Light (Photo-oxidation)",
        compound: "Physostigmine (Eserine)",
        resultText: "Red (Rubreserine)",
        swatchBg: "#C81E1E",
        note: "يتحول تلقائياً لمادة Rubreserine الحمراء بالضوء والهواء لذا يجب حمايته منهما."
      },
      {
        family: "other",
        reagent: "Guignard Test (Sodium Picrate Paper)",
        compound: "Amygdalin (Cyanogenic glycoside)",
        resultText: "Yellow -> Brick-Red (HCN)",
        swatchBg: "linear-gradient(90deg, #FACC15 0%, #B45309 55%, #991B1B 100%)",
        note: "ورقة البيكرات الصفراء تتحول إلى أحمر طوبي بتصاعد غاز HCN."
      },
      {
        family: "other",
        reagent: "AgNO3 Solution",
        compound: "Sinigrin (S-glycoside / Black mustard)",
        resultText: "Black Precipitate",
        swatchBg: "#1F2937",
        note: "راسب أسود مميز لوجود الكبريت في الثيوجليكوسيد."
      },
      {
        family: "other",
        reagent: "Alkali + UV Light",
        compound: "Diosmin & Hesperidin (Flavonoids)",
        resultText: "Intense Yellow + Strong UV Fluorescence",
        swatchBg: "#FACC15",
        note: "لون أصفر كثيف مع القلوي وفلورة قوية تحت الأشعة فوق البنفسجية."
      },
      {
        family: "vo_assay",
        reagent: "Anhydrous CaCl2 (in Ether/Benzene)",
        compound: "Geraniol vs Nerol & Citronellol",
        resultText: "Geraniol: Crystalline (+) | Nerol & Citronellol: (-)",
        swatchBg: "linear-gradient(90deg, #166534 0%, #166534 50%, #991B1B 50%, #991B1B 100%)",
        note: "يفرق فوراً بين الأيزومرين Geraniol (trans, +) وNerol (cis, -)."
      },
      {
        family: "vo_assay",
        reagent: "H3PO4 -> Hot Water -> Cassia Flask",
        compound: "Cineole (Eucalyptol)",
        resultText: "Solid Loose Complex -> Liberated Oil Volume",
        swatchBg: "#0F766E",
        note: "يخفض نقطة التجمد ويكون معقداً صلباً مع H3PO4 ثم يتحرر بالماء الساخن ويُقاس في Cassia flask."
      },
      {
        family: "vo_assay",
        reagent: "Acidified KI + Na2S2O3 Titration at -3°C",
        compound: "Ascaridole (Monoterpene peroxide)",
        resultText: "Iodometric Liberation of I2 (MUST keep -3°C!)",
        swatchBg: "#7C2D12",
        note: "التفاعل عنيف ومتفجر لذلك التبريد إلى -3°C شرط إلزامي في الامتحان!"
      }
    ],

    pathwayItems: [
      // Volatile Oils: Mevalonic vs Shikimic
      { mode: "vo", name: "Anethole", img: "assets/structures/anethole.png", answer: "Shikimic acid", hint: "Aromatic phenolic ether (C6-C3) في زيت اليانسون ← Shikimic acid." },
      { mode: "vo", name: "Safrole", img: "assets/structures/safrole.png", answer: "Shikimic acid", hint: "Methylenedioxy phenylpropanoid في زيت Sassafras ← Shikimic acid." },
      { mode: "vo", name: "Eugenol", img: "assets/structures/eugenol.png", answer: "Shikimic acid", hint: "Aromatic phenol (C6-C3) في زيت القرنفل ← Shikimic acid." },
      { mode: "vo", name: "Estragole (Methyl chavicol)", img: null, answer: "Shikimic acid", hint: "أيزومر Anethole في الشمر المر (C6-C3) ← Shikimic acid." },
      { mode: "vo", name: "Myristicin", img: null, answer: "Shikimic acid", hint: "إيثر فينولي عطري مهلوس في جوزة الطيب ← Shikimic acid." },
      { mode: "vo", name: "Vanillin", img: null, answer: "Shikimic acid", hint: "ألدهيد عطري (C6-C1 مختصر من C6-C3) ← Shikimic acid." },
      { mode: "vo", name: "Myrcene", img: "assets/structures/myrcene.png", answer: "Mevalonic acid", hint: "Acyclic monoterpene (C10 = 2 isoprene units) ← Mevalonic acid." },
      { mode: "vo", name: "alpha-Pinene", img: "assets/structures/alpha-pinene.png", answer: "Mevalonic acid", hint: "Bicyclic monoterpene (C10) ← Mevalonic acid." },
      { mode: "vo", name: "Camphene", img: "assets/structures/camphene.png", answer: "Mevalonic acid", hint: "Bicyclic monoterpene صلب (C10) ← Mevalonic acid." },
      { mode: "vo", name: "alpha-Farnesene", img: "assets/structures/alpha-farnesene.png", answer: "Mevalonic acid", hint: "Acyclic sesquiterpene (C15 = 3 isoprene units) ← Mevalonic acid." },
      { mode: "vo", name: "Zingiberene", img: "assets/structures/zingiberene.png", answer: "Mevalonic acid", hint: "Monocyclic sesquiterpene (C15) في الزنجبيل ← Mevalonic acid." },
      { mode: "vo", name: "Geraniol & Nerol", img: "assets/structures/geraniol.png", answer: "Mevalonic acid", hint: "كحولات مونوتربينية أولية (C10) ← Mevalonic acid." },
      { mode: "vo", name: "Menthol", img: "assets/structures/menthol.png", answer: "Mevalonic acid", hint: "كحول مونوتربيني ثانوي (C10) ← Mevalonic acid." },
      { mode: "vo", name: "Camphor", img: "assets/structures/camphor.png", answer: "Mevalonic acid", hint: "كيتون مونوتربيني ثنائي الحلقة (C10) ← Mevalonic acid." },
      { mode: "vo", name: "Cineole (Eucalyptol)", img: "assets/structures/cineole.png", answer: "Mevalonic acid", hint: "أكسيد مونوتربيني (1,8-oxide, C10) ← Mevalonic acid." },
      { mode: "vo", name: "Ascaridole", img: "assets/structures/ascaridole.png", answer: "Mevalonic acid", hint: "بيروكسيد مونوتربيني (C10) في Chenopodium ← Mevalonic acid." },

      // Alkaloids: Precursor / Class
      { mode: "alk", name: "Ephedrine & Pseudoephedrine", img: "assets/structures/ephedrine.png", answer: "Phenylalanine", hint: "Phenylalkylamine protoalkaloids ← السلف الحمضي Phenylalanine." },
      { mode: "alk", name: "Mescaline & Cathine", img: null, answer: "Phenylalanine", hint: "Protoalkaloids (phenylalkylamines) ← السلف Phenylalanine." },
      { mode: "alk", name: "Physostigmine (Eserine)", img: "assets/structures/physostigmine.png", answer: "Tryptophan", hint: "قلويد إندول (Indole alkaloid) ← السلف Tryptophan." },
      { mode: "alk", name: "Vincristine & Vinblastine", img: "assets/structures/vincristine.png", answer: "Tryptophan", hint: "Dimeric indole alkaloids من Catharanthus ← السلف Tryptophan." },
      { mode: "alk", name: "Harmine, Harmaline & Yohimbine", img: "assets/structures/harmine.png", answer: "Tryptophan", hint: "Carboline / Indole alkaloids ← السلف Tryptophan." },
      { mode: "alk", name: "Pilocarpine", img: "assets/structures/pilocarpine.png", answer: "Histidine", hint: "Imidazole alkaloid من أوراق Pilocarpus ← السلف Histidine." },
      { mode: "alk", name: "Caffeine (1,3,7-trimethylxanthine)", img: "assets/structures/caffeine.png", answer: "Pseudoalkaloid (No AA)", hint: "Purine pseudoalkaloid — لا يُشتق من الأحماض الأمينية!" },
      { mode: "alk", name: "Solanine & Solasodine", img: null, answer: "Pseudoalkaloid (No AA)", hint: "Steroidal glycoalkaloids — تصنّف ضمن Pseudoalkaloids!" }
    ],

    flowcharts: [
      {
        title: "1. فصل قلويدات 1ry / 2ry / 3ry (p-Toluenesulphonyl chloride)",
        start: "Mixture of 1ry + 2ry + 3ry Alkaloids",
        reagent: "+ p-Toluenesulphonyl chloride -> then add NaOH",
        branches: [
          { label: "1ry Alkaloid", detail: "يكوّن Sulphonamide به ذرة H حمضية (تتأين في القلوي) -> يذوب في NaOH (طبقة مائية)." },
          { label: "2ry Alkaloid", detail: "يكوّن Sulphonamide بدون H حمضية -> لا يذوب في NaOH (راسب / غير ذائب)." },
          { label: "3ry Alkaloid", detail: "لا يتفاعل مطلقاً -> يبقى كما هو في الطبقة العضوية (Organic layer)." }
        ]
      },
      {
        title: "2. فصل القلويد الرباعي (4ry) عن الـ N-oxide (Ammonium reineckate)",
        start: "Mixture of 4ry Alkaloid + N-oxide",
        reagent: "+ Ammonium reineckate -> Filter",
        branches: [
          { label: "Filtrate (الراشح) = N-oxide", detail: "يُعالج بـ Zn dust + Acid -> يُختزل إلى القلويد الثالثي (3ry alkaloid)." },
          { label: "Residue (الراسب) = 4ry Reineckate", detail: "+ Ag sulphate -> يترسب Ag-reineckate (يُستبعد) + راشح Alkaloid sulphate + Alkali -> القاعدة الحرة." }
        ]
      },
      {
        title: "3. فصل قلويدات التروبان حسب القاعدية (Hyoscine / Atropine / Hyoscyamine)",
        start: "Solanaceous Tropane Mixture (Hyoscine + Atropine + Hyoscyamine)",
        reagent: "Step 1: + NaHCO3 + Ether -> ثم Step 2: Alkali + CHCl3 -> Oxalic acid + Acetone-Ether",
        branches: [
          { label: "Step 1 — Ether Layer", detail: "Hyoscine (Scopolamine): أضعف قاعدة فلا يكوّن ملحاً ويدخل طبقة الإيثر." },
          { label: "Step 2 — Organic Layer", detail: "Atropine oxalate: شحيح الذوبان في المذيب (Sparingly soluble)." },
          { label: "Step 2 — Aqueous Layer", detail: "Hyoscyamine oxalate: سهل الذوبان جداً (Freely soluble)." }
        ]
      },
      {
        title: "4. فصل التبغ (2ry عن 3ry) وفصل Ephedrine عن Pseudoephedrine",
        start: "Tobacco (Nicotine + Nornicotine + Anabasine) | Ephedra (Ephedrine + Pseudoephedrine)",
        reagent: "Tobacco: Cold sat. NaNO2 + dil. HCl | Ephedra: Steam distillation + Fractional crystallization",
        branches: [
          { label: "Tobacco 2ry vs 3ry", detail: "Nornicotine & Anabasine (2ry) يكوّنان N-nitroso compounds، بينما L-Nicotine (3ry) لا يتفاعل." },
          { label: "Ephedra Salt Solubility", detail: "Pseudoephedrine HCl أكثر ذوباناً في CHCl3/كحول، وPseudoephedrine oxalate أكثر ذوباناً في الماء من أملاح Ephedrine." }
        ]
      },
      {
        title: "5. فصل Menthol عن Thymol وتفريق كحولات الزيوت الطيارة (1ry / 2ry / 3ry)",
        start: "Menthol + Thymol (in CHCl3) | Mixture of 1ry + 2ry + 3ry V.O. Alcohols",
        reagent: "Menthol/Thymol: + Aq. NaOH | Alcohols: + Phthalic anhydride (or Anhydrous CaCl2)",
        branches: [
          { label: "Menthol vs Thymol", detail: "الطبقة المائية = Thymol (في صورة Sodium phenate) | طبقة CHCl3 = Menthol." },
          { label: "Phthalic Anhydride", detail: "1ry (Steam bath + dil. benzene) -> Ester | 2ry (120-130°C) -> Ester | 3ry -> Dehydration (لا إستر)." },
          { label: "Anhydrous CaCl2", detail: "Geraniol (+) معقد بلوري يُسترجع بالماء | Nerol & Citronellol (-) لا يعطيان معقداً." }
        ]
      }
    ]
  }
};
