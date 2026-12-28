/* ==========================================================================
   منصة البشمهندس أشروووف - بنك الأسئلة لمادة Phytochemistry (PPC 303)
   1. FINAL_QUESTIONS: أسئلة الميدتيرم السابق + أسئلة السلايدات الرسمية + توقعات الفاينال + أسئلة الـ Structures بالصور
   2. NORMAL_QUESTIONS: بنك التدريب الشامل المرتب على جميع المحاضرات + مصدر محاكي الامتحان بالتايمر
   ========================================================================== */

const FINAL_QUESTIONS = [
  /* ==================== 1. أسئلة Midterm 2 (11/12/2022 - Model 4) الفعلية ==================== */
  {
    id: "f_m1", unit: "alk1", type: "tf", sourceTag: "Midterm 2 (Model 4) - T/F & Correct",
    q: "Put (T) or (F) and correct if wrong: Alkaloidal salts can be extracted by both water-miscible and water-immiscible organic solvents.",
    options: ["True (T)", "False (F)"],
    ans: 1,
    exp: "خطأ (False). التصحيح: أملاح القلويدات (Alkaloidal salts) تذوب في الماء والمذيبات العضوية الممتزجة بالماء فقط، ولا تذوب في المذيبات العضوية غير الممتزجة بالماء (تلك تذيب القواعد الحرة Free bases)."
  },
  {
    id: "f_m2", unit: "alk1", type: "tf", sourceTag: "Midterm 2 (Model 4) - T/F & Correct",
    q: "Put (T) or (F): Morphine and Apomorphine differ in structure in one molecule of H2O.",
    options: ["True (T)", "False (F)"],
    ans: 0,
    exp: "صحيح (True). البادئة apo- في تسمية القلويدات تعني فقد جزيء ماء واحد (H2O)، مثل تحول Morphine إلى Apomorphine."
  },
  {
    id: "f_m3", unit: "alk1", type: "complete", sourceTag: "Midterm 2 (Model 4) - Complete",
    q: "Complete: .............................. is a liquid steam-volatile alkaloid.",
    answerText: "Nicotine (also accepted: Nornicotine, Anabasine, Pelletierine, or Coniine)",
    exp: "القلويدات السائلة الطيارة بالبخار هي L-Nicotine وL-Nornicotine وL-Anabasine وPelletierine (انتبه: Ephedrine طيار بالبخار لكنه صلب Solid وليس سائلاً!)."
  },
  {
    id: "f_m4", unit: "alk1", type: "complete", sourceTag: "Midterm 2 (Model 4) - Complete",
    q: "Complete: The presence of electron .............................. groups adjacent to N-atom will increase the basicity of alkaloids.",
    answerText: "donating (Electron-donating groups, e.g., alkyl groups)",
    exp: "المجموعات المانحة للإلكترونات (Electron-donating groups) تزيد كثافة الإلكترونات على ذرة النيتروجين فتزيد القاعدية؛ بينما المجموعات الساحبة (Electron-withdrawing مثل C=O) تُقللها."
  },
  {
    id: "f_m5", unit: "alk1", type: "complete", sourceTag: "Midterm 2 (Model 4) - Complete",
    q: "Complete: Dragendorff's reagent is a .............................. reagent.",
    answerText: "precipitating (general alkaloidal precipitating reagent)",
    exp: "كاشف دراجندورف (Dragendorff's reagent - Potassium bismuth iodide) هو أحد كواشف الترسيب العامة للقلويدات (Alkaloidal precipitating reagent)."
  },
  {
    id: "f_m6", unit: "carb_glyc", type: "structure", sourceTag: "Midterm 2 (Model 4) - Structure Table",
    img: "assets/structures/glucosamine.png",
    q: "Identify this compound from Midterm 2, its medicinal use, and its natural source:",
    options: [
      "Glucosamine - osteoarthritis treatment - shellfish, cartilage & bone marrow",
      "Lactulose - osmotic laxative - alkaline rearrangement of lactose",
      "Aurothioglucose - I.M. rheumatic arthritis - synthetic gold salt",
      "Glucuronic acid - relief of arthritis - joint fluid"
    ],
    ans: 0,
    exp: "هو Glucosamine (سكر أميني به NH2 عند C2)؛ يُستخدم لعلاج خشونة المفاصل (Osteoarthritis) ومنع تآكل الغضاريف، ومصدره الطبيعي القشريات والغضاريف ونخاع العظم (بالتحلل الحمضي للكيتين)."
  },
  {
    id: "f_m7", unit: "carb_glyc", type: "structure", sourceTag: "Midterm 2 (Model 4) - Structure Table",
    img: "assets/structures/calcium-gluconate.png",
    q: "Identify this compound from Midterm 2 and how it is prepared commercially:",
    options: [
      "Ferrous gluconate - electrolytic reduction of glucose",
      "Calcium gluconate - commercial bacterial fermentation of glucose with CaCO3",
      "Glucuronic acid - selective enzymatic oxidation at C6",
      "Mannitol - catalytic hydrogenation of mannose"
    ],
    ans: 1,
    exp: "هو Calcium gluconate؛ يُستخدم لعلاج نقص الكالسيوم والتكزز (Tetany) وقصور الغدة الجاردرقية، ويُحضّر تجارياً بالتخمر البكتيري (Bacterial fermentation) للجلوكوز مع CaCO3 (أكسدة عند C1)."
  },
  {
    id: "f_m8", unit: "carb_glyc", type: "structure", sourceTag: "Midterm 2 (Model 4) - Structure Table",
    img: "assets/structures/lactulose.png",
    q: "Identify this disaccharide from Midterm 2, its uses, and its method of preparation:",
    options: [
      "Lactose - tablet diluent - isolated from whey",
      "Sucralfate - peptic ulcer - aluminum salt of sulfated sucrose",
      "Lactulose - lowers blood ammonia & osmotic laxative - alkaline rearrangement of lactose",
      "Sinigrin - rubefacient - black mustard seeds"
    ],
    ans: 2,
    exp: "هو Lactulose (جالاكتوز + فركتوز)؛ يُحضّر بإعادة الترتيب القلوية لللاكتوز (Alkaline rearrangement of lactose)، ويُستخدم كملين أسموزي ولخفض مستوى الأمونيا في الدم."
  },

  /* ==================== 2. أسئلة السلايدات الرسمية (د. هالة ود. هند) ==================== */
  {
    id: "f_off1", unit: "vo1", type: "complete", sourceTag: "Official Slide Test - Dr. Hala (V.O. Lec 1 S67)",
    q: "Complete: .............................. is the best natural antiseptic volatile oil constituent.",
    answerText: "Thymol (Phenol coefficient = 20.6)",
    exp: "بنص سؤال شريحة 67 من المحاضرة الأولى: Thymol هو أفضل مكوّن طبيعي مطهر في الزيوت الطيارة (معامل الفينول = 20.6 مقارنة بـ 13.2 لزيت الزعتر)."
  },
  {
    id: "f_off2", unit: "vo1", type: "complete", sourceTag: "Official Slide Test - Dr. Hala (V.O. Lec 1 S67)",
    q: "Complete: Volatile oils containing .............................. compounds may induce phototoxic and photosensitizing effects.",
    answerText: "Furanocoumarins (e.g., Bergapten)",
    exp: "المركبات المسؤولة عن السمية الضوئية والحساسية للضوء هي الـ Furanocoumarins (مثل Bergapten في Ammi majus وBergamot oil)."
  },
  {
    id: "f_off3", unit: "vo1", type: "tf", sourceTag: "Official Slide Test - Dr. Hala (V.O. Lec 1 S67)",
    q: "Put (T) or (F): Comminution is carried out after hydrodistillation.",
    options: ["True (T)", "False (F)"],
    ans: 1,
    exp: "خطأ (False). عملية Comminution (تصغير حجم النبات) تُجرى قبل التقطير (BEFORE hydrodistillation) لكشف أكبر عدد من غدد الزيت."
  },
  {
    id: "f_off4", unit: "alk1", type: "mcq", sourceTag: "Official Slide Self-Test - Dr. Hend (Slide 36)",
    q: "Among Capsaicin, Ephedrine, and Colchicine, which alkaloids are NEUTRAL (non-basic)?",
    options: [
      "Ephedrine only",
      "Capsaicin and Colchicine",
      "Ephedrine and Colchicine",
      "All three are strongly basic"
    ],
    ans: 1,
    exp: "كلا من Capsaicin وColchicine يحتويان على نيتروجين أميدي (Amide N) حيث تسحب مجموعة C=O زوج الإلكترونات الحر، لذا فهما متعادلان/غير قاعديين."
  },
  {
    id: "f_off5", unit: "alk1", type: "mcq", sourceTag: "Official Slide Self-Test - Dr. Hend (Slide 36)",
    q: "What product is formed when Colchicine is subjected to vigorous shaking with STRONG acids versus mild hydrolysis?",
    options: [
      "Strong acid -> Allocolchicine | Mild hydrolysis -> Colchiceine",
      "Strong acid -> Colchiceine | Mild hydrolysis -> Allocolchicine",
      "Strong acid -> Demecolcine | Mild hydrolysis -> Colchiceine",
      "Strong acid -> Mescaline | Mild hydrolysis -> Allocolchicine"
    ],
    ans: 0,
    exp: "التحلل المائي الخفيف (فقد OCH3) يعطي Colchiceine، بينما الرج القوي مع الأحماض القوية يسبب إعادة ترتيب لحلقة التروبولون ويعطي Allocolchicine."
  },
  {
    id: "f_off6", unit: "alk1", type: "mcq", sourceTag: "Official Slide Self-Test - Dr. Hend (Slide 60)",
    q: "Which pyridine-family alkaloid is anti-hepatotoxic, used in osteoarthritis, and gives a RED color with conc. H2SO4?",
    options: ["Lobeline", "Piperine", "Trigonelline", "Ricinine"],
    ans: 1,
    exp: "Piperine (من الفلفل الأسود Piper nigrum) واقٍ للكبد ومضاد للالتهاب في خشونة المفاصل ويعطي لوناً أحمر مع H2SO4 المركز."
  },
  {
    id: "f_off7", unit: "alk1", type: "mcq", sourceTag: "Official Slide Self-Test - Dr. Hend (Slide 60)",
    q: "Which alkaloid is a pre-clinical cognitive enhancer for amnesia, optically inactive, and the only natural cyano-pyridine?",
    options: ["Trigonelline", "Lobeline", "Ricinine", "Arecoline"],
    ans: 2,
    exp: "Ricinine (من بذور الخروع) هو السيانو-بيريدين الطبيعي الوحيد، غير نشط ضوئياً، متعادل (Amide)، ولا يترسب مع Mayer's، وواعد لعلاج فقدان الذاكرة."
  },
  {
    id: "f_off8", unit: "alk1", type: "mcq", sourceTag: "Official Slide Self-Test - Dr. Hend (Slide 60)",
    q: "Which piperidine alkaloid is an expectorant used to break the tobacco habit and forms an ESTER with acid and an OXIME with hydroxylamine?",
    options: ["Coniine", "Lobeline", "Pelletierine", "Piperine"],
    ans: 1,
    exp: "Lobeline (من Indian tobacco) يحتوي على OH (يكوّن Ester) وC=O (يكوّن Oxime)، ويُستخدم كطارد للبلغم وبجرعة 0.5-1.5 mg للمساعدة في الإقلاع عن التدخين."
  },
  {
    id: "f_off9", unit: "alk1", type: "mcq", sourceTag: "Official Slide Self-Test - Dr. Hend (Slide 60)",
    q: "Which pyridine alkaloid is hypoglycemic by increasing glucose-regulating enzymes such as glucokinase?",
    options: ["Trigonelline", "Nicotine", "Ricinine", "Piperine"],
    ans: 0,
    exp: "Trigonelline (في الحلبة والقهوة) خافض لسكر الدم لأنه يرفع مستوى الإنزيمات المنظمة للجلوكوز مثل Glucokinase، وخافض للدهون أيضاً."
  },
  {
    id: "f_off10", unit: "alk1", type: "mcq", sourceTag: "Official Slide Self-Test - Dr. Hend (Slide 61)",
    q: "Which tobacco alkaloid is steam-volatile AND reacts with acidified cold saturated NaNO2 to form an N-nitroso derivative?",
    options: ["L-Nicotine", "L-Nornicotine", "L-Nicoteine", "Nicotelline"],
    ans: 1,
    exp: "L-Nornicotine (وكذلك L-Anabasine) أمين ثانوي (2ry) طيار بالبخار يتفاعل مع NaNO2 المحمض لتكوين N-nitroso، مما يسمح بفصله عن L-Nicotine الثالثي (3ry)."
  },
  {
    id: "f_off11", unit: "alk1", type: "mcq", sourceTag: "Official Slide Self-Test - Dr. Hend (Slide 61)",
    q: "Which piperidine alkaloid from hemlock gives a RED color with sodium nitroprusside (turning violet/blue with acetaldehyde)?",
    options: ["Arecoline", "Pelletierine", "Coniine", "Lobeline"],
    ans: 2,
    exp: "Coniine (من الشوكران ذي رائحة الفئران) يعطي لوناً أحمر مع Sodium nitroprusside ويتحول لبنفسجي أو أزرق بإضافة Acetaldehyde."
  },

  /* ==================== 3. أسئلة التعرف على الـ Structures بالصور الحقيقية (25 سؤال فاينال!) ==================== */
  {
    id: "f_st1", unit: "carb_glyc", type: "structure", sourceTag: "Final Structure ID - Carbohydrates",
    img: "assets/structures/xylitol.png",
    q: "Identify this structure and its main dental mechanism:",
    options: [
      "Mannitol - osmotic diuretic excreted unchanged by kidneys",
      "Xylitol - inhibits Streptococcus mutans & acts as tridentate Ca2+ ligand",
      "Glucuronic acid - relief of arthritic conditions",
      "Ascorbic acid - collagen synthesis"
    ],
    ans: 1,
    exp: "هو Xylitol (كحول سكري خماسي - 5 ذرات كربون)؛ صديق للأسنان يثبط Streptococcus mutans ويعمل كـ Tridentate ligand لنقل كالسيوم اللعاب وإعادة تمعدن المينا."
  },
  {
    id: "f_st2", unit: "carb_glyc", type: "structure", sourceTag: "Final Structure ID - Carbohydrates",
    img: "assets/structures/auranofin.png",
    q: "Identify this gold-carbohydrate derivative and its route of administration:",
    options: [
      "Aurothioglucose - I.M. for rheumatic arthritis",
      "Auranofin - Oral for rheumatic arthritis",
      "Ferrous gluconate - Oral for anaemia",
      "Sucralfate - Oral suspension for peptic ulcer"
    ],
    ans: 1,
    exp: "وجود مجموعة P(C2H5)3 و4 مجموعات أسيتات يميز Auranofin الذي يُعطى فموياً (Oral) للروماتويد، عكس Aurothioglucose (I.M.)."
  },
  {
    id: "f_st3", unit: "carb_glyc", type: "structure", sourceTag: "Final Structure ID - Carbohydrates",
    img: "assets/structures/aurothioglucose.png",
    q: "Identify this compound and how its route differs from Auranofin:",
    options: [
      "Aurothioglucose - given I.M. (whereas Auranofin is Oral)",
      "Aurothioglucose - given Oral (whereas Auranofin is I.M.)",
      "Glucosamine - given Oral for osteoarthritis",
      "Salicin - given Oral as antipyretic"
    ],
    ans: 0,
    exp: "هو Aurothioglucose (حلقة جلوكوز حرة مرتبطة بـ S-Au) ويُعطى حقناً عضلياً (I.M.) لالتهاب المفاصل الروماتويدي."
  },
  {
    id: "f_st4", unit: "carb_glyc", type: "structure", sourceTag: "Final Structure ID - Carbohydrates",
    img: "assets/structures/mannitol.png",
    q: "Identify this sugar alcohol and its two semi-synthetic medicinal derivatives:",
    options: [
      "Xylitol -> xylose & calcium xylitol",
      "Mannitol -> mannitol hexanitrate (coronary vasodilator) & mannitol nitrogen mustard (antineoplastic)",
      "Sorbitol -> ascorbic acid & calcium gluconate",
      "Lactulose -> lactic acid & acetic acid"
    ],
    ans: 1,
    exp: "هو Mannitol (6 ذرات كربون من هدرجة Mannose)؛ مدر بول أسموزي، ومشتقاه: Mannitol hexanitrate (موسع تاجي 30 mg فموي) وMannitol nitrogen mustard (مضاد أورام 50-100 mg وريدي)."
  },
  {
    id: "f_st5", unit: "carb_glyc", type: "structure", sourceTag: "Final Structure ID - Carbohydrates",
    img: "assets/structures/glucuronic-acid.png",
    q: "Identify this sugar acid and the exact glucose oxidation position that produces it:",
    options: [
      "Gluconic acid - oxidation of glucose at C1",
      "Glucuronic acid - selective enzymatic oxidation of glucose at C6",
      "Ascorbic acid - lactonization at C1 and C4",
      "Meconic acid - extracted from raw opium"
    ],
    ans: 1,
    exp: "لاحظ وجود CHO عند C1 وCOOH عند C6 ← هذا Glucuronic acid (بأكسدة إنزيمية انتقائية عند C6)، وموجود في كبسولة المفصل والسائل المفصلي."
  },
  {
    id: "f_st6", unit: "carb_glyc", type: "structure", sourceTag: "Final Structure ID - Carbohydrates",
    img: "assets/structures/ascorbic-acid.png",
    q: "Identify this structure and select the TRUE statement about it according to the lecture:",
    options: [
      "Ascorbic acid - cures the common cold completely",
      "Ascorbic acid - promotes collagen synthesis & non-heme iron absorption, but does NOT cure the common cold",
      "Pilocarpine - lactone alkaloid used in glaucoma",
      "Noscapine - non-narcotic antitussive"
    ],
    ans: 1,
    exp: "هو Ascorbic acid (فيتامين C)؛ مهم للكولاجين وامتصاص الحديد غير الهيمي ومنع هشاشة الشعيرات، وبنص المحاضرة: يدعم المناعة لكنه لا يعالج نزلات البرد الشائعة."
  },
  {
    id: "f_st7", unit: "alk1", type: "structure", sourceTag: "Final Structure ID - Alkaloids",
    img: "assets/structures/ephedrine.png",
    q: "Identify this stereoisomer (notice the R,S configuration) and its key physical property:",
    options: [
      "Pseudoephedrine L-(+) - (1S,2S) threo isomer",
      "Ephedrine D-(-) - (1R,2S) erythro isomer; only solid steam-volatile alkaloid free base",
      "Cathine - lacks the N-methyl group",
      "Adrenaline - has two catechol OH groups"
    ],
    ans: 1,
    exp: "التكوين (1R,2S) erythro يخص D-(-)-Ephedrine وهو الأنشط بين الأيزومرات الأربعة والقلويد الصلب الوحيد الطيار بالبخار."
  },
  {
    id: "f_st8", unit: "alk1", type: "structure", sourceTag: "Final Structure ID - Alkaloids",
    img: "assets/structures/pseudoephedrine.png",
    q: "Identify this isomer and why it is preferred in cold/flu formulations (e.g., Congestal):",
    options: [
      "Ephedrine - stronger beta-adrenoceptor stimulation",
      "Pseudoephedrine (1S,2S) - much less beta effect with similar alpha vasoconstriction in nasal vessels",
      "Cathine - CNS stimulant from Khat",
      "Mescaline - hallucinogenic"
    ],
    ans: 1,
    exp: "التكوين (1S,2S) threo يخص L-(+)-Pseudoephedrine؛ تأثيره على مستقبلات beta (القلب) أقل بكثير من الإيفيدرين مع احتفاظه بتأثير alpha المزيل لاحتقان الأنف."
  },
  {
    id: "f_st9", unit: "alk1", type: "structure", sourceTag: "Final Structure ID - Alkaloids",
    img: "assets/structures/nicotine.png",
    q: "Identify this alkaloid and its exact color test with Van Urk (PDMAB):",
    options: [
      "Nornicotine - deep blue with Van Urk",
      "Nicotine - red then violet with Van Urk (+ blue crystals in reflected light with I2 in ether)",
      "Trigonelline - red with FeCl3",
      "Coniine - red with sodium nitroprusside"
    ],
    ans: 1,
    exp: "حلقة Pyridine + N-methylpyrrolidine = Nicotine (أمين ثالثي 3ry)؛ يعطي مع Van Urk لوناً أحمر ثم بنفسجي، ومع اليود في الإيثر بلورات زرقاء في الضوء المنعكس."
  },
  {
    id: "f_st10", unit: "alk2", type: "structure", sourceTag: "Final Structure ID - Alkaloids",
    img: "assets/structures/caffeine.png",
    q: "Identify this alkaloid, its class, and its reaction with Mayer's & Murexide tests:",
    options: [
      "Caffeine - Purine pseudoalkaloid; NO ppt with Mayer's; Purple with Murexide test",
      "Pilocarpine - Imidazole true alkaloid; positive Mayer's",
      "Ricinine - Pyridone true alkaloid; positive Murexide",
      "Theobromine - 1,3-dimethylxanthine"
    ],
    ans: 0,
    exp: "1,3,7-trimethylxanthine هو Caffeine (Purine pseudoalkaloid)؛ يتسامى دون تحلل، لا يترسب مع Mayer's، ويعطي لوناً بنفسجياً (Purple) في اختبار Murexide."
  },
  {
    id: "f_st11", unit: "alk2", type: "structure", sourceTag: "Final Structure ID - Alkaloids",
    img: "assets/structures/physostigmine.png",
    q: "Identify this indole alkaloid and its hydrolysis & photo-oxidation products:",
    options: [
      "Yohimbine - aphrodisiac from Rubiaceae",
      "Physostigmine (Eserine) - alkaline hydrolysis -> Eseroline + CH3NH2 + CO2; photo-oxidation -> red Rubreserine",
      "Harmine - tranquillizing in small doses",
      "Pilocarpine - alkaline hydrolysis -> pilocarpic acid"
    ],
    ans: 1,
    exp: "هو Physostigmine (Eserine) من Physostigma venenosum؛ مثبط للكولين إستيريز وترياق للأتروبين، يتحلل بالقلوي إلى Eseroline وبالضوء/الهواء إلى Rubreserine الأحمر."
  },
  {
    id: "f_st12", unit: "alk2", type: "structure", sourceTag: "Final Structure ID - Alkaloids",
    img: "assets/structures/vincristine.png",
    q: "Identify this dimeric Catharanthus alkaloid (look closely at the R group!), its use, and Vanillin/HCl color:",
    options: [
      "Vinblastine (R = CH3) - Hodgkin's disease - Pink with Vanillin/HCl",
      "Vincristine (R = CHO) - Childhood leukaemia - Orange-yellow with Vanillin/HCl",
      "Vincamine - cerebral circulation - Orange-yellow with Vanillin/HCl",
      "Reserpine - antihypertensive - Deep blue with Van Urk"
    ],
    ans: 1,
    exp: "بما أن R = CHO (فورميل) فهو Vincristine؛ يُستخدم في لوكيميا الأطفال ويعطي لوناً أصفر برتقالي (Orange-yellow) مع Vanillin/HCl."
  },
  {
    id: "f_st13", unit: "alk2", type: "structure", sourceTag: "Final Structure ID - Alkaloids",
    img: "assets/structures/vinblastine.png",
    q: "Identify this dimeric Vinca alkaloid, its clinical indication, and its Vanillin/HCl test result:",
    options: [
      "Vincristine (R = CHO) - childhood leukaemia - orange-yellow",
      "Vinblastine (R = CH3) - Hodgkin's disease & resistant carcinoma - pink with Vanillin/HCl",
      "Harmaline - hallucinogenic in high doses",
      "Emetine - amoebic dysentery"
    ],
    ans: 1,
    exp: "بما أن R = CH3 (ميثيل) فهو Vinblastine؛ يُستخدم لمرض هودجكن والسرطانات المقاومة ويعطي لوناً وردياً (Pink) مع Vanillin/HCl."
  },
  {
    id: "f_st14", unit: "alk2", type: "structure", sourceTag: "Final Structure ID - Alkaloids",
    img: "assets/structures/pilocarpine.png",
    q: "Identify this imidazole alkaloid, its optical rotation, and its major ophthalmic indication:",
    options: [
      "Pilocarpine - Dextrorotatory (+) - acute angle-closure & chronic open-angle glaucoma",
      "Hyoscine - Laevorotatory (-) - contraindicated in glaucoma",
      "Caffeine - optically inactive - CNS stimulant",
      "Physostigmine - indirect cholinesterase inhibitor"
    ],
    ans: 0,
    exp: "هو Pilocarpine (حلقة Imidazole + حلقة Lactone)؛ يميني الدوران (+) وهو منبه مسكاريني مباشر لعلاج الجلوكوما الحادة والمزمنة وجفاف الفم."
  },
  {
    id: "f_st15", unit: "carb_glyc", type: "structure", sourceTag: "Final Structure ID - Glycosides",
    img: "assets/structures/salicin.png",
    q: "Identify this phenolic O-glycoside and its enzymatic hydrolysis product with Emulsin:",
    options: [
      "Arbutin -> hydroquinone + glucose",
      "Salicin -> saligenin + glucose (oxidized in body to salicylic acid)",
      "Sinigrin -> allyl isothiocyanate + glucose",
      "Amygdalin -> benzaldehyde + HCN + 2 glucose"
    ],
    ans: 1,
    exp: "مجموعة CH2OH في موضع ortho بالنسبة لرابطة الجلوكوز تميز Salicin (من Salix fragilis)؛ يتحلل بـ Emulsin إلى Saligenin + Glucose."
  },
  {
    id: "f_st16", unit: "carb_glyc", type: "structure", sourceTag: "Final Structure ID - Glycosides",
    img: "assets/structures/sinigrin.png",
    q: "Identify this glycoside, its chemical test, and the volatile oil liberated by Myrosinase:",
    options: [
      "Amygdalin - Guignard brick-red - benzaldehyde",
      "Sinigrin (S-glycoside, K+ salt) - AgNO3 black ppt - allyl isothiocyanate",
      "Gaultherin - FeCl3 violet - methyl salicylate",
      "Salicin - Molisch positive - saligenin"
    ],
    ans: 1,
    exp: "هو Sinigrin (Thioglycoside / S-glycoside كملح بوتاسيوم من الخردل الأسود)؛ يعطي راسباً أسود مع AgNO3 وبإنزيم Myrosinase يحرر Allyl isothiocyanate."
  },
  {
    id: "f_st17", unit: "carb_glyc", type: "structure", sourceTag: "Final Structure ID - Glycosides",
    img: "assets/structures/amygdalin.png",
    q: "Identify this cyanogenic glycoside and its official identity test:",
    options: [
      "Sinigrin - AgNO3 black precipitate",
      "Amygdalin - Guignard test (yellow picrate paper turns brick-red due to HCN)",
      "Arbutin - Fehling positive before hydrolysis",
      "Diosmin - intense yellow with alkali"
    ],
    ans: 1,
    exp: "هو Amygdalin (D-mandelonitrile gentiobioside من اللوز المر)؛ يُكشف عن HCN المتحرر منه باختبار Guignard (ورقة البيكرات الصفراء ← أحمر طوبي)."
  },
  {
    id: "f_st18", unit: "carb_glyc", type: "structure", sourceTag: "Final Structure ID - Glycosides",
    img: "assets/structures/diosgenin.png",
    q: "Identify this 27-carbon aglycone and its commercial pharmaceutical importance:",
    options: [
      "Glycyrrhizin - expectorant & gastric ulcer",
      "Diosgenin (steroidal sapogenin from Dioscorea) - starting material for corticosteroids & sex hormones",
      "Solanine - toxic steroidal alkaloid from Solanum",
      "Hesperidin - vitamin P for varicose veins"
    ],
    ans: 1,
    exp: "هو Diosgenin (27 كربون من جذور Dioscorea)؛ مادة بادئة لتصنيع الكورتيكوستيرويدات والهرمونات الجنسية (ونظيره النيتروجيني هو Solasodine)."
  },
  {
    id: "f_st19", unit: "carb_glyc", type: "structure", sourceTag: "Final Structure ID - Glycosides",
    img: "assets/structures/diosmin.png",
    q: "Distinguish this flavonoid glycoside from Hesperidin by inspecting the C2-C3 bond:",
    options: [
      "Diosmin - Flavone glycoside (unsaturated C2=C3 double bond)",
      "Hesperidin - Flavanone glycoside (saturated C2-C3 single bond)",
      "Glycyrrhizin - Triterpenoid saponin",
      "Arbutin - Phenolic O-glycoside"
    ],
    ans: 0,
    exp: "وجود الرابطة المزدوجة C2=C3 يحدد أنه Flavone ← Diosmin (بينما Hesperidin هو Flavanone برابطة مشبعة C2-C3)؛ وكلاهما Vitamin P للبواسير والدوالي وهشاشة الشعيرات."
  },
  {
    id: "f_st20", unit: "vo3", type: "structure", sourceTag: "Final Structure ID - Volatile Oils",
    img: "assets/structures/anethole.png",
    q: "Identify this volatile oil constituent, its biosynthetic pathway, and its physical assay:",
    options: [
      "Safrole - Shikimic acid - banned hepatocarcinogen",
      "Anethole - Shikimic acid - congealing point (Anise oil is heavier than water)",
      "Eugenol - Shikimic acid - alkali solubility in Cassia flask",
      "Myrcene - Mevalonic acid - NOCl nitrosochloride"
    ],
    ans: 1,
    exp: "هو Anethole (إيثر فينولي عطري من مسار Shikimic acid في اليانسون)؛ زيت اليانسون أثقل من الماء وتُقاس جودته بـ Congealing point."
  },
  {
    id: "f_st21", unit: "vo3", type: "structure", sourceTag: "Final Structure ID - Volatile Oils",
    img: "assets/structures/safrole.png",
    q: "Identify this methylenedioxy phenylpropanoid, its pathway, and its toxicological significance:",
    options: [
      "Anethole - Shikimic acid - safe mouthwash flavoring",
      "Safrole - Shikimic acid - causes liver carcinoma (banned by FDA & IFRA)",
      "Eugenol - Mevalonic acid - dental filling paste",
      "Camphene - Mevalonic acid - gallstone dissolution"
    ],
    ans: 1,
    exp: "حلقة Methylenedioxy + سلسلة Allyl تميز Safrole (من زيت Sassafras عبر مسار Shikimic acid) وهو ممنوع دولياً لسببه سرطان الكبد."
  },
  {
    id: "f_st22", unit: "vo2", type: "structure", sourceTag: "Final Structure ID - Volatile Oils",
    img: "assets/structures/alpha-pinene.png",
    q: "Identify this bicyclic monoterpene (ring class), its source, and its biosynthetic pathway:",
    options: [
      "Camphene - Class III (6+5) - Nutmeg oil - Mevalonic acid",
      "alpha-Pinene - Class II (6+4) - Turpentine oil - Mevalonic acid",
      "Camphor - Bicyclic ketone - Camphor tree - Mevalonic acid",
      "Cineole - Monoterpene oxide - Eucalyptus - Mevalonic acid"
    ],
    ans: 1,
    exp: "حلقة سداسية ملتحمة بحلقة رباعية (Class II: 6+4) = alpha-Pinene (المكون الرئيسي لزيت التربنتين، مسار Mevalonic acid، ومادة بادئة لـ Borneol وCamphor وalpha-Terpineol)."
  },
  {
    id: "f_st23", unit: "vo2", type: "structure", sourceTag: "Final Structure ID - Volatile Oils",
    img: "assets/structures/geraniol.png",
    q: "Identify this isomer (notice trans CH2OH) and its reaction with anhydrous CaCl2:",
    options: [
      "Geraniol (trans) - forms a POSITIVE crystalline addition product with anhydrous CaCl2",
      "Nerol (cis) - gives NEGATIVE reaction with anhydrous CaCl2",
      "Citronellol - gives POSITIVE reaction with anhydrous CaCl2",
      "Linalool - tertiary alcohol that dehydrates"
    ],
    ans: 0,
    exp: "الوضع trans لـ CH2OH يميز Geraniol، ويعطي معقداً بلورياً إيجابياً (+) مع CaCl2 اللامائي عكس أيزومره cis (Nerol) وCitronellol."
  },
  {
    id: "f_st24", unit: "vo3", type: "structure", sourceTag: "Final Structure ID - Volatile Oils",
    img: "assets/structures/eugenol.png",
    q: "Identify this compound, its biosynthetic pathway, and its famous dental use:",
    options: [
      "Thymol - Mevalonic acid - mouthwash disinfectant",
      "Eugenol - Shikimic acid - ZnO-eugenol temporary dental filling & starting material for vanillin",
      "Vanillin - Shikimic acid - vanilla pods flavoring",
      "Anethole - Shikimic acid - anise oil"
    ],
    ans: 1,
    exp: "فينول عطري (OH + OCH3 + سلسلة Allyl) = Eugenol (من زيت القرنفل وأوراق القرفة عبر مسار Shikimic acid)؛ يُخلط مع ZnO لحشو الأسنان المؤقت ويُصنّع منه Vanillin."
  },
  {
    id: "f_st25", unit: "vo3", type: "structure", sourceTag: "Final Structure ID - Volatile Oils",
    img: "assets/structures/ascaridole.png",
    q: "Identify this monoterpene peroxide, its use, and the mandatory assay temperature:",
    options: [
      "Cineole - expectorant - H3PO4 complex regenerated with hot water",
      "Ascaridole - anthelmintic (hookworm & roundworm) - iodometric assay at -3°C",
      "Camphor - rubefacient - 1% vanillin/HCl with heating",
      "Menthol - cooling antipruritic - cooled to -10°C"
    ],
    ans: 1,
    exp: "جسر البيروكسيد (-O-O-) يميز Ascaridole (من زيت Chenopodium)؛ طارد للديدان الخطافية والأسطوانية، ويُقدّر باليودوميتري (KI محمض + Na2S2O3) عند -3°C لأن التفاعل متفجر."
  },
  {
    id: "f_st26", unit: "vo3", type: "structure", sourceTag: "Final Structure ID - Volatile Oils",
    img: "assets/structures/cineole.png",
    q: "Identify this 1,8-oxide and how its percentage is assayed in Eucalyptus oil:",
    options: [
      "Ascaridole - iodometry at -3°C",
      "Cineole (Eucalyptol) - solid complex with H3PO4, regenerated by hot water & measured in Cassia flask",
      "Menthol - acetylation with acetic anhydride",
      "Camphor - sodium bisulphite method"
    ],
    ans: 1,
    exp: "جسر الأكسجين الواحد (1,8-oxide) يميز Cineole (Eucalyptol)؛ يُقدّر بتكوين معقد صلب مع H3PO4 ثم تحريره بالماء الساخن وقياس حجمه في Cassia flask."
  },
  {
    id: "f_st27", unit: "vo2", type: "structure", sourceTag: "Final Structure ID - Volatile Oils",
    img: "assets/structures/camphene.png",
    q: "Identify this bicyclic hydrocarbon and its unique physical property among all terpene hydrocarbons:",
    options: [
      "alpha-Pinene - liquid lighter than water",
      "Camphene - the ONLY solid crystalline terpene hydrocarbon (also in Rowachol)",
      "Myrcene - rapidly polymerizes into rubber-like polymers",
      "Zingiberene - monocyclic sesquiterpene from ginger"
    ],
    ans: 1,
    exp: "هو Camphene (ثنائي الحلقة Class III: 6+5 من زيت جوزة الطيب)؛ الهيدروكربون التربيني الصلب البلوري الوحيد ويدخل في كبسولات Rowachol."
  },

  /* ==================== 4. توقعات الفاينال القوية (MCQ + T/F + Complete) ==================== */
  {
    id: "f_hq1", unit: "vo1", type: "mcq", sourceTag: "Final High-Yield - Volatile Oils",
    q: "Which of the following pairs represents the ONLY two volatile oils obtained from ANIMAL sources?",
    options: [
      "Oil of Sandalwood and Oil of Rose",
      "Oil of Musk (male deer) and Ambergris (sperm whale)",
      "Oil of Clove and Oil of Cinnamon",
      "Oil of Turpentine and Oil of Eucalyptus"
    ],
    ans: 1,
    exp: "كل الزيوت الطيارة نباتية الأصل باستثناء زيت المسك (من ذكر الغزال) والعنبر (من حوت العنبر)."
  },
  {
    id: "f_hq2", unit: "vo1", type: "mcq", sourceTag: "Final High-Yield - Volatile Oils",
    q: "Redistillation of the distilled water collected in the oil separator to recover dissolved water-soluble V.O. components is called:",
    options: ["Rectification", "Comminution", "Cohobation", "Defleurage"],
    ans: 2,
    exp: "Cohobation = إعادة تقطير الماء المقطر لاسترجاع الزيت الذائب فيه | Rectification = إعادة تقطير الزيت لتنقيته وإزالة لونه | Comminution = التكسير قبل التقطير | Defleurage = إزالة الأزهار المستنفدة."
  },
  {
    id: "f_hq3", unit: "vo1", type: "mcq", sourceTag: "Final High-Yield - Volatile Oils",
    q: "Why is Jasmine extracted by cold fat (Enfleurage) whereas Roses are extracted by hot fat?",
    options: [
      "Jasmine oil is heavier than water while rose oil is lighter",
      "Jasmine continues physiological perfume production after picking, whereas roses stop after picking",
      "Roses contain glycosides requiring enzymatic hydrolysis",
      "Jasmine contains thermostable hydrocarbons only"
    ],
    ans: 1,
    exp: "الياسمين يستمر في إنتاج العطر بعد القطف فيُستخلص بالدهن البارد (Enfleurage)؛ أما الورد فيتوقف نشاطه فور القطف فيُغمر في الدهن الساخن لتفجير أغشية الخلايا."
  },
  {
    id: "f_hq4", unit: "vo1", type: "mcq", sourceTag: "Final High-Yield - Volatile Oils",
    q: "Which statement correctly compares specific gravity of volatile oils?",
    options: [
      "Anise, cinnamon, and clove oils are HEAVIER than water; caraway, orange, lemon, and turpentine are LIGHTER",
      "Caraway, orange, and lemon oils are HEAVIER than water; clove and anise are LIGHTER",
      "All volatile oils are lighter than water",
      "Turpentine oil is heavier than water because of alpha-pinene"
    ],
    ans: 0,
    exp: "الزيوت الغنية بالألدهيدات والفينولات (Anise, Cinnamon, Clove) أثقل من الماء، بينما الغنية بالهيدروكربونات والكحولات والإسترات والكيتونات (Caraway, Coriander, Orange, Lemon, Turpentine) أخف من الماء."
  },
  {
    id: "f_hq5", unit: "vo1", type: "mcq", sourceTag: "Final High-Yield - Volatile Oils",
    q: "Which of the following constituents is synthesized via the SHIKIMIC ACID pathway (NOT the Mevalonic acid pathway)?",
    options: ["Menthol", "Camphor", "Eugenol", "alpha-Pinene"],
    ans: 2,
    exp: "Eugenol (وكذلك Anethole وSafrole وEstragole وMyristicin وVanillin) من الـ Phenylpropanoids (C6-C3) التي تُصنّع عبر مسار Shikimic acid من الفينيل ألانين والتيروسين."
  },
  {
    id: "f_hq6", unit: "vo2", type: "mcq", sourceTag: "Final High-Yield - Volatile Oils",
    q: "How can Menthol be separated from Thymol in a chloroform solution?",
    options: [
      "By adding anhydrous CaCl2 (menthol precipitates)",
      "By shaking with aqueous NaOH/KOH: Thymol enters the aqueous layer as water-soluble phenate, while Menthol stays in CHCl3",
      "By boiling with phthalic anhydride at 120°C",
      "By adding cold saturated NaNO2 + dil. HCl"
    ],
    ans: 1,
    exp: "Thymol مركب فينولي حمضي يكوّن Sodium phenate ذائباً في الطبقة المائية مع NaOH، بينما Menthol (كحول غير فينولي) يبقى في طبقة الكلوروفورم."
  },
  {
    id: "f_hq7", unit: "vo2", type: "mcq", sourceTag: "Final High-Yield - Volatile Oils",
    q: "Which analytical method is specially used to determine tertiary terpene alcohols such as Linalool and alpha-Terpineol?",
    options: [
      "Direct boiling with acetic anhydride",
      "Formylation using acetoformic acid (or acetylation with diluent / dehydration)",
      "Sodium bisulphite in Cassia flask",
      "Phosphoric acid solid complex"
    ],
    ans: 1,
    exp: "الكحولات الثالثية تتفكك وتفقد ماء مع Acetic anhydride مباشرة، لذا تُقدّر بـ Formylation (باستخدام Acetoformic acid) أو Acetylation مع مخفف (تربنتين/زيلين) أو Dehydration."
  },
  {
    id: "f_hq8", unit: "vo3", type: "mcq", sourceTag: "Final High-Yield - Volatile Oils",
    q: "How is toxic HCN removed from Bitter Almond oil before steam-distilling pure Benzaldehyde?",
    options: [
      "Shaking with NaOH to form sodium phenate",
      "Shaking with milk of lime Ca(OH)2 and FeSO4 to convert HCN into non-volatile calcium ferrocyanide",
      "Cooling three times at +15, +5, and -10°C",
      "Adding acidified KI at -3°C"
    ],
    ans: 1,
    exp: "يُرج الزيت مع لبن الجير Ca(OH)2 وكبريتات الحديدوز FeSO4 فيتحول HCN إلى Calcium ferrocyanide غير المتطاير، ثم يُقطر الـ Benzaldehyde بالبخار."
  },
  {
    id: "f_hq9", unit: "vo3", type: "mcq", sourceTag: "Final High-Yield - Volatile Oils",
    q: "How do you chemically differentiate Natural Camphor from Synthetic Camphor?",
    options: [
      "Natural is dl, has Cl-, and gives yellow only with 1% vanillin/HCl",
      "Natural is d (dextrorotatory), has NO Cl-, and gives indigo blue with 1% vanillin/HCl + heat; Synthetic is dl, has Cl-, and gives yellow only",
      "Both give deep blue with Van Urk reagent",
      "Synthetic camphor gives a crystalline adduct with CaCl2"
    ],
    ans: 1,
    exp: "الكافور الطبيعي يميني (d)، خالٍ من Cl-، ويعطي مع 1% Vanillin/HCl بالتسخين لوناً أصفر ← أزرق/أخضر ← أزرق نيلي (Indigo blue)؛ أما الصناعي فـ dl، به Cl-، وأصفر فقط."
  },
  {
    id: "f_hq10", unit: "vo3", type: "mcq", sourceTag: "Final High-Yield - Volatile Oils",
    q: "When is the Hydroxylamine HCl method preferred over the Sodium Bisulphite method for assaying aldehydes/ketones?",
    options: [
      "When the oil contains a very high percentage of phenols",
      "When aldehydes are present in very small amounts or other constituents also form water-soluble adducts with bisulphite",
      "When assaying cineole in eucalyptus oil",
      "When assaying tertiary alcohols"
    ],
    ans: 1,
    exp: "تُستخدم طريقة Hydroxylamine HCl (معايرة HCl المتحرر بقلوي) عندما تكون نسبة الألدهيد ضئيلة جداً أو توجد مكونات أخرى تتفاعل مع البيسلفيت."
  },
  {
    id: "f_hq11", unit: "alk1", type: "mcq", sourceTag: "Final High-Yield - Alkaloids",
    q: "In the separation of a mixture of 1ry, 2ry, and 3ry alkaloids using p-toluenesulphonyl chloride followed by NaOH:",
    options: [
      "1ry dissolves in NaOH; 2ry forms an insoluble sulphonamide; 3ry does not react and stays in the organic layer",
      "3ry dissolves in NaOH; 1ry stays in the organic layer",
      "Both 1ry and 2ry dissolve in NaOH",
      "Only 2ry forms a water-soluble salt with NaOH"
    ],
    ans: 0,
    exp: "الأولي (1ry) يكوّن سلفوناميد له ذرة H حمضية فيذوب في NaOH؛ الثانوي (2ry) يكوّن سلفوناميد بدون H حمضية فلا يذوب؛ الثالثي (3ry) لا يتفاعل ويبقى في الطبقة العضوية."
  },
  {
    id: "f_hq12", unit: "alk1", type: "mcq", sourceTag: "Final High-Yield - Alkaloids",
    q: "How is a mixture of a quaternary (4ry) alkaloid and an N-oxide separated?",
    options: [
      "Using p-toluenesulphonyl chloride",
      "Using Ammonium reineckate: Filtrate = N-oxide (reduced by Zn/acid to 3ry); Residue = 4ry reineckate (treated with Ag2SO4 then alkali)",
      "Using NaHCO3 + ether",
      "Using cold saturated NaNO2 + dil. HCl"
    ],
    ans: 1,
    exp: "بإضافة Ammonium reineckate يترسب الـ 4ry كـ reineckate (في الراسب ويعالج بـ Ag2SO4 ثم قلوي)، ويبقى الـ N-oxide في الراشح ويُختزل بـ Zn dust + acid إلى 3ry."
  },
  {
    id: "f_hq13", unit: "alk2", type: "mcq", sourceTag: "Final High-Yield - Alkaloids",
    q: "In separating Tropane alkaloids (Hyoscine, Atropine, Hyoscyamine) by basicity: adding NaHCO3 + ether puts WHICH alkaloid into the ether layer?",
    options: [
      "Atropine (strongest base)",
      "Hyoscyamine",
      "Hyoscine / Scopolamine (weakest base, forms no salt)",
      "All three remain in the aqueous layer"
    ],
    ans: 2,
    exp: "Hyoscine هو أضعف قاعدة فلا يكوّن ملحاً مع NaHCO3 ويدخل طبقة الإيثر؛ ثم يُفصل Atropine oxalate (شحيح الذوبان بالطبقة العضوية) عن Hyoscyamine oxalate (سهل الذوبان بالطبقة المائية)."
  },
  {
    id: "f_hq14", unit: "alk2", type: "mcq", sourceTag: "Final High-Yield - Alkaloids",
    q: "Which three alkaloids are specifically highlighted as DIESTER alkaloids in Dr. Hend's Important Notes?",
    options: [
      "Atropine, Hyoscine, and Pilocarpine",
      "Cocaine, Reserpine, and Yohimbine",
      "Morphine, Codeine, and Papaverine",
      "Nicotine, Ephedrine, and Colchicine"
    ],
    ans: 1,
    exp: "في شريحة Important Notes (ص 11): القلويدات الثلاثة المصنفة كـ Diester alkaloids هي Cocaine وReserpine وYohimbine."
  },
  {
    id: "f_hq15", unit: "alk2", type: "mcq", sourceTag: "Final High-Yield - Alkaloids",
    q: "What are the products of COMPLETE hydrolysis (acid/alkali) versus PARTIAL hydrolysis (boiling water) of Cocaine?",
    options: [
      "Complete -> Ecgonine + methanol + benzoic acid | Partial -> Methanol + benzoyl ecgonine",
      "Complete -> Tropine + tropic acid | Partial -> Scopine + methanol",
      "Complete -> Eseroline + methylamine + CO2 | Partial -> Rubreserine",
      "Complete -> Reserpic acid + methanol | Partial -> Yohimbic acid"
    ],
    ans: 0,
    exp: "التحلل الكامل للـ Cocaine يعطي Ecgonine + Methanol + Benzoic acid؛ أما التحلل الجزئي بالغلي في الماء فيعطي Methanol + Benzoyl ecgonine."
  },
  {
    id: "f_hq16", unit: "alk2", type: "mcq", sourceTag: "Final High-Yield - Alkaloids",
    q: "Which opium alkaloid contains a lactone ring, dissolves ONLY in hot alkali, has NO narcotic action, and acts on sigma-opioid receptors as an antitussive?",
    options: ["Codeine", "Papaverine", "Noscapine (Narcotine)", "Narceine"],
    ans: 2,
    exp: "Noscapine (Narcotine / Anarcotine) به حلقة لاكتون تفتح بالقلوي الساخن فقط، غير مخدر، مضاد للسعال عبر مستقبلات sigma-opioid وله نشاط مضاد للأورام محتمل."
  },
  {
    id: "f_hq17", unit: "alk2", type: "mcq", sourceTag: "Final High-Yield - Alkaloids",
    q: "Which pair of medicinal alkaloids is DEXTROROTATORY (+), acting as key exceptions to the usual (-) laevorotatory rule?",
    options: [
      "Morphine and Ephedrine",
      "Pilocarpine and d-Tubocurarine",
      "Papaverine and Narceine",
      "Hyoscine and Cocaine"
    ],
    ans: 1,
    exp: "بنص الملاحظات المهمة: القلويدات اليمينية (+) المستخدمة طبياً هي Pilocarpine وd-Tubocurarine (بينما Papaverine وNarceine وRicinine غير نشطة ضوئياً)."
  },
  {
    id: "f_hq18", unit: "carb_glyc", type: "mcq", sourceTag: "Final High-Yield - Carbs & Glycosides",
    q: "Which polysaccharide fraction of Gum Tragacanth is water-INSOLUBLE, contains methoxyl groups, and directly increases solution viscosity?",
    options: ["Tragacanthin", "Bassorin", "Pectin", "Inulin"],
    ans: 1,
    exp: "Bassorin غير ذائب في الماء ويحتوي على مجموعات methoxyl وكلما زادت نسبته زادت لزوجة المحلول؛ أما Tragacanthin فذائب في الماء بدون methoxyl."
  },
  {
    id: "f_hq19", unit: "carb_glyc", type: "mcq", sourceTag: "Final High-Yield - Carbs & Glycosides",
    q: "What is the most frequent adverse effect of Sucralfate (and do NOT confuse it with Buscopan's indication)?",
    options: [
      "Cardiotoxicity",
      "Constipation",
      "Phototoxicity",
      "Gastric haemorrhage"
    ],
    ans: 1,
    exp: "أشهر عرض جانبي لـ Sucralfate هو الإمساك (Constipation)؛ بينما Spastic constipation هو داعي استعمال (Indication) لـ Buscopan."
  },
  {
    id: "f_hq20", unit: "carb_glyc", type: "mcq", sourceTag: "Final High-Yield - Carbs & Glycosides",
    q: "In stepwise enzymatic hydrolysis of Amygdalin, what products are formed by Amygdalase alone versus direct Prunase?",
    options: [
      "Amygdalase -> Glucose + Prunasin | Direct Prunase -> Gentiobiose + Benzaldehyde + HCN",
      "Amygdalase -> Benzaldehyde + HCN directly | Direct Prunase -> Prunasin only",
      "Amygdalase -> Saligenin + Glucose | Direct Prunase -> Saliretin",
      "Amygdalase -> Allyl isothiocyanate | Direct Prunase -> KHSO4"
    ],
    ans: 0,
    exp: "Amygdalase يفصل جلوكوزاً واحداً ويعطي Prunasin (ثم Prunase يكمل إلى Glucose + Benzaldehyde + HCN)؛ أما Prunase المباشر على Amygdalin فيعطي Gentiobiose + Benzaldehyde + HCN."
  },
  {
    id: "f_hq21", unit: "vo3", type: "complete", sourceTag: "Final High-Yield - Complete",
    q: "Complete: The official drug Paregoric (Camphorated Opium Tincture) contains .............................. of morphine and is used as antidiarrheal and analgesic.",
    answerText: "0.4 mg/mL",
    exp: "صبغة الأفيون الكافورية (Paregoric) تحتوي على 0.4 mg/mL من المورفين وتُستخدم كمضاد للإسهال ومسكن."
  },
  {
    id: "f_hq22", unit: "alk1", type: "complete", sourceTag: "Final High-Yield - Complete",
    q: "Complete: When Ephedrine free base is mixed with chloroform (CHCl3), it forms Ephedrine HCl and toxic fumes of ...............................",
    answerText: "Phosgene",
    exp: "تفاعل Ephedrine base مع الكلوروفورم ينتج Ephedrine HCl وغاز الفوسجين السام (Phosgene)."
  },
  {
    id: "f_hq23", unit: "vo2", type: "complete", sourceTag: "Final High-Yield - Complete",
    q: "Complete: The ONLY natural monocyclic monoterpene hydrocarbon having an m-menthane skeleton is .............................. (its racemic form is called Carvestrene).",
    answerText: "Sylvestrene (from Swedish pine needle oil)",
    exp: "Sylvestrene (من زيت إبر الصنوبر السويدي) هو المونوتربين أحادي الحلقة الطبيعي الوحيد ذو هيكل m-menthane، والراسيميك منه يسمى Carvestrene."
  },
  {
    id: "f_hq24", unit: "alk2", type: "tf", sourceTag: "Final High-Yield - T/F & Correct",
    q: "Put (T) or (F): The official Meconic acid test for raw opium gives a red color with FeCl3 that disappears rapidly upon adding 0.25 ml dil. HCl.",
    options: ["True (T)", "False (F)"],
    ans: 1,
    exp: "خطأ (False). اللون الأحمر الناتج مع FeCl3 لا يختفي (does NOT disappear) بإضافة 0.25 ml من HCl المخفف."
  },
  {
    id: "f_hq25", unit: "carb_glyc", type: "tf", sourceTag: "Final High-Yield - T/F & Correct",
    q: "Put (T) or (F): Carbenoxolone is the succinic acid ester of beta-glycyrrhetinic acid and is used in the treatment of gastric ulcer.",
    options: ["True (T)", "False (F)"],
    ans: 0,
    exp: "صحيح (True). Carbenoxolone مشتق من glycyrrhetinic acid (جنين Glycyrrhizin في العرقسوس) مع حمض السكسينيك ويُستخدم لعلاج قرحة المعدة."
  }
];

/* ==========================================================================
   2. بنك الأسئلة التدريبية الشاملة (105 أسئلة موضوعية مرتبة حسب الوحدات)
   تُستخدم أيضاً مع الأسئلة الموضوعية من الفاينال في محاكي الامتحان بالتايمر!
   ========================================================================== */
const NORMAL_QUESTIONS = [
  /* ==================== Unit 1: Volatile Oils - Lec 1 (18 Qs) ==================== */
  {
    id: "n_vo1_1", unit: "vo1", type: "mcq",
    q: "In which plant family are volatile oils found distributed in ALL tissues of the plant?",
    options: ["Umbelliferae", "Pinaceae", "Rutaceae", "Labiatae"],
    ans: 1,
    exp: "في عائلة الصنوبر (Pinaceae) يوجد الزيت الطيار في كل أنسجة النبات؛ بينما في باقي الأمثلة يتركز في أعضاء محددة."
  },
  {
    id: "n_vo1_2", unit: "vo1", type: "mcq",
    q: "Where is the volatile oil localized in Mentha (peppermint) versus Cinnamon?",
    options: [
      "Mentha: pericarp of fruits | Cinnamon: petals of flowers",
      "Mentha: glandular hairs of stems and leaves | Cinnamon: barks and leaves",
      "Mentha: petals and rind | Cinnamon: roots only",
      "Mentha: all tissues | Cinnamon: seeds only"
    ],
    ans: 1,
    exp: "في النعناع (Mentha) في الشعيرات الغدية للساق والأوراق؛ وفي القرفة (Cinnamon) في القلف والأوراق."
  },
  {
    id: "n_vo1_3", unit: "vo1", type: "mcq",
    q: "What is the key difference between Rubefacients and Vesicants in external V.O. hyperaemic action?",
    options: [
      "Rubefacients cause blisters; vesicants only increase blood flow",
      "Rubefacients only increase local blood flow (nutrients & O2); vesicants cause stronger irritation and may produce blisters",
      "Rubefacients are taken internally; vesicants are inhaled",
      "There is no difference between them"
    ],
    ans: 1,
    exp: "Rubefacients تزيد تدفق الدم والأكسجين والغذاء فقط، أما Vesicants فتهيجها أشد وقد يسبب بثور (Blisters)."
  },
  {
    id: "n_vo1_4", unit: "vo1", type: "mcq",
    q: "Which essential oils are recommended (3-4 drops scalp massage before shampoo) to improve hair growth and reduce stress-related hair loss?",
    options: [
      "Chenopodium and Juniper oils",
      "Clove bud oil and Rosemary oil",
      "Sassafras and Bitter fennel oils",
      "Turpentine and Cinnamon oils"
    ],
    ans: 1,
    exp: "زيت براعم القرنفل (Clove bud oil) وزيت إكليل الجبل (Rosemary oil) يغذيان بصيلات الشعر وينشطان الدورة الدموية."
  },
  {
    id: "n_vo1_5", unit: "vo1", type: "mcq",
    q: "What is the mechanism of the antiseptic (bactericidal) action of volatile oils?",
    options: [
      "Inhibition of bacterial DNA polymerase",
      "Lipoid solubility allowing dissolution of fats on the bacterial cell wall",
      "Chelation of intracellular calcium",
      "Alkylation of bacterial RNA"
    ],
    ans: 1,
    exp: "بسبب ذوبانها في الدهون (Lipoid solubility) تُذيب الزيوت الطيارة الدهون الموجودة في جدار الخلية البكتيرية."
  },
  {
    id: "n_vo1_6", unit: "vo1", type: "mcq",
    q: "Arrange Thyme oil, Thymol, and synthetic Chlorothymol in ASCENDING order of Phenol Coefficient:",
    options: [
      "Chlorothymol (13.2) < Thymol (20.6) < Thyme oil (75)",
      "Thyme oil (13.2) < Thymol (20.6) < Chlorothymol (75)",
      "Thymol (13.2) < Thyme oil (20.6) < Chlorothymol (75)",
      "Thyme oil (1) < Thymol (13.2) < Chlorothymol (20.6)"
    ],
    ans: 1,
    exp: "الفينول = 1 | زيت الزعتر Thyme oil = 13.2 | الثيمول Thymol = 20.6 | كلوروثيمول الصناعي = 75."
  },
  {
    id: "n_vo1_7", unit: "vo1", type: "mcq",
    q: "Which volatile oil is specifically used as a mosquito repellent (insect repellent)?",
    options: ["Chamomile oil", "Citronella oil (Lemon grass)", "Anise oil", "Caraway oil"],
    ans: 1,
    exp: "زيت السترونيلا (Citronella oil / Lemon grass) يُستخدم كطارد للناموس في البخاخات والشموع."
  },
  {
    id: "n_vo1_8", unit: "vo1", type: "mcq",
    q: "Internal essential oils enter the blood circulation faster by:",
    options: ["Oral administration", "Inhalation", "Rectal suppository", "Topical ointment"],
    ans: 1,
    exp: "الزيوت الطيارة تصل إلى الدورة الدموية بالاستنشاق (Inhalation) أسرع من تناولها بالفم (Oral)."
  },
  {
    id: "n_vo1_9", unit: "vo1", type: "mcq",
    q: "The expectorant action of peppermint, anise, and thyme oils is mainly due to:",
    options: [
      "Choleretic and carminative effects",
      "Secretolytic (lysis of secretion) and secretomotor (moving secretion) effects",
      "Vasoconstriction of pulmonary vessels",
      "Anticholinergic blockade"
    ],
    ans: 1,
    exp: "التأثير الطارد للبلغم ينتج أساساً من Secretolytic (إذابة الإفرازات) وSecretomotor (تحريكها) مع تأثير خفيف موسع للشعب."
  },
  {
    id: "n_vo1_10", unit: "vo1", type: "mcq",
    q: "Which compound causes chromosome-damaging effects on human lymphocytes (white blood cells)?",
    options: ["Thujone", "beta-Asarone", "Chamazulene", "Cineole"],
    ans: 1,
    exp: "مركب beta-Asarone يسبب تلفاً لكروموسومات الخلايا الليمفاوية البشرية (Human lymphocytes)."
  },
  {
    id: "n_vo1_11", unit: "vo1", type: "mcq",
    q: "High doses of thujone-containing oils (Junipers, Chenopodium, Parsley fruit) are dangerous because they may cause:",
    options: [
      "Hypoglycemia",
      "Fatal abortion (pelvic vessel engorgement and strong uterine contraction)",
      "Severe sedation",
      "Kidney stone formation"
    ],
    ans: 1,
    exp: "الجرعات العالية من زيوت الـ Thujone (العرعر، الكينوبوديوم، البقدونس) تسبب احتقان الحوض وانقباض الرحم وإجهاضاً قد يكون قاتلاً."
  },
  {
    id: "n_vo1_12", unit: "vo1", type: "mcq",
    q: "Why does a mixture of turpentine oil (b.p. 160°C) and water boil at 95.6°C during hydrodistillation?",
    options: [
      "Turpentine forms a covalent compound with water",
      "A mixture of water and an immiscible liquid boils at a temperature lower than the boiling point of water",
      "Comminution lowers the boiling point",
      "Turpentine dissolves completely in water"
    ],
    ans: 1,
    exp: "مبدأ التقطير المائي أن خليط سائلين غير ممتزجين يغلي عند درجة أقل من درجة غليان كل منهما (95.6°C بدل 160°C)."
  },
  {
    id: "n_vo1_13", unit: "vo1", type: "mcq",
    q: "All of the following are disadvantages of Hydrodistillation EXCEPT:",
    options: [
      "Hydrolysis of esters and dehydration of 3ry alcohols",
      "Contamination with volatile amines and furfural",
      "Loss of water-soluble components of the volatile oil",
      "Combining gas penetration power with liquid solubilizing power"
    ],
    ans: 3,
    exp: "الجمع بين اختراق الغاز وإذابة السائل هو ميزة Supercritical Fluid Extraction (SC CO2) وليس من عيوب التقطير!"
  },
  {
    id: "n_vo1_14", unit: "vo1", type: "mcq",
    q: "In Enfleurage, what does 'Pomade 36' mean?",
    options: [
      "Extraction carried out at 36°C",
      "The fat base (corps) has been treated with fresh flowers 36 times",
      "36% alcohol is used for extraction",
      "36 different flower species mixed together"
    ],
    ans: 1,
    exp: "Pomade 36 تعني أعلى تشبع للدهن العطري حيث تم استبدال الأزهار الطازجة 36 مرة (ثم يُستخلص 3 مرات بكحول 95% ليُعطي Absolute of enfleurage)."
  },
  {
    id: "n_vo1_15", unit: "vo1", type: "mcq",
    q: "Which preparation method is used for thermolabile volatile oils found in LARGE amounts in outer peel oil glands (e.g., orange and lemon)?",
    options: [
      "Enfleurage",
      "Scarification and expression",
      "Enzymatic hydrolysis",
      "Hydrodistillation"
    ],
    ans: 1,
    exp: "التجريح والعصر (Scarification & Expression) يُستخدم للزيوت الحساسة للحرارة الموجودة بكثرة في قشرة الثمار الطازجة كالبرتقال والليمون."
  },
  {
    id: "n_vo1_16", unit: "vo1", type: "mcq",
    q: "Which physical constant is used to detect adulteration of Lemon oil (+57° to +65.6°) with Turpentine oil (+25° to -40°)?",
    options: ["Congealing point", "Optical activity (rotatory power)", "Phenol coefficient", "Saponification value"],
    ans: 1,
    exp: "النشاط الضوئي (Optical activity) يكشف غش زيت الليمون بزيت التربنتين بوضوح لاختلاف زاوية الدوران."
  },
  {
    id: "n_vo1_17", unit: "vo1", type: "mcq",
    q: "An abnormally LOW congealing point of Anise oil or Eucalyptus oil indicates:",
    options: [
      "High purity of anethole or cineole",
      "Partial removal of the characteristic crystallizable constituent or addition of extraneous matter like alcohol",
      "Freshly rectified oil",
      "Presence of chamazulene"
    ],
    ans: 1,
    exp: "انخفاض نقطة التجمد بشكل غير طبيعي يشير إما لسحب جزء من المادة القابلة للتبلور (Anethole / Cineole) أو الغش بمادة غريبة كالكحول."
  },
  {
    id: "n_vo1_18", unit: "vo1", type: "mcq",
    q: "How many isoprene (C5H8) units build a Monoterpene (C10), a Sesquiterpene (C15), and a Triterpene (C30) respectively?",
    options: ["1, 2, 4", "2, 3, 6", "2, 4, 8", "3, 5, 6"],
    ans: 1,
    exp: "Monoterpene = 2 وحدات (C10) | Sesquiterpene = 3 وحدات (C15) | Diterpene = 4 (C20) | Triterpene = 6 (C30) | Tetraterpene = 8 (C40)."
  },

  /* ==================== Unit 2: Volatile Oils - Lec 2 (18 Qs) ==================== */
  {
    id: "n_vo2_1", unit: "vo2", type: "mcq",
    q: "Terpene hydrocarbons are separated and identified by adding NOCl across the double bond to form crystalline:",
    options: ["Phthalates", "Nitrosochloride derivatives", "Oximes", "Phenolates"],
    ans: 1,
    exp: "إضافة NOCl على الرابطة المزدوجة تكوّن Nitrosochloride derivatives بلورية تُقاس درجة انصهارها (m.p.) للتعرف ثم تُفكك لاستعادة الهيدروكربون النقي."
  },
  {
    id: "n_vo2_2", unit: "vo2", type: "mcq",
    q: "Why is Myrcene (from hop and bay oils) rarely used in perfumery despite its pleasant odor?",
    options: [
      "It is a solid insoluble in alcohol",
      "It is unstable in air and readily polymerizes to rubber-like polymers",
      "It causes liver cancer",
      "It smells like mice"
    ],
    ans: 1,
    exp: "Myrcene غير مستقر في الهواء ويتبلمر بسهولة مكوناً بوليمرات شبيهة بالمطاط (ويُستفاد من ذلك صناعياً)."
  },
  {
    id: "n_vo2_3", unit: "vo2", type: "mcq",
    q: "What is the special name of racemic dl-(±)-Limonene?",
    options: ["Carvestrene", "Dipentene", "Azulene", "Geranial"],
    ans: 1,
    exp: "الراسيميك من Limonene يسمى Dipentene (بينما الراسيميك من Sylvestrene يسمى Carvestrene)."
  },
  {
    id: "n_vo2_4", unit: "vo2", type: "mcq",
    q: "alpha-Pinene is a bicyclic monoterpene hydrocarbon belonging to which ring class?",
    options: ["Class I (6 + 3 membered ring)", "Class II (6 + 4 membered ring)", "Class III (6 + 5 membered ring)", "Monocyclic p-menthane"],
    ans: 1,
    exp: "alpha-Pinene يتبع Class II (حلقة سداسية + رباعية)، بينما Camphene يتبع Class III (حلقة سداسية + خماسية)."
  },
  {
    id: "n_vo2_5", unit: "vo2", type: "mcq",
    q: "alpha-Pinene is commercially used as the starting material for synthesizing all of the following EXCEPT:",
    options: ["Borneol", "Camphor", "alpha-Terpineol", "Vanillin"],
    ans: 3,
    exp: "alpha-Pinene مادة بادئة لـ Borneol وCamphor وalpha-Terpineol؛ أما Vanillin فيُصنّع من Eugenol."
  },
  {
    id: "n_vo2_6", unit: "vo2", type: "mcq",
    q: "Which compound present in small amounts in Nutmeg oil is responsible for its psychoactive / hallucinogenic effects?",
    options: ["Camphene", "Myristicin", "Zingiberene", "Limonene"],
    ans: 1,
    exp: "Myristicin في زيت جوزة الطيب يعبر الحاجز الدموي الدماغي وله تأثير نفسي ومهلوس."
  },
  {
    id: "n_vo2_7", unit: "vo2", type: "mcq",
    q: "Which of the following is NOT one of the 6 essential oil constituents of Rowachol capsules?",
    options: ["Pinene and Camphene", "Cineole and Menthone", "Menthol and Borneol", "Eugenol and Ascaridole"],
    ans: 3,
    exp: "مكونات Rowachol الستة لإذابة حصوات المرارة: Pinene, Camphene, Cineole, Menthone, Menthol, Borneol."
  },
  {
    id: "n_vo2_8", unit: "vo2", type: "mcq",
    q: "Sesquiterpene hydrocarbons generally form which fraction of volatile oils?",
    options: [
      "Lowest boiling, most volatile fraction",
      "Higher boiling fraction (250-280°C) and more viscous",
      "Water-soluble aqueous distillate",
      "Insoluble alkaloid salts"
    ],
    ans: 1,
    exp: "الـ Sesquiterpenes (3 وحدات أيزوبرين، C15) تشكل الجزء الأعلى غلياناً (250-280°C) والأكثر لزوجة."
  },
  {
    id: "n_vo2_9", unit: "vo2", type: "structure",
    img: "assets/structures/alpha-farnesene.png",
    q: "Identify this acyclic sesquiterpene hydrocarbon and its characteristic source/odor:",
    options: [
      "Myrcene - hop and bay oils",
      "alpha-Farnesene - coat of green apples (green-apple odor)",
      "Zingiberene - ginger oil",
      "Geraniol - rose scent"
    ],
    ans: 1,
    exp: "هو alpha-Farnesene (C15 غير حلقي)؛ موجود في قشرة التفاح الأخضر ومسؤول عن رائحته المميزة."
  },
  {
    id: "n_vo2_10", unit: "vo2", type: "structure",
    img: "assets/structures/zingiberene.png",
    q: "Identify this monocyclic sesquiterpene hydrocarbon and its botanical source:",
    options: [
      "Limonene - lemon oil",
      "Zingiberene - ginger oil (for nausea, travel sickness, rheumatism, carminative)",
      "Chamazulene - chamomile oil",
      "p-Cymene - thyme oil"
    ],
    ans: 1,
    exp: "هو Zingiberene (من زيت الزنجبيل)؛ طارد للغازات وهاضم ومضاد للغثيان ودوار السفر والبحر والروماتيزم."
  },
  {
    id: "n_vo2_11", unit: "vo2", type: "mcq",
    q: "Chamazulene (in Chamomile oil) possesses an Azulene (C10H8) nucleus, which is chemically described as:",
    options: [
      "A saturated monocyclic terpene",
      "A non-benzenoid aromatic compound giving blue/violet/green colors",
      "A phenylpropanoid ester",
      "A cyanogenic glycoside"
    ],
    ans: 1,
    exp: "الـ Azulene (C10H8) مركب عطري غير بنزيني (Non-benzenoid aromatic) يعطي ألواناً طبيعية من الأزرق إلى البنفسجي أو الأخضر."
  },
  {
    id: "n_vo2_12", unit: "vo2", type: "mcq",
    q: "Which primary alcohol gives a POSITIVE crystalline complex with anhydrous CaCl2 (while Nerol and Citronellol are negative)?",
    options: ["Linalool", "Geraniol", "Menthol", "alpha-Terpineol"],
    ans: 1,
    exp: "Geraniol (كحول أولي trans) يعطي معقداً بلورياً مع CaCl2 اللامائي، بينما Nerol وCitronellol سلبيان."
  },
  {
    id: "n_vo2_13", unit: "vo2", type: "mcq",
    q: "How do 1ry, 2ry, and 3ry alcohols differ in reaction with Phthalic anhydride?",
    options: [
      "1ry on steam bath in dil. benzene -> ester | 2ry at 120-130°C -> ester | 3ry -> no ester (dehydration)",
      "3ry on steam bath -> ester | 1ry -> dehydration",
      "Only 2ry alcohols react with phthalic anhydride",
      "All three form esters at room temperature"
    ],
    ans: 0,
    exp: "الأولي يتفاعل بسهولة على حمام بخار في بنزين مخفف؛ الثانوي يحتاج 120-130°C؛ الثالثي لا يكوّن إستر بل يحدث له نزع ماء (Dehydration)."
  },
  {
    id: "n_vo2_14", unit: "vo2", type: "structure",
    img: "assets/structures/nerol.png",
    q: "Identify this cis primary alcohol and its reaction with anhydrous CaCl2:",
    options: [
      "Geraniol (trans) - positive with CaCl2",
      "Nerol (cis) - negative (no crystalline adduct) with anhydrous CaCl2",
      "Menthol (2ry) - positive with CaCl2",
      "Myrcene - nitrosochloride adduct"
    ],
    ans: 1,
    exp: "مجموعة CH2OH في وضع cis تميز Nerol (من زيت النارنج والجرانيوم والليمون) ولا يعطي معقداً مع CaCl2."
  },
  {
    id: "n_vo2_15", unit: "vo2", type: "structure",
    img: "assets/structures/menthol.png",
    q: "Identify this secondary monocyclic alcohol and the three cooling temperatures used to isolate its crystals from Japanese peppermint oil:",
    options: [
      "Menthol - cooling 3 times at +15, +5, and -10°C then centrifuging",
      "Borneol - steam distillation at 95.6°C",
      "alpha-Terpineol - formylation at 120°C",
      "Thymol - extraction with NaOH"
    ],
    ans: 0,
    exp: "هو Menthol (كحول ثانوي أحادي الحلقة)؛ يُفصل بالتبريد المتدرج (+15 ثم +5 ثم -10°C) ثم الطرد المركزي."
  },
  {
    id: "n_vo2_16", unit: "vo2", type: "mcq",
    q: "Which of the following pairs are BOTH tertiary (3ry) terpene alcohols?",
    options: [
      "Geraniol and Nerol",
      "Menthol and Borneol",
      "Linalool and alpha-Terpineol",
      "Citronellol and Benzyl alcohol"
    ],
    ans: 2,
    exp: "Linalool (أليفاتي) وalpha-Terpineol (أحادي الحلقة من زيت الكافور) كلاهما كحول ثالثي (3ry)."
  },
  {
    id: "n_vo2_17", unit: "vo2", type: "mcq",
    q: "Benzyl alcohol (from Balsam Peru, Tolu & Storax) is mainly used in perfumery as a:",
    options: [
      "Mosquito repellent",
      "Fixative (reduces evaporation rate and improves stability) and general diluent",
      "Local anaesthetic for toothache",
      "Anthelmintic"
    ],
    ans: 1,
    exp: "Benzyl alcohol (كحول عطري) يُستخدم كمثبّت للعطور (Fixative) لتقليل معدل التطاير وتحسين الثبات، وكمخفف عام."
  },
  {
    id: "n_vo2_18", unit: "vo2", type: "tf",
    q: "True or False: Total primary and secondary alcohols in a volatile oil are determined by boiling with acetic anhydride (acetylation) followed by saponification value.",
    options: ["True (T)", "False (F)"],
    ans: 0,
    exp: "صحيح (True). يتم تحويل الكحولات الأولية والثانوية إلى أسيتات بـ Acetic anhydride ثم قياس رقم التصبن."
  },

  /* ==================== Unit 3: Volatile Oils - Lec 3 (18 Qs) ==================== */
  {
    id: "n_vo3_1", unit: "vo3", type: "mcq",
    q: "Esters in volatile oils are identified and assayed directly by determining their:",
    options: ["Congealing point", "Saponification value", "Phenol coefficient", "Iodine value"],
    ans: 1,
    exp: "يتم التعرف على الإسترات وتقديرها بالتصبن (Saponification) إلى كحول وحمض وحساب رقم التصبن."
  },
  {
    id: "n_vo3_2", unit: "vo3", type: "mcq",
    q: "Which aromatic ester from Balsam Peru is used medicinally for the treatment of SCABIES and as a perfume fixative?",
    options: ["Menthyl acetate", "Benzyl benzoate", "Methyl salicylate", "Benzyl alcohol"],
    ans: 1,
    exp: "Benzyl benzoate (إستر حمض عطري من Balsam Peru) يُستخدم طبياً لعلاج الجرب (Scabies) وكمثبّت عطور."
  },
  {
    id: "n_vo3_3", unit: "vo3", type: "mcq",
    q: "Methyl salicylate (Oil of Wintergreen) is released by enzymatic hydrolysis of which glycoside?",
    options: ["Amygdalin", "Gaultherin", "Sinigrin", "Salicin"],
    ans: 1,
    exp: "جليكوسيد Gaultherin يتحلل بإنزيم Gaultherase ليعطي Methyl salicylate + Glucose + Xylose."
  },
  {
    id: "n_vo3_4", unit: "vo3", type: "mcq",
    q: "Moov topical rubefacient cream (shown in Lec 3) contains which trio of volatile oil constituents?",
    options: [
      "Eugenol, Thymol, and Cineole",
      "Methyl salicylate, Oil of camphor, and Menthol",
      "Anethole, Carvone, and Vanillin",
      "Pinene, Camphene, and Borneol"
    ],
    ans: 1,
    exp: "يحتوي كريم Moov على: Methyl salicylate + Oil of camphor + Menthol."
  },
  {
    id: "n_vo3_5", unit: "vo3", type: "mcq",
    q: "Citral a (Geranial) and Citral b (Neral) from Lemon grass oil are respectively:",
    options: [
      "Cis and Trans alcohols",
      "Trans and Cis acyclic monoterpene aldehydes",
      "Monocyclic ketones",
      "Phenolic ethers"
    ],
    ans: 1,
    exp: "Citral a (Geranial) هو الأيزومر Trans وCitral b (Neral) هو الأيزومر Cis، وكلاهما ألدهيد أليفاتي لنكهة الليمون الصناعية."
  },
  {
    id: "n_vo3_6", unit: "vo3", type: "mcq",
    q: "Aldehydes and ketones react with Hydroxylamine HCl and Semicarbazide HCl to form respectively:",
    options: [
      "Esters and Phenates",
      "Oximes and Semicarbazones (with liberation of HCl)",
      "Nitrosochlorides and Adducts",
      "Alcohols and Acids"
    ],
    ans: 1,
    exp: "مع Hydroxylamine HCl تتكون Oximes، ومع Semicarbazide HCl تتكون Semicarbazones مع تحرر HCl."
  },
  {
    id: "n_vo3_7", unit: "vo3", type: "mcq",
    q: "Which monocyclic monoterpene ketone (known as Buchu camphor) is used as a herbal DIURETIC for kidney and urinary bladder disorders?",
    options: ["Carvone", "Diosphenol", "Camphor", "Menthone"],
    ans: 1,
    exp: "Diosphenol (Buchu camphor) من زيت Buchu له رائحة شبيهة بالكافور ويُستخدم كمدر للبول ومشاكل الكلى والمثانة."
  },
  {
    id: "n_vo3_8", unit: "vo3", type: "mcq",
    q: "Carvone (monocyclic monoterpene ketone) is obtained from which oil?",
    options: ["Oil of Buchu", "Oil of Caraway", "Oil of Clove", "Oil of Eucalyptus"],
    ans: 1,
    exp: "Carvone مصدره زيت الكراوية (Oil of Caraway) ويُستخدم كنكهة وفي غسولات الفم ومعاجين الأسنان."
  },
  {
    id: "n_vo3_9", unit: "vo3", type: "structure",
    img: "assets/structures/camphor.png",
    q: "Identify this bicyclic ketone and the color change of its NATURAL form when warmed with 1% Vanillin/HCl:",
    options: [
      "Camphor - yellow -> blue/green -> indigo blue",
      "Camphor - yellow only (no reaction)",
      "Cineole - deep red",
      "Carvone - violet"
    ],
    ans: 0,
    exp: "هو Camphor؛ والطبيعي منه يعطي مع 1% Vanillin/HCl والتسخين: أصفر ← أزرق/أخضر ← أزرق نيلي (Indigo blue)."
  },
  {
    id: "n_vo3_10", unit: "vo3", type: "mcq",
    q: "In the Sodium Bisulphite method for assaying aldehydes/ketones, what is measured in the graduated neck of the Cassia flask?",
    options: [
      "The water-soluble bisulphite adduct directly",
      "The non-aldehyde oily layer that separates (aldehyde volume obtained by difference)",
      "The liberated HCl",
      "The liberated iodine"
    ],
    ans: 1,
    exp: "الألدهيد يذوب كمعقد بيسلفيت في الماء، فتُقاس الطبقة الزيتية غير الألدهيدية في عنق Cassia flask ويُحسب الألدهيد بالفرق."
  },
  {
    id: "n_vo3_11", unit: "vo3", type: "mcq",
    q: "Thymol (from Thyme oil) is used as a gastrointestinal/oral disinfectant AND as a starting material for synthesizing:",
    options: ["Vanillin", "Synthetic Menthol", "Camphor", "Borneol"],
    ans: 1,
    exp: "Thymol يُستخدم كمادة بادئة لتحضير Menthol الصناعي (بينما Eugenol لتحضير Vanillin، وalpha-Pinene لـ Borneol وCamphor وalpha-Terpineol)."
  },
  {
    id: "n_vo3_12", unit: "vo3", type: "mcq",
    q: "How is the percentage of Phenols (e.g., Thymol, Eugenol) assayed in a Cassia flask?",
    options: [
      "Shaking with H3PO4 and hot water",
      "Shaking vigorously with aqueous caustic alkali; reading the un-dissolved oil volume and getting phenol by difference",
      "Titrating with Na2S2O3 at -3°C",
      "Saponification with alcoholic KOH"
    ],
    ans: 1,
    exp: "تذوب الفينولات في القلوي الكاوي المائي كـ Phenolates وتُقرأ طبقة الزيت غير الذائب في عنق Cassia flask فيُعرف حجم الفينول بالفرق."
  },
  {
    id: "n_vo3_13", unit: "vo3", type: "mcq",
    q: "Estragole (in bitter fennel oil) is an isomer of Anethole differing in the location of the double bond, and should be avoided in children because it is:",
    options: ["Phototoxic", "Suspected carcinogenic and mutagenic", "Cardiotoxic", "Hallucinogenic"],
    ans: 1,
    exp: "Estragole (methyl chavicol) أيزومر للـ Anethole ويُشتبه بكونه مسرطناً ومطفراً خاصة للأطفال الصغار."
  },
  {
    id: "n_vo3_14", unit: "vo3", type: "mcq",
    q: "Why is Safrole (from Sassafras oil) banned by both the FDA and the International Fragrance Association (IFRA)?",
    options: [
      "Severe allergy on storage",
      "Carcinogenicity (liver carcinoma) discovered in rats",
      "Explosive reaction with KI",
      "Causes glaucoma"
    ],
    ans: 1,
    exp: "مُنع Safrole في الأغذية والعطور والصابون بسبب ثبوت تسببه في سرطان الكبد (Liver carcinoma)."
  },
  {
    id: "n_vo3_15", unit: "vo3", type: "mcq",
    q: "Which sulphur-containing volatile oil constituent occurs naturally in BOTH oil of onion and oil of garlic?",
    options: ["Allyl isothiocyanate", "Diallyl disulphide", "Carbon disulphide", "Hydrogen sulphide"],
    ans: 1,
    exp: "Diallyl disulphide يوجد في زيت البصل وزيت الثوم؛ بينما Allyl isothiocyanate من بذور الخردل الأسود (Sinigrin)."
  },
  {
    id: "n_vo3_16", unit: "vo3", type: "mcq",
    q: "Bergapten (a methoxy furanocoumarin from Bergamot oil and Ammi majus fruits) is clinically used to treat:",
    options: ["Scabies", "Leukoderma / Vitiligo (localized loss of skin pigmentation)", "Hookworm infection", "Gallstones"],
    ans: 1,
    exp: "Bergapten يُستخدم لعلاج البهاق / فقد الصبغة الموضعي (Leukoderma / Vitiligo) لتأثيره المحسّس للضوء."
  },
  {
    id: "n_vo3_17", unit: "vo3", type: "tf",
    q: "True or False: In the assay of Cineole, phosphoric acid (H3PO4) forms a solid loose complex and cineole is regenerated by adding hot water.",
    options: ["True (T)", "False (F)"],
    ans: 0,
    exp: "صحيح (True). يتكون معقد صلب مع H3PO4 بخفض نقطة التجمد ثم يُحرر Cineole بالماء الساخن ويُقاس في Cassia flask."
  },
  {
    id: "n_vo3_18", unit: "vo3", type: "tf",
    q: "True or False: Ascaridole is assayed iodometrically by titrating liberated iodine with sodium thiosulphate at room temperature.",
    options: ["True (T)", "False (F)"],
    ans: 1,
    exp: "خطأ (False). يجب الحفاظ على درجة حرارة منخفضة (-3°C) لأن التفاعل عنيف ومتفجر."
  },

  /* ==================== Unit 4: Alkaloids Part 1 (20 Qs) ==================== */
  {
    id: "n_alk1_1", unit: "alk1", type: "mcq",
    q: "Which alkaloid name is derived from its PHYSICAL PROPERTY (hygroscopic) rather than genus, action, or discoverer?",
    options: ["Atropine", "Emetine", "Hygrine", "Pelletierine"],
    ans: 2,
    exp: "Atropine (جنس Atropa) | Emetine (مفعول قيئي) | Hygrine (خاصية فيزيائية: Hygroscopic) | Pelletierine (المكتشف Pelletier)."
  },
  {
    id: "n_alk1_2", unit: "alk1", type: "mcq",
    q: "The suffix '-inine' (as in Ergometrinine vs Ergometrine) indicates:",
    options: [
      "Loss of water",
      "Loss of N-methyl group",
      "The less active isomer",
      "A quaternary ammonium salt"
    ],
    ans: 2,
    exp: "اللاحقة -inine تدل على الأيزومر الأقل نشاطاً (مثل Ergometrinine)، بينما -dine تدل على أيزومر (Quinine/Quinidine)."
  },
  {
    id: "n_alk1_3", unit: "alk1", type: "mcq",
    q: "All of the following are advantages of Alkaloid N-oxides over tertiary (3ry) alkaloids EXCEPT:",
    options: [
      "Soluble in both acid and alkali",
      "Delayed release",
      "Lower toxicity and lower addictive potential",
      "Higher basicity and stronger narcotic addiction"
    ],
    ans: 3,
    exp: "مميزات N-oxides: تذوب في الحمض والقلوي، تحرر بطيء، سمية أقل، وإدمان أقل."
  },
  {
    id: "n_alk1_4", unit: "alk1", type: "mcq",
    q: "Special organic acids combining with alkaloids in Opium and Cinchona are respectively:",
    options: [
      "Citric acid and Oxalic acid",
      "Meconic acid and Quinic acid",
      "Tannic acid and Benzoic acid",
      "Gluconic acid and Glucuronic acid"
    ],
    ans: 1,
    exp: "حمض الميكونيك (Meconic acid) خاص بالأفيون (Opium)، وحمض الكينيك (Quinic acid) خاص بالسنكونا (Cinchona)."
  },
  {
    id: "n_alk1_5", unit: "alk1", type: "mcq",
    q: "How are True alkaloids, Pseudoalkaloids, and False alkaloids classified?",
    options: [
      "True = from amino acids | Pseudo = NOT from amino acids (purine, terpenoidal, steroidal) | False = non-alkaloids giving false-positive with alkaloid reagents",
      "True = neutral amides | Pseudo = from phenylalanine | False = steam volatile",
      "Pseudo = nitrogen in side chain | True = non-alkaloids",
      "False = purine and steroidal alkaloids"
    ],
    ans: 0,
    exp: "True من أحماض أمينية (وتشمل Protoalkaloids) | Pseudo ليست من أحماض أمينية (Purine, Terpenoidal, Steroidal) | False مواد غير قلويدية تعطي إيجابية كاذبة مع الكواشف العامة."
  },
  {
    id: "n_alk1_6", unit: "alk1", type: "mcq",
    q: "Which of the following alkaloids are ALL optically INACTIVE yet medicinally active?",
    options: [
      "Pilocarpine, Quinine, and Ephedrine",
      "Papaverine, Ricinine, Narceine, and racemic dl-Atropine",
      "Nicotine, Coniine, and Cocaine",
      "Morphine, Codeine, and Hyoscine"
    ],
    ans: 1,
    exp: "القلويدات غير النشطة ضوئياً والفعالة طبياً هي: Papaverine وRicinine وNarceine وdl-Atropine."
  },
  {
    id: "n_alk1_7", unit: "alk1", type: "mcq",
    q: "How do the pharmacological actions of the optical isomers l-Quinine and d-Quinidine differ?",
    options: [
      "Both are purely antimalarial",
      "Quinine (l) is antimalarial, whereas Quinidine (d) is antiarrhythmic",
      "Quinine (l) is antiarrhythmic, whereas Quinidine (d) is antimalarial",
      "Quinidine is optically inactive"
    ],
    ans: 1,
    exp: "Quinine اليساري (l) مضاد للملاريا، أما Quinidine اليميني (d) فمضاد لاضطراب نظم القلب (Antiarrhythmic)."
  },
  {
    id: "n_alk1_8", unit: "alk1", type: "mcq",
    q: "Why is Ephedrine orally active and longer acting than Adrenaline (Epinephrine)?",
    options: [
      "It has a heterocyclic pyridine ring",
      "It lacks catechol OH groups and has an extra CH3 group on the side chain",
      "It is a neutral amide",
      "It is an N-oxide"
    ],
    ans: 1,
    exp: "غياب مجموعتي OH الكاتيكول ووجود مجموعة CH3 إضافية يحميان الإيفيدرين من التكسير السريع فيصبح فعالاً فموياً وأطول مفعولاً من الأدرينالين."
  },
  {
    id: "n_alk1_9", unit: "alk1", type: "mcq",
    q: "In fractional crystallization to separate Ephedrine from Pseudoephedrine:",
    options: [
      "Ephedrine HCl is more soluble in CHCl3/alcohol than pseudoephedrine HCl",
      "Pseudoephedrine HCl is more soluble in CHCl3/alcohol, AND pseudoephedrine oxalate is more soluble in water",
      "Ephedrine oxalate is more soluble in water",
      "They cannot be separated by salt solubility"
    ],
    ans: 1,
    exp: "أملاح Pseudoephedrine (الـ HCl في الكلوروفورم والكحول، والـ Oxalate في الماء) أكثر ذوباناً من أملاح Ephedrine."
  },
  {
    id: "n_alk1_10", unit: "alk1", type: "mcq",
    q: "Ephedrine and Pseudoephedrine interconvert upon treatment with:",
    options: ["Cold saturated NaNO2", "25% HCl", "Alcoholic KOH", "Ammonium reineckate"],
    ans: 1,
    exp: "يتحول Ephedrine وPseudoephedrine بالتبادل باستخدام 25% HCl."
  },
  {
    id: "n_alk1_11", unit: "alk1", type: "mcq",
    q: "Ephedrine should be avoided in patients with hypertension/angina and NOT combined with:",
    options: [
      "Vitamin C and Lactose",
      "MAOIs, antidepressants, cardiotonics, antiarrhythmics (quinidine, digoxin), and caffeine",
      "Pectin and Kaolin",
      "Glucosamine and Calcium gluconate"
    ],
    ans: 1,
    exp: "يُمنع Ephedrine مع MAOIs ومضادات الاكتئاب ومقويات القلب ومضادات اضطراب النظم (Quinidine, Digoxin) والكافيين (يزيد العصبية والتهيج)."
  },
  {
    id: "n_alk1_12", unit: "alk1", type: "mcq",
    q: "Cathine ((+)-nor-pseudoephedrine) from Catha edulis differs structurally from Pseudoephedrine by:",
    options: [
      "Having an extra hydroxyl group",
      "Lacking the N-methyl group (having -NH2 instead of -NHCH3)",
      "Having a tropolone ring",
      "Having a pyridine ring"
    ],
    ans: 1,
    exp: "البادئة nor- تعني فقد مجموعة N-CH3؛ لذا Cathine يحتوي على NH2 بدلاً من NHCH3 في Pseudoephedrine."
  },
  {
    id: "n_alk1_13", unit: "alk1", type: "mcq",
    q: "Mescaline (from Peyote cactus / mescal buttons) gives which color with Marquis reagent?",
    options: ["Red", "Orange", "Violet", "Deep blue"],
    ans: 1,
    exp: "Mescaline يعطي مع كاشف Marquis لوناً برتقالياً (Orange)، ومع Ammonium molybdate أخضر إلى أزرق."
  },
  {
    id: "n_alk1_14", unit: "alk1", type: "mcq",
    q: "Why can Capsaicin be extracted with ether from EITHER an acidic OR an alkaline medium?",
    options: [
      "It is an amphoteric zwitterion",
      "It is NOT basic (an amide), so it does not form water-soluble salts with acids",
      "It is a quaternary ammonium compound",
      "It is steam volatile"
    ],
    ans: 1,
    exp: "Capsaicin أميد غير قاعدي (لا يكوّن أملاحاً مع الأحماض) فيُستخلص بالإيثر من الوسط الحمضي أو القلوي."
  },
  {
    id: "n_alk1_15", unit: "alk1", type: "mcq",
    q: "Which TWO color tests identify Capsaicin?",
    options: [
      "FeCl3 -> green (phenolic OH) AND conc. H2SO4 + sucrose -> violet",
      "Van Urk -> deep blue AND Murexide -> purple",
      "Marquis -> orange AND Na nitroprusside -> red",
      "AgNO3 -> black ppt AND Guignard -> brick-red"
    ],
    ans: 0,
    exp: "Capsaicin يعطي لوناً أخضر مع FeCl3 (لوجود OH فينولية) وبنفسجياً مع H2SO4 المركز + قطعة سكر (Sucrose)."
  },
  {
    id: "n_alk1_16", unit: "alk1", type: "mcq",
    q: "Which of the following is NOT a therapeutic use of Colchicine (Colchicum autumnale, Liliaceae)?",
    options: [
      "Acute gout (reduces uric acid crystal inflammation)",
      "Prevention of Mediterranean fever attacks (decreases amyloid A protein)",
      "Anti-leukaemic (binds tubulin)",
      "Bronchodilator in asthma"
    ],
    ans: 3,
    exp: "استخدامات Colchicine الثلاثة: النقرس، الوقاية من حمى البحر المتوسط، ومضاد للوكيميا (أما موسع الشعب فهو Ephedrine)."
  },
  {
    id: "n_alk1_17", unit: "alk1", type: "mcq",
    q: "How does Demecolcine differ structurally and clinically from Colchicine?",
    options: [
      "Acetyl group on N is replaced by CH3 (-NHCH3); used as anticancer agent and is LESS toxic",
      "Tropolone ring is removed; used for gout only",
      "It has two pyridine rings; more toxic",
      "It is a strong base"
    ],
    ans: 0,
    exp: "في Demecolcine يُستبدل الأسيتيل (CH3-C=O) بمجموعة CH3 وهو أقل سمية من الكولشيسين ويُستخدم كمضاد للسرطان."
  },
  {
    id: "n_alk1_18", unit: "alk1", type: "mcq",
    q: "How are the 5 tobacco alkaloids divided by physical state and steam volatility?",
    options: [
      "Liquid & steam-volatile: Nicotine, Nornicotine, Anabasine | Liquid & non-volatile: Nicoteine | Solid: Nicotelline",
      "All five are steam-volatile liquids",
      "Nicotine is solid; Nicotelline is steam-volatile liquid",
      "Only Nicotine is steam-volatile"
    ],
    ans: 0,
    exp: "الـ 3 مجموعات في التبغ: سوائل طيارة (Nicotine, Nornicotine, Anabasine) | سائل غير طيار (Nicoteine) | صلب (Nicotelline)."
  },
  {
    id: "n_alk1_19", unit: "alk1", type: "mcq",
    q: "What are the products of treating Piperine with alcoholic KOH?",
    options: [
      "Pyridine + Nicotinic acid",
      "Piperidine + Piperic acid",
      "Coniine + Acetaldehyde",
      "Pelletierine + Tannic acid"
    ],
    ans: 1,
    exp: "التحلل القلوي للـ Piperine بـ KOH الكحولي يكسر رابطة الأميد ويعطي Piperidine + Piperic acid."
  },
  {
    id: "n_alk1_20", unit: "alk1", type: "mcq",
    q: "Why is Pelletierine (from pomegranate bark/rind) administered as Pelletierine TANNATE (dose 250 mg) for tapeworms?",
    options: [
      "To increase rapid absorption into the brain",
      "The poorly soluble tannate is absorbed slowly, acting locally on worms in the gut with less systemic toxicity",
      "To make it steam-volatile",
      "To give a red color test"
    ],
    ans: 1,
    exp: "ملح التانات شحيح الذوبان فيبطئ الامتصاص ليعمل موضعياً على الدودة الشريطية في الأمعاء بسمية جهازية أقل."
  },

  /* ==================== Unit 5: Alkaloids Part 2 (20 Qs) ==================== */
  {
    id: "n_alk2_1", unit: "alk2", type: "mcq",
    q: "Match the Hyoscine (Scopolamine) derivative to its exact clinical use:",
    options: [
      "Hyoscine HBr = sedative | Transdermal base = post-op antiemetic | Benzoate ester = hyperhidrosis | N-butylbromide (Buscopan) = GI/urinary spasm",
      "Hyoscine HBr = hyperhidrosis | Benzoate ester = glaucoma",
      "Buscopan = CNS stimulant | Transdermal base = asthma",
      "All forms are used only as local anaesthetics"
    ],
    ans: 0,
    exp: "كل مشتق من Hyoscine له استخدامه المميز: HBr مهدئ، Base لصقة للقيء، Benzoate لفرط التعرق، N-butylbromide (Buscopan) للتقلصات والإمساك التشنجي."
  },
  {
    id: "n_alk2_2", unit: "alk2", type: "mcq",
    q: "All of the following are contraindications for Solanaceous tropane alkaloids EXCEPT:",
    options: ["Glaucoma", "Benign prostatic hyperplasia (BPH)", "Paralytic ileus and hypertension", "Spastic gastrointestinal cramps"],
    ans: 3,
    exp: "موانع استخدام قلويدات Solanaceae: الجلوكوما، تضخم البروستاتا BPH، الشلل المعوي، ارتفاع الضغط، ومع مضادات الكولين أو محاكيات السمبثاوي."
  },
  {
    id: "n_alk2_3", unit: "alk2", type: "mcq",
    q: "Why is Cocaine easily decomposed upon hydrolysis?",
    options: [
      "Because it is a diester of ecgonine (methyl ester + benzoic acid ester)",
      "Because it contains a peroxide bridge",
      "Because it is an N-oxide",
      "Because it contains a lactone ring"
    ],
    ans: 0,
    exp: "Cocaine هو Diester للـ Ecgonine (رابطتان إستريتان مع الميثانول وحمض البنزويك) لذا يتحلل مائياً بسهولة."
  },
  {
    id: "n_alk2_4", unit: "alk2", type: "mcq",
    q: "Why does Codeine remain dissolved in the aqueous phase after alkalinization and give NO color with FeCl3?",
    options: [
      "Because it is a quaternary ammonium salt",
      "Because it is the non-phenolic methyl ether of morphine and its free base is water-soluble",
      "Because it contains a free -COOH group",
      "Because it is a neutral amide"
    ],
    ans: 1,
    exp: "Codeine هو الميثيل إيثر للمورفين (غير فينولي) فلا يعطي لوناً مع FeCl3 ولا يكون Phenates، وتبقى قاعدته ذائبة في الماء."
  },
  {
    id: "n_alk2_5", unit: "alk2", type: "mcq",
    q: "How is Papaverine separated from other opium alkaloids, and what is its main therapeutic use?",
    options: [
      "Via water-insoluble Papaverine oxalate; used as Papaverine HCl (vasodilator & smooth muscle relaxant/antispasmodic)",
      "By steam distillation; used for dry cough",
      "Via hot NaOH; used as narcotic analgesic",
      "Via AgNO3; used as rubefacient"
    ],
    ans: 0,
    exp: "Papaverine oxalate غير ذائب في الماء فيُستخدم للفصل؛ وطبياً يُستخدم Papaverine HCl كموسع للأوعية ومرخٍ للعضلات الملساء."
  },
  {
    id: "n_alk2_6", unit: "alk2", type: "mcq",
    q: "Which opium alkaloid belongs to the PHENYLETHYLAMINE group (NOT isoquinoline), contains both free -COOH and ketone groups, and is optically inactive?",
    options: ["Papaverine", "Noscapine", "Narceine", "Codeine"],
    ans: 2,
    exp: "Narceine يتبع مجموعة Phenylethylamine، غير نشط ضوئياً، يحتوي على -COOH (يذوب بالقلوي) وكيتون، ويعطي اختبار Resorcinol/H2SO4."
  },
  {
    id: "n_alk2_7", unit: "alk2", type: "mcq",
    q: "In Ergot alkaloids (Claviceps purpurea), how do simple lysergic acid amides differ from polypeptide ergot alkaloids in water solubility?",
    options: [
      "Simple amides (Ergonovine, Methergine, LSD) are WATER-SOLUBLE | Polypeptide (Ergotamine) are WATER-INSOLUBLE",
      "Simple amides are water-insoluble | Polypeptide are water-soluble",
      "Both are completely water-insoluble",
      "Both are steam-volatile"
    ],
    ans: 0,
    exp: "الأميدات البسيطة لحمض الليسيرجيك (Ergonovine, Methergine, LSD) ذائبة في الماء؛ أما الببتيدية (Ergotamine) فغير ذائبة في الماء."
  },
  {
    id: "n_alk2_8", unit: "alk2", type: "mcq",
    q: "Which ergot alkaloid (in Migrainil) is used for MIGRAINE (by constricting blood vessels) as well as an oxytocic?",
    options: ["LSD", "Ergotamine (and its dihydro derivative)", "Methergine", "Psilocybin"],
    ans: 1,
    exp: "Ergotamine (من القلويدات الببتيدية للإرجوت) يُستخدم للصداع النصفي كقابض للأوعية وكقابض للرحم."
  },
  {
    id: "n_alk2_9", unit: "alk2", type: "mcq",
    q: "How is flour contaminated with Ergot (Claviceps purpurea) detected?",
    options: [
      "Murexide test",
      "UV fluorescence (and Van Urk's test giving deep blue color)",
      "Marquis reagent giving orange color",
      "Guignard picrate paper"
    ],
    ans: 1,
    exp: "تكشف فلورة الأشعة فوق البنفسجية (UV fluorescence) تلوث الدقيق بالإرجوت، ويعطي اختبار Van Urk لوناً أزرق غامقاً."
  },
  {
    id: "n_alk2_10", unit: "alk2", type: "mcq",
    q: "Why must Physostigmine (Eserine) solutions be protected from air, light, and alkali?",
    options: [
      "It sublimes without decomposition",
      "Alkali hydrolyzes it to eseroline + methylamine + CO2; air/light oxidizes it to red Rubreserine",
      "It converts into atropine",
      "It precipitates with Mayer's reagent"
    ],
    ans: 1,
    exp: "يتحلل Physostigmine بالقلوي إلى Eseroline (فينولي) + Methylamine + CO2، ويتأكسد بالضوء والهواء إلى Rubreserine الأحمر."
  },
  {
    id: "n_alk2_11", unit: "alk2", type: "mcq",
    q: "What is the mechanism of action and major antidote role of Physostigmine (Eserine)?",
    options: [
      "Anticholinergic; antidote to pilocarpine",
      "Indirect parasympathomimetic (cholinesterase inhibitor); miotic, antidote to atropine intoxication, and Alzheimer's disease",
      "Direct adrenergic agonist; asthma",
      "Opioid receptor agonist; dry cough"
    ],
    ans: 1,
    exp: "مثبط لإنزيم Cholinesterase (محاكي غير مباشر للباراسمبثاوي)، قابض للحدقة وترياق للتسمم بالأتروبين ويُستخدم في ألزهايمر."
  },
  {
    id: "n_alk2_12", unit: "alk2", type: "mcq",
    q: "Which monomeric Vinca alkaloid (Oxybral) is indicated in geriatric cerebral vascular deficiency and atherosclerosis?",
    options: ["Vinblastine", "Vincristine", "Vincamine", "Yohimbine"],
    ans: 2,
    exp: "Vincamine (أحادي التركيب - Oxybral) ينشّط الدورة الدموية المخية في كبار السن وتصلب الشرايين."
  },
  {
    id: "n_alk2_13", unit: "alk2", type: "structure",
    img: "assets/structures/harmine.png",
    q: "Identify this beta-carboline alkaloid (and distinguish it from Harmaline) and its dose-dependent CNS effects:",
    options: [
      "Harmine (more unsaturated than 5,6-dihydroharmine/harmaline) - small doses tranquillizing, large doses hallucinogenic",
      "Yohimbine - aphrodisiac",
      "Melatonin - jet-lag regulation",
      "Psilocin - psychedelic mushroom alkaloid"
    ],
    ans: 0,
    exp: "الحلقة غير المشبعة بالكامل تميز Harmine (عن Harmaline = 5,6-dihydroharmine) من بذور Peganum harmala؛ مهدئ بالجرعات الصغيرة ومهلوس بالجرعات الكبيرة."
  },
  {
    id: "n_alk2_14", unit: "alk2", type: "structure",
    img: "assets/structures/yohimbine.png",
    q: "Identify this carboline/indole alkaloid, its botanical family, and its main use:",
    options: [
      "Reserpine - Apocynaceae - antihypertensive",
      "Yohimbine - Coryanthe yohimba (Rubiaceae) - aphrodisiac",
      "Physostigmine - Leguminosae - glaucoma",
      "Harmaline - Zygophyllaceae - hallucinogen"
    ],
    ans: 1,
    exp: "هو Yohimbine (من قلف Coryanthe yohimba عائلة Rubiaceae) ويُستخدم كمنشط جنسي (Aphrodisiac)."
  },
  {
    id: "n_alk2_15", unit: "alk2", type: "mcq",
    q: "Hydrolysis of Reserpine (from Rauwolfia serpentina roots, Apocynaceae) yields:",
    options: [
      "Ecgonine + methanol + benzoic acid",
      "Reserpic acid + trimethoxybenzoic acid + methanol",
      "Pilopic acid + methylamine + NH3",
      "Piperidine + piperic acid"
    ],
    ans: 1,
    exp: "تحلل Reserpine يعطي Reserpic acid + Trimethoxybenzoic acid + Methanol (لذا يُصنّف ضمن الـ Diester alkaloids)."
  },
  {
    id: "n_alk2_16", unit: "alk2", type: "mcq",
    q: "Psilocin (R = OH) and Psilocybin (R = OPO3H2) from Psilocybe mexicana, and Melatonin (N-acetyl-5-methoxytryptamine) belong to:",
    options: [
      "Simple Indole Amines (tryptamine derivatives)",
      "Tropane alkaloids",
      "Pyridine alkaloids",
      "Steroidal glycoalkaloids"
    ],
    ans: 0,
    exp: "كلها تنتمي لمجموعة Simple Indole Amines (مشتقات التريبتامين): Psilocin/Psilocybin مهلوسة وMelatonin لتنظيم الساعة البيولوجية وJet-lag."
  },
  {
    id: "n_alk2_17", unit: "alk2", type: "mcq",
    q: "What products are formed when Pilocarpine is treated with (1) caustic alkali, (2) acids, and (3) KMnO4?",
    options: [
      "(1) Pilocarpic acid | (2) Pilocarpidine | (3) Pilopic acid + methylamine + NH3",
      "(1) Eseroline | (2) Rubreserine | (3) CO2",
      "(1) Colchiceine | (2) Allocolchicine | (3) Demecolcine",
      "(1) Ecgonine | (2) Benzoic acid | (3) Methanol"
    ],
    ans: 0,
    exp: "بيلوكاربين (لاكتون): مع قلوي كاوٍ ← Pilocarpic acid | مع الأحماض ← Pilocarpidine | مع KMnO4 ← Pilopic acid + Methylamine + NH3."
  },
  {
    id: "n_alk2_18", unit: "alk2", type: "mcq",
    q: "Solasodine (from Solanum species, Solanaceae) is chemically the exact N-analogue of which steroidal sapogenin?",
    options: ["Glycyrrhizin", "Diosgenin", "Salicin", "Diosmin"],
    ans: 1,
    exp: "Solasodine هو المماثل النيتروجيني (N-analogue) لـ Diosgenin، وكلاهما مادة بادئة لتصنيع الهرمونات الجنسية الستيرويدية والكورتيكويدات."
  },
  {
    id: "n_alk2_19", unit: "alk2", type: "mcq",
    q: "Besides being the world's most widely consumed CNS stimulant, Caffeine is widely added to cellulite/slimming and eye creams because of its:",
    options: [
      "Anthelmintic effect",
      "Lipolytic effect (breaks down lipids in fatty cells, skin firming, reduces eye puffiness)",
      "Phototoxic effect",
      "Anti-hepatotoxic effect"
    ],
    ans: 1,
    exp: "للكافيين تأثير مذيب للدهون (Lipolytic) يكسر الدهون ويشد الجلد ويقلل انتفاخ تحت العين."
  },
  {
    id: "n_alk2_20", unit: "alk2", type: "mcq",
    q: "Emetine and 2,3-(±)-dehydroemetine (DHE) from Ipecacuanha are used for amoebic dysentery, but their major disadvantage is:",
    options: ["Constipation", "Cardiotoxicity", "Phototoxicity", "Glaucoma"],
    ans: 1,
    exp: "عيب Emetine وDHE الرئيسي هو السمية القلبية (Cardiotoxicity)."
  },

  /* ==================== Unit 6: Carbohydrates & Glycosides (19 Qs) ==================== */
  {
    id: "n_cg_1", unit: "carb_glyc", type: "mcq",
    q: "Which compound is a heteropolysaccharide from inner citrus peels & apple pomace used with kaolin (Kapect) for diarrhea/dysentery via colloidal adsorption of toxins?",
    options: ["Chitosan", "Pectin", "Inulin", "Sucralfate"],
    ans: 1,
    exp: "Pectin (من قشر الحمضيات وتفل التفاح) يُستخدم مع الكاولين في Kapect لعلاج الإسهال والدوسنتاريا بامتزاز السموم غروانياً في أعلى الجهاز الهضمي."
  },
  {
    id: "n_cg_2", unit: "carb_glyc", type: "mcq",
    q: "Chitosan (used as a fat binder in Chitocal & Merti) is obtained by:",
    options: [
      "Acidic hydrolysis of chitin",
      "Deacetylation of chitin",
      "Alkaline rearrangement of lactose",
      "Hydrogenation of xylose"
    ],
    ans: 1,
    exp: "انتبه للفرق: Chitosan يُحضّر بنزع الأسيتيل (Deacetylation of chitin)، أما Glucosamine فبالتحلل الحمضي للكيتين (Acidic hydrolysis of chitin)."
  },
  {
    id: "n_cg_3", unit: "carb_glyc", type: "mcq",
    q: "Why are oral Aminoglycosides (e.g., Streptoquin) used specifically as local GI antiseptics?",
    options: [
      "They are very lipophilic and enter the CNS",
      "They are very polar and NOT absorbed from the GIT",
      "They are volatile oils",
      "They form a protective barrier over gastric ulcers"
    ],
    ans: 1,
    exp: "الـ Aminoglycosides قطبية جداً (Very polar) فلا تُمتص من الجهاز الهضمي وتعمل كمطهر معوي موضعي."
  },
  {
    id: "n_cg_4", unit: "carb_glyc", type: "mcq",
    q: "Sucralfate (protective barrier for peptic & duodenal ulcers) is chemically the:",
    options: [
      "Calcium salt of gluconic acid",
      "Basic aluminum salt of fully sulfated sucrose",
      "Succinic acid ester of glycyrrhetinic acid",
      "Linear beta-1,2-linked fructosan"
    ],
    ans: 1,
    exp: "Sucralfate هو ملح الألومنيوم القاعدي للسكروز المكبرت بالكامل، وأشهر عرض جانبي له هو الإمساك."
  },
  {
    id: "n_cg_5", unit: "carb_glyc", type: "structure",
    img: "assets/structures/ferrous-gluconate.png",
    q: "Identify this iron salt and its key clinical advantage over other ferrous salts:",
    options: [
      "Calcium gluconate - treats tetany",
      "Ferrous gluconate - haematinic for iron-deficiency anaemia with LESS gastric distress",
      "Aurothioglucose - I.M. for arthritis",
      "Glucuronic acid - relief of arthritis"
    ],
    ans: 1,
    exp: "هو Ferrous gluconate (ملح Fe2+)؛ مقوٍ للدم لعلاج أنيميا نقص الحديد ويمتاز بأعراض معدية أقل (Less gastric distress)."
  },
  {
    id: "n_cg_6", unit: "carb_glyc", type: "structure",
    img: "assets/structures/lactose.png",
    q: "Identify this reducing disaccharide, its glycosidic linkage, and its natural source:",
    options: [
      "Lactose - beta-D-galactose-(1->4)-D-glucose - from whey (milk by-product)",
      "Lactulose - galactose + fructose - alkaline rearrangement",
      "Amygdalin - gentiobiose (1->6) - bitter almond",
      "Diosmin - rutinose (glucose + rhamnose)"
    ],
    ans: 0,
    exp: "هو Lactose (سكر ثنائي مختزل له كربون أنوميري حر على الجلوكوز)؛ يُستخرج من شرش اللبن (Whey) ويُستخدم كمخفف للأقراص وغذاء للرضع."
  },
  {
    id: "n_cg_7", unit: "carb_glyc", type: "mcq",
    q: "How does Lactulose lower blood ammonia and exert an osmotic laxative effect in the colon?",
    options: [
      "It is rapidly absorbed in the stomach",
      "It reaches the colon unchanged, where bacteria convert it into lactic & acetic acids, increasing osmotic pressure and trapping ammonia",
      "It directly inhibits cholinesterase",
      "It adsorbs fat in the small intestine"
    ],
    ans: 1,
    exp: "يصل Lactulose للقولون دون تغيير فتخمره البكتيريا إلى حمضي اللاكتيك والأسيتيك مما يرفع الضغط الأسموزي ويحفز الإخراج ويخفض الأمونيا."
  },
  {
    id: "n_cg_8", unit: "carb_glyc", type: "mcq",
    q: "Inulin (e.g., from Inula elecampane) belongs to which plant family and chemical structure?",
    options: [
      "Solanaceae - steroidal alkaloid",
      "Compositae - linear beta-1,2-linked fructosan",
      "Rutaceae - flavanone glycoside",
      "Papaveraceae - phenanthrene alkaloid"
    ],
    ans: 1,
    exp: "Inulin من عائلة Compositae وهو بولي فركتوز خطي بروابط beta-1,2."
  },
  {
    id: "n_cg_9", unit: "carb_glyc", type: "mcq",
    q: "Why is Mannitol used as an osmotic diuretic and diagnostic agent for kidney function?",
    options: [
      "It is fully metabolized by liver enzymes",
      "It is NOT reabsorbed in renal tubules and is excreted unchanged (and not absorbed from GIT)",
      "It binds Ca2+ in saliva",
      "It releases NO to dilate coronary arteries"
    ],
    ans: 1,
    exp: "Mannitol لا يُعاد امتصاصه في الأنابيب الكلوية ويُخرج كما هو (ولا يُمتص من الأمعاء فموياً فيعمل كملين فموي ومدر بول أسموزي وريدي)."
  },
  {
    id: "n_cg_10", unit: "carb_glyc", type: "mcq",
    q: "What are the correct uses and routes of Mannitol hexanitrate versus Mannitol nitrogen mustard?",
    options: [
      "Hexanitrate: Oral (30 mg) coronary vasodilator | Nitrogen mustard: I.V. (50-100 mg) antineoplastic",
      "Hexanitrate: I.V. antineoplastic | Nitrogen mustard: Oral vasodilator",
      "Both are oral osmotic laxatives",
      "Both are I.M. antirheumatic drugs"
    ],
    ans: 0,
    exp: "Mannitol hexanitrate فموي (30 mg) موسع للشرايين التاجية؛ وMannitol nitrogen mustard وريدي (50-100 mg) مضاد للأورام."
  },
  {
    id: "n_cg_11", unit: "carb_glyc", type: "mcq",
    q: "What happens when Salicin is treated with acid versus Emulsin versus oxidized in the human body?",
    options: [
      "Emulsin -> saligenin + glucose | Acid -> may form saliretin | In body -> oxidized to salicylic acid",
      "Emulsin -> hydroquinone + glucose | Acid -> HCN",
      "Emulsin -> benzaldehyde | In body -> benzoic acid",
      "Emulsin -> allyl isothiocyanate | Acid -> black ppt"
    ],
    ans: 0,
    exp: "Salicin مع Emulsin يعطي Saligenin + Glucose؛ ومع الحمض قد يكوّن Saliretin؛ وفي الجسم يتأكسد إلى Salicylic acid."
  },
  {
    id: "n_cg_12", unit: "carb_glyc", type: "structure",
    img: "assets/structures/arbutin.png",
    q: "Identify this phenolic O-glycoside, its botanical source, and its aglycone (genin):",
    options: [
      "Salicin - Salix fragilis - saligenin",
      "Arbutin - Bearberry leaves (Uva Ursi) - hydroquinone",
      "Sinigrin - Black mustard - allyl isothiocyanate",
      "Amygdalin - Bitter almond - mandelonitrile"
    ],
    ans: 1,
    exp: "مجموعة OH في موضع para تميز Arbutin (Hydroquinone beta-D-glucoside) من أوراق عنب الدب (Bearberry / Uva Ursi)."
  },
  {
    id: "n_cg_13", unit: "carb_glyc", type: "mcq",
    q: "How do Sinigrin (black mustard) and Sinalbin differ in their salt cation?",
    options: [
      "Sinigrin is a K+ salt; Sinalbin is a sinapine salt",
      "Sinigrin is a Ca2+ salt; Sinalbin is a Fe2+ salt",
      "Sinigrin is a Na+ salt; Sinalbin is a K+ salt",
      "Neither is an S-glycoside"
    ],
    ans: 0,
    exp: "Sinigrin ملح بوتاسيوم (K+)، بينما Sinalbin ملح سينابين (Sinapine)."
  },
  {
    id: "n_cg_14", unit: "carb_glyc", type: "structure",
    img: "assets/structures/glycyrrhizin.png",
    q: "Identify this triterpenoid saponin from Liquorice and its exact sugar moiety:",
    options: [
      "Diosgenin - 1 rhamnose unit",
      "Glycyrrhizin (beta-glycyrrhetinic acid + 2 glucuronic acid units)",
      "Diosmin - rutinose (glucose + rhamnose)",
      "Amygdalin - gentiobiose (2 beta-glucose 1->6)"
    ],
    ans: 1,
    exp: "هو Glycyrrhizin (المادة الحلوة في العرقسوس)؛ يتكون من beta-glycyrrhetinic acid مع وحدتي Glucuronic acid (ملطف وطارد بلغم ومضاد تقلصات ولقرحة المعدة)."
  },
  {
    id: "n_cg_15", unit: "carb_glyc", type: "structure",
    img: "assets/structures/hesperidin.png",
    q: "Identify this Citrus (Rutaceae) flavonoid glycoside and its genin + sugar:",
    options: [
      "Diosmin - diosmetin + rutinose (flavone, C2=C3)",
      "Hesperidin - hesperetin + rutinose (flavanone, saturated C2-C3)",
      "Salicin - saligenin + glucose",
      "Glycyrrhizin - glycyrrhetinic acid + 2 glucuronic acids"
    ],
    ans: 1,
    exp: "عدم وجود رابطة مزدوجة بين C2-C3 يحدد أنه Flavanone ← Hesperidin (من الحمضيات Rutaceae؛ جنين hesperetin + سكر rutinose)."
  },
  {
    id: "n_cg_16", unit: "carb_glyc", type: "mcq",
    q: "Both Diosmin and Hesperidin contain the disaccharide Rutinose, which consists of:",
    options: ["Glucose + Fructose", "Glucose + Galactose", "Glucose + Rhamnose", "Two Glucuronic acids"],
    ans: 2,
    exp: "سكر Rutinose يتكون من Glucose + Rhamnose (بينما Gentiobiose في Amygdalin يتكون من وحدتي beta-Glucose 1->6)."
  },
  {
    id: "n_cg_17", unit: "carb_glyc", type: "mcq",
    q: "What are the classic identification results for Flavonoid glycosides (Diosmin & Hesperidin)?",
    options: [
      "Red color with FeCl3 resistant to dil. HCl",
      "Intense yellow color with alkali and strong UV fluorescence",
      "Black precipitate with AgNO3",
      "Brick-red picrate paper"
    ],
    ans: 1,
    exp: "الفلافونويدات تعطي لوناً أصفر كثيفاً مع القلوي (Intense yellow with alkali) وفلورة قوية تحت الأشعة فوق البنفسجية."
  },
  {
    id: "n_cg_18", unit: "carb_glyc", type: "tf",
    q: "True or False: In Diosgenin (a 27-carbon steroidal sapogenin), the saponin sugar moiety is normally attached at C3.",
    options: ["True (T)", "False (F)"],
    ans: 0,
    exp: "صحيح (True). يرتبط السكر في السابونينات الستيرويدية عادة عند مجموعة OH على ذرة الكربون C3."
  },
  {
    id: "n_cg_19", unit: "carb_glyc", type: "tf",
    q: "True or False: Ascorbic acid enhances non-heme iron absorption by chelation and prevents capillary fragility.",
    options: ["True (T)", "False (F)"],
    ans: 0,
    exp: "صحيح (True). فيتامين C يساعد على امتصاص الحديد غير الهيمي (Chelation) ويمنع هشاشة الشعيرات الدموية ويدخل في تصنيع الكولاجين."
  }
];
