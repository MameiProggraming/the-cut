/* Arabic. Loaded only when the language is Arabic (core.js loadLang).
   AR       UI strings, keyed by the exact English string passed to t(). Placeholders stay as written.
   AR_DATA  content, keyed by id, read with tr(kind, id, field, fallback).
   Digits stay Western (0-9); units stay Latin (g, kg, kcal, ml, mg, cm, s, m); brand names stay Latin.
   Check it against the app with: node tools/check-ar.mjs */

export const AR = {
  /* Tabs and shell */
  'Today': 'اليوم',
  'Train': 'التمرين',
  'Eat': 'الأكل',
  'Progress': 'التقدّم',
  'New version. Tap to update.': 'نسخة جديدة. اضغط للتحديث.',
  'Close': 'إغلاق',
  'Settings': 'الإعدادات',

  /* Days and months */
  'Sunday': 'الأحد',
  'Monday': 'الاثنين',
  'Tuesday': 'الثلاثاء',
  'Wednesday': 'الأربعاء',
  'Thursday': 'الخميس',
  'Friday': 'الجمعة',
  'Saturday': 'السبت',
  'Sun': 'أحد',
  'Mon': 'اثنين',
  'Tue': 'ثلاثاء',
  'Wed': 'أربعاء',
  'Thu': 'خميس',
  'Fri': 'جمعة',
  'Sat': 'سبت',
  'Jan': 'يناير',
  'Feb': 'فبراير',
  'Mar': 'مارس',
  'Apr': 'أبريل',
  'May': 'مايو',
  'Jun': 'يونيو',
  'Jul': 'يوليو',
  'Aug': 'أغسطس',
  'Sep': 'سبتمبر',
  'Oct': 'أكتوبر',
  'Nov': 'نوفمبر',
  'Dec': 'ديسمبر',
  'Tomorrow': 'غداً',

  /* Units and macro words */
  'g': 'g',
  'kg': 'kg',
  'kcal': 'kcal',
  'weeks': 'أسابيع',
  'protein': 'بروتين',
  'Protein': 'البروتين',
  'carbs': 'كربوهيدرات',
  'fat': 'دهون',
  'calories': 'سعرات',

  /* Categories and slots */
  'All': 'الكل',
  'Breakfast': 'فطور',
  'Lunch': 'غداء',
  'Dinner': 'عشاء',
  'Snack': 'سناك',
  'Snacks': 'سناك',
  'Meal': 'وجبة',
  'Meal type': 'نوع الوجبة',
  'Category': 'الفئة',
  'Pre-gym': 'قبل الجيم',
  'Optional, or train fasted': 'اختياري، أو تمرّن صائماً',
  'Straight after the gym': 'بعد الجيم مباشرة',
  'Main carb load of the day': 'وجبة الكربوهيدرات الرئيسية في اليوم',
  'Your biggest carb portion': 'أكبر حصة كربوهيدرات في يومك',
  'Pre-tennis': 'قبل التنس',
  '90 min before court': '90 دقيقة قبل الملعب',
  'The 16:00 decision, made': 'قرار الساعة 16:00، محسوم',
  'Post-tennis recovery': 'استشفاء بعد التنس',

  /* Today: the one-sheets */
  'Intermission': 'استراحة',
  'kcal left of {n}': 'kcal متبقية من {n}',
  'Protein of {n}': 'بروتين من {n}',
  'caffeine to 14:00': 'كافيين حتى 14:00',
  'caffeine cut-off': 'موعد قطع الكافيين',
  'Passed': 'انتهى',
  'Part of the day': 'فترة اليوم',
  'Gym': 'الجيم',
  'Tennis': 'التنس',
  'Rest day': 'يوم راحة',
  'Rest': 'راحة',
  'of {n}': 'من {n}',
  'kcal left': 'kcal متبقية',
  'kcal over': 'kcal زيادة',
  'The rest of the day': 'بقية اليوم',
  'Session {s}, {n} moves': 'الحصة {s}، {n} حركات',
  'Done': 'تم',
  'Start': 'ابدأ',
  'Added': 'أُضيفت',
  'Add': 'أضف',
  'Recipe': 'الوصفة',
  'Caffeine ends': 'نهاية الكافيين',
  'Coke Zero counts': 'Coke Zero يُحتسب',
  'Coke Zero counts.': 'Coke Zero يُحتسب.',
  'Caffeine ends at': 'ينتهي الكافيين الساعة',
  'Caffeine ended at': 'انتهى الكافيين الساعة',
  '90 minutes before court': '90 دقيقة قبل الملعب',
  'Fuelled': 'تزوّدت',
  'Fuel': 'تزوّد',
  'LMNT, 1 packet': 'LMNT، 1 كيس',
  '1 packet': '1 كيس',
  'before you walk on court': 'قبل أن تدخل الملعب',
  'Before you walk on court': 'قبل أن تدخل الملعب',
  'Saturday. Full rest. Nothing.': 'السبت. راحة تامة. لا شيء.',
  'Plan the shop': 'خطّط للمشتريات',
  'Tennis, {t}': 'التنس، {t}',
  'Tennis at {t}. Past 90 minutes, add carbs. LMNT has none.': 'التنس الساعة {t}. إذا تجاوز 90 دقيقة، أضف كربوهيدرات. LMNT خالٍ منها.',
  'Past 90 min, add carbs. LMNT has none.': 'بعد 90 دقيقة، أضف كربوهيدرات. LMNT خالٍ منها.',
  'Creatine': 'الكرياتين',
  'Any time': 'في أي وقت',
  '{name}, {p} grams, {k} kilocalories. Mark as eaten': '{name}، {p} غرام، {k} سعرة حرارية. علّمها كمأكولة',
  'Open {name}, or swap it': 'افتح {name}، أو بدّلها',
  'Open {name}': 'افتح {name}',
  'Extra': 'إضافي',
  'Added from the bank': 'مضافة من البنك',
  'Remove {name} from today': 'أزل {name} من اليوم',
  'Removed from today.': 'أُزيلت من اليوم.',
  'Still {g} g short': 'ينقصك {g} g',
  '{p} g for {k} kcal. The best fit for what is left.': '{p} g مقابل {k} kcal. الأنسب لما تبقّى.',
  'Add a meal': 'أضف وجبة',
  'From the bank': 'من البنك',
  'End of {day}': 'نهاية {day}',
  'Protein {p} of 140 grams. {k} kilocalories left.': 'البروتين {p} من 140 غرام. متبقٍّ {k} سعرة حرارية.',

  /* Train */
  'Week {n}': 'الأسبوع {n}',
  'Session {s}': 'الحصة {s}',
  'Today, {d}': 'اليوم، {d}',
  '{n} moves': '{n} حركات',
  'Done today': 'انتهت اليوم',
  'Start Session {s}': 'ابدأ الحصة {s}',
  'What it works': 'العضلات المستهدفة',
  'Front of the body': 'مقدمة الجسم',
  'Back of the body': 'خلف الجسم',
  'Front': 'أمام',
  'Back': 'خلف',
  'Done this week': 'أُنجزت هذا الأسبوع',
  'Rested': 'مرتاحة',
  'Full rest': 'راحة تامة',
  'then tennis': 'ثم التنس',
  'Push hardest': 'أقصى جهد',
  'The week': 'الأسبوع',
  'Three gym sessions and five of tennis. Friday is the only day nothing follows, so it is the one to empty the tank on.': 'ثلاث حصص جيم وخمس تنس. الجمعة هو اليوم الوحيد الذي لا يأتي بعده شيء، فأفرغ فيه كل ما في الخزان.',
  'The sessions': 'الحصص',
  'Sessions': 'الحصص',
  'Swapped today': 'مُبدّلة اليوم',
  'Last {w}': 'آخر مرة: {w}',
  'Rest {n} s': 'راحة {n} s',
  'What this does for tennis': 'فائدتها في التنس',
  'Two reps in reserve on every set.': 'تكراران احتياط في كل مجموعة.',
  'You are on court again in about ten hours. Grinding to failure in the morning is what ruins the evening session.': 'ستعود إلى الملعب بعد حوالي عشر ساعات. التمرين حتى الفشل صباحاً هو ما يفسد حصة المساء.',
  'Not set': 'غير محدد',
  'Bodyweight': 'وزن الجسم',
  'each hand': 'لكل يد',
  'assistance': 'مساعدة',
  'on the stack': 'على عمود الأوزان',
  'total': 'الإجمالي',
  'added': 'إضافي',
  'Set your working weight': 'حدّد وزن التمرين',
  'Last lifted, {u}': 'آخر وزن، {u}',
  'Less weight': 'وزن أقل',
  'More weight': 'وزن أكثر',
  'The most common mistake': 'الخطأ الأشيع',
  'On court': 'في الملعب',
  'Swap it': 'بدّلها',
  'Swapped from {n}': 'بديلة عن {n}',
  'Same movement pattern. Pick one and it replaces this move for today.': 'نفس نمط الحركة. اختر واحدة لتحل محل هذه الحركة اليوم.',
  'The original': 'الأصلية',
  'Your gym lacks the kit': 'معدّاتها غير متوفرة في الجيم',
  'Done yesterday': 'أدّيتها أمس',
  'Back to {n}.': 'عدت إلى {n}.',
  '{n} replaces it today.': '{n} تحلّ محلها اليوم.',
  'No kit needed': 'بلا معدّات',

  /* Move hints and per */
  'or goblet squat': 'أو غوبلت سكوات',
  'neutral grip': 'قبضة محايدة',
  'or assisted': 'أو بالمساعدة',
  'high to low': 'من الأعلى للأسفل',
  'side': 'جهة',
  'leg': 'رجل',

  /* Movement patterns */
  'Squat': 'سكوات',
  'Hinge': 'ثني الورك',
  'Lunge': 'لانج',
  'Push': 'دفع',
  'Pull': 'سحب',
  'Carry': 'حمل',
  'Rotation': 'دوران',
  'Core': 'الجذع',
  'Arms': 'الذراعان',

  /* Equipment */
  'Dumbbells': 'دمبل',
  'Kettlebells': 'كيتل بل',
  'Barbell and plates': 'بار وأقراص',
  'EZ curl bar': 'بار EZ',
  'Trap bar': 'بار سداسي',
  'Squat rack': 'حامل سكوات',
  'Bench press station': 'محطة بنش برس',
  'Smith machine': 'جهاز سميث',
  'Flat bench': 'بنش مستوٍ',
  'Adjustable bench': 'بنش قابل للتعديل',
  'Box or step': 'صندوق أو درجة',
  'Leg press': 'جهاز ضغط الأرجل',
  'Leg curl machine': 'جهاز ثني الأرجل',
  'Back extension bench': 'بنش تمديد الظهر',
  'Chest press machine': 'جهاز ضغط الصدر',
  'Shoulder press machine': 'جهاز ضغط الأكتاف',
  'Lateral raise machine': 'جهاز الرفرفة الجانبية',
  'Pec deck': 'جهاز الفراشة',
  'Lat pulldown': 'جهاز السحب العلوي',
  'Assisted pull-up machine': 'جهاز العقلة بالمساعدة',
  'Seated cable row': 'جهاز السحب الأرضي',
  'Adjustable cable pulley': 'كيبل قابل للتعديل',
  'Rope attachment': 'مقبض الحبل',
  'T-bar row': 'جهاز تي بار',
  'Pull-up bar': 'بار العقلة',
  "Captain's chair": 'كرسي الكابتن',
  'Resistance band': 'حبل مقاومة',
  'Stability ball': 'كرة توازن',
  'Slam ball': 'سلام بول',

  /* Live session */
  'Session {s}, live': 'الحصة {s}، مباشر',
  'End': 'إنهاء',
  'Next cue': 'الإرشاد التالي',
  'Set {n} of {of}': 'المجموعة {n} من {of}',
  'set': 'مجموعة',
  'Tap + to set the weight': 'اضغط + لتحديد الوزن',
  'Finish': 'انتهيت',
  'Next move': 'الحركة التالية',
  '{n} of {of}': '{n} من {of}',
  'Next': 'التالي',
  'Last move. Then the session is done.': 'آخر حركة. بعدها تنتهي الحصة.',
  'Swap': 'بدّل',
  'Set {n} next': 'التالية: المجموعة {n}',
  'Next: {n}': 'التالي: {n}',
  '+15 s': '+15 s',
  'Go now': 'انطلق الآن',
  'End of {s}': 'نهاية {s}',
  'moves': 'حركات',
  'sets': 'مجموعات',
  'minutes': 'دقيقة',
  'Protein within the hour. The weights you used are saved for next time.': 'البروتين خلال ساعة. الأوزان التي استخدمتها محفوظة للمرة القادمة.',
  'Back to today': 'العودة إلى اليوم',
  'Week {n}, done': 'الأسبوع {n}، انتهى',
  'done.': 'انتهى.',
  'sessions': 'حصص',
  'moves a week': 'حركة في الأسبوع',
  'Share the card': 'شارك البطاقة',
  '{d} of 3 sessions. 140 g of protein a day.': '{d} من 3 حصص. 140 g بروتين يومياً.',

  /* The meal bank and the meal card */
  'The meal bank': 'بنك الوجبات',
  'Every meal is entered once and kept. Building a day is picking.': 'كل وجبة تُدخلها مرة وتبقى. بناء يومك مجرد اختيار.',
  'Rashed’s meal bank': 'بنك وجبات راشد',
  'protein today, of {n}': 'بروتين اليوم، من {n}',
  'New meal': 'وجبة جديدة',
  'Entered once, kept for good': 'تُدخلها مرة، وتبقى للأبد',
  '{n} meals': '{n} وجبة',
  'Scan': 'امسح باركود',
  'Take': 'خذ',
  'Skip': 'لا تأخذ',
  'Starring': 'البطولة',
  'Scenes': 'المشاهد',
  'for the {x}': 'في {x}',
  'marinade': 'التتبيلة',
  'sauce': 'الصلصة',
  'No photo yet. Shoot it the first time you cook it.': 'لا صورة بعد. صوّرها أول مرة تطبخها.',
  'Stand-in until you shoot yours.': 'صورة بديلة حتى تصوّر طبقك.',
  'Photo saved.': 'حُفظت الصورة.',
  'That photo could not be read. Try another.': 'تعذّرت قراءة الصورة. جرّب صورة أخرى.',
  'Export': 'تصدير',
  'Photo': 'صورة',
  'Eaten': 'أكلتها',
  'Mark as eaten': 'علّمها كمأكولة',
  'Add to today': 'أضف إلى اليوم',
  'Added to today': 'أُضيفت إلى اليوم',
  'Carbs and fat are estimates from the listed grams.': 'الكربوهيدرات والدهون تقديرات من الغرامات المذكورة.',
  'No steps yet.': 'لا خطوات بعد.',
  'Sunday prep': 'تحضير الأحد',
  'Edit': 'تعديل',
  'Delete': 'حذف',
  'Remove from the bank': 'أزلها من البنك',
  'Restore the original': 'استرجع الأصل',
  'Original restored.': 'تم استرجاع الأصل.',
  'Swap for another {c}': 'بدّل إلى {c} آخر',
  '{a} is now on for {s}.': '{s} الآن: {a}.',
  '{n} removed.': 'تمت إزالة {n}.',
  'Undo': 'تراجع',
  'Pick a meal': 'اختر وجبة',
  '{n} added to today.': 'تمت إضافة {n} إلى اليوم.',

  /* Adding a meal */
  'Edit meal': 'تعديل الوجبة',
  'Cancel': 'إلغاء',
  'Name the meal': 'سمِّ الوجبة',
  'Meal name': 'اسم الوجبة',
  'Amount': 'الكمية',
  'Unit': 'الوحدة',
  'count': 'عدد',
  'Ingredient': 'المكوّن',
  'Remove ingredient': 'أزل المكوّن',
  'First step': 'الخطوة الأولى',
  'Next step': 'الخطوة التالية',
  'Step {n}': 'الخطوة {n}',
  'Remove step {n}': 'أزل الخطوة {n}',
  'Save changes': 'احفظ التعديلات',
  'Save to the bank': 'احفظ في البنك',
  'a name': 'اسم',
  'Add {x} to save it.': 'أضف {x} للحفظ.',
  'Saved.': 'تم الحفظ.',
  '{n} is in the bank for good.': '{n} في البنك للأبد.',
  'New meal. Entered once, kept for good.': 'وجبة جديدة. تُدخلها مرة، وتبقى للأبد.',
  'The numbers': 'الأرقام',
  'Add an ingredient': 'أضف مكوّناً',
  'Add a step': 'أضف خطوة',

  /* Barcode scan */
  'Scan a packet': 'امسح عبوة',
  'Starting the camera…': 'جارٍ تشغيل الكاميرا…',
  'Or type the barcode': 'أو اكتب الباركود',
  'Barcode number': 'رقم الباركود',
  'Look up': 'ابحث',
  'A barcode has 8 to 14 digits.': 'الباركود من 8 إلى 14 رقماً.',
  'Looking up {c}…': 'جارٍ البحث عن {c}…',
  'Open Food Facts has no full numbers for {c}. Add it by hand instead.': 'لا توجد في Open Food Facts أرقام كاملة للمنتج {c}. أضفه يدوياً بدلاً من ذلك.',
  'Add it by hand': 'أضفه يدوياً',
  'No connection. Open Food Facts needs the internet; try again, or add it by hand.': 'لا يوجد اتصال. يحتاج Open Food Facts إلى الإنترنت؛ حاول مجدداً، أو أضفه يدوياً.',
  'Grams eaten': 'الغرامات التي أكلتها',
  'grams eaten': 'غرام أكلتها',
  'Unnamed product': 'منتج بلا اسم',
  'Make it a meal': 'اجعلها وجبة',
  'Packet': 'عبوة',
  'Numbers from Open Food Facts, per 100 g, scaled to what you ate.': 'الأرقام من Open Food Facts لكل 100 g، محسوبة على ما أكلته.',
  'Hold the barcode inside the frame.': 'ضع الباركود داخل الإطار.',
  'The camera is not available. Type the barcode instead.': 'الكاميرا غير متاحة. اكتب الباركود بدلاً من ذلك.',

  /* Meal export image */
  'The image could not be made.': 'تعذّر إنشاء الصورة.',
  'Saved to your downloads.': 'حُفظت في التنزيلات.',
  'Export {n} as an image': 'صدّر {n} كصورة',
  'Share': 'مشاركة',
  'Setting the card…': 'جارٍ تجهيز البطاقة…',
  '{n}: {p} g protein, {k} kcal, with ingredients and steps': '{n}: {p} g بروتين، {k} kcal، مع المكوّنات والخطوات',

  /* The week's shop */
  'The week’s shop': 'مشتريات الأسبوع',
  'Pick the week’s meals. One list in grams, by aisle, and the Sunday prep.': 'اختر وجبات الأسبوع. قائمة واحدة بالغرامات حسب القسم، مع تحضير الأحد.',
  'One fewer {n}': 'واحدة أقل من {n}',
  'One more {n}': 'واحدة إضافية من {n}',
  'Nothing picked yet. Add meals above, or start from the template week.': 'لم تختر شيئاً بعد. أضف وجبات من الأعلى، أو ابدأ من الأسبوع النموذجي.',
  'The list': 'القائمة',
  '{n} meals: {p} g of protein, {k} kcal across the week.': '{n} وجبة: {p} g بروتين و{k} kcal على مدار الأسبوع.',
  'to taste': 'حسب الرغبة',
  '({n} × {m})': '({n} × {m})',
  'Clear': 'تفريغ',
  'Share the list': 'شارك القائمة',
  'How many times will you eat each meal this week?': 'كم مرة ستأكل كل وجبة هذا الأسبوع؟',
  'Use the template week': 'استخدم الأسبوع النموذجي',
  'The template week is in. Adjust it to how you will really eat.': 'تمت إضافة الأسبوع النموذجي. عدّله حسب ما ستأكله فعلاً.',
  'The list is copied.': 'تم نسخ القائمة.',
  'Sharing is not available here.': 'المشاركة غير متاحة هنا.',

  /* Aisles */
  'Fruit and veg': 'الخضار والفواكه',
  'Meat and fish': 'اللحوم والأسماك',
  'Dairy, eggs and chilled': 'الألبان والبيض والمبرّدات',
  'Bakery': 'المخبوزات',
  'Pantry': 'المواد الغذائية',
  'Spices': 'التوابل',
  'Frozen': 'المجمّدات',
  'Supplements': 'المكمّلات',

  /* Print */
  'All sets 3 × 8–15 with two reps in reserve. 90 s rest on compounds, 60 s on isolation.': 'كل المجموعات 3 × 8–15 مع تكرارين احتياط. راحة 90 s في الحركات المركّبة، و60 s في حركات العزل.',
  'Exercise': 'التمرين',
  'Sets': 'المجموعات',
  'Cues': 'الإرشادات',
  'Skip: BCAAs, glutamine, fat burners, testosterone boosters.': 'لا تأخذ: BCAAs، الجلوتامين، حارقات الدهون، معززات التستوستيرون.',
  'Weigh-ins': 'قياسات الوزن',
  'No weigh-ins yet.': 'لا قياسات وزن بعد.',
  'Protein {p} of 140 g. {k} kcal left of 2,200.': 'البروتين {p} من 140 g. متبقٍّ {k} kcal من 2,200.',

  /* Progress: weight */
  'Weekly average': 'المعدّل الأسبوعي',
  'Target {a}–{b} kg': 'الهدف {a}–{b} kg',
  'on last week': 'عن الأسبوع الماضي',
  'Two weeks of weigh-ins give the first change.': 'أسبوعان من القياسات يعطيانك أول تغيّر.',
  'The start weight. Log the first weigh-in to start the line.': 'وزن البداية. سجّل أول قياس ليبدأ الخط.',
  'Into the band around {d}': 'داخل النطاق نحو {d}',
  'at 0.45 kg a week': 'بمعدل 0.45 kg في الأسبوع',
  'In the band.': 'داخل النطاق.',
  'Less 0.1 kg': 'أقل 0.1 kg',
  'More 0.1 kg': 'أكثر 0.1 kg',
  'This morning, logged': 'هذا الصباح، مسجّل',
  'This morning': 'هذا الصباح',
  'Update today': 'حدّث وزن اليوم',
  'Log the weigh-in': 'سجّل الوزن',
  '{v} kg logged for today.': 'سُجّل {v} kg لليوم.',
  'Week one: creatine.': 'الأسبوع الأول: الكرياتين.',
  'It adds 1–1.5 kg of water inside the muscle. The line will rise before it falls; that is not fat.': 'يضيف 1–1.5 kg من الماء داخل العضلة. سيرتفع الخط قبل أن ينزل؛ وهذا ليس دهوناً.',
  'Weight trend against the 66 to 69 kg target band': 'اتجاه الوزن مقابل نطاق الهدف 66 إلى 69 kg',
  'creatine water': 'ماء الكرياتين',
  'The plan: 0.45 kg a week from 72 kg': 'الخطة: 0.45 kg في الأسبوع بدءاً من 72 kg',

  /* Progress: photos */
  'Photos': 'الصور',
  'Compare': 'قارن',
  'Take photo': 'التقط صورة',
  'Next photo': 'الصورة التالية',
  'First photo': 'الصورة الأولى',
  'Same spot, same light': 'نفس المكان، نفس الإضاءة',
  'Photo from {d}': 'صورة {d}',
  'Progress photo': 'صورة التقدّم',
  'Flip': 'تبديل',
  '10 s timer': 'مؤقت 10 s',
  'Timer on': 'المؤقت يعمل',
  'From photos': 'من الصور',
  'Take the photo': 'التقط الصورة',
  'Line yourself up with the last photo.': 'طابق وقفتك مع آخر صورة.',
  'Same spot, same light, same time of day.': 'نفس المكان، نفس الإضاءة، نفس الوقت من اليوم.',
  'The camera is not available. Pick a photo instead.': 'الكاميرا غير متاحة. اختر صورة بدلاً منها.',
  'Photo saved. Next one in two weeks.': 'حُفظت الصورة. التالية بعد أسبوعين.',
  'Before and after': 'قبل وبعد',
  'One photo so far. The comparison starts with the second, two weeks on.': 'صورة واحدة حتى الآن. تبدأ المقارنة مع الثانية، بعد أسبوعين.',
  'No photos yet. The first one is the before.': 'لا صور بعد. الأولى هي صورة «قبل».',
  'Before': 'قبل',
  'After': 'بعد',
  'Delete the after photo': 'احذف صورة «بعد»',
  'Photo deleted.': 'حُذفت الصورة.',

  /* Progress: the plan */
  'The plan': 'الخطة',
  'Start, 3 Nov': 'البداية، 3 نوفمبر',
  'Target': 'الهدف',
  'Calibrate, then stop': 'اضبط، ثم توقّف',
  'Measuring it': 'القياس',
  'Reality check': 'نظرة واقعية',
  'The Cut': 'The Cut',
  'Version {v}. Review the plan at week 4.': 'الإصدار {v}. راجع الخطة في الأسبوع 4.',

  /* Settings and backup */
  'Language': 'اللغة',
  'Sound': 'الصوت',
  'A click on each set, a pock when rest ends': 'نقرة مع كل مجموعة، وصوت كرة عند انتهاء الراحة',
  'Tennis starts': 'موعد التنس',
  'Tennis moved to {t}. The pre-tennis meal follows it.': 'نُقل التنس إلى {t}. وجبة ما قبل التنس تتبعه.',
  'Pre-tennis meal is 90 minutes before': 'وجبة ما قبل التنس قبله بـ 90 دقيقة',
  'Programme start': 'بداية البرنامج',
  'Sets the week number': 'يحدد رقم الأسبوع',
  'Start date saved.': 'حُفظ تاريخ البداية.',
  'My gym has': 'متوفّر في الجيم',
  'Swaps that need kit your gym lacks are marked.': 'البدائل التي تحتاج معدّات غير موجودة في الجيم عليها علامة.',
  'Backup': 'النسخ الاحتياطي',

  /* Claude: pairing, and food that arrives from Claude */
  'Claude': 'Claude',
  'Tell Claude what you ate, by voice or text, and it lands in your day here. Pair this phone once.': 'أخبر Claude بما أكلت، بالصوت أو بالكتابة، فيُضاف إلى يومك هنا. اربط هذا الهاتف مرة واحدة.',
  'Pair with Claude': 'اربط مع Claude',
  'Say to Claude': 'قل لـ Claude',
  'Pair The Cut, code': 'اربط The Cut، الرمز',
  'Pair The Cut, code {c}': 'اربط The Cut، الرمز {c}',
  'Pairing code': 'رمز الربط',
  'Waiting for Claude. The code works for fifteen minutes.': 'بانتظار Claude. يعمل الرمز لمدة خمس عشرة دقيقة.',
  'Copy': 'نسخ',
  'Copied. Paste it to Claude.': 'نُسخ. الصقه في محادثة Claude.',
  'Paired with Claude': 'مرتبط مع Claude',
  'Up to date, {when}': 'محدّث، {when}',
  'Waiting for the first update': 'بانتظار أول تحديث',
  'Unpair': 'فك الربط',
  'Unpaired. Claude can no longer add to your day.': 'فُكّ الربط. لم يعد بإمكان Claude الإضافة إلى يومك.',
  'This phone was unpaired. Pair it again to keep adding through Claude.': 'فُكّ ربط هذا الهاتف. اربطه مجدداً لتواصل الإضافة عبر Claude.',
  'Paired. Tell Claude what you eat and it lands here.': 'تم الربط. أخبر Claude بما تأكل فيظهر هنا.',
  'The code ran out. Pair again when you are ready.': 'انتهت صلاحية الرمز. اربط مجدداً عندما تكون جاهزاً.',
  'No signal. Pair when you are online.': 'لا توجد إشارة. اربط عندما تكون متصلاً.',
  'Could not reach the server. Try again in a minute.': 'تعذّر الوصول إلى الخادم. حاول بعد دقيقة.',
  'From Claude: {m}': 'من Claude: {m}',
  ' and ': ' و',
  'and {n} more': 'و{n} أخرى',
  'Told to Claude': 'عبر Claude',
  'just now': 'الآن',
  '{n} min ago': 'قبل {n} د',
  '{n} h ago': 'قبل {n} س',
  'over a day ago': 'قبل أكثر من يوم',
  'Everything the app remembers lives on this phone only: added meals, weigh-ins, last lifts and photos. Export a backup to move it to another device or keep it safe.': 'كل ما يحفظه التطبيق موجود على هذا الهاتف فقط: الوجبات المضافة، وقياسات الوزن، وآخر الأوزان، والصور. صدّر نسخة احتياطية لنقلها إلى جهاز آخر أو للحفاظ عليها.',
  'Import': 'استيراد',
  'Restored: {m} meals, {w} weigh-ins, {p} photos.': 'تمت الاستعادة: {m} وجبة، {w} قياس وزن، {p} صورة.',
  'That file is not a backup from this app.': 'هذا الملف ليس نسخة احتياطية من هذا التطبيق.',
  'Backup saved to your downloads.': 'حُفظت النسخة الاحتياطية في التنزيلات.',

  /* Mobility (M1, M2) */
  'Mobility {s}, live': 'مرونة {s}، مباشر',
  'Right': 'يمين',
  'Left': 'يسار',
  'Right side': 'الجهة اليمنى',
  'Left side': 'الجهة اليسرى',
  'Hold {n} of {of}': 'الثبات {n} من {of}',
  'seconds': 'ثانية',
  'Tap a mark to start the hold': 'اضغط علامة لتبدأ الثبات',
  'Slow reps': 'تكرارات بطيئة',
  'How to': 'الطريقة',
  'Next: round {n}': 'التالي: الجولة {n}',
  'Switch sides': 'بدّل الجهة',
  'Reset': 'استعد',
  'Set up': 'تجهّز',
  'Hold': 'اثبت',
  'End hold': 'أنهِ الثبات',
  'Fifteen minutes that pay you back on court.': 'خمس عشرة دقيقة تردّ لك تعبها في الملعب.',
  'Mobility': 'المرونة',
  'Floor work at home on the days without the gym. No weights and no rest between moves. Stay at a stretch, never pain.': 'تمارين على الأرض في البيت في الأيام التي لا جيم فيها. بلا أوزان وبلا راحة بين التمارين. توقّف عند الإحساس بالشدّ، لا الألم.',
  'Mobility {s}': 'مرونة {s}',
  'Dose': 'المقدار',
  'Saturday. Rest, and fifteen easy minutes of mobility.': 'السبت. راحة، وخمس عشرة دقيقة مرونة خفيفة.',
  'Mobility {s}, {name}, about {n} minutes. Start': 'مرونة {s}، {name}، حوالي {n} دقيقة. ابدأ',
  'Mobility, about {n} min. Any time before tennis.': 'مرونة، حوالي {n} دقيقة. في أي وقت قبل التنس.',
  'Mobility, about {n} min. Any time today.': 'مرونة، حوالي {n} دقيقة. في أي وقت اليوم.',
  'About {n} min': 'حوالي {n} دقيقة',
  'Start {s}': 'ابدأ {s}',
  'What it loosens': 'ما تُحرّره',
  'Three gym sessions, five of tennis and four short mobility sessions on the days between. Friday is the only day nothing follows, so it is the one to empty the tank on.': 'ثلاث حصص جيم وخمس تنس وأربع حصص مرونة قصيرة في الأيام بينها. الجمعة هو اليوم الوحيد الذي لا يأتي بعده شيء، فأفرغ فيه كل ما في الخزان.',

  /* Ingredient photos and the kitchen export */
  'What it is and where to buy it': 'ما هو ومن أين تشتريه',
  'No picture yet for this one.': 'لا توجد صورة لهذا بعد.',
  'On UAE shelves': 'في متاجر الإمارات',
  'In the picture': 'في الصورة',
  'Find it at Carrefour': 'ابحث عنه في كارفور',
  'Photo: {a}, {l}.': 'الصورة: {a}، {l}.',
  'Send to the kitchen': 'أرسلها إلى المطبخ',
  'Grams and every step, in Bahasa Indonesia': 'بالغرامات وكل الخطوات، بالإندونيسية',
  'The recipe is copied. Paste it into WhatsApp.': 'نُسخت الوصفة. الصقها في واتساب.',
  'Send {n} to the kitchen': 'أرسل {n} إلى المطبخ',
  'Language of the recipe': 'لغة الوصفة',
  'English, to check': 'الإنجليزية، للمراجعة',
  'Share the picture': 'شارك الصورة',
  'As text': 'كنص',
  'Meals you add yourself go out with your own English steps.': 'الوجبات التي تضيفها بنفسك تُرسَل بخطواتك بالإنجليزية.',
  'For the kitchen': 'للمطبخ',
  'Every ingredient in grams with its photo, and every step, ready to send to whoever is cooking.': 'كل مكوّن بالغرامات مع صورته، وكل خطوة، جاهزة لترسلها لمن يطبخ.',
  'Which recipe': 'أي وصفة',
  'This meal': 'هذه الوجبة',
  'Batch for the week': 'طبخة الأسبوع',
  'Share pictures': 'شارك الصور',
  '{n}, page {i} of {of}': '{n}، صفحة {i} من {of}',
  /* Programme 2 */
  '5': '5',
  '15': '15',
  'Fast and crisp, full rest': 'سريع وحاد، وراحة كاملة',
  'Stop 3–4 reps short': 'توقّف قبل الفشل بـ 3–4 تكرارات',
  'Light week: easy weights': 'أسبوع خفيف: أوزان سهلة',
  'Stop 1–2 reps short': 'توقّف قبل الفشل بـ 1–2 تكرار',
  'Stop 2–3 reps short': 'توقّف قبل الفشل بـ 2–3 تكرارات',
  'Back routine, live': 'روتين الظهر، مباشر',
  'Before the first set': 'قبل المجموعة الأولى',
  'Warm-up': 'الإحماء',
  'Easy, then build': 'بسهولة، ثم تدرّج',
  'First move': 'أول تمرين',
  'round': 'جولة',
  'Every set reached {r} last time. Try {w}.': 'وصلت كل مجموعة إلى {r} في المرة الماضية. جرّب {w}.',
  'Every set reached {r}': 'وصلت كل مجموعة إلى {r}',
  'Next time: {w}.': 'في المرة القادمة: {w}.',
  'paired with {b}': 'مقرون بـ {b}',
  'Power block': 'كتلة القوة الانفجارية',
  'Back routine': 'روتين الظهر',
  'Tap a round: the timer calls press and release': 'اضغط على جولة: المؤقّت ينادي اضغط وأرخِ',
  'Rest 45–60 s, then {b}': 'راحة 45–60 s، ثم {b}',
  'Rest {n} s, then {b}': 'راحة {n} s، ثم {b}',
  'Rest {n} min': 'راحة {n} دقيقة',
  'Then the back routine': 'ثم روتين الظهر',
  'Then {b}': 'ثم {b}',
  'Next: the back routine': 'التالي: روتين الظهر',
  'Rep {n} of {of}': 'التكرار {n} من {of}',
  'Press': 'اضغط',
  'Release': 'أرخِ',
  'End round': 'أنهِ الجولة',
  'Break': 'استراحة',
  '{b} next: {n}, set {s}': '{b} التالي: {n}، المجموعة {s}',
  'End of the back routine': 'نهاية روتين الظهر',
  'Twelve easy minutes. The same again tomorrow.': 'اثنتا عشرة دقيقة سهلة. والشيء نفسه غدًا.',
  'Time on the floor that pays you back on court.': 'وقت على الأرض تردّه لك الملاعب.',
  'Week {n} of 10': 'الأسبوع {n} من 10',
  'Moves with the same letter are a pair: one set of each in turn, 45–60 s rest between. Then the back routine.': 'التمارين التي تحمل الحرف نفسه زوج: مجموعة من كل واحد بالتناوب، وراحة 45–60 s بينهما. ثم روتين الظهر.',
  'Floor work at home on the days without the gym. No weights and no rest between moves. Stay at a stretch, never pain. The back routine closes each one.': 'تمارين على الأرض في البيت في أيام بلا نادٍ. بلا أوزان وبلا راحة بين التمارين. ابقَ عند الشدّ، لا الألم أبدًا. ويختم روتين الظهر كل حصة.',
  'Every day, last': 'كل يوم، في الختام',
  'The ten weeks': 'الأسابيع العشرة',
  'Weeks {a}–{b}': 'الأسابيع {a}–{b}',
  'The rules': 'القواعد',
  'Extra core': 'تمارين جذع إضافية',
  'Dead bug, Pallof press and side plank, just before the back routine. Turn on once the doctor clears them.': 'الحشرة الميتة وضغطة بالوف واللوح الجانبي، قبل روتين الظهر مباشرة. فعّلها بعد أن يسمح بها الطبيب.',
  'Extra core is on: one move before the back routine in each gym session.': 'تمارين الجذع الإضافية مفعّلة: تمرين واحد قبل روتين الظهر في كل حصة نادٍ.',
  'Extra core is off.': 'تمارين الجذع الإضافية متوقفة.',
  'Saturday. Rest, and {n} easy minutes of the back routine.': 'السبت. راحة، و{n} دقيقة سهلة من روتين الظهر.',
  'The doctor today': 'موعد الطبيب اليوم',
  'Once cleared, turn on Extra core in Settings.': 'بعد السماح، فعّل تمارين الجذع الإضافية من الإعدادات.',
  '{name}, about {n} minutes. Start': '{name}، نحو {n} دقيقة. ابدأ',
  'The back routine, about {n} min. Easy, any time today.': 'روتين الظهر، نحو {n} دقيقة. بسهولة، في أي وقت اليوم.',
  'Mobility and the back routine, about {n} min. Any time before tennis.': 'المرونة وروتين الظهر، نحو {n} دقيقة. في أي وقت قبل التنس.',
  'Mobility and the back routine, about {n} min. Any time today.': 'المرونة وروتين الظهر، نحو {n} دقيقة. في أي وقت اليوم.',
  '{n} rounds of': '{n} جولات من',
  '{n} rounds, press and release': '{n} جولات، اضغط وأرخِ',
  'Press and release': 'اضغط وأرخِ',
  'Rest 45–60 s': 'راحة 45–60 s',
  'The ten weeks are done': 'انتهت الأسابيع العشرة',
  'Normal': 'عادي',
  'Heavy': 'ثقيل',
  'Light': 'خفيف',
  'Tennis this week': 'التنس هذا الأسبوع',
  'Heavy week: one set fewer on the legs, no jumps.': 'أسبوع ثقيل: مجموعة أقل لتمارين الأرجل، وبلا قفز.',
  'Light week: one more set on the leg press, split squat and Romanian deadlift.': 'أسبوع خفيف: مجموعة إضافية لدفع الأرجل والسكوات المنقسم والرفعة الرومانية.',
  'A normal tennis week.': 'أسبوع تنس عادي.',
  'Five evenings of tennis. Pick Heavy for five or more with singles, Light for three or fewer.': 'خمس أمسيات تنس. اختر «ثقيل» لخمس أو أكثر مع مباريات فردية، و«خفيف» لثلاث أو أقل.',
  'Power block and Romanian deadlift are out this week. Tell the doctor.': 'كتلة القوة الانفجارية والرفعة الرومانية خارج هذا الأسبوع. أخبر الطبيب.',
  'Back to the full sessions.': 'العودة إلى الحصص كاملة.',
  'My back flared': 'ظهري متعب',
  '4 out of 10 or more, or worse the next morning. Drops the power block and the Romanian deadlift for the week.': '4 من 10 أو أكثر، أو أسوأ في الصباح التالي. يُسقط كتلة القوة الانفجارية والرفعة الرومانية لهذا الأسبوع.',
  'This week': 'هذا الأسبوع',
  'Ready for {w}': 'جاهز لـ {w}',
  'Before every gym session': 'قبل كل حصة نادٍ',
  'Programme done': 'انتهى البرنامج',
  '{n} moves, then the back routine': '{n} تمارين، ثم روتين الظهر',
  'Three gym sessions at 06:00, five evenings of tennis, mobility on the three days between, and the back routine to close every day, Saturday included.': 'ثلاث حصص نادٍ عند 06:00، وخمس أمسيات تنس، ومرونة في الأيام الثلاثة بينها، وروتين الظهر يختم كل يوم، والسبت معها.',
  'Every day': 'كل يوم',
  'Start the back routine': 'ابدأ روتين الظهر',
  'Every set': 'كل مجموعة',
  'If the back hurts': 'إذا آلمك الظهر',
  'Heavy and light tennis weeks': 'أسابيع التنس الثقيلة والخفيفة',
  'Not for now': 'ليس الآن',
  'For the doctor, {d}': 'للطبيب، {d}',
  'Programme 1': 'البرنامج 1',
  'The sessions you trained from 3 November, kept as they were. Your last weights carry over wherever a move is still in the programme.': 'الحصص التي تدرّبت عليها منذ 3 نوفمبر، محفوظة كما كانت. آخر أوزانك تنتقل حيثما بقي التمرين في البرنامج.',
  'Pair {a} and {b}': 'الزوج {a} و{b}',
  'Every set reached {r} last time. Ready for {w}.': 'وصلت كل مجموعة إلى {r} في المرة الماضية. جاهز لـ {w}.',
  'Into a wall, power from the hips': 'نحو الجدار، والقوة من الوركين',
  'Slight forward lean': 'ميل خفيف إلى الأمام',
  'Bench at 30–45°': 'المقعد على 30–45°',
  'Neutral grip, lean back 10° at most': 'قبضة محايدة، ميل للخلف 10° على الأكثر',
  'Towel under the elbow': 'منشفة تحت المرفق',
  'arm': 'ذراع',
  'Tall posture': 'قامة مستقيمة',
  'Back pressed to the floor': 'الظهر ملتصق بالأرض',
  'Half-kneeling, into a wall': 'على ركبة واحدة، نحو الجدار',
  'Hold each landing 2 s': 'اثبت في كل هبوط 2 s',
  'Back-knee glute squeezed, ribs down': 'شدّ أرداف الركبة الخلفية، والأضلاع إلى الأسفل',
  'Split stance, no twisting': 'وقفة منقسمة، بلا التواء',
  'Bench at 30°': 'المقعد على 30°',
  'Rope, elbows high': 'بالحبل، والمرفقان عاليان',
  'Seated or lying': 'جالسًا أو مستلقيًا',
  '3 s down, then 15 rotations each way': 'نزول في 3 s، ثم 15 دورانًا في كل اتجاه',
  'Hold 2 s at arm’s length': 'اثبت 2 s والذراعان ممدودتان',
  'Land on one leg, hold 2 s': 'اهبط على رجل واحدة، واثبت 2 s',
  'Feet mid-platform, lower back on the pad': 'القدمان في منتصف المنصة، وأسفل الظهر على المسند',
  'Squeeze the glutes to finish, no lean-back': 'شدّ الأرداف في النهاية، بلا ميل للخلف',
  'Neutral grip, assisted if needed': 'قبضة محايدة، بمساعدة عند الحاجة',
  'Stop at neutral hips': 'توقّف عند استقامة الوركين',
  'Plank posture, glutes squeezed': 'وضعية اللوح، والأرداف مشدودة',
  'Top knee on the bench': 'الركبة العليا على المقعد',
  'Light dumbbells': 'دمبلز خفيفة',
  'Hold a support': 'أمسك بمسند',
  'The stretch comes from the tuck, not leaning forward': 'الشدّ يأتي من ثني الحوض، لا من الميل للأمام',
  'Hips back towards the heels': 'الوركان للخلف نحو الكعبين',
  'Hitting arm first': 'ذراع الضرب أولًا',
  'Back and ribs flat on the wall': 'الظهر والأضلاع مستوية على الجدار',
  'Glute squeezed, no leaning back': 'الأرداف مشدودة، بلا ميل للخلف',
  'Hands behind for support': 'اليدان خلفك للإسناد',
  'Lower back flat on the floor': 'أسفل الظهر مستوٍ على الأرض',
  'Staggered stance, ribs down': 'وقفة متدرّجة، والأضلاع إلى الأسفل',
  'each': 'لكل واحدة',
  'Flexors': 'القابضة',
  'Extensors': 'الباسطة',
  'Knees together, short breaks': 'الركبتان معًا، واستراحات قصيرة',
  'A longer break between the two rounds': 'استراحة أطول بين الجولتين',
  'Towel or strap': 'منشفة أو حزام',
  'Bike or incline walk': 'دراجة أو مشي على منحدر',
  '3 min': '3 دقائق',
  'Lunge with a twist': 'طعنة مع التفاف',
  '4 per side': '4 لكل جهة',
  'Band side walk': 'مشي جانبي بالمطاط',
  '10 per side': '10 لكل جهة',
  'Leg swings': 'أرجحة الرجل',
  'Band pull-apart': 'فتح المطاط',
  'Band external rotation': 'تدوير خارجي بالمطاط',
  '10 per arm': '10 لكل ذراع',
  'Split-step and 2 side shuffles': 'خطوة الاستعداد ثم 2 خطوة جانبية',
  'Light sets of the first lift': 'مجموعات خفيفة من أول رفعة',
  '1–2': '1–2',
  'Medicine ball': 'كرة طبية',
  'Landmine': 'لاندماين',
  'Hack squat machine': 'جهاز هاك سكوات',
  'Seated row machine': 'جهاز التجديف جالسًا',
  'Incline chest press machine': 'جهاز ضغط الصدر المائل',
  'Adductor machine': 'جهاز ضمّ الفخذين',
  'Seated calf raise machine': 'جهاز رفع السمانة جالسًا',
  'Dowel or broom handle': 'عصا أو مقبض مكنسة',
  'Power': 'القوة الانفجارية',
  'Shoulder': 'الكتف',
  'Legs': 'الرجلان',

  /* Watch how: each move on film (ADD-EXERCISE-VIDEOS.md, 9 Dec 2026) */
  'Watch how': 'شاهد الطريقة',
  "Follow the app's cues if the video differs: ribs down, no arching.": 'اتبع إرشادات التطبيق إن اختلف الفيديو: الأضلاع إلى الأسفل، ودون تقوّس.',
  'Watch how: {n}, {by}': 'شاهد الطريقة: {n}، {by}',
  'Find a video': 'ابحث عن فيديو',
  'Find a video: {n}': 'ابحث عن فيديو: {n}',
  'YouTube search': 'بحث في يوتيوب',
  'Needs internet': 'يحتاج إلى الإنترنت',
  '{n} videos': 'عدد المقاطع: {n}',
  'Wrist extension': 'مدّ الرسغ',
  'Wrist rotations': 'تدوير الرسغ',
  'The video shows the knee hug only. Follow the cues for the leg extension.': 'يعرض الفيديو ضمّ الركبة فقط. اتبع الإرشادات في مدّ الرجل.'
};

export const AR_DATA = {
  meals: {
    'greek-yogurt-power-bowl': {
      name: 'صحن الزبادي اليوناني',
      ing: ['زبادي يوناني', 'شوفان', 'توت', 'عسل', 'لوز شرائح'],
      steps: [
        'ضع الزبادي في وعاء.',
        'أضف الشوفان وحرّك.',
        'زيّنه بالتوت والعسل واللوز الشرائح.'
      ],
      tip: 'بلا طبخ. أسرع 30 g بروتين في البيت.',
      batch: 'اختياري: انقع الشوفان في الزبادي طوال الليل إذا أردته أطرى.'
    },
    'eggs-labneh-toast': {
      name: 'توست بيض ولبنة',
      ing: ['بيض', 'لبنة', 'خبز ساوردو', 'أفوكادو', 'فلفل حار مجروش', 'زيت زيتون'],
      steps: [
        'حمّص خبز الساوردو.',
        'افرد اللبنة على التوست.',
        'اخفق البيض واطبخه طرياً.',
        'ضع البيض والأفوكادو فوق التوست.',
        'أنهِ بالفلفل الحار المجروش ورشّة سماق وزيت الزيتون.'
      ]
    },
    'chicken-sausage-shakshuka': {
      name: 'شكشوكة نقانق الدجاج',
      ing: ['بيض', 'نقانق دجاج', 'طماطم', 'بصل', 'فلفل رومي', 'زيت زيتون', 'كمّون', 'بابريكا'],
      steps: [
        'حمّر النقانق في زيت الزيتون.',
        'ليّن البصل والفلفل في نفس المقلاة.',
        'أضف الطماطم والكمّون والبابريكا، ثم اتركها على نار هادئة 10 دقائق.',
        'اكسر البيض فوقها، وغطِّ المقلاة واطبخ 5 دقائق.'
      ],
      tip: 'مقلاة واحدة.'
    },
    'protein-oats': {
      name: 'شوفان بالبروتين',
      ing: ['شوفان', 'حليب قليل الدسم', 'بودرة بروتين', 'زبدة فول سوداني', 'موز'],
      steps: [
        'اطبخ الشوفان في الحليب.',
        'ارفع القدر عن النار، ثم أضف بودرة البروتين وحرّك حتى لا تصير مطاطية.',
        'زيّنه بزبدة الفول السوداني والموز.'
      ],
      tip: 'يحتاج واي بدون نكهة أو بالفانيلا: البروتين الشفاف الشبيه بالعصير يخثّر الحليب. أعلى خيار في السعرات، فاستخدمه في أيام الجيم.'
    },
    'chicken-shawarma-bowl': {
      name: 'صحن شاورما دجاج',
      ing: ['فخذ دجاج', 'رز', 'سلطة', 'ثومية', 'زبادي', 'ثوم', 'ليمون', 'بهارات'],
      steps: [
        'اخلط الزبادي والثوم والليمون والبهارات.',
        'غطِّ الدجاج بالخليط واتركه يتتبّل طوال الليل.',
        'اشوِ الدجاج على نار قوية حتى يتحمّر.',
        'اطبخ الرز.',
        'قطّع الدجاج شرائح فوق الرز والسلطة.',
        'أنهِ بالثومية.'
      ],
      tip: 'حضّر 700 g دجاج يوم الأحد ويصير هذا غداءً في أربع دقائق طوال الأسبوع.',
      batch: 'تبّل واشوِ 700 g من أفخاذ الدجاج لصحون الشاورما طوال الأسبوع.'
    },
    'beef-kofta-plate': {
      name: 'صحن كفتة لحم',
      ing: ['لحم بقر مفروم قليل الدهن', 'خبز عربي', 'فتوش', 'حمص', 'بقدونس', 'بصل', '7 بهارات'],
      steps: [
        'ابشر البصل.',
        'اخلط اللحم المفروم مع البصل المبشور والبقدونس و7 بهارات.',
        'شكّلها على أسياخ.',
        'اشوِ الكفتة.',
        'قدّمها مع الخبز العربي والفتوش والحمص.'
      ],
      batch: 'جمّد الكفتة نيئة على حصص. تُشوى مباشرة وهي مجمّدة.'
    },
    'tuna-white-bean-salad': {
      name: 'سلطة تونة وفاصوليا بيضاء',
      ing: ['تونة بالماء', 'فاصوليا بيضاء', 'بصل أحمر', 'بقدونس', 'زيت زيتون', 'ليمون'],
      steps: [
        'صفِّ التونة والفاصوليا.',
        'قطّع البصل الأحمر شرائح وافرم البقدونس.',
        'اخلط الكل مع زيت الزيتون وعصرة ليمون.'
      ],
      tip: 'بلا طبخ أبداً، وأقل غداء في السعرات هنا. احتفظ بالعلب في المكتب للأيام التي لم تحضّر فيها شيئاً.'
    },
    'smoked-chicken-potato': {
      name: 'دجاج مدخّن وبطاطس',
      ing: ['فخذ دجاج', 'بطاطس', 'فاصوليا خضراء', 'زيت زيتون', 'تتبيلة بابريكا'],
      steps: [
        'أزل الجلد عن الدجاج.',
        'غطِّ الدجاج بتتبيلة البابريكا.',
        'دخّن الدجاج.',
        'قلّب البطاطس في زيت الزيتون واشوها بجانبه.',
        'اطبخ الفاصوليا الخضراء.'
      ],
      tip: 'المدخّنة عندك تثبت قيمتها هنا. إزالة الجلد تقلل الدهون دون أن تفقد نكهة التدخين.'
    },
    'grilled-salmon-freekeh': {
      name: 'سلمون مشوي + فريكة',
      ing: ['سلمون', 'فريكة', 'كوسا', 'فلفل رومي', 'ليمون', 'زيت زيتون'],
      steps: [
        'اطبخ الفريكة.',
        'اشوِ الكوسا والفلفل في الفرن مع زيت الزيتون.',
        'اطبخ السلمون على جهة الجلد في مقلاة ساخنة وجافة لمدة 4 دقائق.',
        'اقلبه واطبخه 1 دقيقة إضافية.',
        'قدّمه فوق الفريكة مع الخضار والليمون.'
      ],
      tip: 'الفريكة تعطي نكهة مدخّنة وأليافاً أكثر من الرز.'
    },
    'lightened-chicken-machboos': {
      name: 'مجبوس دجاج خفيف',
      ing: ['صدر دجاج', 'رز بسمتي', 'لومي', 'طماطم', 'بصل', 'بهارات', 'سمن'],
      steps: [
        'اطبخ الرز البسمتي.',
        'ليّن البصل في السمن.',
        'أضف الطماطم والبهارات واللومي.',
        'أضف صدر الدجاج واطبخه حتى ينضج تماماً.',
        'قدّمه فوق الرز.'
      ],
      tip: 'نفس الطبق، بدهون أقل وحصة رز محسوبة. صدر الدجاج بدل الدجاجة كاملة هو ما يقلل السعرات، لا حذف البهارات.'
    },
    'harra-prawns-bulgur': {
      name: 'ربيان حرّة + برغل',
      ing: ['ربيان', 'برغل', 'طماطم', 'ثوم', 'فلفل حار', 'كزبرة', 'زيت زيتون'],
      steps: [
        'اطبخ البرغل.',
        'اقلِ الثوم والفلفل الحار في زيت الزيتون.',
        'أضف الطماطم واطبخها حتى تتكثف.',
        'أضف الربيان واطبخه حتى ينضج بالكاد.',
        'أنهِ بالكزبرة وقدّمه فوق البرغل.'
      ],
      tip: 'أخف عشاء في القائمة. استخدمه في الأيام التي كان فيها الغداء ثقيلاً.'
    },
    'steak-sweet-potato': {
      name: 'ستيك وبطاطا حلوة',
      ing: ['ستيك سيرلوين', 'بطاطا حلوة', 'سلطة كبيرة', 'زيت زيتون'],
      steps: [
        'أزل طبقة الدهن عن السيرلوين.',
        'اطبخ البطاطا الحلوة.',
        'اطبخ الستيك على الطريقة التي تحبها.',
        'اترك الستيك يرتاح 5 دقائق.',
        'قدّمه مع البطاطا الحلوة والسلطة متبّلة بزيت الزيتون.'
      ],
      tip: 'إزالة طبقة الدهن هي حيث توفّر السعرات. ترك اللحم يرتاح أهم من طريقة طبخه.'
    },
    'cottage-cheese-dates': {
      name: 'جبنة كوتج + تمر',
      ing: ['جبنة كوتج', 'تمر', 'قرفة'],
      steps: [
        'ضع جبنة الكوتج في وعاء.',
        'انزع نوى التمر وأضفه.',
        'أنهِ برشّة قرفة.'
      ],
      tip: 'الخيار الافتراضي قبل التنس: بروتين بطيء مع كربوهيدرات سريعة، قبل أن تدخل الملعب بـ 90 دقيقة.'
    },
    'ice-blast-shake': {
      name: 'شيك بروتين مثلّج',
      ing: ['بروتين لحم بقري معزول NXT', 'ماء', 'ثلج'],
      steps: [
        'قِس 30 g من البروتين، حوالي ¾ سكوب.',
        'اخلطه مع الماء البارد.',
        'اسكبه فوق الثلج.'
      ],
      tip: 'بروتين شفاف بنكهة العصير: اخلطه بالماء، لا بالحليب أبداً، لأن حمض الستريك سيخثّره. الأفضل أن تأخذه مع وجبة لا بدلاً منها.'
    },
    'eggs-labneh': {
      name: 'بيض ولبنة',
      ing: ['بيض', 'لبنة', 'زعتر', 'زيت زيتون'],
      steps: [
        'اسلق البيض، أو خذ بيضتين من سلقة الأحد.',
        'قشّرهما وقدّمهما مع اللبنة.',
        'أنهِ بالزعتر ورشّة زيت زيتون.'
      ],
      tip: 'أرخص بروتين في الثلاجة.',
      batch: 'اسلق ست بيضات يوم الأحد. تبقى أسبوعاً في الثلاجة.'
    },
    'smoked-turkey-roll-ups': {
      name: 'لفائف ديك رومي مدخّن',
      ing: ['صدر ديك رومي مدخّن', 'جبنة كريمية خفيفة', 'خيار'],
      steps: [
        'قطّع الخيار أصابع.',
        'افرد الجبنة الكريمية على شرائح الديك الرومي.',
        'لُفّ كل شريحة حول إصبع خيار.'
      ],
      tip: 'أكل مكتب. يتحمّل البقاء في المكتب ويرفع عنك قرار الساعة 16:00 تماماً.'
    },
    'butter-chicken-rice': {
      name: 'دجاج بالزبدة عالي البروتين',
      ing: ['صدر دجاج', 'زبادي يوناني خالي الدسم', 'ثوم', 'زنجبيل', 'عصير ليمون', 'جرام ماسالا', 'بودرة فلفل كشميري', 'زبدة', 'بصل', 'معجون طماطم', 'كمون', 'جرام ماسالا', 'طماطم باساتا', 'ماء', 'عسل', 'كريمة طبخ خفيفة', 'كسوري ميثي', 'رز بسمتي', 'كزبرة'],
      steps: [
        'اخلط الدجاج مع الزبادي والثوم والزنجبيل وعصير الليمون والجرام ماسالا وبودرة الفلفل والملح. غطِّه واتركه يتتبّل في الثلاجة 30 دقيقة على الأقل، أو طوال الليل.',
        'اغسل الرز البسمتي حتى يصفو الماء، ثم اطبخه.',
        'سخّن مقلاة كبيرة غير لاصقة على نار قوية. حمّر الدجاج في طبقة واحدة بعد أن تنفض عنه التتبيلة الزائدة، 2 إلى 3 دقائق لكل جهة حتى يتفحّم في مواضع. لا يلزم أن ينضج تماماً. أخرجه.',
        'خفّف النار إلى متوسطة. ذوّب الزبدة في المقلاة نفسها واطبخ البصل حتى يلين ويذهّب، حوالي 7 دقائق.',
        'أضف معجون الطماطم والكمون والجرام ماسالا. حرّك 1 دقيقة حتى يغمق لونه.',
        'أضف الباساتا والماء والعسل وما تبقّى من التتبيلة في الوعاء. اتركه يغلي على نار هادئة 10 دقائق حتى يتكاثف قليلاً.',
        'أرجع الدجاج مع عصارته. اتركه على نار هادئة 6 إلى 8 دقائق حتى ينضج تماماً (74 °C في أسمك قطعة).',
        'أطفئ النار. أضف الكريمة وحرّك، ثم افرك الكسوري ميثي بين كفّيك فوق المقلاة وحرّكه فيها. تذوّق وعدّل الملح.',
        'قدّمه فوق الرز وعلى وجهه الكزبرة.'
      ],
      tip: 'اطبخ 2 حصص: كُل واحدة الآن وسخّن الأخرى للعشاء.',
      batch: 'اطبخ الكمية كاملة لأربع حصص بـ 700 g من صدر الدجاج. يبقى الكاري 4 أيام في الثلاجة. اطبخ الرز طازجاً، أو احفظ الرز المطبوخ 1 يوم في الثلاجة وسخّنه مرة واحدة فقط حتى يتصاعد منه البخار.'
    },
    'coffee-banana': {
      name: 'قهوة سوداء + 1 موزة',
      ing: ['موز', 'قهوة سوداء'],
      steps: ['اشرب القهوة وكُل الموزة قبل الجيم.'],
      tip: 'اختياري. التمرين صائماً مناسب أيضاً؛ فقط تناول البروتين خلال ساعة بعده.'
    }
  },

  exercises: {
    /* Session A: Squat & Push */
    'leg-press': {
      name: 'ضغط الأرجل',
      cues: ['القدمان بعرض الكتفين، في منتصف المنصة', 'أسفل الظهر يبقى على المسند طوال الحركة', 'توقّف قبل أن يلتفّ الحوض، وبلا تقوّس في الأعلى'],
      mistake: 'النزول بعمق زائد حتى ينفصل الحوض عن المسند ويتقوّس أسفل الظهر.',
      tennis: 'قوة الفخذ الأمامي والألوية لتحميل الرجلين في الإرسال والاندفاع بقوة في خطوتك الأولى.'
    },
    'goblet-squat': {
      name: 'غوبلت سكوات إلى صندوق',
      cues: ['دمبل واحد عند الصدر، والأضلاع إلى الأسفل', 'اجلس للخلف حتى تلمس الصندوق', 'قف مستقيمًا دون أن تتأرجح عن الصندوق'],
      mistake: 'ترك الكعبين يرتفعان والركبتين تنهاران للداخل عند الوصول للأسفل.',
      tennis: 'يدرّب سكوات عميقاً ومستقيماً تحت السيطرة، الوضعية التي تحتاجها لتبقى منخفضاً على الكرات الجانبية البعيدة.'
    },
    'back-squat': {
      name: 'سكوات خلفي بالبار',
      cues: ['البار على أعلى الظهر، والقبضة مشدودة', 'شدّ الجذع، ثم اثنِ الورك والركبتين معاً', 'قُم دون أن يرتفع الورك أولاً'],
      mistake: 'تقصير العمق كلما زاد الوزن، فتصبح آخر المجموعات ربع سكوات.',
      tennis: 'يبني قوة الرجل كاملة تحت بار حر، أساس دفع الرجلين في الإرسال والانطلاقة في الخطوة الأولى.'
    },
    'incline-db-press': {
      name: 'ضغط دمبل مائل',
      cues: ['البنش على 30°، ولوحا الكتف مشدودان للخلف', 'انزل حتى يصل الدمبل إلى مستوى الصدر', 'ادفع للأعلى وللداخل قليلاً'],
      mistake: 'فتح المرفقين إلى 90°، فيتحمّل مقدمة الكتف الحمل بدل الصدر.',
      tennis: 'يقوّي الصدر ومقدمة الكتف اللذين يساعدان على تسريع الذراع في الإرسال والضربة الأمامية.'
    },
    'incline-smith-press': {
      name: 'ضغط مائل على جهاز سميث',
      cues: ['البنش على 30°، والبار فوق أعلى الصدر', 'القبضة أعرض قليلاً من الكتفين', 'المس أعلى الصدر، وادفع للأعلى مباشرة'],
      mistake: 'وضع البنش بحيث ينزل البار على الرقبة أو منتصف الصدر بدل أعلاه.',
      tennis: 'يقوّي الصدر الذي يساعد على تسريع ذراعك في الإرسال، بمسار ثابت يريح العضلات المثبّتة المتعبة.'
    },
    'machine-chest-press': {
      name: 'ضغط الصدر على الجهاز',
      cues: ['المقابض بمستوى منتصف الصدر', 'لوحا الكتف ملتصقان بالمسند', 'ادفع للأمام دون قفل المرفقين'],
      mistake: 'خفض المقعد كثيراً فتصبح المقابض عند الكتفين ويتولى الكتف الأمامي العمل.',
      tennis: 'يدرّب الصدر الذي يسرّع ذراعك في الإرسال، بلا متطلبات توازن تُتعب الكتف قبل التنس.'
    },
    'feet-elevated-push-up': {
      name: 'ضغط بقدمين مرفوعتين',
      cues: ['القدمان على البنش، واليدان تحت الكتفين', 'الجسم خط واحد مستقيم', 'أنزل الصدر حتى فوق الأرض بقليل'],
      mistake: 'ترك الورك يهبط فيتقوّس أسفل الظهر ولا يقترب الصدر من الأرض أبداً.',
      tennis: 'ضغط لأعلى الصدر مع جذع صلب، الثبات الذي ينقل دفع الرجلين إلى إرسالك.'
    },
    'lat-pulldown': {
      name: 'سحب علوي',
      cues: ['مقبض محايد، والفخذان مثبّتان تحت الوسادة', 'قُد الحركة بالمرفقين لا باليدين', 'اسحب إلى أعلى الصدر، وميل للخلف 10° على الأكثر'],
      mistake: 'الميل للخلف كثيراً والتأرجح، فيتحوّل إلى سحب يقوده الزخم.',
      tennis: 'العضلة الظهرية العريضة تساعد على تسريع ذراعك في الإرسال والسماش؛ والقبضة المحايدة أرحم للكتف.'
    },
    'assisted-pull-up': {
      name: 'عقلة بالمساعدة',
      cues: ['اركع على المسند، بمقابض محايدة', 'ابدأ من تعلّق كامل', 'اسحب صدرك نحو المقابض'],
      mistake: 'استخدام مساعدة كبيرة لدرجة أن المجموعات تنتهي بسهولة، مع أكثر بكثير من تكرارين في الخزان.',
      tennis: 'يبني قوة السحب للوصول إلى العقلة الكاملة، والعضلة الظهرية العريضة التي تساعد على تسريع الذراع في الإرسال.'
    },
    'single-arm-cable-pulldown': {
      name: 'سحب علوي بالكيبل بذراع واحدة',
      cues: ['اركع، والبكرة عالية، ومقبض واحد', 'اسحب المرفق للأسفل نحو الورك', 'الأضلاع للأسفل، بلا التفاف'],
      mistake: 'تدوير الجذع لإكمال التكرار بدل ترك لوح الكتف ينزل ويقود الحركة.',
      tennis: 'يدرّب كل عضلة ظهرية على حدة عبر مدى طويل فوق الرأس، نفس المدى الذي تعمل فيه ذراع الإرسال.'
    },
    'db-shoulder-press': {
      name: 'ضغط الكتف بالدمبلز جالسًا',
      cues: ['المقعد على 75–80°، والظهر كله على المسند', 'ابدأ والدمبلز عند مستوى الأذنين', 'الأضلاع إلى الأسفل، واضغط دون تقوّس'],
      mistake: 'تقويس أسفل الظهر بعيداً عن المسند، فينتقل الضغط إلى العمود الفقري كلما صعبت المجموعة.',
      tennis: 'قوة فوق الرأس عبر المدى الكامل الذي تستخدمه ذراع الإرسال، مع ظهر مسنود لتقوم الأكتاف بالعمل.'
    },
    'machine-shoulder-press': {
      name: 'ضغط أكتاف على الجهاز',
      cues: ['اضبط المقعد لتبدأ المقابض عند الكتفين', 'الظهر والرأس على المسند', 'ادفع للأعلى، وتوقّف قبل قفل المرفقين'],
      mistake: 'خفض المقعد كثيراً، فتبدأ المقابض فوق الكتفين ويضيع نصف المدى.',
      tennis: 'يبني قوة فوق الرأس لكتف الإرسال بمسار ثابت لا يحتاج توازناً.'
    },
    'half-kneeling-db-press': {
      name: 'ضغط دمبل من نصف ركوع',
      cues: ['دمبل واحد، واركع على نفس الجهة', 'شدّ ألوية الرجل التي على الأرض', 'ادفع للأعلى دون الميل بعيداً'],
      mistake: 'إمالة الجذع بعيداً عن الدمبل لإكمال التكرار بدل الدفع مباشرة للأعلى.',
      tennis: 'يدرّب ذراعاً واحدة فوق الرأس مع جذع مشدود، نفس الحمل أحادي الجانب الذي يضعه الإرسال على الكتف والجذع.'
    },
    'lateral-raise': {
      name: 'رفرفة جانبية',
      cues: ['انثناء خفيف في المرفقين، والأضلاع للأسفل', 'ارفع حتى تصل الذراعان إلى مستوى الكتفين', 'قُد الحركة بالمرفقين، وانزل ببطء'],
      mistake: 'حمل وزن ثقيل وأرجحة الدمبل للأعلى بالورك والترابيس.',
      tennis: 'يبني الكتف الجانبي الذي يُبقي الذراع مرفوعة بارتفاع الإرسال، ويزيد تحمّل الكتف في المباريات الطويلة.'
    },
    'cable-lateral-raise': {
      name: 'رفرفة جانبية بالكيبل',
      cues: ['البكرة على أدنى مستوى', 'قف جانبياً، والكيبل يعبر أمام جسمك', 'ارفع لمستوى الكتف، وانزل ببطء'],
      mistake: 'الميل بعيداً وشدّ المقبض بعنف، فيقوم الزخم بعمل العضلة الدالية.',
      tennis: 'يبقي الشدّ على الكتف الجانبي في أسفل الحركة حيث يرتخي الدمبل، ويبني قوة الكتف للإرسال.'
    },
    'machine-lateral-raise': {
      name: 'رفرفة جانبية على الجهاز',
      cues: ['الكتفان بمستوى محور الجهاز', 'الذراعان على المساند، والصدر مرفوع', 'ارفع لمستوى الكتف، وانزل ببطء'],
      mistake: 'رفع الكتفين نحو الأذنين لرفع المساند، فينتقل العمل إلى أعلى الترابيس.',
      tennis: 'يعزل الكتف الجانبي دون أي أرجحة، ويبني قوة الكتف التي تُبقي الذراع مرفوعة في الإرسال.'
    },
    'pallof-press': {
      name: 'ضغط بالوف',
      cues: ['قف جانبياً، والبكرة بمستوى الصدر', 'ادفع المقبض للأمام مباشرة', 'قاوم الالتفاف، واثبت 2 s'],
      mistake: 'ترك الورك والكتفين يلتفّان نحو البكرة عند دفع الذراعين.',
      tennis: 'يدرّب الجذع على مقاومة الدوران، فتصل قوة رجليك إلى المضرب بدل أن تتسرّب في منتصف الضربة.'
    },
    'band-pallof-press': {
      name: 'ضغط بالوف بحبل المقاومة',
      cues: ['ثبّت الحبل بمستوى الصدر', 'ابتعد حتى يُشدّ الحبل', 'ادفع، واثبت، وقاوم الالتفاف'],
      mistake: 'الوقوف قريباً جداً من نقطة التثبيت، فيرتخي الحبل ولا يعمل الجذع تقريباً.',
      tennis: 'نفس تدريب مقاومة الدوران في نسخة الكيبل، يُبقي جذعك صلباً لتصل قوة الرجلين إلى المضرب.'
    },
    'plank-shoulder-tap': {
      name: 'بلانك مع لمس الكتف',
      cues: ['بلانك عالٍ، والقدمان أعرض من الورك', 'المس الكتف المقابل ببطء', 'الورك مستوٍ، بلا تأرجح'],
      mistake: 'الاستعجال في اللمسات وترك الورك يتأرجح يميناً ويساراً مع كل لمسة.',
      tennis: 'يبني التحكم في مقاومة الدوران بلا معدّات، ثبات الجذع الذي ينقل دفع الرجلين إلى ضرباتك.'
    },
    'farmers-carry': {
      name: 'مشية المزارع',
      cues: ['دمبلز ثقيلة، والكتفان للأسفل والخلف', 'امشِ مستقيمًا، والأضلاع للأسفل، بخطوات قصيرة سريعة', 'اضغط على المقابض بقوة طوال الوقت'],
      mistake: 'اختيار دمبلات خفيفة جداً، فيصبح مشياً عادياً بدل اختبار للقبضة والجذع.',
      tennis: 'يبني قوة القبضة وثبات الجذع تحت الحمل، الثبات الذي ينقل دفع الرجلين إلى الإرسال والضربات الأرضية.'
    },
    'kettlebell-farmers-carry': {
      name: 'مشية المزارع بالكيتل بل',
      cues: ['الكيتل بل على جانبيك، والذراعان ممدودتان', 'الكتفان للأسفل، والصدر مرفوع', 'امشِ بخطوات قصيرة ومتحكَّم بها'],
      mistake: 'ترك الكتفين يتقوّسان للأمام والرأس ينخفض عندما تبدأ القبضة بالتعب.',
      tennis: 'نفس متطلبات القبضة وثبات الجذع في مشية الدمبل، الثبات الذي ينقل دفع الرجلين إلى ضرباتك.'
    },
    'trap-bar-carry': {
      name: 'مشية بالبار السداسي',
      cues: ['قف في منتصف البار السداسي', 'ارفع بالرجلين، والصدر مرفوع', 'امشِ مستقيماً بخطوات قصيرة وثابتة'],
      mistake: 'ترك البار يميل للأمام أو للخلف لأن اليدين ليستا في منتصف المقابض.',
      tennis: 'يتيح لك حمل وزن إجمالي أكبر مما تسمح به الدمبلات، ويبني القبضة وثبات الجذع اللذين تعتمد عليهما ضرباتك.'
    },

    /* Session B: Hinge & Pull */
    'romanian-deadlift': {
      name: 'ديدلفت روماني',
      cues: ['ركبتان مرنتان، وادفع الورك للخلف', 'البار ينزلق على الفخذين', 'انزل حتى يوقفك الفخذ الخلفي، والظهر مستقيم'],
      mistake: 'مطاردة العمق حتى يتقوّس أسفل الظهر، بدل التوقف عندما يصل الفخذ الخلفي إلى أقصى تمدد.',
      tennis: 'يبني قوة الفخذ الخلفي والألوية عبر مدى طويل، وهي ما تستخدمه للتوقف بقوة وتغيير الاتجاه.'
    },
    'db-romanian-deadlift': {
      name: 'ديدلفت روماني بالدمبل',
      cues: ['الدمبلز قريبة من الساقين، والعمود الفقري محايد', 'ادفع الوركين للخلف، والركبتان مرنتان', 'شدّ الأرداف لتقف، بلا ميل للخلف'],
      mistake: 'الميل للخلف في الأعلى أو ترك الدمبلز تبتعد للأمام، وكلاهما يحمّل أسفل الظهر.',
      tennis: 'نفس عمل الفخذ الخلفي والألوية في نسخة البار، ويبني قوة الكبح التي تحتاجها لتغيير الاتجاه.'
    },
    'cable-pull-through': {
      name: 'بول ثرو بالكيبل',
      cues: ['ظهرك للجهاز، والحبل بين الرجلين', 'اثنِ الورك للخلف حتى يتمدد الفخذ الخلفي', 'ادفع الورك للأمام لتقف'],
      mistake: 'السحب بالذراعين أو النزول كالسكوات، بدل ثني الورك والذراعان مستقيمتان.',
      tennis: 'يدرّب ثني الورك بحمل أقل على العمود الفقري من البار، ويبني دفع الورك خلف إرسالك وخطوتك الأولى.'
    },
    'back-extension': {
      name: 'تمديد الظهر 45°',
      cues: ['المسند أسفل عظمتي الحوض بقليل', 'اثنِ من الورك، والظهر مستقيم', 'اصعد إلى خط مستقيم، لا أعلى'],
      mistake: 'التقوّس فوق الخط المستقيم في الأعلى، فيتحمّل أسفل الظهر الحمل بدل الألوية.',
      tennis: 'يبني قوة الألوية والفخذ الخلفي لدفع الورك، وتحمّل الظهر الذي يحافظ على وضعية الاستعداد المنخفضة.'
    },
    'seated-cable-row': {
      name: 'سحب أرضي',
      cues: ['الصدر مرفوع، وثني بسيط في الركبتين', 'اسحب المقبض إلى أسفل الأضلاع', 'اعصر لوحَي الكتف، ثم امدد للأمام'],
      mistake: 'تأرجح الجذع للأمام والخلف، فيحرّك الزخم الوزن لا عضلات الظهر.',
      tennis: 'يقوّي عضلات منتصف الظهر التي تتحكم في لوحَي الكتف، والتي يعتمد عليها كتف إرسال سليم.'
    },
    'flat-db-press': {
      name: 'ضغط دمبل مستوٍ',
      cues: ['لوحا الكتف مشدودان للخلف على البنش', 'انزل حتى يصل الدمبل لمستوى الصدر', 'القدمان ثابتتان، وادفع للأعلى وللداخل'],
      mistake: 'إنزال الدمبل بعمق زائد مع فتح المرفقين، فتُشدّ مقدمة الكتف تحت الحمل.',
      tennis: 'قوة الصدر والترايسبس للتأرجح الأمامي في الضربة الأمامية ومرحلة التسريع في الإرسال.'
    },
    'barbell-bench-press': {
      name: 'بنش برس بالبار',
      cues: ['العينان تحت البار، ولوحا الكتف مثبتان', 'أنزل إلى أسفل الصدر', 'ادفع للأعلى فوق الكتفين'],
      mistake: 'ارتداد البار عن الصدر، فيقوم الزخم بأصعب جزء من الرفعة.',
      tennis: 'ضغط أثقل لقوة الصدر والترايسبس، اللذين يغذّيان تسريع الذراع في الإرسال والضربة الأمامية.'
    },
    'push-up': {
      name: 'ضغط',
      cues: ['اليدان أوسع قليلًا من الكتفين', 'الأرداف مشدودة، والجسم خط واحد مستقيم', 'الصدر إلى ارتفاع قبضة عن الأرض'],
      mistake: 'تقصير المدى مع التعب، فتتوقف آخر التكرارات في منتصف النزول.',
      tennis: 'قوة ضغط مع حرية حركة لوحَي الكتف، ما يُبقي العضلة المنشارية تعمل لكتف إرسال سليم.'
    },
    'leg-curl': {
      name: 'ثني الأرجل',
      cues: ['الركبة على خط محور الجهاز', 'اثنِ المسند بالكامل، واعصر بقوة', 'انزل ببطء خلال ثلاث ثوانٍ'],
      mistake: 'ترك الورك يرتفع وأرجحة الوزن بدل الثني بالفخذ الخلفي وحده.',
      tennis: 'يقوّي الفخذ الخلفي عند الركبة، الذي يعمل بجهد لإبطاء الرجل في كل اندفاعة نحو الكرة.'
    },
    'stability-ball-leg-curl': {
      name: 'ثني الأرجل على كرة التوازن',
      cues: ['الكعبان على الكرة، والورك مرفوع', 'اسحب الكرة للداخل، والورك يبقى عالياً', 'دحرجها للخارج ببطء حتى تستقيم الرجلان'],
      mistake: 'ترك الورك يهبط عند سحب الكرة، فيقلّ عمل الفخذ الخلفي.',
      tennis: 'يشغّل الفخذ الخلفي عند الورك والركبة معاً، كما يعمل عندما تركض وتتوقف.'
    },
    'slider-leg-curl': {
      name: 'ثني الأرجل بالانزلاق',
      cues: ['الكعبان على أقراص انزلاق أو منشفة', 'ارفع الورك في وضعية الجسر أولاً', 'زحلق الكعبين للخارج ببطء، والورك عالٍ'],
      mistake: 'الانزلاق للخارج بسرعة وإنزال الورك، فتضيع مرحلة النزول البطيء التي تقوم بالعمل.',
      tennis: 'تمرين بطيء للفخذ الخلفي في مرحلة الإطالة بلا جهاز، ويبني قوة الكبح عند التوقف والالتفاف.'
    },
    'face-pull': {
      name: 'سحب للوجه',
      cues: ['البكرة أعلى الرأس بقليل، بالحبل', 'افتح الحبل نحو عينيك', 'المرفقان عاليان، والأضلاع للأسفل، بلا ميل للخلف'],
      mistake: 'حمل وزن ثقيل والميل للخلف، فيتحوّل إلى سحب يفوّت الكتف الخلفي.',
      tennis: 'يقوّي الكتف الخلفي والكفة المدوّرة اللذين يبطئان ذراعك بعد كل إرسال، وغالباً ما يكونان ضعيفين عند لاعبي التنس.'
    },
    'band-face-pull': {
      name: 'سحب للوجه بحبل المقاومة',
      cues: ['ثبّت الحبل بمستوى الرأس', 'افصل واسحب نحو عينيك', 'المرفقان عاليان، اعصر الكتف الخلفي، وتوقّف'],
      mistake: 'رفع الكتفين نحو الأذنين مع تمدد الحبل، فيتولى أعلى الترابيس العمل.',
      tennis: 'نفس عمل الكتف الخلفي والكفة المدوّرة في نسخة الكيبل؛ والحبل يصلح أيضاً كإحماء قبل التنس.'
    },
    'reverse-db-fly': {
      name: 'رفرفة خلفية بالدمبل',
      cues: ['انحنِ للأمام حتى يقارب الجذع الأفق', 'ارفع الذراعين للجانبين، والمرفقان مرنان', 'توقّف في الأعلى، وانزل ببطء'],
      mistake: 'استخدام أوزان ثقيلة لدرجة أن الجذع يهتز للأعلى والترابيس هي التي ترفع.',
      tennis: 'يقوّي الكتف الخلفي الذي يساعد على إبطاء الذراع بعد الإرسال، ويوازن كل تمارين الضغط.'
    },
    'reverse-pec-deck': {
      name: 'فراشة عكسية',
      cues: ['وجهك للمسند، والمقابض بمستوى الكتف', 'اسحب الذراعين للخلف في قوس واسع', 'توقّف عندما تصير الذراعان على خط الكتفين'],
      mistake: 'عصر لوحَي الكتف بقوة ورفع الكتفين، فينتقل العمل بعيداً عن الكتف الخلفي.',
      tennis: 'يعزل الكتف الخلفي بمسار ثابت، العضلات التي تساعد على إبطاء ذراعك بعد كل إرسال.'
    },
    'cable-woodchop': {
      name: 'وود تشوب بالكيبل',
      cues: ['البكرة عالية، قف جانبياً، والقدمان متباعدتان', 'الذراعان ممدودتان، اسحب للأسفل نحو الركبة المقابلة', 'الدوران من الورك، ولُفّ القدم الخلفية'],
      mistake: 'السحب بالذراعين والانحناء للأمام بدل الدوران من الورك وأعلى الظهر.',
      tennis: 'يدرّب الدوران من الورك إلى الجذع بمسار من الأعلى للأسفل، قريب من مسار متابعة الإرسال والسماش.'
    },
    'band-woodchop': {
      name: 'وود تشوب بحبل المقاومة',
      cues: ['ثبّت الحبل عالياً، وقف جانبياً', 'الذراعان ممدودتان، اسحب للأسفل عبر الجسم', 'الدوران من الورك، ولُفّ القدم الخلفية'],
      mistake: 'الوقوف قريباً جداً من نقطة التثبيت فيرتخي الحبل في بداية كل سحبة.',
      tennis: 'نفس الدوران من الأعلى للأسفل في نسخة الكيبل، وسهل الحمل لإحماء قبل التنس.'
    },
    'rotational-ball-slam': {
      name: 'ضرب الكرة بالدوران',
      cues: ['الكرة فوق الرأس، وارتفع على أطراف أصابعك', 'اضربها للأسفل بجانب القدم الخارجية', 'لُفّ الورك، وبدّل الجهة كل تكرار'],
      mistake: 'الانحناء للأمام والرمي بالذراعين، بدل لفّ الورك والضرب عبر الجذع.',
      tennis: 'يدرّب الدوران السريع من الورك عبر الجذع، السرعة التي يحتاجها إرسالك والسماش.'
    },
    'hanging-leg-raise': {
      name: 'رفع الأرجل معلّقاً',
      cues: ['تعلّق كامل، والكتفان مشدودان', 'لُفّ الحوض للأعلى، لا الرجلين فقط', 'انزل ببطء، بلا أرجحة'],
      mistake: 'الصعود بالزخم والرفع بقابضات الورك فقط، فلا تعمل عضلات البطن إلا قليلاً.',
      tennis: 'يقوّي عضلات البطن التي تدفع الجذع للأمام وللأسفل خلال الإرسال.'
    },
    'captains-chair-leg-raise': {
      name: 'رفع الأرجل على كرسي الكابتن',
      cues: ['الساعدان على المساند، والظهر على المسند', 'ارفع الرجلين مستقيمتين لمستوى الورك', 'لُفّ الحوض للأعلى، وانزل بتحكّم'],
      mistake: 'ركل الرجلين للأعلى بسرعة وإسقاطهما، فيقوم الزخم وقابضات الورك بالعمل.',
      tennis: 'نفس عمل ثني الجذع في النسخة المعلّقة دون تعب القبضة، ويدرّب عضلات البطن التي تقود إرسالك.'
    },
    'hanging-knee-raise': {
      name: 'رفع الركبتين معلّقاً',
      cues: ['تعلّق كامل، والكتفان مشدودان', 'اسحب الركبتين نحو الصدر', 'أمِل الحوض للأعلى في القمة'],
      mistake: 'أرجحة الجسم لرفع الركبتين بدل بدء كل تكرار من تعلّق ثابت.',
      tennis: 'خطوة أسهل نحو رفع الأرجل الكامل، وتدرّب عضلات البطن التي تدفع جذعك للأمام في الإرسال.'
    },
    'reverse-crunch': {
      name: 'كرنش عكسي',
      cues: ['على ظهرك، الركبتان مثنيتان قليلًا ومتلاصقتان', 'قرّب الركبتين نحو الصدر، ثم أعدهما', 'أسفل الظهر يبقى على الأرض، بلا أرجحة'],
      mistake: 'أرجحة الساقين بالاندفاع، فيرتفع أسفل الظهر ويتقوّس بدل أن تعمل عضلات البطن.',
      tennis: 'يدرّب نفس حركة لفّ الحوض في رفع الأرجل بلا معدّات، ويبني ثني الجذع المستخدم في إرسالك.'
    },

    /* Session C: Single Leg & Overhead */
    'bulgarian-split-squat': {
      name: 'سكوات بلغاري',
      cues: ['القدم الخلفية على المقعد ووجهها للأسفل', 'ميل خفيف للأمام، والأضلاع إلى الأسفل', 'ادفع للأعلى عبر القدم الأمامية'],
      mistake: 'وضع القدم الأمامية قريبة جداً من البنش، فيرتفع الكعب وتتولى الركبة الحمل.',
      tennis: 'يبني قوة الرجل الواحدة والتوازن، بما يطابق طريقة اندفاعك وهبوطك في الملعب، رجلاً بعد رجل.'
    },
    'reverse-lunge': {
      name: 'لانج خلفي',
      cues: ['خطوة طويلة للخلف', 'أنزل الركبة الخلفية حتى فوق الأرض بقليل', 'ادفع بالقدم الأمامية للعودة'],
      mistake: 'أخذ خطوة قصيرة للخلف، فتندفع الركبة الأمامية للأمام ويرتفع الكعب.',
      tennis: 'قوة الرجل الواحدة بضغط أقل على الركبة من اللانج الأمامي، بما يطابق اندفاعك من رجل واحدة في الملعب.'
    },
    'step-up': {
      name: 'صعود على الصندوق',
      cues: ['الصندوق بارتفاع الركبة أو أقل', 'القدم كاملة على الصندوق', 'اصعد بالرجل العلوية فقط'],
      mistake: 'الدفع بالقدم السفلية للقفز، فتقوم الرجل العاملة بنصف المهمة.',
      tennis: 'يبني دفع الرجل الواحدة من ركبة مثنية، الدفع الذي تستخدمه للخروج من وضعية منخفضة في الملعب.'
    },
    'pull-up': {
      name: 'عقلة',
      cues: ['قبضة محايدة، وابدأ من تعلّق كامل', 'الأضلاع إلى الأسفل، واسحب المرفقين نحو الوركين', 'الذقن فوق العارضة، ثم انزل ببطء'],
      mistake: 'الركل والتأرجح لرفع الذقن فوق البار، ثم السقوط بسرعة بدل النزول بتحكّم.',
      tennis: 'يبني قوة العضلة الظهرية العريضة وأعلى الظهر نسبةً إلى وزن جسمك، ما يساعد على قوة الإرسال والسماش.'
    },
    'band-assisted-pull-up': {
      name: 'عقلة بمساعدة حبل المقاومة',
      cues: ['لُفّ حبلاً طويلاً على البار', 'قدم أو ركبة واحدة داخل الحلقة', 'الذقن فوق البار، وانزل ببطء'],
      mistake: 'ترك الحبل يقذفك من الأسفل بدل السحب من تعلّق كامل.',
      tennis: 'يتيح لك تدريب المدى الكامل للعقلة من الآن، ويبني العضلة الظهرية العريضة التي تساعد على قوة إرسالك.'
    },
    'overhead-press': {
      name: 'ضغط فوق الرأس',
      cues: ['البار على مقدمة الكتفين، والقبضة بعرض الكتفين', 'شدّ الألوية، والأضلاع للأسفل', 'ادفع للأعلى مباشرة، وأدخل رأسك للأمام في القمة'],
      mistake: 'الميل للخلف أثناء الضغط، فيتحوّل إلى ضغط مائل واقفاً يحمّل أسفل الظهر.',
      tennis: 'قوة فوق الرأس واقفاً عبر جسم مشدود بالكامل، تدعم كتف إرسال قوياً وسليماً.'
    },
    'standing-db-press': {
      name: 'ضغط دمبل واقفاً',
      cues: ['الدمبل عند الكتفين، والكفّان متقابلتان', 'شدّ الجذع والألوية', 'ادفع للأعلى دون الميل للخلف'],
      mistake: 'الميل للخلف عندما تصعب المجموعة، فينتقل الحمل من الكتفين إلى أسفل الظهر.',
      tennis: 'كل ذراع تضغط وحدها وأنت واقف، ما يبني قوة فوق الرأس والتحكم في الجذع الذي يحتاجه إرسالك.'
    },
    'single-arm-db-row': {
      name: 'سحب دمبل بذراع واحدة',
      cues: ['ركبة ويد واحدة على البنش', 'الظهر مستقيم، موازٍ للأرض', 'اسحب الدمبل نحو وركك'],
      mistake: 'لفّ الجذع لرفع الوزن بعنف بدل السحب بظهر ثابت.',
      tennis: 'يدرّب كل جهة من أعلى الظهر وحدها، ويبني التحكم في لوح الكتف الذي يعتمد عليه كتف إرسال سليم.'
    },
    't-bar-row': {
      name: 'سحب تي بار',
      cues: ['انحنِ إلى حوالي 45°، والظهر مستقيم', 'اسحب المقبض إلى أسفل الصدر', 'انزل بتحكّم، بلا ارتداد'],
      mistake: 'الوقوف أكثر استقامة مع كل تكرار وشدّ الوزن بالرجلين وأسفل الظهر.',
      tennis: 'سحب ثقيل لقوة أعلى الظهر، يوازن تمارين الضغط في الأسبوع ويدعم كتف إرسال سليماً.'
    },
    'chest-supported-db-row': {
      name: 'سحب دمبل مع سند الصدر',
      cues: ['الصدر على مقعد مائل بزاوية 30–45°', 'الذراعان متدليتان، والكتفان للأسفل', 'اسحب المرفقين للخلف متجاوزًا الأضلاع'],
      mistake: 'رفع الصدر عن المسند للغش في آخر التكرارات، ما يلغي فائدة السند.',
      tennis: 'عمل صارم لأعلى الظهر مع سند لأسفل الظهر، يبني التحكم في لوح الكتف الذي يعتمد عليه كتف إرسالك.'
    },
    'single-arm-cable-row': {
      name: 'تجديف بالكابل بذراع واحدة في وقفة منقسمة',
      cues: ['البكرة بمستوى الصدر، ومقبض واحد', 'وقفة منقسمة، والوركان والصدر مستقيمان', 'اسحب المرفق للخلف، بلا التواء'],
      mistake: 'لفّ الجذع لإكمال السحب بدل ترك لوح الكتف يتحرك للخلف.',
      tennis: 'سحب بذراع واحدة بينما يقاوم الجذع الدوران، يدرّب الظهر والتحكم في مقاومة الدوران الذي تعتمد عليه ضرباتك.'
    },
    'db-curl': {
      name: 'كيرل بالدمبل',
      cues: ['المرفقان مثبتان بجانبيك', 'لُفّ الكفّين للأعلى أثناء الرفع', 'انزل حتى النهاية، ببطء'],
      mistake: 'أرجحة الجذع وترك المرفقين يتقدمان، فترفع الأكتاف الوزن.',
      tennis: 'أساساً لحجم الذراع؛ والبايسبس يساعد أيضاً على كبح المرفق عندما تستقيم ذراعك في الإرسال.'
    },
    'ez-bar-curl': {
      name: 'كيرل ببار EZ',
      cues: ['أمسك المقابض المائلة، بعرض الكتفين', 'المرفقان ثابتان، وارفع إلى الصدر', 'انزل حتى تستقيم الذراعان، بلا أرجحة'],
      mistake: 'دفع الورك للأمام والميل للخلف لبدء كل تكرار، فيفوّت البايسبس أسفل المدى.',
      tennis: 'يتيح تحميل البايسبس الاثنين بوزن أثقل؛ والبايسبس يساعد على كبح المرفق عندما تستقيم ذراعك في الإرسال.'
    },
    'hammer-curl': {
      name: 'كيرل المطرقة',
      cues: ['الكفّان متقابلتان طوال الحركة', 'المرفقان مثبتان بجانبيك', 'ارفع إلى الكتف، وانزل ببطء'],
      mistake: 'الرفع بالظهر والكتفين في آخر التكرارات بدل إبقاء المرفقين ثابتين.',
      tennis: 'يدرّب العضلة العضدية والساعد إضافة إلى البايسبس، وكلها تساعد على كبح المرفق في الإرسال.'
    },
    'preacher-curl': {
      name: 'كيرل بريتشر بذراع واحدة',
      cues: ['مدّ الذراع على مسند ظهر بنش مائل', 'الإبط ملاصق للحافة العلوية', 'انزل حتى تكاد تستقيم، وارفع ببطء'],
      mistake: 'السقوط بسرعة إلى الأسفل والارتداد، حيث يكون البايسبس الممدود أكثر عرضة للإصابة.',
      tennis: 'عمل صارم للبايسبس بلا مجال للغش؛ والبايسبس يساعد على كبح المرفق عندما تستقيم ذراعك في الإرسال.'
    },
    'triceps-rope-pulldown': {
      name: 'ترايسبس بالحبل',
      cues: ['البكرة عالية، والمرفقان مثبتان بجانبيك', 'ادفع للأسفل حتى تستقيم الذراعان', 'افصل طرفي الحبل في الأسفل'],
      mistake: 'ترك المرفقين يتقدمان فتساعد العضلة الظهرية والكتفان على دفع الوزن.',
      tennis: 'الترايسبس يمدّ مرفقك عندما تتسارع الذراع نحو الإرسال والسماش.'
    },
    'triceps-flat-pulldown': {
      name: 'ترايسبس بالبار المستقيم',
      cues: ['بار مستقيم، وقبضة علوية، بعرض الكتفين', 'المرفقان مثبتان بجانبيك', 'ادفع حتى تستقيم الذراعان، وعُد إلى 90°'],
      mistake: 'الانحناء فوق البار والدفع بوزن الجسم، فيأخذ الكتفان الحمل من الترايسبس.',
      tennis: 'يتيح تحميل الترايسبس أثقل من الحبل، ويبني مدّ المرفق الذي يسرّع إرسالك.'
    },
    'skull-crusher': {
      name: 'تمديد الترايسبس بالدمبل مستلقيًا',
      cues: ['استلقِ، والدمبل فوق الكتفين', 'الكفّان متقابلتان، والعضد ثابت', 'انزل بجانب الأذنين، وادفع للأعلى'],
      mistake: 'ترك العضد يتأرجح للأمام والخلف، فيتحوّل إلى بول أوفر يخفف الحمل عن الترايسبس.',
      tennis: 'يدرّب الرأس الطويل للترايسبس في وضعية ممدودة، ويضيف إلى مدّ المرفق الذي يقود إرسالك.'
    },
    'suitcase-carry': {
      name: 'مشية الحقيبة',
      cues: ['دمبل ثقيل واحد، في جهة واحدة فقط', 'الكتفان على نفس المستوى', 'قف مستقيماً، بلا ميل لأي جهة'],
      mistake: 'الميل بعيداً عن الدمبل لموازنته، ما يلغي العمل المقصود من التمرين.',
      tennis: 'يدرّب الجذع على مقاومة الانحناء الجانبي تحت حمل في جهة واحدة، الثبات الذي تحتاجه عند تغيير الاتجاه.'
    },
    'kettlebell-suitcase-carry': {
      name: 'مشية الحقيبة بالكيتل بل',
      cues: ['كيتل بل ثقيل واحد، في جهة واحدة فقط', 'الكتفان على نفس المستوى', 'امشِ ببطء، والأضلاع فوق الورك'],
      mistake: 'ترك الكتف المحمَّل ينخفض والجذع ينحني نحو الكيتل بل.',
      tennis: 'نفس تحدي الجذع أحادي الجانب في نسخة الدمبل، ويبني الثبات الجانبي الذي تستخدمه عند تغيير الاتجاه.'
    },
    'waiters-walk': {
      name: 'مشية النادل',
      cues: ['دمبل واحد مقفل فوق الرأس', 'البايسبس بجانب الأذن، والرسغ فوق المرفق', 'امشِ ببطء، والأضلاع للأسفل، بلا ميل'],
      mistake: 'ترك الذراع تنحرف للأمام وأسفل الظهر يتقوّس لإبقاء الوزن مرفوعاً.',
      tennis: 'يدرّب لوح الكتف على الثبات والذراع فوق الرأس، الوضعية التي يعمل فيها كتف الإرسال.'
    },
    /* Mobility M1 and M2 */
    'hip-90-90': {
      name: 'تبديل الورك 90/90',
      cues: ['اجلس مستقيمًا، والركبتان مثنيتان بزاوية 90°', 'اليدان خلفك للإسناد', 'حرّك الركبتين معًا إلى الجهة الأخرى، بلا تقوّس'],
      mistake: 'الانهيار للخلف على اليدين، فيخرج الورك من الحركة.',
      tennis: 'يدرّب دوران الورك الذي تحمّله في الضربة الأمامية بوقفة مفتوحة.'
    },
    'worlds-greatest-stretch': {
      name: 'أعظم إطالة في العالم',
      cues: ['طعنة طويلة والركبة الخلفية مرفوعة عن الأرض', 'أنزل المرفق إلى داخل القدم الأمامية', 'استدر ومدّ الذراع نفسها نحو السقف'],
      mistake: 'ترك الركبة الخلفية تهبط والحوض ينخفض، فلا تتمدد مقدمة الورك الخلفي أبداً.',
      tennis: 'يفتح عضلات ثني الورك والفخذ الداخلي وأعلى الظهر معاً، شكل الطعنة مع الالتفاف في الضربة الأمامية الواسعة.'
    },
    'couch-stretch': {
      name: 'إطالة الكنبة',
      cues: ['الركبة الخلفية في زاوية الجدار والأرض، والساق على الجدار أو الكنبة', 'شدّ ألوية الرجل الخلفية', 'ارفع جذعك فقط بقدر ما تبقى الأضلاع للأسفل'],
      mistake: 'تقويس أسفل الظهر لتستقيم، وهذا لا يمدّ شيئاً.',
      tennis: 'يطيل الفخذ الأمامي وعضلات ثني الورك التي تشتدّ من القفزات التحضيرية ومن يوم على المكتب.'
    },
    'cossack-squat': {
      name: 'سكوات القوزاق',
      cues: ['وقفة واسعة، وأصابع القدمين للخارج قليلاً', 'انزل فوق رجل واحدة، والأخرى مستقيمة وأصابعها للأعلى', 'كعب الرجل المثنية يبقى على الأرض'],
      mistake: 'الانحناء للأمام من الخصر بدل إنزال الحوض.',
      tennis: 'مدى وقوة في الفخذ الداخلي للوصول الواسع والمنخفض إلى الجانب.'
    },
    'deep-squat-hold': {
      name: 'ثبات السكوات العميق',
      cues: ['القدمان بعرض الكتفين، والأصابع للخارج', 'أنزل الحوض تحت الركبتين، والكعبان على الأرض', 'المرفقان يدفعان الركبتين للخارج، والصدر مرفوع'],
      mistake: 'ترك الكعبين يرتفعان. أمسك إطار الباب، أو ضع الكعبين على منشفة مطوية، حتى يثبتا.',
      tennis: 'التمكّن من أسفل السكوات يجعل الكرات الطائرة المنخفضة والتقاط الكرات أسهل على الورك والظهر.'
    },
    'ankle-rocks': {
      name: 'تمدّد الكاحل بالركبة نحو الجدار',
      cues: ['نصف ركوع، والقدم الأمامية على بُعد كفّ من الجدار', 'ادفع الركبة الأمامية للأمام متجاوزة الأصابع', 'الكعب يبقى على الأرض'],
      mistake: 'ترك الكعب يرتفع أو القوس ينهار للداخل لتزييف المدى.',
      tennis: 'مدى في الكاحل لخطوة أولى أخفض وضغط أقل على الركبتين ووتر أخيل.'
    },
    'supine-hamstring-stretch': {
      name: 'إطالة الفخذ الخلفي مستلقياً',
      cues: ['على ظهرك، منشفة حول قدم واحدة', 'ارفع الساق المستقيمة حتى يشتدّ الفخذ', 'الساق الأخرى وأسفل الظهر مستويان على الأرض'],
      mistake: 'ثني الركبة ورفع الحوض لرفع الرجل أعلى.',
      tennis: 'طول في الفخذ الخلفي للوصول إلى الكرات المنخفضة، وانثناء أسهل لأسفل الظهر في الإرسال.'
    },
    'pigeon-stretch': {
      name: 'إطالة الحمامة',
      cues: ['الساق الأمامية عرضاً أمام الجسم، والرجل الخلفية ممدودة', 'اجعل الحوض موازياً للأرض', 'امشِ باليدين للأمام وتنفّس في جانب الورك'],
      mistake: 'الميل على الجانب الخارجي للورك الأمامي، فتختفي الإطالة.',
      tennis: 'يحرّر عضلة الألوية العميقة التي تقود كل اندفاعة وتشتدّ من الحركة في الملعب.'
    },
    'cat-cow': {
      name: 'القطة والبقرة',
      cues: ['اليدان تحت الكتفين، والركبتان تحت الحوض', 'قوّس الظهر كله للأعلى، والذقن نحو الصدر', 'ثم دع البطن ينزل وارفع الصدر، ببطء'],
      mistake: 'الاستعجال، فلا يتحرك إلا الرقبة وأسفل الظهر.',
      tennis: 'يحرّك كل أجزاء العمود الفقري قبل يوم من الالتفاف والإرسال.'
    },
    'thread-the-needle': {
      name: 'إدخال الخيط في الإبرة',
      cues: ['على أربع، مدّ ذراعاً نحو السقف', 'ثم أدخلها تحت الذراع الأخرى على الأرض', 'أرخِ الكتف والأذن للأسفل، والحوض فوق الركبتين'],
      mistake: 'ترك الحوض يتأرجح جانبياً، فيلتفّ أسفل الظهر بدل أعلاه.',
      tennis: 'دوران أعلى الظهر لالتفاف الكتفين في الضربات الأرضية والإرسال.'
    },
    'open-book': {
      name: 'الكتاب المفتوح',
      cues: ['استلقِ على جنبك، والركبتان مثنيتان 90° فوق بعضهما', 'افتح الذراع العليا إلى الجهة الأخرى', 'العينان تتبعان اليد، والركبتان معاً'],
      mistake: 'ترك الركبة العليا ترتفع عن السفلى، فيلتفّ الحوض ولا يعمل أعلى الظهر.',
      tennis: 'دوران أعلى الظهر وصدر مفتوح: الالتفاف والانطلاق خلف كل ضربة أرضية.'
    },
    'child-pose-side-reach': {
      name: 'وضعية الطفل مع مدّ جانبي',
      cues: ['اجلس على كعبيك، والذراعان ممدودتان أمامك', 'امشِ باليدين إلى جهة واحدة', 'أنزل الحوض للخلف وتنفّس في الأضلاع'],
      mistake: 'رفع الحوض عن الكعبين، فتضيع الإطالة على الجانب.',
      tennis: 'يطيل عضلات الظهر العريضة والجانب التي يحمّلها الإرسال والسماش أكثر من غيرها.'
    },
    'sphinx': {
      name: 'أبو الهول',
      cues: ['على بطنك فوق الساعدين، والمرفقان تحت الكتفين', 'دع الحوض والبطن يغوصان في الأرض', 'رقبة طويلة، والكتفان بعيدان عن الأذنين'],
      mistake: 'الصعود على ذراعين مستقيمتين، فينضغط أسفل الظهر.',
      tennis: 'تمدّد لطيف لظهر يبقى منحنياً طوال اليوم ويلتفّ طوال المساء.'
    },
    'wall-slide': {
      name: 'الانزلاق على الجدار',
      cues: ['الظهر والرأس والساعدان على الجدار', 'اسحب الذراعين للأعلى دون أن تفقد التلامس', 'الأضلاع للأسفل، وأسفل الظهر قريب من الجدار'],
      mistake: 'تقويس أسفل الظهر عن الجدار لرفع الذراعين أعلى.',
      tennis: 'التحكم في لوح الكتف لوضعية فوق الرأس نظيفة وآمنة في الإرسال.'
    },
    'sleeper-stretch': {
      name: 'إطالة النائم',
      cues: ['استلقِ على جهة الإرسال، والعضد للأمام بمستوى الكتف، والمرفق 90°', 'باليد الأخرى، أنزل الساعد نحو الأرض بلطف', 'توقّف عند شدّ خفيف، ولا ألم أبداً في مقدمة الكتف'],
      mistake: 'التدحرج للخلف عن الكتف أو إجبار المدى. يجب أن تكون إطالة خفيفة في خلف الكتف.',
      tennis: 'يستعيد الدوران الداخلي الذي يفقده كتف الإرسال خلال الموسم.'
    },
    'supine-twist': {
      name: 'الالتفاف مستلقياً',
      cues: ['على ظهرك، والذراعان ممدودتان على شكل T', 'أنزل الركبتين المثنيتين إلى جهة واحدة', 'الكتفان على الأرض، وأخرج النفس'],
      mistake: 'ترك الكتف المقابل ينفصل عن الأرض.',
      tennis: 'يفكّ أسفل الظهر والحوض بعد يوم من الالتفاف في اتجاه واحد.'
    },
    /* Programme 2: Gym A (single leg and lateral), its swaps, the dead bug and the Copenhagen plank with its swaps */
    'med-ball-scoop-toss': {
      name: 'رمي الكرة الطبية جانبيًا',
      cues: ['جانبك للجدار، والكرة بجانب الورك الخلفي', 'ادفع من الوركين، والصدر مرفوع، والذراعان ممدودتان', 'الأضلاع إلى الأسفل، بلا تقوّس عند الإطلاق'],
      mistake: 'الرمي بالذراعين والميل للخلف عند الإطلاق، بدل أن تلفّ الوركين أولًا.',
      tennis: 'التحميل والالتفاف نفسهما في الضربة الأمامية: الورك الخلفي يقود، والجذع يتبعه، والذراعان تُطلقان فقط.'
    },
    'cable-lift': {
      name: 'وود تشوب بالكيبل من الأسفل للأعلى',
      cues: ['البكرة منخفضة، قف جانبيًا، بوزن خفيف', 'الوركان يلتفّان أولًا، والذراعان تصعدان عبر الجسم', 'قف مستقيمًا في الأعلى، والأضلاع إلى الأسفل، بلا تقوّس'],
      mistake: 'إنهاء الحركة بالميل للخلف وتقويس الظهر، بدل الوقوف مستقيمًا والوركان ملتفّان بالكامل.',
      tennis: 'دوران من الأسفل للأعلى على مسار الضربة الأمامية بالدوران العلوي، تقوده الوركان لا الذراع.'
    },
    'single-leg-leg-press': {
      name: 'ضغط الأرجل برجل واحدة',
      cues: ['قدم واحدة في منتصف المنصة', 'انزل حتى تصل الركبة إلى 90°', 'أسفل الظهر يبقى مستويًا على المسند'],
      mistake: 'النزول بعمق زائد حتى ينفصل الحوض عن المسند، أو ترك الركبة تنهار للداخل أثناء الصعود.',
      tennis: 'يحمّل رجلًا واحدة في كل مرة كما في كل اندفاعة في الملعب، والظهر مسنود على المسند.'
    },
    'row-machine': {
      name: 'تجديف على الجهاز جالسًا',
      cues: ['اضبط المقعد لتكون المقابض بمستوى منتصف الصدر', 'اسحب المرفقين للخلف متجاوزًا الأضلاع', 'الصدر يبقى على المسند، والأضلاع إلى الأسفل'],
      mistake: 'رفع الصدر عن المسند والتأرجح للخلف لتحريك وزن أكبر، فيبتعد العمل عن أعلى الظهر.',
      tennis: 'يقوّي منتصف الظهر الذي يسحب لوحَي الكتف للخلف، فيوازن تمارين الضغط ويحمي كتف الإرسال.'
    },
    'goblet-side-lunge': {
      name: 'لانج جانبي غوبلت',
      cues: ['اخطُ واسعًا، واجلس للخلف على ذلك الورك', 'الرجل الأخرى مستقيمة، والقدمان على الأرض', 'الصدر مرفوع، والأضلاع إلى الأسفل، والدمبل قريب'],
      mistake: 'ترك ركبة الرجل المثنية تنهار للداخل والكعب يرتفع، بدل إنزال الحوض للخلف فوق القدم.',
      tennis: 'قوة للخطوة الجانبية الواسعة نحو الكرة، وللاندفاع عائدًا إلى منتصف الملعب.'
    },
    'side-step-up': {
      name: 'صعود جانبي على الصندوق',
      cues: ['صندوق منخفض بجانبك، والقدم القريبة فوقه', 'اصعد بقوة الرجل العليا وحدها', 'أنزل القدم الحرة ببطء، وابقَ مستقيمًا'],
      mistake: 'الدفع بالقدم التي على الأرض للقفز للأعلى، فلا تقوم الرجل التي على الصندوق إلا بنصف العمل.',
      tennis: 'دفع برجل واحدة في الاتجاه الجانبي الذي تتحرك به في الملعب، والركبة على خط القدم.'
    },
    'cable-external-rotation': {
      name: 'تدوير خارجي بالكيبل',
      cues: ['منشفة تحت المرفق، والمرفق مثني 90°', 'أدر الساعد للخارج، والمرفق ثابت مكانه', 'وزن خفيف، ببطء، والكتف للأسفل'],
      mistake: 'إبعاد المرفق عن الجنب لتحريك وزن أكبر، فلا تعمل عضلات الكفة المدوّرة إلا قليلًا.',
      tennis: 'يقوّي العضلات الصغيرة خلف الكتف التي تكبح الذراع بعد كل إرسال وضربة أمامية.'
    },
    'side-lying-external-rotation': {
      name: 'تدوير خارجي بالدمبل على الجنب',
      cues: ['استلقِ على جنبك، ومنشفة تحت المرفق العلوي', 'أدر الدمبل للأعلى، والمرفق يبقى في مكانه', 'وزن خفيف، وانزل في ثلاث ثوانٍ'],
      mistake: 'رفع المرفق عن المنشفة أو التدحرج بالجسم للخلف لرفع الدمبل أعلى.',
      tennis: 'عمل الكفة المدوّرة نفسه في نسخة الكيبل دون الحاجة إلى كيبل، لكتف إرسال أقوى.'
    },
    'db-hold': {
      name: 'ثبات بالدمبلز واقفًا',
      cues: ['دمبلز ثقيلة، واضغط على المقابض بقوة', 'قف مستقيمًا، والكتفان للأسفل وللخلف', 'الأضلاع إلى الأسفل، والأرداف مشدودة، وتنفّس، 30–40 s'],
      mistake: 'ترك الكتفين ينحنيان للأمام وأسفل الظهر يتقوّس عندما تتعب القبضة.',
      tennis: 'قوة القبضة وثبات الجذع تحت الحمل، عمل مشية المزارع حين لا توجد مساحة للمشي.'
    },
    'dead-bug': {
      name: 'الحشرة الميتة',
      cues: ['أسفل الظهر مضغوط على الأرض', 'مدّ ذراعًا للخلف، والرجل المقابلة للأمام', 'أخرج النفس، وارجع، ثم بدّل الجهة'],
      mistake: 'إنزال الرجل كثيرًا حتى ينفصل أسفل الظهر عن الأرض ويتقوّس.',
      tennis: 'يدرّب أسفل البطن على تثبيت الحوض بينما تتحرك الأطراف، التحكم الذي يمنع الظهر من التقوّس في الإرسال.'
    },
    'copenhagen-plank': {
      name: 'لوح كوبنهاغن الجانبي',
      cues: ['الركبة العليا على المقعد، والمرفق تحت الكتف', 'ارفع الوركين في خط واحد مستقيم', 'اضغط بالرجل العليا على المقعد، والأضلاع إلى الأسفل'],
      mistake: 'ترك الوركين يهبطان أو يندفعان للخلف، فيتوقف الفخذ الداخلي للرجل العليا عن حملك.',
      tennis: 'يقوّي الفخذ الداخلي الذي يكبح كل انزلاق واسع واندفاعة نحو الكرة.'
    },
    'adductor-machine': {
      name: 'ضمّ الفخذين على الجهاز',
      cues: ['المساند على الجهة الداخلية للركبتين', 'اضمم الركبتين معًا، وتوقّف لحظة', 'افتح ببطء، والظهر مستوٍ على المسند'],
      mistake: 'ترك الوزن يفتح الرجلين بعنف في نهاية كل تكرار، فيضيع الرجوع البطيء.',
      tennis: 'قوة الفخذ الداخلي للانزلاقات الواسعة وتغيير الاتجاه السريع، العمل نفسه الذي يقوم به لوح كوبنهاغن.'
    },
    'cable-adduction': {
      name: 'ضمّ الفخذ بالكيبل',
      cues: ['حزام الكاحل على الرجل القريبة، والبكرة منخفضة', 'اسحب الرجل عبر جسمك من الأمام', 'مستقيم وثابت، والأضلاع إلى الأسفل، بلا ميل'],
      mistake: 'إمالة الجذع وأرجحة الرجل، فيقوم الزخم بالعمل بدل الفخذ الداخلي.',
      tennis: 'يدرّب كل فخذ داخلي على حدة لكبح الحركة على الكرات الواسعة والاندفاع عائدًا إلى المنتصف.'
    },
    /* Programme 2: Gym B (upper body, legs fresh), its swaps, the half-kneeling Pallof press and the prone Y-raise */
    'med-ball-chest-pass': {
      name: 'تمرير صدري بالكرة الطبية من نصف ركوع',
      cues: ['انزل على ركبة واحدة مواجهاً الحائط، والكرة عند الصدر', 'الأضلاع للأسفل، واشدد ألوية الرجل الخلفية', 'ارمِ بقوة من الصدر، والتقطها، وعُد للبداية'],
      mistake: 'الميل للخلف وتقويس الظهر لزيادة القوة، بدل الرمي من جذع ثابت ومشدود.',
      tennis: 'يدرّب الصدر والذراعين على الانطلاق بسرعة من جذع مشدود، الدفعة السريعة خلف الكرة الطائرة القصيرة وصدّ الإرسال.'
    },
    'fast-cable-press': {
      name: 'ضغط صدر سريع بالكيبل',
      cues: ['البكرة أو حبل المقاومة خلفك بمستوى الصدر', 'وقفة متقدمة، والأضلاع للأسفل، وشدّ خفيف للجذع', 'ادفع اليدين للأمام بسرعة، وعُد ببطء'],
      mistake: 'تحميل وزن ثقيل والدفع ببطء، فيتحوّل تمرين السرعة إلى مجموعة قوة.',
      tennis: 'نفس الدفعة السريعة من جذع ثابت في التمرير الصدري، الدفعة خلف الكرة الطائرة، حين لا تتوفر كرة أو حائط للرمي.'
    },
    'skater-hop': {
      name: 'قفزة المتزلّج مع الثبات',
      cues: ['ادفع من رجل واحدة واقفز جانبياً إلى الأخرى', 'اهبط بليونة، والركبة فوق الأصابع، واثبت 2 s', 'الورك للخلف، والصدر مرفوع، والأضلاع للأسفل'],
      mistake: 'القفز أبعد مما تستطيع التوقف عنده، فتنهار ركبة الهبوط للداخل وتتعثر.',
      tennis: 'يدرّب الاندفاع والتوقف في الجري الجانبي الواسع، لتكبح على الرجل الخارجية وتعود للكرة التالية.'
    },
    'line-hop': {
      name: 'قفزة فوق الخط مع الثبات',
      cues: ['قف على رجل واحدة بجانب خط على الأرض', 'اقفز فوقه بالكاد إلى الرجل الأخرى', 'اهبط بليونة، والأضلاع للأسفل، واثبت 2 s'],
      mistake: 'الهبوط برجل متصلّبة وبصوت عالٍ، بدل أن يمتص الكاحل والركبة والورك القفزة.',
      tennis: 'نسخة أصغر من قفزة المتزلّج تدرّب الهبوط الليّن والمتوازن على رجل واحدة، أساس كل تغيير اتجاه.'
    },
    'landmine-press': {
      name: 'ضغط لاندماين من نصف ركوع',
      cues: ['ركبة جهة الضغط على الأرض، والبار عند الكتف', 'اشدد ألوية الرجل التي على الأرض، والأضلاع للأسفل', 'ادفع للأعلى وللأمام، ومُدّ الذراع في القمة'],
      mistake: 'الميل للخلف لإكمال الضغط، فيتقوّس أسفل الظهر بدل أن يتحرك لوح الكتف.',
      tennis: 'يدرّب الدفع للأعلى على المسار المائل للإرسال، مع جذع مشدود على ركبة واحدة وبلا تقويس في القمة.'
    },
    'incline-press-machine': {
      name: 'ضغط صدر مائل على الجهاز',
      cues: ['المقابض بمستوى أعلى الصدر', 'الأضلاع للأسفل، والظهر كله على المسند', 'ادفع للأعلى وللأمام، وتوقّف قبل قفل المرفقين'],
      mistake: 'تقويس أسفل الظهر بعيداً عن المسند لدفع وزن أكبر، فيضيع العمل عن أعلى الصدر.',
      tennis: 'يدرّب أعلى الصدر ومقدمة الكتف اللذين يدفعان الذراع في الإرسال، بمسار ثابت يريح العضلات المثبّتة قبل التنس.'
    },
    'band-pull-apart': {
      name: 'فتح حبل المقاومة',
      cues: ['الذراعان ممدودتان أمامك، واليدان بعرض الكتفين', 'افتح الحبل للجانبين حتى يلامس الصدر', 'الأضلاع للأسفل، والكتفان بعيدان عن الأذنين'],
      mistake: 'رفع الكتفين وتقويس أسفل الظهر لشدّ الحبل، بدل سحب لوحَي الكتف للخلف.',
      tennis: 'يوقظ الكتف الخلفي والعضلات بين لوحَي الكتف التي تبطئ الذراع بعد كل إرسال.'
    },
    'single-leg-cable-curl': {
      name: 'ثني رجل واحدة بالكيبل واقفاً',
      cues: ['اربط حزام الكاحل، وواجه بكرة منخفضة', 'الركبة تبقى تحت الورك، واثنِ الكعب للأعلى', 'الأضلاع للأسفل، والورك مستقيم، وانزل في 3 s'],
      mistake: 'أرجحة الفخذ للخلف وتقويس أسفل الظهر لرفع الكعب أعلى، فيقل عمل الفخذ الخلفي.',
      tennis: 'يشغّل كل فخذ خلفي وحده عند الركبة، وهو الكابح الذي تستخدمه في كل ركض نحو الكرة وكل توقف مفاجئ.'
    },
    'cable-rope-curl': {
      name: 'كيرل بالحبل على الكيبل',
      cues: ['بكرة منخفضة، وطرفا الحبل، والكفّان متقابلتان', 'المرفقان مثبتان، وارفع الحبل إلى الكتفين', 'قف مستقيماً، والأضلاع للأسفل، بلا أرجحة'],
      mistake: 'الميل للخلف ودفع الورك للأمام لبدء كل تكرار، فيتقوّس أسفل الظهر.',
      tennis: 'نفس عمل العضلة العضدية والساعد في كيرل المطرقة، مع شدّ متواصل من الكيبل؛ وكلها تساعد على كبح المرفق في الإرسال.'
    },
    'db-wrist-extension': {
      name: 'مدّ الرسغ بالدمبل',
      cues: ['الساعد على الفخذ، والرسغ بعد الركبة', 'الكفّ للأسفل، ارفع اليد، وانزل في 3 s', 'ثم 15 لفّة بطيئة للكفّ للأعلى وللأسفل'],
      mistake: 'ترك الدمبل يسقط في النزول، فتضيع مرحلة النزول البطيء التي تقوم بمعظم العمل.',
      tennis: 'يبني عضلات الساعد التي تُبقي الرسغ ثابتاً في الضربة الخلفية وتمتص صدمة كل كرة عبر مرفق ذراع الضرب.'
    },
    'band-wrist-extension': {
      name: 'مدّ الرسغ بحبل المقاومة',
      cues: ['الحبل تحت القدم، وطرفه في قبضتك', 'الساعد على الفخذ، والكفّ للأسفل', 'ارفع اليد، وانزل في 3 s'],
      mistake: 'رفع الساعد عن الفخذ، فيقوم المرفق والكتف بالعمل بدل الرسغ.',
      tennis: 'نفس قوة الرسغ للضربة الخلفية ولمرفق ذراع الضرب، بحبل يتّسع له كيس التنس.'
    },
    'half-kneeling-pallof': {
      name: 'ضغط بالوف من نصف ركوع',
      cues: ['جانبياً، والركبة الأقرب إلى البكرة على الأرض', 'اشدد ألوية الرجل التي على الأرض، والأضلاع للأسفل', 'ادفع للأمام، واثبت 2 s، وقاوم الالتفاف'],
      mistake: 'ترك الورك يهبط للخلف وأسفل الظهر يتقوّس، فيتوقف الجذع عن مقاومة الدوران.',
      tennis: 'يدرّب الجذع على إيقاف الدوران والورك مثبّت، الصلابة التي تُوصل قوة الرجلين إلى المضرب.'
    },
    'prone-y-raise': {
      name: 'رفع Y منبطحاً على بنش مائل',
      cues: ['الصدر على المسند، والبنش على 30–45°', 'الإبهامان للأعلى، وارفع الذراعين ممدودتين على شكل Y', 'بلا تقويس للرفع، والصدر يبقى على المسند'],
      mistake: 'رفع الصدر عن المسند وتقويس أسفل الظهر لرفع الذراعين أعلى.',
      tennis: 'يقوّي أسفل الترابيس الذي يُبقي لوح الكتف في مكانه عندما تمتد الذراع فوق الرأس للإرسال والسماش.'
    },
    'cable-y-raise': {
      name: 'رفع Y بالكيبل',
      cues: ['بكرتان منخفضتان، والكيبلان متقاطعان أمامك', 'ارفع الذراعين ممدودتين للأعلى وللخارج على شكل Y', 'الأضلاع للأسفل، وتوقّف قبل أن يتقوّس الظهر'],
      mistake: 'الميل للخلف وتقويس أسفل الظهر لرفع الذراعين أعلى، بدل التوقف عند نهاية المدى.',
      tennis: 'يُبقي الشدّ على أسفل الترابيس طوال الصعود، وهو التحكم في لوح الكتف الذي تحتاجه ذراع الإرسال فوق الرأس.'
    },
    /* Programme 2: Gym C (heavy legs and pull), its swaps and the side plank */
    'side-bound': {
      name: 'وثبة جانبية مع الثبات',
      cues: ['ادفع بالرجل الخارجية واقفز جانبياً', 'اهبط بنعومة على الرجل الأخرى، واثبت 2 s', 'الركبة فوق الأصابع، والأضلاع للأسفل، والورك مستوٍ'],
      mistake: 'الهبوط برجل متصلبة أو بركبة تنهار للداخل، ثم القفز مجدداً بحثاً عن التوازن بدل الثبات في الهبوط.',
      tennis: 'يدرّب دفع خطوة العودة الواسعة وكبحها، فتتوقف على الرجل الخارجية وتندفع مباشرة إلى المنتصف.'
    },
    'box-jump': {
      name: 'القفز على الصندوق والنزول بخطوة',
      cues: ['أرجِح الذراعين للخلف، انزل قليلاً، ثم اقفز', 'اهبط بنعومة وهدوء، والأضلاع للأسفل', 'انزل بخطوة، ولا تقفز للأسفل أبداً'],
      mistake: 'اختيار صندوق عالٍ لدرجة أنك تهبط في سكوات عميق بظهر مستدير، فتتدرّب على ضمّ الركبتين لا على القفزة.',
      tennis: 'يبني دفع الرجلين الانفجاري خلف القفزة التحضيرية والإرسال، والنزول بخطوة يجنّب المفاصل صدمة الهبوط.'
    },
    'hack-squat': {
      name: 'هاك سكوات',
      cues: ['الظهر ملاصق للمسند، والأضلاع للأسفل', 'القدمان في منتصف المنصة، والركبتان فوق الأصابع', 'انزل إلى 90° خلال 2–3 s، ثم ادفع'],
      mistake: 'النزول بعمق زائد حتى ينفصل الحوض عن المسند ويستدير أسفل الظهر في الأسفل.',
      tennis: 'يحمّل الفخذ الأمامي والألوية بثقل والظهر مسنود على المسند، فيبني دفع الرجلين خلف إرسالك وخطوتك الأولى.'
    },
    'single-leg-rdl': {
      name: 'ديدلفت روماني برجل واحدة بالدمبل',
      cues: ['اثنِ الورك على رجل واحدة، والرجل الخلفية تمتد طويلة', 'العمود الفقري محايد، والحوض موازٍ للأرض', 'اعصر الألوية لتقف، بلا ميل للخلف'],
      mistake: 'ترك ورك الرجل المرفوعة ينفتح نحو السقف، فيلتفّ الحوض وأسفل الظهر.',
      tennis: 'يبني تحكّم الورك والفخذ الخلفي على رجل واحدة، التوازن الذي تحتاجه للوصول منخفضاً إلى كرة بعيدة ثم العودة.'
    },
    'wide-lat-pulldown': {
      name: 'سحب علوي بقبضة واسعة',
      cues: ['اليدان أعرض بكثير من الكتفين', 'اسحب البار إلى أعلى الصدر', 'مِل للخلف 10° كحدّ أقصى، والأضلاع للأسفل'],
      mistake: 'الميل للخلف كثيراً والتأرجح، فيتحوّل السحب إلى تجديف ويتقوّس أسفل الظهر.',
      tennis: 'يقوّي العضلة الظهرية العريضة التي تسحب ذراع المضرب للأسفل في الإرسال والسماش.'
    },
    'hip-thrust': {
      name: 'دفع الورك',
      cues: ['أعلى الظهر على البنش، والثقل على الورك', 'اطوِ الحوض، وأدخل الذقن، والأضلاع للأسفل', 'توقّف عند خط مستقيم، ولا تتقوّس بعده أبداً'],
      mistake: 'دفع الورك أعلى من الخط المستقيم وتقويس أسفل الظهر للرفع أكثر، بدل إنهاء الحركة بالألوية.',
      tennis: 'يبني قوة الألوية عند المدّ الكامل للورك، وهو الدفع الذي يحملك من القدم الخلفية إلى الإرسال والخطوة الأولى.'
    },
    'glute-bridge': {
      name: 'جسر الألوية بالدمبل',
      cues: ['القدمان مسطّحتان، والكعبان قريبان من الورك', 'اطوِ الحوض، ثم ارفع الورك', 'توقّف عند خط مستقيم، والأضلاع للأسفل'],
      mistake: 'دفع الورك عالياً جداً، فيتقوّس أسفل الظهر ويأخذ العمل من الألوية.',
      tennis: 'نفس دفع الألوية في دفع الورك بدمبل واحد فقط، ليبقى دفعك من القدم الخلفية قوياً.'
    },
    'cable-kickback': {
      name: 'ركلة خلفية بالكيبل',
      cues: ['الحزام على الكاحل، واليدان على الإطار', 'اركل الرجل للخلف، والركبة شبه مستقيمة', 'توقّف على خط الجسم، بلا تقويس'],
      mistake: 'أرجحة الرجل أعلى من خط الجسم، فيتقوّس أسفل الظهر ويقلّ عمل الألوية.',
      tennis: 'يعزل ألوية كل رجل على حدة، العضلة التي تدفعك في كل انطلاقة جانبية وأمامية.'
    },
    'single-leg-calf-raise': {
      name: 'رفع السمانة برجل واحدة بالدمبل',
      cues: ['أمسك دعامة، والدمبل في اليد الأخرى', 'ارتفع عالياً على مقدمة القدم', 'توقّف في الأعلى، وانزل خلال 3 s'],
      mistake: 'الارتداد في تكرارات قصيرة، فيقذف الوتر الوزن للأعلى ولا تعمل السمانة إلا قليلاً.',
      tennis: 'يبني قوة السمانة خلف القفزة التحضيرية وكل انطلاقة، والتحمّل الذي يكفي للجلسات الطويلة في الملعب.'
    },
    'seated-calf-raise': {
      name: 'رفع السمانة جالساً',
      cues: ['المسند على الفخذين، ومقدمة القدمين على الدرجة', 'أنزل الكعبين لإطالة كاملة', 'ادفع للأعلى، توقّف، وانزل خلال 3 s'],
      mistake: 'تقصير المدى في الأسفل، فلا ينزل الكعبان تحت الدرجة وتضيع الإطالة.',
      tennis: 'يدرّب عضلة السمانة العميقة التي تعمل والركبة مثنية، الزاوية التي تثبت عليها في وضعية الاستعداد المنخفضة.'
    },
    'leg-press-calf-raise': {
      name: 'ضغط السمانة على جهاز ضغط الأرجل',
      cues: ['مقدمة القدمين على الحافة السفلية للمنصة', 'الركبتان مرنتان وثابتتان، والظهر على المسند', 'ادفع بالأصابع، وانزل خلال 3 s'],
      mistake: 'ترك الركبتين تنثنيان وتستقيمان، فتدفع الرجلان الوزن بدل السمانة.',
      tennis: 'يتيح للسمانة العمل بثقل والظهر مسنود، فيبني قوة الانطلاق في قفزتك التحضيرية وخطوتك الأولى.'
    },
    'side-plank': {
      name: 'بلانك جانبي',
      cues: ['المرفق تحت الكتف، والقدمان فوق بعضهما', 'ارفع الورك إلى خط واحد مستقيم', 'الأضلاع للأسفل، والألوية مشدودة، وتنفّس'],
      mistake: 'ترك الورك يهبط أو يتراجع للخلف، فينثني الجسم بدل أن يثبت في خط مستقيم.',
      tennis: 'يقوّي جانب الجذع الذي يثبّت جسمك عندما تغرس القدم الخارجية وتلتفّ على كرة بعيدة.'
    },
    /* Programme 2: the back routine and the two mobility sessions */
    'knee-hug-extension': {
      name: 'ضمّ الركبة مع مدّ الرجل',
      cues: ['على ظهرك، ضمّ ركبة واحدة إلى صدرك', 'اسحب الركبة الأخرى، ثم ادفع الرجل مستقيمة', 'الأضلاع للأسفل، وأسفل الظهر مستوٍ على الأرض'],
      mistake: 'ركل الرجل للخارج بسرعة وإلى مستوى منخفض، فيرتفع أسفل الظهر عن الأرض.',
      tennis: 'يطيل الفخذ الخلفي ويريح أسفل الظهر، وكلاهما يشتدّ من الانحناء للكرات المنخفضة والواسعة.'
    },
    'lying-pelvic-tilt': {
      name: 'إمالة الحوض مستلقياً',
      cues: ['على ظهرك، واليدان تحت أسفل الظهر', 'اضغط أسفل الظهر للأسفل على اليدين', 'اثبت 5 s مع التنفس، والوركان على الأرض'],
      mistake: 'الدفع بالقدمين فيرتفع الوركان، بدل تسطيح الظهر بعضلات أسفل البطن.',
      tennis: 'يعلّم عضلات أسفل البطن تثبيت الحوض مستوياً، وهي الوضعية التي تُبعد التقوّس عن أسفل الظهر حين تمتدّ للإرسال.'
    },
    'wall-pelvic-tilt': {
      name: 'إمالة الحوض على الجدار',
      cues: ['ظهرك إلى الجدار، والقدمان خطوة قصيرة للأمام', 'اضغط أسفل الظهر على الجدار 5 s', 'استرح 5 s، والأضلاع للأسفل، وتنفّس'],
      mistake: 'دفع الكتفين للخلف نحو الجدار بدل إمالة الحوض بعضلات أسفل البطن.',
      tennis: 'ينقل وضعية الظهر المستوي إلى الوقوف، وهي القامة التي تحافظ عليها في وضعية الاستعداد وحين تمتدّ للإرسال.'
    },
    'half-kneeling-hip-flexor': {
      name: 'إطالة عضلات ثني الورك من نصف الركوع',
      cues: ['شدّ أرداف الرجل الخلفية', 'اسحب العصعص للأسفل، والجذع مستقيم، والأضلاع للأسفل', 'الشدّ من ثني الحوض، لا من الميل للأمام'],
      mistake: 'دفع الوركين للأمام كأنها طعنة وترك أسفل الظهر يتقوّس، فتضيع الإطالة.',
      tennis: 'يطيل مقدمة الورك التي تقصر من القفزات التحضيرية والجلوس، فلا يشدّ امتداد الإرسال أسفل ظهرك إلى التقوّس.'
    },
    'figure-4-stretch': {
      name: 'إطالة الرقم 4 مستلقياً',
      cues: ['على ظهرك، وكاحل فوق الركبة الأخرى', 'اسحب الفخذ السفلى نحوك بلطف', 'الرأس على الأرض، والظهر مرتخٍ'],
      mistake: 'رفع الرأس والكتفين للسحب أقوى، فتشتدّ الرقبة والظهر بدل أن يرتخي الورك.',
      tennis: 'يحرّر الورك الخارجي والأرداف التي تتحمّل كل توقّف واسع وكل تغيير اتجاه.'
    },
    'adductor-rock-back': {
      name: 'الهزّ للخلف للفخذ الداخلي',
      cues: ['على أربع، ورجل واحدة ممدودة إلى الجانب', 'أرجع الوركين للخلف ببطء، والظهر مستوٍ', 'توقّف قبل أن يتكوّر أسفل الظهر أو يتقوّس'],
      mistake: 'الرجوع أبعد مما يسمح به الوركان، فيتكوّر أسفل الظهر أو يتقوّس لإيجاد المدى.',
      tennis: 'مدى في الفخذ الداخلي للطعنات الواسعة إلى الجانب وللوصول المنخفض إلى الكرات الدفاعية البعيدة.'
    },
    'quadruped-rotation': {
      name: 'دوران أعلى الظهر على أربع',
      cues: ['الوركان للخلف نحو الكعبين لتثبيت أسفل الظهر', 'يد خلف الرأس، والمرفق للأسفل', 'أدِر المرفق للأعلى من أعلى الظهر'],
      mistake: 'ترك الوركين ينزلقان للأمام عن الكعبين، فيلتفّ أسفل الظهر بدل أعلاه.',
      tennis: 'دوران أعلى الظهر لالتفاف الكتفين في كل ضربة أرضية، وأسفل الظهر ثابت.'
    },
    'cross-body-stretch': {
      name: 'إطالة الكتف عبر الجسم',
      cues: ['ذراع الضرب أولاً، عبر الصدر بمستوى الكتف', 'الساعد الآخر يسحبها فوق المرفق', 'الكتف للأسفل، والأضلاع للأسفل، بلا التواء'],
      mistake: 'رفع الكتف نحو الأذن أو لفّ الجسم لسحب الذراع أبعد.',
      tennis: 'يريح خلف كتف الإرسال الذي يشتدّ من كبح الذراع بعد كل إرسال وسماش.'
    },
    'split-stance-hip-flexor': {
      name: 'إطالة عضلات ثني الورك بوقفة منقسمة',
      cues: ['وقفة منقسمة، والركبة الخلفية مثنية، والكعب مرفوع', 'اثنِ الحوض وشدّ أرداف الرجل الخلفية', 'بلا ميل للخلف، والأضلاع للأسفل'],
      mistake: 'الميل للخلف لزيادة الشدّ، فيتقوّس أسفل الظهر وتبتعد الإطالة عن الورك.',
      tennis: 'إطالة عضلات ثني الورك نفسها واقفاً، فتناسب جانب الملعب قبل اللعب وبين المجموعات.'
    },
    'dowel-overhead-reach': {
      name: 'مدّ العصا فوق الرأس مستلقياً',
      cues: ['الركبتان مثنيتان، والعصا فوق الصدر', 'مدّها فوق رأسك بذراعين مستقيمتين', 'أسفل الظهر مستوٍ؛ توقّف قبل أن يرتفع'],
      mistake: 'المدّ أبعد مما يسمح به الظهر، فتبرز الأضلاع ويرتفع أسفل الظهر عن الأرض.',
      tennis: 'يدرّب الذراعين على الصعود فوق الرأس بالكامل وأسفل الظهر مستوٍ، وهو شكل الإرسال والسماش الآمن.'
    },
    'doorway-chest-stretch': {
      name: 'إطالة الصدر عند الباب',
      cues: ['الساعد على إطار الباب، والمرفق بمستوى الكتف', 'وقفة متدرّجة، واعبر ببطء', 'الأضلاع للأسفل، بلا تقوّس للتعمّق'],
      mistake: 'دفع الصدر للأمام فتبرز الأضلاع ويتقوّس أسفل الظهر، بدل العبور بالخطوة.',
      tennis: 'يفتح الصدر ومقدمة الكتف اللذين تسحبهما الضربات الأمامية والإرسال للأمام، فيستقرّ الكتف للخلف ويدور بحرية.'
    },
    'wrist-stretches': {
      name: 'إطالة قابضات الرسغ وباسطاته',
      cues: ['الذراع ممدودة أمامك، والمرفق مستقيم', 'الأصابع للأعلى والكفّ للخارج: اسحبها نحوك', 'الأصابع للأسفل: اضغط ظهر اليد نحوك'],
      mistake: 'ثني المرفق، فتخفّ الإطالة عن الساعد.',
      tennis: 'يحافظ على طول ومرونة عضلات الساعد التي تمسك المضرب وتمتصّ كل ارتطام.'
    }
  },

  sessions: {
    A: { title: 'رجل واحدة وحركة جانبية', note: 'تنس الليلة، فنفّذ تمارين الأرجل بتحكّم واترك تكرارات في الخزان.' },
    B: { title: 'الجزء العلوي، والأرجل مرتاحة', note: 'الجزء العلوي اليوم، لتصل الأرجل مرتاحة إلى تنس الليلة.' },
    C: { title: 'أرجل ثقيلة وسحب', note: 'أصعب حصصك. لا شيء بعدها، فهذه هي التي تضغط فيها.' },
    M1: { title: 'الوركان وأعلى الظهر', note: 'فتح الوركين، وتدوير أعلى الظهر، وروتين الظهر في الختام. ببطء، مع الزفير في كل شدّ، ولا ألم أبدًا.' },
    M2: { title: 'أوتار الركبة والكاحلان والكتفان', note: 'خلف الأرجل والكاحلان وكتف الإرسال، ثم روتين الظهر. ببطء وتحكّم: آخر تكرار أسهل من أوله.' },
    BR: { title: 'روتين الظهر', note: 'خمسة تمارين بطيئة على الأرض وعلى الجدار، كل يوم. ازفر وأنت تضغط أسفل الظهر إلى الأسفل. جهد سهل، ولا ألم أبدًا.' },
    v1A: { title: 'سكوات ودفع' },
    v1B: { title: 'ثني الورك والسحب' },
    v1C: { title: 'رجل واحدة وفوق الرأس' },
    v1M1: { title: 'الورك والأرجل' },
    v1M2: { title: 'الظهر والكتفان' }
  },

  phases: {
    learn: { title: 'تعلّم التمارين', rule: 'حافظ على هدوء الظهر. 2 مجموعة في الأسبوع 1، و3 في الأسبوع 2، وكلها أخف: اترك 3–4 تكرارات. 2 مجموعة من كتلة القوة الانفجارية بكرة 3 kg.', short: 'تعلّم' },
    build: { title: 'البناء', rule: '3 مجموعات كما هي مكتوبة. عندما تصل كل مجموعة إلى أعلى نطاق التكرارات، أضف أصغر خطوة في المرة القادمة: 1–2 kg لكل يد في الدمبلز، وصفيحة واحدة في الجهاز، و5–10 kg في دفع الأرجل.', short: 'بناء' },
    light: { title: 'أسبوع خفيف', rule: '2 مجموعة، وأوزان أسهل، وبلا قفز أو وثبات.', short: 'خفيف' },
    push: { title: 'الضغط', rule: 'المجموعة 4 لتمارين التجديف والسحب للأسفل والرفع الجانبي. وتصل الكرة الطبية إلى 4–5 kg إذا كان الظهر هادئًا.', short: 'ضغط' },
    check: { title: 'أسبوع خفيف، ثم مراجعة', rule: 'خفيف مثل الأسبوع 6. ثم راجع: متوسط الوزن الأسبوعي، والخصر، والصور، والرفعات الأساسية.', short: 'خفيف' },
    after: { title: 'انتهى البرنامج', rule: 'انتهت الأسابيع العشرة. راجع، ثم خطّط للمرحلة التالية. وحتى ذلك الحين، تدرّب كما في أسابيع البناء.', short: 'انتهى' }
  },

  rules: {
    effort: { v: 'أنهِ كل مجموعة وقد بقي 2–3 تكرارات في التمارين المركّبة و1–2 في تمارين العزل. لا تصل إلى الفشل أبدًا في يوم تنس. أنزل كل وزن في 2–3 s.' },
    back: { v: 'الأضلاع إلى الأسفل، وشدّ خفيف للجذع، وبلا تقوّس في الأعلى. في كل تمرين.' },
    pain: { v: 'ألم الظهر من 0 إلى 3 من 10 يهدأ بحلول الصباح التالي لا بأس به. 4 أو أكثر، أو أسوأ في الصباح التالي: أسقط كتلة القوة الانفجارية والرفعة الرومانية لذلك الأسبوع، وأخبر الطبيب.' },
    heavy: { v: 'أسبوع تنس ثقيل (5 حصص أو أكثر، أو مباريات فردية): مجموعة أقل في كل تمرين للأرجل وبلا قفز أو وثبات؛ ويبقى الجزء العلوي كالمعتاد. ليلة فردية طويلة أو ظهر مشدود في الصباح التالي تحوّل ذلك الصباح إلى مرونة وروتين الظهر.' },
    light: { v: 'أسبوع تنس خفيف (3 حصص أو أقل): مجموعة إضافية لدفع الأرجل والسكوات المنقسم والرفعة الرومانية.' },
    avoid: { v: 'ليس الآن، ولا تُعرض أبدًا كبدائل: تمديد الظهر، والسوبرمان، والسكوات بالبار على الظهر، والضغط فوق الرأس وقوفًا بالبار أو الدمبلز، وتمديد الترايسبس فوق الرأس وقوفًا، والكوبرا، والسفنكس، والقطة والبقرة، وتمدّد الأريكة مع تقوّس الظهر، والانحناءات للخلف.' }
  },

  doctor: {
    q0: { v: 'تمارين الجذع الإضافية' },
    q1: { v: 'الرفعة الرومانية، وبأي ثقل' },
    q2: { v: 'دفع الورك' },
    q3: { v: 'أي ضغط فوق الرأس' },
    q4: { v: 'رميات الكرة الطبية والقفز' },
    q5: { v: 'عمق دفع الأرجل' },
    q6: { v: 'متى يعود السكوات بالبار' },
    q7: { v: 'تغييرات في الإرسال' },
    q8: { v: 'ما الذي يأتي بعد التمارين الأربعة' }
  },

  supp: {
    creatine: {
      name: 'كرياتين مونوهيدرات',
      dose: '5 g يومياً، في أي وقت',
      text: 'أقوى دليل علمي بين كل ما في السوق. لا حاجة لمرحلة تحميل. توقّع زيادة 1–1.5 kg على الميزان في الأسبوع الأول: ماء داخل العضلة، لا دهون.'
    },
    protein: {
      name: 'بروتين لحم بقري معزول NXT',
      dose: '1–2 حصص من 30 g، للتكملة فقط',
      text: '27 g بروتين مقابل 110 kcal. أقل في الليوسين من الواي، لذا خذه مع الوجبات لا بدلاً منها، واترك الأكل الطبيعي يغطي الـ 140 g.'
    },
    lmnt: {
      name: 'إلكتروليتات LMNT',
      dose: '1 كيس قبل التنس',
      text: '1,000 mg من الصوديوم مناسبة لحرّ دبي. ابدأ الشرب قبل أن تدخل الملعب. أضف كربوهيدرات للحصص الأطول من 90 دقيقة: LMNT خالٍ منها.'
    },
    caffeine: {
      name: 'الكافيين',
      dose: '150–250 mg قبل 14:00',
      text: 'يحسّن الأداء فعلاً. الساعة 14:00 هي الحد النهائي، وCoke Zero يُحتسب.'
    },
    bcaa: {
      name: 'BCAAs',
      text: 'ثلاثة من تسعة أحماض أمينية أساسية. مع 140 g بروتين لا تضيف شيئاً.'
    },
    glutamine: {
      name: 'الجلوتامين',
      text: 'جسمك يصنعه وأكلك يوفّره. الأبحاث كانت على مرضى الحروق والإصابات البالغة.'
    },
    burners: {
      name: 'حارقات الدهون',
      text: 'كافيين مع حشو، بعشرة أضعاف السعر.'
    },
    tboost: {
      name: 'معززات التستوستيرون',
      text: 'لا ترفع التستوستيرون عند الرجال ذوي المستويات الطبيعية.'
    },
    coke: {
      title: 'تسرّب الكافيين',
      text: 'في علبة Coke Zero سعة 355 ml حوالي 34 mg من الكافيين. عمر النصف للكافيين 5–6 ساعات، فعلبة الساعة 20:00 تترك نصفه في دمك الساعة 02:00. النوم أهم من أي مكمّل هنا. بعد 14:00: مياه غازية.'
    },
    peptides: {
      title: 'الببتيدات: مؤجّلة',
      text: 'GHK-Cu و«Wolverine stack» مؤجّلة حتى بعد 8 أسابيع من الكرياتين و140 g بروتين وتمرين منتظم. أعد النظر فيها مع طبيب وتحاليل دم.'
    }
  },

  plan: {
    objective: { v: 'الهدف نسبة دهون، لا كتلة عضلية. بطول 170 cm لديك عضل كافٍ أصلاً؛ عضلات البطن تظهر عند حوالي 10–12 % دهون. هذه خسارة دهون مع الحفاظ على العضل.' },
    reality: { v: 'الصور المرجعية بإضاءة مدروسة، والعضلات منتفخة بعد التمرين، والوقفة محسوبة. النسخة الواقعية أقل إبهاراً بقليل، ومع ذلك يمكن الوصول إليها خلال ثمانية إلى عشرة أسابيع.' },
    calibrate: { v: 'سجّل لثلاثة أسابيع، ثم توقّف. تحتاج أن تضبط مرة واحدة، لا أن تعدّ للأبد.' },
    hierarchy: { v: 'حقّق 140 g بروتين. نَم سبع إلى ثماني ساعات. احضر الحصص الثلاث كلها. ابقَ في عجز بسيط. بعدها الكرياتين والكافيين والإلكتروليتات. المكمّلات ربما خمسة بالمئة من النتيجة.' },
    timing: { v: 'كُل أكبر حصة كربوهيدرات على الغداء لتمدّك بالطاقة لحصة التنس المسائية. بعد التنس، البروتين والسوائل أهم من السرعة.' },
    tennis: { v: 'يُلعب التنس على رجل واحدة وإلى الجانبين، فكذلك القوة: السكوات المنقسم، والطعنات الجانبية، ولوح كوبنهاغن. الرميات والوثبات، وأنت مرتاح، تبني الخطوة الأولى والضربة. تمارين الكفة المدوّرة ورفع Y وسحب الوجه تحمي كتف الإرسال، وتمارين الرسغ والقبضة تعتني بالمرفق. ويُدرَّب الجذع على الشدّ دون تقوّس، فيبقى أسفل الظهر هادئًا بعد الحصص الطويلة في الملعب.' },
    n0: { l: 'بروتين يومياً', n: 'الشيء الوحيد غير القابل للنقاش. يحمي العضل أثناء العجز في السعرات.' },
    n1: { l: 'يومياً', n: 'سعرات الثبات قرابة 2,550 مع حجم التمرين هذا. عجز بسيط فقط.' },
    n2: { l: 'خسارة أسبوعياً', n: 'أسرع من هذا وستخسر العضل الذي تحاول الحفاظ عليه.' },
    n3: { l: 'المدة', n: 'بدون انهيار في الطاقة أو في الأداء بالملعب.' },
    garmin: { name: 'Garmin Cirqa', v: 'راجع جاهزية التدريب (Training Readiness) كل صباح قبل الجيم. الرقم المنخفض يعني خفّف الحصة بمجموعة، لا أن تلغيها.' },
    weight: { name: 'الوزن', v: 'توزّن كل صباح بنفس الظروف، واحكم على المعدّل الأسبوعي فقط. الأرقام اليومية في معظمها ماء وأكل لم يُهضم بعد.' },
    photos: { name: 'الصور', v: 'نفس المكان، نفس الإضاءة، نفس الوقت من اليوم، كل أسبوعين. بمعدل 0.5 kg في الأسبوع المرآة تكذب والميزان لا يُظهر كل التغيّر.' }
  },

  /* Ingredient prep notes, shown after the item: "زبادي يوناني، 2 %" */
  prep: {
    '2 %': { v: '2 %' },
    '10 %': { v: '10 %' },
    '1': { v: '1 رغيف' },
    'chopped': { v: 'مقطّعة' },
    'cooked': { v: 'بعد الطبخ' },
    'drained': { v: 'مصفّاة' },
    'skin off': { v: 'بدون جلد' },
    'roasted': { v: 'مشوي بالفرن' },
    'fat trimmed': { v: 'منزوع الدهن' },
    '¾ scoop': { v: '¾ سكوب' },
    'cold': { v: 'بارد' },
    'boiled': { v: 'مسلوق' },
    'sticks': { v: 'أصابع' },
    'bite-size': { v: 'قطع صغيرة' },
    'grated': { v: 'مبشور' }
  }
};
