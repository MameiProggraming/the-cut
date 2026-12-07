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
  '{n}, page {i} of {of}': '{n}، صفحة {i} من {of}'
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
      cues: ['القدمان بعرض الكتفين، في منتصف المنصة', 'انزل حتى تصل الركبتان إلى 90°', 'ادفع بالقدم كاملة'],
      mistake: 'النزول بعمق زائد حتى ينفصل الحوض عن المسند ويتقوّس أسفل الظهر.',
      tennis: 'قوة الفخذ الأمامي والألوية لتحميل الرجلين في الإرسال والاندفاع بقوة في خطوتك الأولى.'
    },
    'goblet-squat': {
      name: 'غوبلت سكوات',
      cues: ['أمسك دمبل واحداً عمودياً عند الصدر', 'اجلس بين الكعبين، والصدر مرفوع', 'المرفقان داخل الركبتين'],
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
      cues: ['مقبض بقبضة محايدة، والفخذان مثبتان تحت المسند', 'ابدأ بالمرفقين لا باليدين', 'اسحب إلى أعلى الصدر، مع ميل بسيط للخلف'],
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
      name: 'ضغط أكتاف بالدمبل',
      cues: ['البنش عمودي، والظهر ملاصق للمسند', 'ابدأ والدمبل بمستوى الأذنين', 'ادفع للأعلى حتى تستقيم الذراعان'],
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
      cues: ['ثني بسيط في المرفقين', 'ارفع حتى تصل الذراعان لمستوى الكتفين', 'ابدأ بالمرفقين، وانزل ببطء'],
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
      cues: ['قف جانبياً، والبكرة بمستوى الصدر', 'ادفع المقبض للأمام مباشرة', 'قاوم الالتفاف، واثبت ثانيتين'],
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
      cues: ['دمبلات ثقيلة، والكتفان للأسفل وللخلف', 'امشِ مستقيماً بخطوات قصيرة وسريعة', 'اضغط على المقابض بقوة طوال الوقت'],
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
      cues: ['الدمبل على مقدمة الفخذين', 'ادفع الورك للخلف، والركبتان مرنتان', 'أبقِ الدمبل قريباً من الرجلين'],
      mistake: 'ترك الدمبل يبتعد عن الرجلين، فينتقل الضغط إلى أسفل الظهر.',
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
      cues: ['اليدان أعرض قليلاً من الكتفين', 'شدّ الألوية، والجسم خط واحد مستقيم', 'الصدر على بُعد قبضة من الأرض'],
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
      cues: ['البكرة أعلى من الرأس بقليل', 'افصل طرفي الحبل واسحبه نحو عينيك', 'انتهِ ومفاصل الأصابع للخلف، والمرفقان عاليان'],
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
      cues: ['استلقِ على ظهرك، والركبتان مثنيتان إلى 90°', 'ارفع الورك عن الأرض بلفّ الحوض', 'انزل ببطء دون أرجحة الرجلين'],
      mistake: 'أرجحة الرجلين للخلف بالزخم بدل لفّ الحوض للأعلى بعضلات البطن.',
      tennis: 'يدرّب نفس حركة لفّ الحوض في رفع الأرجل بلا معدّات، ويبني ثني الجذع المستخدم في إرسالك.'
    },

    /* Session C: Single Leg & Overhead */
    'bulgarian-split-squat': {
      name: 'سكوات بلغاري',
      cues: ['ظهر القدم الخلفية على البنش', 'أنزل الركبة الخلفية مباشرة للأسفل', 'ادفع للأعلى بالقدم الأمامية'],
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
      cues: ['ابدأ من تعلّق كامل', 'اسحب المرفقين للأسفل نحو الورك', 'الذقن فوق البار، ثم انزل ببطء'],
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
      cues: ['الصدر على بنش مائل 30°', 'الذراعان متدليتان، والكتفان مرتخيان للأسفل', 'اسحب المرفقين للخلف متجاوزاً الأضلاع'],
      mistake: 'رفع الصدر عن المسند للغش في آخر التكرارات، ما يلغي فائدة السند.',
      tennis: 'عمل صارم لأعلى الظهر مع سند لأسفل الظهر، يبني التحكم في لوح الكتف الذي يعتمد عليه كتف إرسالك.'
    },
    'single-arm-cable-row': {
      name: 'سحب كيبل بذراع واحدة',
      cues: ['البكرة بمستوى الصدر، ومقبض واحد', 'وقفة متقدمة، وشدّ الجذع', 'اسحب المرفق للخلف متجاوزاً الأضلاع'],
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
      name: 'سكل كراشر بالدمبل',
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
      cues: ['اجلس مستقيماً والركبتان مثنيتان 90°', 'أرجِح الركبتين إلى الجهة الأخرى، ودون اليدين إن استطعت', 'توقّف ومِل فوق الساق الأمامية'],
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
      name: 'هزّ الكاحل من نصف الركوع',
      cues: ['نصف ركوع، والقدم الأمامية على بُعد كفّ من الجدار', 'ادفع الركبة الأمامية للأمام متجاوزة الأصابع', 'الكعب يبقى على الأرض'],
      mistake: 'ترك الكعب يرتفع أو القوس ينهار للداخل لتزييف المدى.',
      tennis: 'مدى في الكاحل لخطوة أولى أخفض وضغط أقل على الركبتين ووتر أخيل.'
    },
    'supine-hamstring-stretch': {
      name: 'إطالة الفخذ الخلفي مستلقياً',
      cues: ['على ظهرك، ومنشفة أو حبل مطاطي حول قدم واحدة', 'ارفع الرجل المستقيمة حتى تشعر بخلف الفخذ', 'الرجل الأخرى تبقى ممدودة على الأرض'],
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
    }
  },

  sessions: {
    A: { title: 'سكوات ودفع', note: 'يتبعها تنس الليلة. نفّذ تمارين الأرجل بتحكّم.' },
    B: { title: 'ثني الورك والسحب', note: 'الديدلفت الروماني: التقنية أولاً. أوقف المجموعة عندما يتقوّس الظهر.' },
    C: { title: 'رجل واحدة وفوق الرأس', note: 'أصعب حصصك. لا شيء بعدها، فأعطها كل ما عندك.' },
    M1: { title: 'الورك والأرجل', note: 'حوالي خمس عشرة دقيقة هادئة على الأرض، بلا أوزان. تنفّس ببطء وابقَ حيث تشعر بالشدّ، لا الألم.' },
    M2: { title: 'الظهر والكتفان', note: 'للظهر وكتف الإرسال. ببطء وتحكّم: كل تمرين يجب أن يكون أسهل في آخر تكرار منه في أوله.' }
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
    tennis: { v: 'تمارين الحمل ومقاومة الدوران تبني ثبات الجذع الذي ينتقل مباشرة إلى الإرسال والضربات الأرضية. تمارين الرجل الواحدة تطابق حركتك في الملعب. السحب للوجه والكتف الخلفي والضغط فوق الرأس تحمي كتف الإرسال.' },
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
    'sticks': { v: 'أصابع' }
  }
};
