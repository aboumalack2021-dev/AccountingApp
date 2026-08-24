/**
 * محاسبي — النسخة المحدثة المكتملة (إدارة المصاريف والمديونيات المتقدمة والتقارير والرسوم البيانية)
 */

const KEY = 'mahaseby_v3';
const OLD = 'mahaseby_v2';

// ===================== نظام الترجمة =====================
let currentLang = localStorage.getItem('mahaseby_lang') || 'ar';

const translations = {
  ar: {

appLock: '🔒 تغيير كلمة المرور او الغاءها',
setPassword: 'تعيين كلمة مرور',
changePassword: 'تغيير كلمة المرور',
enterCurrentPassword: 'أدخل كلمة المرور الحالية',
enterNewPassword: 'أدخل كلمة المرور الجديدة',
confirmNewPassword: 'تأكيد كلمة المرور الجديدة',
passwordMismatch: 'كلمة المرور غير متطابقة',
passwordSetSuccess: 'تم تعيين كلمة المرور بنجاح',
passwordChangedSuccess: 'تم تغيير كلمة المرور بنجاح',
passwordRemoved: 'تم إلغاء قفل التطبيق',
wrongPassword: 'كلمة المرور غير صحيحة',
unlockApp: 'فتح التطبيق',
enterPasswordToUnlock: 'أدخل كلمة المرور لفتح التطبيق',
    forgotPassword: 'نسيت كلمة المرور؟',
enterEmailToReset: 'أدخل بريدك الإلكتروني المسجل لإعادة تعيين كلمة المرور',
resetPassword: 'إعادة تعيين كلمة المرور',
emailNotFound: 'البريد الإلكتروني غير مسجل',
tempPasswordSent: 'تم إرسال كلمة مرور مؤقتة إلى بريدك (يمكنك تغييرها بعد تسجيل الدخول)',
tempPassword: 'كلمة المرور المؤقتة',
    // عام
    appName: 'محاسبي',
    home: 'الرئيسية',
    add: 'إضافة',
    reports: 'التقارير',
    expense: 'مصروف',
    income: 'دخل',
    debt: 'مديونية',
    transfer: 'تحويل',
    settings: 'الإعدادات',
    accounts: 'الحسابات',
    transactions: 'العمليات',
    save: 'حفظ',
    cancel: 'إلغاء',
    delete: 'حذف',
    edit: 'تعديل',
    addAccount: 'إضافة حساب',
    search: 'بحث',
    from: 'من',
    to: 'إلى',
    amount: 'المبلغ',
   generalExpensesLabel: 'مصاريف عمومية', currency: 'العملة',
    date: 'التاريخ',
    description: 'البيان',
    type: 'النوع',
    balance: 'الرصيد',
    total: 'الإجمالي',
    profit: 'الربح',
    loss: 'الخسارة',
    cash: 'الصندوق',
    bank: 'البنك',
    credit: 'آجل',
    party: 'جهة',
    // داخل ar
about: 'من نحن',

// داخل en

    // الصفحات
    homeTitle: 'محاسبي — الرئيسية',
    addTransaction: 'إضافة عملية',
    addIncome: 'إضافة دخل',
    addExpense: 'إضافة مصروف',
    debtManagement: 'إدارة المديونيات',
    transferMoney: 'إجراء تحويل',
    accountsManagement: 'إدارة الحسابات والأشخاص',
    allTransactions: 'سجل جميع العمليات',
    settingsTitle: 'الإعدادات',
    // داخل كائن ar
langLabel:'لغة🌐 ',

// داخل كائن en

    // أزرار سريعة
    quickExpense: 'مصروف',
    quickIncome: 'دخل',
    quickDebt: 'مديونية',
    quickTransfer: 'تحويل',
    
    // التنقل السفلي
    navHome: 'الرئيسية',
    navAdd: 'إضافة',
    navReports: 'التقارير',
    
    // شاشة الرئيسية
    recentTransactions: 'آخر العمليات المسجلة',
    viewAll: 'عرض الكل',
    transaction: 'عملية',
    noTransactions: 'لا توجد عمليات ماليّة حتى الآن',
    forUs: 'لنا',
    onUs: 'علينا',
    availableLiquidity: 'السيولة المتاحة (صندوق/بنوك)',
    
    // رسائل
    enterAmount: 'أدخل المبلغ أولًا',
    amountMustBeNumber: 'المبلغ يجب أن يحتوي على أرقام فقط',
    amountGreaterThanZero: 'المبلغ يجب أن يكون أكبر من صفر',
    saveSuccess: 'تم الحفظ بنجاح',
    deleteConfirm: 'هل تريد حذف هذه العملية نهائياً؟',
    deleteSuccess: 'تم حذف العملية وتحديث الحسابات بنجاح',
    noAccounts: 'لا توجد حسابات مسجلة',
    noTransactionsFound: 'لا توجد عمليات مطابقة',
    transactionNotFound: 'العملية غير موجودة',
    accountNotFound: 'الحساب غير موجود.',
    noPhone: 'لا يوجد هاتف',
    code: 'كود',
    unknown: 'بدون بيان',
    hideSettlements: 'إخفاء معاملات التسوية',
    showSettlements: 'إظهار معاملات التسوية',
    noTransactionsForAccount: 'لا توجد حركة مسجلة على هذا الحساب تطابق الفلتر الحالي.',
    
    // العمليات
    incomeTypesList: ['رواتب واجور', 'خدمات', 'مبيعات وارباح', 'ايجارات', 'هدايا', 'اخرى'],
    incomeSubTypesList: ['رواتب واجور', 'خدمات', 'مبيعات وارباح', 'ايجارات', 'هدايا', 'اخرى'],
    expenseTypesList: ['مصاريف عمومية', 'مصاريف شخصية', 'عائلة', 'استثمارات', 'أصول'],
    
    // شاشة الإيراد
    incomeType: 'نوع الإيراد',
    incomeSubType: 'تفاصيل نوع الدخل',
    toAccount: 'طريقة القبض',
    accountPartyOptional: 'الحساب / الجهة (اختياري في النقدي)',
    enterIncomeDescription: 'اكتب بيان الإيراد والتفاصيل هنا...',
    selectAccount: 'اختر الحساب المقابل',
    addAccountQuick: '＋ حساب',
    creditPartyRequired: 'اسم العميل المدين (مطلوب)',
    toBank: 'إلى البنك',
    
    // شاشة المصروف
    expenseType: 'نوع المصروفات',
    expenseItem: 'البند التابع لمصروف',
    fromAccount: 'طريقة الدفع / من حساب',
    accountPartyOptionalExpense: 'المورد / الشخص المدفوع له (اختياري)',
    enterExpenseDescription: 'بيان تفصيلي لعملية الصرف...',
    saveExpense: 'حفظ عملية الصرف',
    addExpenseType: '＋ مصروف جديد',
    addExpenseItem: '＋ إضافة بند',
    fromBank: 'من البنك',
    creditorRequired: 'المورد / الشخص الدائن (مطلوب)',
    
    // شاشة المديونية
    debtOut: 'مديونية علينا',
    debtIn: 'مديونية لنا',
    debtSettlement: 'سداد مديونية',
    debtor: 'صاحب الدين / الدائن',
    creditor: 'الشخص المدين / المطلوب منه',
    debtMechanism: 'آلية الدين',
    dueDate: 'تاريخ الاستحقاق (اختياري)',
    enableNotification: 'تفعيل تنبيه الاستحقاق',
    notifyDays: 'التنبيه قبل بـ (أيام)',
    registerDate: 'تاريخ التسجيل',
    saveDebt: 'حفظ المديونية',
    settleDebt: 'سداد مديونية',
    settlementBalanceNotice: 'الرصيد الفعلي المستحق لهذه المديونية',
    paymentType: 'نوع عملية السداد',
    settlement: 'تسوية (إجراء مقاصة مالي)',
    forgiveness: 'عفو / إسقاط',
    debtOutRegistration: 'تسجيل مديونية علينا للغير (التزام)',
    debtInRegistration: 'تسجيل مديونية لنا عند الغير (استحقاق)',
    debtDescriptionPlaceholder: 'بيان المديونية...',
    settlementDirection: 'قائمة عملية السداد',
    settleDebtOutDescription: 'سداد دين علينا (نحن ندفع للغير)',
    settleDebtInDescription: 'سداد دين لنا (نحن نستلم من الغير)',
    settlementAmount: 'المبلغ المراد سداده / تسويته',
    settlementDescriptionPlaceholder: 'بيان عملية السداد أو التسوية...',
    cashReceipt: 'استلام بالصندوق',
    cashPayment: 'تسليم من الصندوق',
    bankTransfer: 'تحويل بنكي',
    
    // شاشة التحويل
    enterTransferDescription: 'اكتب بيان عملية التحويل...',
    saveTransfer: 'حفظ التحويل',
    
    // شاشة الحسابات
    newAccountPlaceholder: 'اسم الحساب / الشخص الجديد',
    accountsList: 'قائمة الحسابات',
    
    // شاشة العمليات
    searchPlaceholder: '🔎 ابحث في جميع العمليات...',
    
    // شاشة الإعدادات
    appearance: 'المظهر',
    fontSize: 'حجم الخط',
    small: 'صغير',
    medium: 'متوسط',
    large: 'كبير',
    reportHeader: 'ترويسة التقارير وتخصيص الشعار',
    logo: 'صورة / شعار الترويسة',
    logoPlaceholder: 'شعار',
    removeLogo: 'حذف الشعار',
    headerAlignment: 'محاذاة الترويسة',
    center: 'في الوسط (توسيط)',
    right: 'إلى اليمين',
    left: 'إلى اليسار',
    headerFontSize: 'حجم خط الترويسة',
    headerTextColor: 'لون خط الترويسة',
    userName: 'اسم المستخدم / التطبيق',
    userPhone: 'رقم الهاتف',
    userAddress: 'العنوان',
    saveSettings: 'حفظ إعدادات الترويسة',
    manageTransactions: 'إدارة وتصفية العمليات',
    openManager: '🔍 فتح مدير العمليات وتصفية البحث',
    currencies: 'العملات والبنوك',
    mainCurrency: 'العملة الرئيسية',
    manageCurrencies: 'إدارة العملات',
    banks: 'البنوك',
    manageBanks: 'البنوك',
    dataBackup: 'البيانات والنسخ الاحتياطي والتهيئة',
    exportBackup: '💾 تصدير نسخة احتياطية',
    restoreBackup: '📂 استعادة نسخة',
    resetApp: '⚠️ تهيئة التطبيق (حذف كل البيانات)',
    confirmReset: 'لتأكيد العملية اكتب الكلمة: حذف',
    resetConfirmMessage: 'مسح وتفريغ كل البيانات الآن',
    writeConfirmWord: 'اكتب كلمة: حذف',
    newSubTypeName: 'اسم التفاصيل الجديد',
newSubTypeNamePlaceholder: 'مثال: عمولات',
newExpenseTypeName: 'اسم نوع المصروف الجديد',
newExpenseTypePlaceholder: 'مثال: مصاريف تسويق',
newItemName: 'اسم البند الجديد',
newItemPlaceholder: 'مثال: إعلانات',
accountNamePlaceholder: 'مثال: أحمد محمد',
phoneOptional: 'رقم الهاتف (اختياري)',
resetWarning: '⚠️ تحذير: سيتم حذف جميع البيانات نهائياً!',
editAccount: 'تعديل بيانات الحساب',
email: 'البريد الإلكتروني',

    // التقارير
    reportsHub: '📊 مركز التقارير المالية والرسوم البيانية',
    reportType: 'نوع التقرير المطلوب',
    generalReport: 'تقرير ملخص عمومي',
    incomeReport: 'تقرير الإيرادات والدخل التفصيلي',
    expenseReport: 'تقرير المصروفات والنفقات التفصيلي',
    accountReport: 'تقرير كشف حساب تفصيلي',
    chartReport: '📊 تقرير الرسم البياني (دائري / أعمده)',
    chartType: 'شكل الرسم البياني',
    pieChart: 'دائري (Pie Chart)',
    barChart: 'أعمده (Bar Chart)',
    chartSubject: 'موضوع تقرير الرسم البياني',
    allOverview: 'كل العمليات (مقارنة الإيرادات بالمصروفات)',
    incomeByType: 'الإيرادات حسب نوع الإيراد',
    incomeDetail: 'تفصيلي بنوع الدخل (رواتب، إيجارات، إلخ)',
    expenseByType: 'المصروفات حسب نوع المصروف',
    expenseByItem: 'تفصيلي ببند المصروف',
    filterByExpenseType: 'تصفية بنوع مصروف معين (اختياري)',
    allExpenseTypes: 'جميع أنواع المصروفات',
    selectAccount: 'اختر الحساب المطلوب',
    fromDate: 'من تاريخ',
    toDate: 'إلى تاريخ',
    generateReport: '🔍 عرض التقرير الآن',
    printReport: '🖨️ طباعة',
    printDraft: '📄 طباعة مسودة',
    exportExcel: '📊 تصدير Excel',
    totalIncome: 'إجمالي الإيرادات',
    totalExpense: 'إجمالي المصروفات',
    netProfitLoss: 'صافي الربح/الخسارة',
    noData: 'لا توجد بيانات',
    allCurrencies: 'جميع العملات',
    accountStatement: 'كشف حساب',
    ledger: 'كشف الحركات',
    debit: 'مدين (له)',
    credit: 'دائن (عليه)',
    debtMechanismCredit: 'آجل',
    runningBalance: 'الرصيد التراكمي',
    currentBalance: 'الرصيد الحالي / النهائي',
    settlementBadge: 'تسوية',
    
    // أزرار إضافية
    addBank: '＋ بنك',
    addSubType: '＋ إضافة تفاصيل',
    addExpenseType: '＋ مصروف جديد',
    addExpenseItem: '＋ إضافة بند',
    addAccountQuick: '＋ حساب',
    addCurrency: '➕ إضافة عملة جديدة',
    currencyCode: 'رمز العملة (مثال: EUR)',
    currencyName: 'اسم العملة (مثال: يورو)',
    setMainCurrency: 'تثبيت رئيسية',
    availableCurrencies: 'قائمة العملات المتاحة:',
    newBank: 'اسم البنك الجديد',
    addBankButton: '＋ إضافة',
    noBanks: 'لا توجد بنوك مسجلة',
    
    // شاشة تعديل العملية
    editTransaction: 'تعديل العملية المحاسبية',
    editMode: 'نوع التعديل المتقدم',
    normalEdit: 'تعديل بيانات فقط (المبلغ، التاريخ، الحساب المقابل)',
    transferAccount: 'تحويل العملية من الحساب الحالي إلى حساب آخر',
    selectNewAccount: 'اختر الحساب الجديد المحول إليه العملية',
    saveEdit: 'حفظ التعديلات',
    noParty: 'بدون حساب',
    help: '📖 دليل المساعدة',
helpTitle: '📖 الدليل الشامل لتطبيق محاسبي',
helpIntro: 'يهدف هذا الدليل إلى توضيح آلية عمل التطبيق بطريقة مبسطة، مع شرح الفروقات الجوهرية بين الإيرادات والمصروفات والمديونيات لتجنب الأخطاء المحاسبية.',
helpCoreConcepts: '🧠 المفاهيم الأساسية',
helpIncome: '💰 الإيرادات (الدخل)',
helpIncomeDesc: 'تستخدم لإضافة أي مبلغ نقدي أو بنكي يدخل إلى حسابك **ليس** التزاماً عليك تجاه أحد. مثل: الراتب، أرباح المبيعات النقدية، الهدايا، الإيجارات المحصلة نقداً.',
helpExpense: '💸 المصروفات (النفقات)',
helpExpenseDesc: 'تستخدم لإضافة أي مبلغ نقدي أو بنكي يخرج من حسابك **ليس** استحقاقاً لك تجاه أحد. مثل: شراء مستلزمات نقداً، دفع فواتير، مصاريف شخصية.',
helpDebt: '🤝 المديونيات (الآجل)',
helpDebtDesc: 'تستخدم لتسجيل **جميع** العمليات الآجلة (سلع أو خدمات أو مبالغ) التي تتم دون قبض/دفع نقدي فوري. وتنقسم إلى:',
helpDebtOut: '• مديونية علينا (Payable): التزامات عليك للغير (أنت المدين).',
helpDebtIn: '• مديونية لنا (Receivable): استحقاقات لك عند الغير (أنت الدائن).',
helpSettlement: '⚖️ السداد والتسوية والعفو',
helpSettlementDesc: 'من تبويب المديونية يمكنك:',
helpSettleCash: '• **سداد نقدي/بنكي**: تخفيض الدين مع تغيير رصيد الصندوق/البنك.',
helpSettleForgive: '• **عفو / إسقاط**: تخفيض الدين دون تغيير الصندوق/البنك (مثل إسقاط دين).',
helpSettleOffset: '• **تسوية (مقاصة)**: تخفيض الدين عبر طرف آخر (حساب وسيط) دون تأثير مباشر على الصندوق الرئيسي.',
helpAutoSettle: '🔗 التسوية التلقائية (في الإيراد/المصروف)',
helpAutoSettleDesc: 'عند إضافة إيراد أو مصروف مع اختيار طرف (شخص/جهة) وطريقة الدفع "نقد" أو "بنك"، يقوم التطبيق أوتوماتيكياً بإنشاء قيد تسوية داخلي لضبط رصيد الطرف دون الحاجة لإضافة مديونية يدوية. هذا يضمن دقة كشف الحساب للطرف.',
helpReports: '📊 التقارير',
helpReportsDesc: 'وفرنا 5 أنواع رئيسية:',
helpRep1: '• تقرير عمومي (ملخص الدخل/المصروف).',
helpRep2: '• تقرير الإيرادات التفصيلي (حسب النوع والبند).',
helpRep3: '• تقرير المصروفات التفصيلي + شجرة المصروفات.',
helpRep4: '• تقرير المديونية (لكل حساب واتجاه).',
helpRep5: '• كشف حساب تفصيلي مع الرصيد التراكمي.',
helpRep6: '• رسوم بيانية (دائري / أعمدة) للمقارنات.',
helpTips: '💡 نصائح ذهبية',
helpTip1: '⚠️ لا تستخدم شاشة الإيراد/المصروف لتسجيل الديون الآجلة. استخدم شاشة المديونية.',
helpTip2: '📅 حدد تاريخ الاستحقاق في المديونية لتفعيل التنبيهات.',
helpTip3: '🔄 عند تعديل عملية، يتم إعادة بناء تسوياتها التلقائية تلقائياً دون التأثير على العمليات الأخرى.',
helpTip4: '💾 قم بعمل نسخة احتياطية دورية من الإعدادات.',
helpClose: 'إغلاق الدليل',
    // شاشة إدارة العمليات
    manageTransactionsTitle: 'إدارة وتعديل العمليات المحاسبية',
    searchPlaceholder: '🔎 ابحث بالبيان أو المبلغ...',
    filterFromDate: 'من تاريخ:',
    filterToDate: 'إلى تاريخ:',
    noMatchingTx: 'لا توجد عمليات مطابقة لخيارات البحث.',
    unknown: 'بدون بيان',
    transferType: 'تحويل',
    all: 'الكل',
    reportOperationsPeriod: 'تقرير العمليات لفترة',
    reportOperationsTitle: 'تقرير جميع العمليات خلال الفترة',
    expenseItemFilter: 'اختر بند المصروف',
    allExpenseItems: 'جميع البنود',
    allExpenseTypesOption: 'جميع الأنواع',
    reportTypeFilterLabel: 'اختر نوع المصروف المطلوب',
    reportIncomeTypeFilterLabel: 'اختر نوع الإيراد المطلوب',
    debtDirectionLabel: 'اختر اتجاه المديونية',
    reportDisplayModeLabel: 'طريقة عرض التقرير',
    reportNormalMode: 'تقرير إجمالي / عادي',
    reportDetailMode: 'تقرير تفصيلي بجميع العمليات',
    reportChartMode: 'تقرير مع رسم بياني',
    draftReportTitle: 'مسودة تقرير مالي',
    chartDataTitle: 'بيانات الرسم البياني',
    chartPercentage: 'النسبة',
  },
  en: {
appLock: '🔒 App Lock',
setPassword: 'Set Password',
changePassword: 'Change Password',
enterCurrentPassword: 'Enter current password',
enterNewPassword: 'Enter new password',
confirmNewPassword: 'Confirm new password',
passwordMismatch: 'Passwords do not match',
passwordSetSuccess: 'Password set successfully',
passwordChangedSuccess: 'Password changed successfully',
passwordRemoved: 'App lock removed',
wrongPassword: 'Wrong password',
unlockApp: 'Unlock App',
enterPasswordToUnlock: 'Enter password to unlock',
    forgotPassword: 'Forgot password?',
enterEmailToReset: 'Enter your registered email to reset password',
resetPassword: 'Reset Password',
emailNotFound: 'Email not registered',
tempPasswordSent: 'A temporary password has been sent to your email (you can change it after login)',
tempPassword: 'Temporary Password',
    // عام
    appName: 'Mahaseby',
    home: 'Home',
    add: 'Add',
    reports: 'Reports',
    expense: 'Expense',
    income: 'Income',
    debt: 'Debt',
    transfer: 'Transfer',
    settings: 'Settings',
    accounts: 'Accounts',
    transactions: 'Transactions',
    save: 'Save',
    cancel: 'Cancel',
    delete: 'Delete',
    edit: 'Edit',
    addAccount: 'Add Account',
    search: 'Search',
    from: 'From',
    to: 'To',
    amount: 'Amount',
    currency: 'Currency',
    date: 'Date',
    description: 'Description',
    type: 'Type',
    balance: 'Balance',
    total: 'Total',
    profit: 'Profit',
    loss: 'Loss',
    cash: 'Cash',
    bank: 'Bank',
    credit: 'Credit',
    debtMechanismCredit: 'On Credit',
    party: 'Party',
    
    // ... باقي المفاتيح ...
    
  langLabel: '🌐 Lang',

    // الصفحات
    homeTitle: 'Mahaseby — Dashboard',
    addTransaction: 'Add Transaction',
    addIncome: 'Add Income',
    addExpense: 'Add Expense',
    // أضف داخل كائن ar
help: '📖 Help Guide',
helpTitle: '📖 Mahaseby Complete Guide',
helpIntro: 'This guide explains how the app works, highlighting key differences between Income, Expense, and Debt to avoid accounting errors.',
helpCoreConcepts: '🧠 Core Concepts',
helpIncome: '💰 Income (Revenue)',
helpIncomeDesc: 'Use this for any cash or bank money coming IN that is NOT an obligation on you. E.g., Salary, cash sales, gifts, cash rent received.',
helpExpense: '💸 Expenses',
helpExpenseDesc: 'Use this for any cash or bank money going OUT that is NOT a receivable for you. E.g., Buying supplies, paying bills, personal expenses.',
helpDebt: '🤝 Debts (Credit)',
helpDebtDesc: 'Use this to record ALL credit transactions (goods/services/money) without immediate cash/bank exchange. Divided into:',
helpDebtOut: '• Payable (Debt on Us): Obligations to others (You owe).',
helpDebtIn: '• Receivable (Debt to Us): Entitlements from others (You are owed).',
helpSettlement: '⚖️ Settlement, Forgiveness & Offsetting',
helpSettlementDesc: 'From the Debt tab you can:',
helpSettleCash: '• **Cash/Bank Payment**: Reduces debt and affects cash/bank balance.',
helpSettleForgive: '• **Forgiveness / Write-off**: Reduces debt without affecting cash/bank (e.g., debt forgiveness).',
helpSettleOffset: '• **Settlement (Offset)**: Reduces debt via a third-party account (bearer) without direct cash/bank impact.',
helpAutoSettle: '🔗 Automatic Settlement (in Income/Expense)',
helpAutoSettleDesc: 'When adding Income/Expense with a selected party and "Cash" or "Bank" payment method, the app automatically creates an internal settlement entry. This ensures the party\'s account statement is always accurate without manual debt entries.',
helpReports: '📊 Reports',
helpReportsDesc: 'We provide 5 main types:',
helpRep1: '• Summary Report (Income vs Expense).',
helpRep2: '• Detailed Income Report (by type and sub-type).',
helpRep3: '• Detailed Expense Report + Expense Tree.',
helpRep4: '• Detailed Debt Report (per account and direction).',
helpRep5: '• Detailed Account Statement with running balance.',
helpRep6: '• Charts (Pie/Bar) for comparisons.',
helpTips: '💡 Golden Tips',
helpTip1: '⚠️ Do NOT use Income/Expense screens for credit debts. Use the Debt screen.',
helpTip2: '📅 Set due dates in debts to activate notifications.',
helpTip3: '🔄 When editing a transaction, its automatic settlements are rebuilt automatically.',
helpTip4: '💾 Regularly backup your data from Settings.',
helpClose: 'Close Guide',
// أضف داخل كائن en
newSubTypeName: 'New Sub-type Name',
newSubTypeNamePlaceholder: 'e.g. Commissions',
newExpenseTypeName: 'New Expense Type Name',
newExpenseTypePlaceholder: 'e.g. Marketing',
newItemName: 'New Item Name',
newItemPlaceholder: 'e.g. Ads',
accountNamePlaceholder: 'e.g. Ahmed Mohamed',
phoneOptional: 'Phone (Optional)',
resetWarning: '⚠️ Warning: All data will be permanently deleted!',
editAccount: 'Edit Account',
email: 'Email',
    generalExpensesLabel: 'General Expenses',
    debtManagement: 'Debt Management',
    transferMoney: 'Transfer Money',
    accountsManagement: 'Accounts & Parties',
    allTransactions: 'All Transactions',
    settingsTitle: 'Settings',
    
    // أزرار سريعة
    quickExpense: 'Expense',
    quickIncome: 'Income',
    quickDebt: 'Debt',
    quickTransfer: 'Transfer',
    
    // التنقل السفلي
    navHome: 'Home',
    navAdd: 'Add',
    navReports: 'Reports',
    
    // شاشة الرئيسية
    recentTransactions: 'Recent Transactions',
    viewAll: 'View All',
    transaction: 'Transaction',
    noTransactions: 'No transactions yet',
    forUs: 'Receivable',
    onUs: 'Payable',
    availableLiquidity: 'Available Liquidity (Cash/Banks)',
    
    // رسائل
    enterAmount: 'Please enter amount',
    amountMustBeNumber: 'Amount must contain only numbers',
    amountGreaterThanZero: 'Amount must be greater than zero',
    saveSuccess: 'Saved successfully',
    deleteConfirm: 'Are you sure you want to delete this transaction?',
    deleteSuccess: 'Transaction deleted successfully',
    noAccounts: 'No accounts registered',
    noTransactionsFound: 'No matching transactions',
    transactionNotFound: 'Transaction not found',
    accountNotFound: 'Account not found.',
    noPhone: 'No phone',
    code: 'Code',
    unknown: 'Unknown',
    hideSettlements: 'Hide Settlement Transactions',
    showSettlements: 'Show Settlement Transactions',
    noTransactionsForAccount: 'No transactions for this account match the current filter.',
    
    // العمليات
    incomeTypesList: ['Salaries & Wages', 'Services', 'Sales & Profits', 'Rents', 'Gifts', 'Other'],
    incomeSubTypesList: ['Salaries & Wages', 'Services', 'Sales & Profits', 'Rents', 'Gifts', 'Other'],
    expenseTypesList: ['General Expenses', 'Personal Expenses', 'Family', 'Investments', 'Assets'],
    about: 'About Us',
    // شاشة الإيراد
    incomeType: 'Income Type',
    incomeSubType: 'Income Sub-type',
    toAccount: 'To Account (Receipt Method)',
    accountPartyOptional: 'Account/Party (Optional for Cash)',
    enterIncomeDescription: 'Enter income description...',
    selectAccount: 'Select Counterparty',
    addAccountQuick: '＋ Account',
    creditPartyRequired: 'Debtor Name (Required)',
    toBank: 'To Bank',
    
    // شاشة المصروف
    expenseType: 'Expense Type',
    expenseItem: 'Expense Item',
    fromAccount: 'Payment Method / From Account',
    accountPartyOptionalExpense: 'Payee (Optional)',
    enterExpenseDescription: 'Enter expense description...',
    saveExpense: 'Save Expense',
    addExpenseType: '＋ New Expense',
    addExpenseItem: '＋ Add Item',
    fromBank: 'From Bank',
    creditorRequired: 'Supplier/Creditor (Required)',
    
    // شاشة المديونية
    debtOut: 'Payable',
    debtIn: 'Receivable',
    debtSettlement: 'Settle Debt',
    debtor: 'Creditor (Payable to)',
    creditor: 'Debtor (Receivable from)',
    debtMechanism: 'Debt Mechanism',
    dueDate: 'Due Date (Optional)',
    enableNotification: 'Enable Due Date Notification',
    notifyDays: 'Notify Before (Days)',
    registerDate: 'Registration Date',
    saveDebt: 'Save Debt',
    settleDebt: 'Settle Debt',
    settlementBalanceNotice: 'Actual balance for this debt',
    paymentType: 'Settlement Type',
    settlement: 'Settlement (Offsetting)',
    forgiveness: 'Forgiveness / Write-off',
    debtOutRegistration: 'Register Payable',
    debtInRegistration: 'Register Receivable',
    debtDescriptionPlaceholder: 'Debt description...',
    settlementDirection: 'Settlement Direction',
    settleDebtOutDescription: 'Settle Payable (We pay)',
    settleDebtInDescription: 'Settle Receivable (We receive)',
    settlementAmount: 'Amount to settle',
    settlementDescriptionPlaceholder: 'Settlement description...',
    cashReceipt: 'Cash Receipt',
    cashPayment: 'Cash Payment',
    bankTransfer: 'Bank Transfer',
    
    // شاشة التحويل
    enterTransferDescription: 'Enter transfer description...',
    saveTransfer: 'Save Transfer',
    
    // شاشة الحسابات
    newAccountPlaceholder: 'New account/person name',
    accountsList: 'Accounts List',
    
    // شاشة العمليات
    searchPlaceholder: '🔎 Search all transactions...',
    
    // شاشة الإعدادات
    appearance: 'Appearance',
    fontSize: 'Font Size',
    small: 'Small',
    medium: 'Medium',
    large: 'Large',
    reportHeader: 'Report Header & Logo',
    logo: 'Logo Image',
    logoPlaceholder: 'Logo',
    removeLogo: 'Remove Logo',
    headerAlignment: 'Header Alignment',
    center: 'Center',
    right: 'Right',
    left: 'Left',
    headerFontSize: 'Header Font Size',
    headerTextColor: 'Header Text Color',
    userName: 'User / App Name',
    userPhone: 'Phone Number',
    userAddress: 'Address',
    saveSettings: 'Save Header Settings',
    manageTransactions: 'Manage & Filter Transactions',
    openManager: '🔍 Open Transaction Manager',
    currencies: 'Currencies & Banks',
    mainCurrency: 'Main Currency',
    manageCurrencies: 'Manage Currencies',
    banks: 'Banks',
    manageBanks: 'Banks',
    dataBackup: 'Data Backup & Reset',
    exportBackup: '💾 Export Backup',
    restoreBackup: '📂 Restore Backup',
    resetApp: '⚠️ Reset App (Delete All Data)',
    confirmReset: 'To confirm, type the word: delete',
    resetConfirmMessage: 'Clear All Data Now',
    writeConfirmWord: 'Type: delete',
    
    // التقارير
    reportsHub: '📊 Financial Reports & Charts',
    reportType: 'Report Type',
    generalReport: 'Summary Report',
    incomeReport: 'Income Report',
    expenseReport: 'Expense Report',
    accountReport: 'Account Statement',
    chartReport: '📊 Chart Report (Pie/Bar)',
    chartType: 'Chart Type',
    pieChart: 'Pie Chart',
    barChart: 'Bar Chart',
    chartSubject: 'Chart Subject',
    allOverview: 'All Transactions (Income vs Expense)',
    incomeByType: 'Income by Type',
    incomeDetail: 'Income Detail (Salaries, Rents, etc.)',
    expenseByType: 'Expense by Type',
    expenseByItem: 'Expense by Item',
    filterByExpenseType: 'Filter by Expense Type (Optional)',
    allExpenseTypes: 'All Expense Types',
    selectAccount: 'Select Account',
    fromDate: 'From Date',
    toDate: 'To Date',
    generateReport: '🔍 Generate Report',
    printReport: '🖨️ Print',
    printDraft: '📄 Print Draft',
    exportExcel: '📊 Export Excel',
    totalIncome: 'Total Income',
    totalExpense: 'Total Expense',
    netProfitLoss: 'Net Profit/Loss',
    noData: 'No data',
    allCurrencies: 'All Currencies',
    accountStatement: 'Account Statement',
    ledger: 'Ledger',
    debit: 'Debit (To)',
    credit: 'Credit (From)',
    runningBalance: 'Running Balance',
    currentBalance: 'Current / Closing Balance',
    settlementBadge: 'Settlement',
    
    // أزرار إضافية
    addBank: '＋ Bank',
    addSubType: '＋ Add Sub-type',
    addExpenseType: '＋ New Expense',
    addExpenseItem: '＋ Add Item',
    addAccountQuick: '＋ Account',
    addCurrency: '➕ Add New Currency',
    currencyCode: 'Currency Code (e.g. EUR)',
    currencyName: 'Currency Name (e.g. Euro)',
    setMainCurrency: 'Set as Main',
    availableCurrencies: 'Available Currencies:',
    newBank: 'New Bank Name',
    addBankButton: '＋ Add',
    noBanks: 'No banks registered',
    
    // شاشة تعديل العملية
    editTransaction: 'Edit Transaction',
    editMode: 'Advanced Edit Mode',
    normalEdit: 'Edit Data Only (Amount, Date, Counterparty)',
    transferAccount: 'Transfer Transaction to Another Account',
    selectNewAccount: 'Select New Account',
    saveEdit: 'Save Changes',
    noParty: 'No Account',
    
    // شاشة إدارة العمليات
    manageTransactionsTitle: 'Manage & Edit Transactions',
    searchPlaceholder: '🔎 Search by description or amount...',
    filterFromDate: 'From Date:',
    filterToDate: 'To Date:',
    noMatchingTx: 'No transactions match your filters.',
    unknown: 'No description',
    transferType: 'Transfer',
    all: 'All',
    reportOperationsPeriod: 'Operations for Period',
    reportOperationsTitle: 'All Operations During the Period',
    expenseItemFilter: 'Select Expense Item',
    allExpenseItems: 'All Items',
    allExpenseTypesOption: 'All Types',
    reportTypeFilterLabel: 'Select Expense Type',
    reportIncomeTypeFilterLabel: 'Select Income Type',
    debtDirectionLabel: 'Select Debt Direction',
    reportDisplayModeLabel: 'Report Display Mode',
    reportNormalMode: 'Summary / Standard Report',
    reportDetailMode: 'Detailed Report — All Transactions',
    reportChartMode: 'Report with Chart',
    draftReportTitle: 'Financial Report Draft',
    chartDataTitle: 'Chart Data',
    chartPercentage: 'Percentage',
  }
};

function t(key) {
  return translations[currentLang][key] || key;
}

function toggleLanguage() {
  currentLang = currentLang === 'ar' ? 'en' : 'ar';
  localStorage.setItem('mahaseby_lang', currentLang);
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
  
  // تحديث زر اللغة مباشرة
  const langLabel = document.getElementById('langLabel');
  if (langLabel) langLabel.textContent = t('langLabel');
  
  updateUILanguage();
  const currentScreen = decodeURIComponent(location.hash.slice(1) || 'home');
  render(currentScreen);
  toast(currentLang === 'ar' ? '🌐 تم تبديل اللغة إلى العربية' : '🌐 Switched to English');
}
function updateUILanguage() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    el.textContent = t(key);
  });
  document.title = t('appName');
  const brandText = document.querySelector('.brand-text b');
  if (brandText) brandText.textContent = t('appName');
  const navButtons = document.querySelectorAll('.bottom-nav button');
  if (navButtons.length >= 3) {
    const homeBtn = navButtons[0];
    const addBtn = navButtons[1];
    const reportsBtn = navButtons[2];
    if (homeBtn) {
      const small = homeBtn.querySelector('small');
      if (small) small.textContent = t('navHome');
    }
    if (addBtn) {
      const small = addBtn.querySelector('small');
      if (small) small.textContent = t('navAdd');
    }
    if (reportsBtn) {
      const small = reportsBtn.querySelector('small');
      if (small) small.textContent = t('navReports');
    }
  }
}

// ===================== باقي الكود (دوال التطبيق الأساسية) =====================
// ... (هنا باقي دوال التطبيق مثل DEFAULT_CURRENCIES, INCOME_TYPES, SYSTEM_ACCOUNTS, إلخ)

// ملاحظة: يجب أن تبقى الثوابت والدوال الأخرى كما هي، ولكن تم تعديل دوال العرض فقط.
// نظراً للطول، سيتم إدراج الدوال المعدلة فقط، والباقي يبقى كما هو في ملفك الأصلي.
// لكنني سأعطي الكود الكامل للملف في الرد التالي.

const DEFAULT_CURRENCIES = [
  { code: 'USD', name: 'الدولار الأمريكي' },
  { code: 'SAR', name: 'الريال السعودي' },
  { code: 'YER', name: 'الريال اليمني' }
];

// تصنيفات الإيراد والدخل الأساسية
const INCOME_TYPES = ['رواتب واجور', 'خدمات', 'مبيعات وارباح', 'ايجارات', 'هدايا', 'اخرى'];
const INCOME_INCOME_TYPES = ['رواتب واجور', 'خدمات', 'مبيعات وارباح', 'ايجارات', 'هدايا', 'اخرى'];

// الحسابات النظامية الأساسية
const SYSTEM_ACCOUNTS = {
  CASH: { id: 'SYS-CASH', code: '1100', name: 'الصندوق', type: 'cash' },
  BANKS: { id: 'SYS-BANKS', code: '1200', name: 'البنوك', type: 'bank' },
  INCOME: { id: 'SYS-INCOME', code: '4100', name: 'الإيرادات', type: 'income' },
  EXPENSE: { id: 'SYS-EXPENSE', code: '5100', name: 'المصروفات', type: 'expense' },
  CAPITAL: { id: 'SYS-CAPITAL', code: '3100', name: 'رأس المال / الرصيد الافتتاحي', type: 'equity' },
  WITHDRAWALS: { id: 'SYS-WITHDRAWALS', code: '3200', name: 'المسحوبات الشخصية', type: 'equity' }
};

// البنود الافتراضية المخصصة لكل نوع مصروف
const DEFAULT_EXPENSE_STRUCTURE = {
  'مصاريف عمومية': ['رواتب للموظفين', 'إيجارات', 'كهرباء', 'ماء', 'اخرى'],
  'مصاريف شخصية': ['عام', 'طعام', 'شراب', 'ملابس', 'مواصلات', 'ترفيه', 'تعليم', 'هاتف', 'اخرى'],
  'عائلة': ['أب', 'أم', 'أخ', 'أخت', 'الاولاد', 'الزوجة'],
  'استثمارات': ['عام'],
  'أصول': ['عام']
};

let currentDebtTab = 'debtOut';




function checkDueDateAlerts() {
  const todayDate = new Date(today());
  db.transactions.forEach(t => {
    if (t.hasDueDate && t.dueDate && t.notifyBeforeDays) {
      const due = new Date(t.dueDate);
      const diffDays = Math.ceil((due - todayDate) / (1000 * 60 * 60 * 24));
      
      if (diffDays <= Number(t.notifyBeforeDays) && diffDays >= 0) {
        toast(`⚠️ تنبيه استحقاق: العملية "${t.description || t.incomeType || t.expenseType}" تستحق خلال ${diffDays} يوم/أيام (بتاريخ ${t.dueDate})`, 'error');
      }
    }
  });
}

const screenEl = document.getElementById('screen');
let toastTimer;
let currentChartInstance = null;
(function injectCustomStyles() {
  const style = document.createElement('style');
  style.innerHTML = `
    /* ===== الأنماط العامة ===== */
    .report-header-box { border: 2px solid var(--navy, #0b132b); border-radius: 8px; padding: 15px; margin-bottom: 20px; background: #f8fafc; }
    .report-title-main { text-align: center; font-size: 1.4rem; font-weight: bold; margin: 10px 0; color: var(--navy, #0b132b); }
    .report-period-box { display: inline-block; border: 1px dashed #3b82f6; background: #eff6ff; padding: 6px 16px; border-radius: 6px; font-weight: bold; font-size: 1.05rem; color: #1e40af; margin: 10px auto; }
    .report-exportable-table { width: 100%; border-collapse: collapse; margin-top: 15px; }
    .report-exportable-table th { background-color: #1e293b !important; color: #ffffff !important; padding: 10px; border: 1px solid #0f172a; font-weight: bold; text-align: right; }
    .report-exportable-table td { padding: 8px 10px; border: 1px solid #cbd5e1; text-align: right; }
    .report-exportable-table tr:nth-child(even) { background-color: #f1f5f9; }
    .logo-preview-box { max-height: 80px; max-width: 100px; object-fit: contain; margin-top: 8px; border-radius: 6px; border: 1px dashed #ccc; }

    .summary-box-card { background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 8px; padding: 12px; margin-top: 15px; }
    .summary-box-title { font-weight: bold; font-size: 1.05rem; margin-bottom: 8px; color: #0f172a; border-bottom: 2px solid #3b82f6; padding-bottom: 4px; }
    .summary-item-row { display: flex; justify-content: space-between; padding: 6px 0; border-bottom: 1px dashed #e2e8f0; font-size: 0.95rem; }
    .summary-item-row:last-child { border-bottom: none; }

    .chart-container-box { position: relative; width: 100%; min-height: 320px; margin-top: 15px; background: #fff; padding: 10px; border-radius: 8px; border: 1px solid #e2e8f0; }

    /* ===== تبويبات إضافة عملية (دخل/مصروف) - تصميم احترافي ===== */
    .tab-toggle-container {
      display: flex;
      background: #f1f5f9;
      border-radius: 16px;
      padding: 6px;
      margin-bottom: 20px;
      gap: 8px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.5);
    }

    .tab-toggle-btn {
      flex: 1;
      padding: 12px 16px;
      border: none;
      background: transparent;
      color: #475569;
      font-weight: 600;
      font-size: 0.95rem;
      border-radius: 12px;
      cursor: pointer;
      transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      letter-spacing: 0.3px;
      position: relative;
      overflow: hidden;
    }

    .tab-toggle-btn:hover:not(.active-expense):not(.active-income):not(.active-settle) {
      background: rgba(255, 255, 255, 0.6);
      color: #0f172a;
      transform: scale(1.02);
    }

    .tab-toggle-btn.active-expense,
    .tab-toggle-btn.active-income,
    .tab-toggle-btn.active-settle {
      color: #ffffff;
      font-weight: 700;
      box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
      transform: scale(1.02);
    }

    .tab-toggle-btn.active-expense {
      background: linear-gradient(145deg, #e11d48, #be123c);
      box-shadow: 0 8px 24px rgba(225, 29, 72, 0.35);
    }

    .tab-toggle-btn.active-income {
      background: linear-gradient(145deg, #059669, #047857);
      box-shadow: 0 8px 24px rgba(5, 150, 105, 0.35);
    }

    .tab-toggle-btn.active-settle {
      background: linear-gradient(145deg, #2563eb, #1d4ed8);
      box-shadow: 0 8px 24px rgba(37, 99, 235, 0.35);
    }

    .tab-toggle-btn:active {
      transform: scale(0.96);
      transition-duration: 0.1s;
    }

    /* ===== تنبيه رصيد المديونية ===== */
    .debt-balance-notice {
      background: #e0f2fe;
      border: 1px dashed #0284c7;
      color: #0369a1;
      padding: 10px;
      border-radius: 8px;
      font-weight: bold;
      margin-bottom: 12px;
      font-size: 0.95rem;
      text-align: center;
    }

    /* ===== الأزرار السريعة (الرئيسية) - تصميم احترافي ===== */
    .btn-quick {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      padding: 14px 16px;
      border: none;
      border-radius: 16px;
      color: #ffffff;
      font-weight: 700;
      font-size: 1rem;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      cursor: pointer;
      position: relative;
      overflow: hidden;
      width: 100%;
      letter-spacing: 0.3px;
      border: 1px solid rgba(255, 255, 255, 0.1);
    }

    .btn-quick::before {
      content: '';
      position: absolute;
      top: 0;
      left: -100%;
      width: 200%;
      height: 100%;
      background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.15), transparent);
      transform: skewX(-25deg);
      transition: left 0.6s ease;
    }

    .btn-quick:hover::before {
      left: 100%;
    }

    .btn-quick:hover {
      transform: translateY(-3px) scale(1.02);
      box-shadow: 0 12px 32px rgba(0, 0, 0, 0.25);
    }

    .btn-quick:active {
      transform: scale(0.96);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
      transition-duration: 0.1s;
    }

    .btn-quick .icon {
      font-size: 1.6rem;
      line-height: 1;
      filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.15));
    }

    .btn-quick .label {
      font-size: 1.05rem;
      font-weight: 700;
      text-shadow: 0 1px 2px rgba(0, 0, 0, 0.15);
    }

    /* ألوان كل زر */
    .btn-quick.expense {
      background: linear-gradient(145deg, #e11d48, #be123c);
      box-shadow: 0 8px 24px rgba(225, 29, 72, 0.35);
    }
    .btn-quick.expense:hover {
      background: linear-gradient(145deg, #f43f5e, #be123c);
      box-shadow: 0 12px 32px rgba(225, 29, 72, 0.5);
    }

    .btn-quick.income {
      background: linear-gradient(145deg, #059669, #047857);
      box-shadow: 0 8px 24px rgba(5, 150, 105, 0.35);
    }
    .btn-quick.income:hover {
      background: linear-gradient(145deg, #10b981, #047857);
      box-shadow: 0 12px 32px rgba(5, 150, 105, 0.5);
    }

    .btn-quick.debt {
      background: linear-gradient(145deg, #6b21a5, #4c1d95);
      box-shadow: 0 8px 24px rgba(107, 33, 165, 0.35);
    }
    .btn-quick.debt:hover {
      background: linear-gradient(145deg, #7c3aed, #4c1d95);
      box-shadow: 0 12px 32px rgba(107, 33, 165, 0.5);
    }

    .btn-quick.transfer {
      background: linear-gradient(145deg, #2563eb, #1d4ed8);
      box-shadow: 0 8px 24px rgba(37, 99, 235, 0.35);
    }
    .btn-quick.transfer:hover {
      background: linear-gradient(145deg, #3b82f6, #1d4ed8);
      box-shadow: 0 12px 32px rgba(37, 99, 235, 0.5);
    }
  `;
  document.head.appendChild(style);
})();

function today() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function startOfYear() {
  const d = new Date();
  return `${d.getFullYear()}-01-01`;
}

function esc(s) {
  const map = {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'};
  return String(s ?? '').replace(/[&<>"']/g, ch => map[ch]);
}

function money(n) {
  return Number(n || 0).toLocaleString('en-US', {minimumFractionDigits:2, maximumFractionDigits:2});
}

function initDatabase() {
  let data = null;
  try { data = JSON.parse(localStorage.getItem(KEY)); } catch (e) { console.error(e); }
  if (!data) {
    try { data = JSON.parse(localStorage.getItem(OLD)); } catch (e) { console.error(e); }
  }
  data = data || {};
  
  data.accounts = Array.isArray(data.accounts) ? data.accounts : [];
  // الحساب الوحيد الذي يضاف تلقائياً لقائمة الحسابات
  if (!data.accounts.some(a => String(a.name || '').trim() === 'حساب عام')) {
    data.accounts.unshift({ id: 'ACC-GENERAL', code: '1300', name: 'حساب عام', phone: '', email: '', accountType: 'party', createdAt: new Date().toISOString(), isDefaultGeneral: true });
  }
  // تنظيف: إزالة أي حساب نظام (مثل "الإيرادات") تسرب سابقًا إلى قائمة حسابات الأشخاص
  data.accounts = data.accounts.filter(a => a.id !== 'SYS-INCOME' && a.id !== 'SYS-EXPENSE' && a.id !== 'SYS-CASH');
  data.transactions = Array.isArray(data.transactions) ? data.transactions : [];
  data.banks = Array.isArray(data.banks) ? data.banks : [];
  data.currencies = Array.isArray(data.currencies) && data.currencies.length ? data.currencies : [...DEFAULT_CURRENCIES];
  data.mainCurrency = data.currencies.some(c => c.code === data.mainCurrency) ? data.mainCurrency : data.currencies[0].code;
  data.fontSize = data.fontSize || 'medium';

  data.incomeTypes = Array.isArray(data.incomeTypes) && data.incomeTypes.length ? data.incomeTypes : (Array.isArray(data.incomeSubTypes) && data.incomeSubTypes.length ? [...data.incomeSubTypes] : [...INCOME_TYPES]);
  data.incomeSubTypes = Array.isArray(data.incomeSubTypes) ? data.incomeSubTypes : [];

  if (!data.expenseStructure || typeof data.expenseStructure !== 'object') {
    data.expenseStructure = JSON.parse(JSON.stringify(DEFAULT_EXPENSE_STRUCTURE));
  }
  
  data.reportSettings = data.reportSettings || {
    logoUrl: '', headerAlign: 'center', headerFontSize: '16px', headerTextColor: '#0b132b',
    userName: '', userPhone: '', userAddress: '', showHomeExpenseChart: false
  };
  data.reportSettings.showHomeExpenseChart = !!data.reportSettings.showHomeExpenseChart;
  data.showSettlements = data.showSettlements !== undefined ? data.showSettlements : true;

  return data;
}

let db = initDatabase();

function save() {
  try { localStorage.setItem(KEY, JSON.stringify(db)); }
  catch (e) { toast('فشل حفظ البيانات في التخزين المحلي', 'error'); }
}

function toast(message, type='success') {
  const el = document.getElementById('toast');
  if (!el) return;
  clearTimeout(toastTimer);
  el.textContent = message;
  el.className = `show ${type === 'error' ? 'error' : 'success'}`;
  toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

function validAmount(id) {
  const el = document.getElementById(id);
  if (!el) return {ok:false, message:'تعذر العثور على خانة المبلغ'};
  const raw = el.value.trim();
  if (!raw) return {ok:false, message:'أدخل المبلغ أولًا'};
  if (!/^\d+(\.\d+)?$/.test(raw)) return {ok:false, message:'المبلغ يجب أن يحتوي على أرقام فقط'};
  const value = Number(raw);
  if (!Number.isFinite(value) || value <= 0) return {ok:false, message:'المبلغ يجب أن يكون أكبر من صفر'};
  return {ok:true, value};
}

function sanitizeAmountInput(el) {
  let v = el.value.replace(/[^0-9.]/g, '');
  const p = v.indexOf('.');
  if (p >= 0) v = v.slice(0, p + 1) + v.slice(p + 1).replace(/\./g, '');
  el.value = v;
}

function bindAmountInputs() {
  document.querySelectorAll('input.amount-input').forEach(el => {
    if (el.dataset.bound) return;
    el.dataset.bound = '1';
    el.addEventListener('input', () => sanitizeAmountInput(el));
  });
}

function setFont() {
  document.body.classList.remove('font-small','font-large');
  if (db.fontSize === 'small') document.body.classList.add('font-small');
  if (db.fontSize === 'large') document.body.classList.add('font-large');
}

function changeFont(size) {
  db.fontSize = size;
  setFont();
  save();
  render('settings');
  toast('تم تغيير حجم الخط');
}

function currencyName(code) { return db.currencies.find(c => c.code === code)?.name || code; }
function currencySelect(id='currency', value=db.mainCurrency, extraAttrs='') {
  return `<select id="${esc(id)}" class="select" ${extraAttrs}>${db.currencies.map(c => `<option value="${esc(c.code)}" ${c.code===value?'selected':''}>${esc(c.name)} — ${esc(c.code)}</option>`).join('')}</select>`;
}
function accountSelect(id='accSelect', placeholder='اختر الحساب', selectedId='', extraAttrs='') {
  // الافتراضي العام لكل قوائم الحسابات هو «حساب عام».
  // الاستثناء الوحيد هو شاشة السداد، حيث يظهر «حسابنا» ويشير فعليًا إلى حسابنا العام.
  const generalId = getGeneralAccountId();
  const isSettlementAccount = id === 'settleParty';
  const effectiveSelectedId = selectedId || (isSettlementAccount ? generalId : generalId);
  const optionPlaceholder = isSettlementAccount ? 'حسابنا' : placeholder;
  return `<select id="${esc(id)}" class="select account-select-dropdown" ${extraAttrs}>` +
    (isSettlementAccount
      ? `<option value="${esc(generalId)}" selected>حسابنا</option>`
      : `<option value="">${esc(optionPlaceholder)}</option>`) +
    db.accounts.map(a => {
      if (isSettlementAccount && String(a.id) === String(generalId)) return '';
      return `<option value="${esc(a.id)}" ${String(a.id)===String(effectiveSelectedId)?'selected':''}>${esc(a.name)}</option>`;
    }).join('') +
    `</select>`;
}
function field(label,id,type='text',placeholder='',value='') {
  const cls = type === 'number' ? ' amount-input' : '';
  return `<div class="field"><label>${esc(label)}</label><input id="${esc(id)}" class="input${cls}" type="${type}" ${type==='number'?'inputmode="decimal"':''} autocomplete="off" placeholder="${esc(placeholder)}" value="${esc(value)}"></div>`;
}
function bankSelect(id,value='') {
  return `<select id="${esc(id)}" class="select"><option value="">اختر البنك</option>${db.banks.map(b=>`<option value="${esc(b)}" ${b===value?'selected':''}>${esc(b)}</option>`).join('')}</select>`;
}
function bankPicker(id,label) {
  return `<div class="field"><label>${esc(label)}</label><div class="inline">${bankSelect(id)}<button class="mini" onclick="bankModal()">＋ بنك</button></div></div>`;
}
function header(title, back='home', extraRight = '') {
  return `<div class="page-title" style="display:flex; justify-content:space-between; align-items:center;">
    <div>
      <button class="back" onclick="nav('${esc(back)}')">‹</button>
      <h2 style="display:inline-block; margin:0 10px;">${esc(title)}</h2>
    </div>
    <div style="display:flex; gap:8px; align-items:center;">
      ${extraRight}
    </div>
  </div>`;
}
function toggleReportSettlements() {
  if (db.showSettlements === undefined) db.showSettlements = true;
  db.showSettlements = !db.showSettlements;
  save();

  // الحصول على معرف الحساب من الرابط الحالي
  const current = decodeURIComponent(location.hash.slice(1) || 'home');
  if (current.startsWith('accountDetail_')) {
    render(current);
  } else {
    // إذا كنا في صفحة أخرى، نبقى في نفس الصفحة
    render(current);
  }

  toast(`التسويات ${db.showSettlements ? 'ظاهرة' : 'مخفية'}`);
}
function renderTabToggle(active) {
  return `
    <div class="tab-toggle-container">
      <button class="tab-toggle-btn ${active === 'expense' ? 'active-expense' : ''}" onclick="nav('expense')">
        ↑ ${t('expense')}
      </button>
      <button class="tab-toggle-btn ${active === 'income' ? 'active-income' : ''}" onclick="nav('income')">
        ↓ ${t('income')}
      </button>
    </div>
  `;
}

function renderDebtTabToggle(active) {
  return `
    <div class="tab-toggle-container">
      <button class="tab-toggle-btn ${active === 'debtOut' ? 'active-expense' : ''}" onclick="switchDebtTab('debtOut')">
        ↑ مديونية علينا
      </button>
      <button class="tab-toggle-btn ${active === 'debtIn' ? 'active-income' : ''}" onclick="switchDebtTab('debtIn')">
        ↓ مديونية لنا
      </button>
      <button class="tab-toggle-btn ${active === 'settlement' ? 'active-settle' : ''}" onclick="switchDebtTab('settlement')">
        🔄 سداد مديونية
      </button>
    </div>
  `;
}

function updateAllBankSelects(selectedBank = '') {
  const bankSelects = document.querySelectorAll('select[id*="Bank"], select[id*="bank"]');
  bankSelects.forEach(select => {
    const currentVal = select.value;
    select.innerHTML = '<option value="">اختر البنك</option>' + 
      db.banks.map(b => `<option value="${esc(b)}">${esc(b)}</option>`).join('');
    if (selectedBank && db.banks.includes(selectedBank)) {
      select.value = selectedBank;
    } else if (currentVal) {
      select.value = currentVal;
    }
  });
}

/* ===================== إدارة التنقل والنافذة المنبثقة ===================== */
function toggleHeaderDropdown() { document.getElementById('headerDropdownMenu')?.classList.toggle('show'); }
function closeHeaderDropdown() { document.getElementById('headerDropdownMenu')?.classList.remove('show'); }
function toggleFab() { document.getElementById('fabContainer')?.classList.toggle('active'); }
function closeFab() { document.getElementById('fabContainer')?.classList.remove('active'); }

function openModal(title, content) {
  closeModal();
  const modalHtml = `
  <div id="modal" class="modal-overlay active" onclick="if(event.target===this) closeModal()" style="z-index:100000;">
    <div class="modal-content" style="background:#fff; padding:18px; border-radius:12px; max-width:500px; margin:auto; position:relative;">
      <div class="modal-header" style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; border-bottom:1px solid #eee; padding-bottom:8px;">
        <h3 style="margin:0;">${esc(title)}</h3>
        <button class="close-btn" style="border:none; background:none; font-size:1.2rem; cursor:pointer;" onclick="closeModal()">✕</button>
      </div>
      <div class="modal-body">${content}</div>
    </div>
  </div>
`;
  document.body.insertAdjacentHTML('beforeend', modalHtml);
  bindAmountInputs();
}

function closeModal(skipHistory=false) {
  const modal = document.getElementById('modal');
  if (modal) modal.remove();
}

// سجل تنقل صغير خاص بالتطبيق: الشاشة الحالية + شاشة سابقة فقط.
// لا نسمح بتراكم شاشات الجلسة، ويظل الرجوع من الهاتف تحت سيطرة التطبيق.
let mahasebyScreenHistory = [];
let mahasebyBackReturnedToPrevious = false;
function currentScreenName() {
  return decodeURIComponent(location.hash.slice(1) || 'home');
}
function setScreenHistory(name) {
  const clean = name || 'home';
  if (!mahasebyScreenHistory.length) {
    mahasebyScreenHistory = [clean];
    return;
  }
  if (mahasebyScreenHistory[mahasebyScreenHistory.length - 1] === clean) return;
  mahasebyScreenHistory = [mahasebyScreenHistory[mahasebyScreenHistory.length - 1], clean].slice(-2);
}
function nav(name, skipHistory=false) {
  closeFab();
  closeHeaderDropdown();
  const current = currentScreenName();
  if (current === name) return;
  if (!skipHistory) setScreenHistory(name);
  mahasebyBackReturnedToPrevious = false;
  const hash = name === 'home' ? '#home' : '#' + encodeURIComponent(name);
  history.pushState({screen:name, mahaseby:true}, '', hash);
  render(name);
}

window.addEventListener('popstate', () => {
  closeFab();
  closeHeaderDropdown();

  // الرجوع الأول: إغلاق النافذة المنبثقة فقط.
  if (document.getElementById('modal')) {
    closeModal(true);
    const current = currentScreenName();
    history.pushState({screen:current, mahaseby:true}, '', current === 'home' ? '#home' : '#' + encodeURIComponent(current));
    return;
  }

  const current = currentScreenName();
  if (!mahasebyBackReturnedToPrevious && mahasebyScreenHistory.length > 1) {
    const previous = mahasebyScreenHistory[0] || 'home';
    mahasebyScreenHistory = ['home', previous];
    mahasebyBackReturnedToPrevious = true;
    history.pushState({screen:previous, mahaseby:true}, '', previous === 'home' ? '#home' : '#' + encodeURIComponent(previous));
    render(previous);
    return;
  }

  // بعد الرجوع إلى الشاشة السابقة، الرجوع التالي يعيد للرئيسية.
  mahasebyScreenHistory = ['home'];
  mahasebyBackReturnedToPrevious = false;
  history.pushState({screen:'home', mahaseby:true}, '', '#home');
  render('home');
});

const initialScreen = currentScreenName();
mahasebyScreenHistory = [initialScreen];
history.replaceState({screen:initialScreen, mahaseby:true}, '', initialScreen === 'home' ? '#home' : '#' + encodeURIComponent(initialScreen));

/* ===================== المحرك المحاسبي ===================== */
function accountById(id) { return db.accounts.find(a => String(a.id) === String(id)) || null; }
function accountByName(name) { return db.accounts.find(a => String(a.name || '').trim().toLowerCase() === String(name||'').trim().toLowerCase()) || null; }

function ensureAccount(name, extra = {}) {
  const clean = String(name || '').trim();
  if (!clean) return null;
  let acc = accountByName(clean);
  if (acc) return acc;
  const id = `ACC-${Date.now()}-${Math.random().toString(36).slice(2,8)}`;
  acc = { id, code: nextAccountCode(), name: clean, phone: extra.phone || '', email: extra.email || '', accountType: 'party', createdAt: new Date().toISOString() };
  db.accounts.push(acc);
  return acc;
}

function nextAccountCode() {
  const numbers = db.accounts.map(a => parseInt(a.code, 10)).filter(n => Number.isFinite(n));
  let max = numbers.length ? Math.max(...numbers) : 1300;
  return String(Math.max(max, 1300) + 1);
}

function systemAccountRef(type, name = '') {
  if (type === 'cash') return { type: 'cash', id: SYSTEM_ACCOUNTS.CASH.id, code: SYSTEM_ACCOUNTS.CASH.code, name: SYSTEM_ACCOUNTS.CASH.name };
  if (type === 'bank') return { type: 'bank', id: `BANK-${name}`, code: '1200', name: name || SYSTEM_ACCOUNTS.BANKS.name };
  if (type === 'income') return { type: 'income', id: SYSTEM_ACCOUNTS.INCOME.id, code: SYSTEM_ACCOUNTS.INCOME.code, name: SYSTEM_ACCOUNTS.INCOME.name };
  if (type === 'expense') return { type: 'expense', id: SYSTEM_ACCOUNTS.EXPENSE.id, code: SYSTEM_ACCOUNTS.EXPENSE.code, name: name || SYSTEM_ACCOUNTS.EXPENSE.name };
  if (type === 'party') {
    const acc = accountById(name) || accountByName(name);
    if (acc) return { type: 'party', id: acc.id, code: acc.code || '', name: acc.name };
  }
  return { type: type || 'other', id: '', code: '', name: name || '' };
}

function makeRef(type, value = '') {
  if (type === 'party') {
    const acc = accountById(value) || accountByName(value);
    if (!acc) return null;
    return { type: 'party', id: acc.id, code: acc.code || '', name: acc.name };
  }
  return systemAccountRef(type, value);
}
function ledgerEffect(t, accountId, accountName = '') {
  const amount = Number(t.amount || 0);
  if (t.debitRef && String(t.debitRef.id) === String(accountId)) {
    return { debit: amount, credit: 0 };
  }
  if (t.creditRef && String(t.creditRef.id) === String(accountId)) {
    return { debit: 0, credit: amount };
  }
  return { debit: 0, credit: 0 };
}
function impactFromLedger(t, targetId = null) {
  const acc = accountById(targetId);
  const eff = ledgerEffect(t, targetId, acc ? acc.name : '');
  return eff.debit - eff.credit;
}

function balanceOfParty(accountId, currency, endDate = today()) {
  return db.transactions
    .filter(t => t.currency === currency && (!endDate || (t.date || '') <= endDate))
    .reduce((sum, t) => sum + impactFromLedger(t, accountId), 0);
}
function getSpecificDebtBalance(accountId, currency, direction, endDate = null) {
  if (!accountId) return 0;

  // تصفية عمليات المديونية فقط (مع استثناء التسويات)
  const debtTransactions = db.transactions.filter(t =>
    t.isDebt === true &&
    t.currency === currency &&
    (t.partyId === accountId || (t.partyRef && t.partyRef.id === accountId)) &&
    (!endDate || (t.date || '') <= endDate)
  );

  // حساب الرصيد بناءً على الاتجاه
  let balance = 0;
  debtTransactions.forEach(t => {
    const amount = Number(t.amount || 0);
    const signedAmount = t.isSettlement ? -Math.abs(Number(t.settlementAmount ?? amount)) : Number(amount || 0);
    if (direction === 'debtIn') {
      if (t.debtCategory === 'debtIn') balance += signedAmount;
      else if (t.debtCategory === 'debtOut') balance -= signedAmount;
    } else {
      if (t.debtCategory === 'debtOut') balance += signedAmount;
      else if (t.debtCategory === 'debtIn') balance -= signedAmount;
    }
  });

  return Math.max(0, balance);
}
function transactionDateInRange(t, start, end) {
  const d = t.date || '';
  return (!start || d >= start) && (!end || d <= end);
}

function balanceOfCashAndBanks(currency, endDate = today()) {
  return db.transactions
    .filter(t => t.currency === currency && (!endDate || (t.date || '') <= endDate))
    .reduce((sum, t) => {
      let value = 0;
      if (t.debitRef && (t.debitRef.type === 'cash' || t.debitRef.type === 'bank')) value += Number(t.amount || 0);
      if (t.creditRef && (t.creditRef.type === 'cash' || t.creditRef.type === 'bank')) value -= Number(t.amount || 0);
      return sum + value;
    }, 0);
}

function calculateDebts(currency = db.mainCurrency, endDate = today()) {
  let debtIn = 0, debtOut = 0;
  db.accounts.forEach(acc => {
    const inBal = getSpecificDebtBalance(acc.id, currency, 'debtIn', endDate);
    const outBal = getSpecificDebtBalance(acc.id, currency, 'debtOut', endDate);
    debtIn += inBal;
    debtOut += outBal;
  });
  return { debtIn, debtOut };
}

/* ===================== الواجهات والعمليات ===================== */

// --- الإيرادات ---
function income() {
  return `${header(t('addIncome'))}
  ${renderTabToggle('income')}
  <div class="card">
    <div class="actions">
      ${field(t('amount'), 'inAmount', 'number', '0.00')}
      <div class="field"><label>${t('currency')}</label>${currencySelect('inCurrency')}</div>
    </div>
    
    <div class="field">
      <label>${t('incomeType')}</label>
      <div class="inline">
        <select id="inType" class="select">
          ${(db.incomeTypes || t('incomeTypesList')).map(ti => `<option value="${esc(ti)}">${esc(ti)}</option>`).join('')}
        </select>
        <button class="mini" onclick="addIncomeTypeModal()">＋ نوع إيراد</button>
      </div>
    </div>

    <div class="field">
      <label>${t('toAccount')}</label>
      <select id="inTo" class="select" onchange="incomeToChanged()">
        <option value="cash">${t('cash')}</option>
        <option value="bank">${t('bank')}</option>
        <option value="credit">${t('credit')}</option>
      </select>
    </div>
    <div id="incomeBankBox"></div>
    
    <div class="field">
      <label id="incomeAccountLabel">${t('accountPartyOptional')}</label>
      <div class="inline">
        ${accountSelect('inCustomer', t('selectAccount'))}
        <button class="mini" onclick="quickAddAccountModal('inCustomer')">${t('addAccountQuick')}</button>
      </div>
    </div>

    <div class="field" style="margin-top:10px;">
      <label>${t('date')}</label>
      <input id="inDate" class="input" type="date" value="${today()}">
    </div>
    ${field(t('description'), 'inDesc', 'text', t('enterIncomeDescription'))}
    <button type="button" class="wide primary" onclick="saveIncome()">${t('save')}</button>
  </div>`;
}
function expense() {
  console.log('🔵 expense() called');
  // التأكد من وجود هيكل المصروفات
  if (!db.expenseStructure || Object.keys(db.expenseStructure).length === 0) {
    db.expenseStructure = JSON.parse(JSON.stringify(DEFAULT_EXPENSE_STRUCTURE));
    save();
  }
  
  const expenseTypes = Object.keys(db.expenseStructure);
  const firstType = expenseTypes[0] || 'مصاريف عمومية';
  const firstItems = db.expenseStructure?.[firstType] || ['عام'];

  console.log('📂 expenseTypes:', expenseTypes);
  console.log('📂 firstType:', firstType);
  console.log('📂 firstItems:', firstItems);

  return `${header(t('addExpense'))}
  ${renderTabToggle('expense')}
  <div class="card">
    <div class="actions">
      ${field(t('amount'), 'exAmount', 'number', '0.00')}
      <div class="field"><label>${t('currency')}</label>${currencySelect('exCurrency')}</div>
    </div>

    <div class="field">
      <label>${t('expenseType')}</label>
      <div class="inline">
        <select id="exType" class="select" onchange="expenseTypeChanged()">
          ${expenseTypes.map(ty => `<option value="${esc(ty)}">${esc(ty)}</option>`).join('')}
        </select>
        <button class="mini" onclick="addExpenseTypeModal()">${t('addExpenseType')}</button>
      </div>
    </div>

    <div id="expenseItemContainer" class="field">
      <label>${t('expenseItem')} (${esc(firstType)})</label>
      <div class="inline">
        <select id="exItem" class="select">
          ${firstItems.map(item => `<option value="${esc(item)}">${esc(item)}</option>`).join('')}
        </select>
        <button class="mini" onclick="addExpenseItemModal('${esc(firstType)}')">${t('addExpenseItem')}</button>
      </div>
    </div>

    <div class="field">
      <label>${t('fromAccount')}</label>
      <select id="exFrom" class="select" onchange="expenseFromChanged()">
        <option value="cash">${t('cash')}</option>
        <option value="bank">${t('bank')}</option>
        <option value="credit">${t('credit')}</option>
      </select>
    </div>
    <div id="expenseBankBox"></div>

    <div class="field">
      <label id="expenseAccountLabel">${t('accountPartyOptionalExpense')}</label>
      <div class="inline">
        ${accountSelect('creditor', t('selectAccount'))}
        <button class="mini" onclick="quickAddAccountModal('creditor')">${t('addAccountQuick')}</button>
      </div>
    </div>

    <div class="field" style="margin-top:10px;">
      <label>${t('date')}</label>
      <input id="exDate" class="input" type="date" value="${today()}">
    </div>
    ${field(t('description'), 'exDesc', 'text', t('enterExpenseDescription'))}
    <button type="button" class="wide primary" onclick="saveExpense()">${t('saveExpense')}</button>
  </div>`;
}


function addIncomeTypeModal() {
  openModal('إضافة نوع إيراد', `${field('اسم نوع الإيراد الجديد', 'newIncomeTypeName', 'text', 'مثال: عمولات')}` + `<button class="wide primary" onclick="saveIncomeType()">${t('save')}</button>`);
  setTimeout(() => document.getElementById('newIncomeTypeName')?.focus(), 50);
}

function saveIncomeType() {
  const name = document.getElementById('newIncomeTypeName')?.value.trim();
  if (!name) return toast('أدخل اسم نوع الإيراد', 'error');
  if (!Array.isArray(db.incomeTypes)) db.incomeTypes = [...INCOME_TYPES];
  if (db.incomeTypes.includes(name)) return toast('نوع الإيراد موجود بالفعل', 'error');
  db.incomeTypes.push(name);
  save();
  closeModal();
  const select = document.getElementById('inType');
  if (select) {
    select.innerHTML = db.incomeTypes.map(x => `<option value="${esc(x)}">${esc(x)}</option>`).join('');
    select.value = name;
  }
  toast('تمت إضافة نوع الإيراد بنجاح');
}

function incomeToChanged() {
  const v = document.getElementById('inTo').value;
  document.getElementById('incomeBankBox').innerHTML = v === 'bank' ? bankPicker('inBank', t('toBank')) : '';
  const lbl = document.getElementById('incomeAccountLabel');
  if (lbl) lbl.textContent = v === 'credit' ? t('creditPartyRequired') : t('accountPartyOptional');
}
// ============================================================
//                      دالة حفظ الإيراد (معدلة)
// ============================================================
// ============================================================
//                      دالة حفظ الإيراد (معدلة بالكامل)
// ============================================================
function saveIncome() {
  console.log('💵 saveIncome called');
  const check = validAmount('inAmount');
  if (!check.ok) return toast(check.message, 'error');

  const incomeType = document.getElementById('inType').value;
  const to = document.getElementById('inTo').value;
  const bank = document.getElementById('inBank')?.value;
  const customerId = document.getElementById('inCustomer')?.value;
  const desc = document.getElementById('inDesc').value.trim();

  // إلزامية اختيار الحساب (الطرف)
  if (!customerId) {
    return toast('يرجى اختيار الحساب المقابل (العميل أو الجهة)', 'error');
  }

  if (to === 'bank' && !bank) return toast('اختر البنك', 'error');

  const fullIncomeName = incomeType;
  const currency = document.getElementById('inCurrency').value;
  const txDate = document.getElementById('inDate').value;
  const amount = check.value;

  const transactionsToAdd = [];
  const incomeAccount = systemAccountRef('income');

  // دالة مساعدة لإضافة معاملة مع ربط التسوية
  function addTx(kind, debitRef, creditRef, partyRef, desc, extra = {}, originalId = null) {
    const id = Date.now().toString() + '-' + Math.random().toString(36).substr(2, 6);
    const tx = {
      id,
      kind,
      amount,
      currency,
      date: txDate,
      description: desc,
      debitRef,
      creditRef,
      partyRef: partyRef || null,
      incomeType,
      mainIncomeType: incomeType,
      ...extra,
      fromName: creditRef?.name || '',
      toName: debitRef?.name || ''
    };
    if (originalId) tx.originalTxId = originalId;
    transactionsToAdd.push(tx);
    return id;
  }

  let originalTxId = null;
  const party = accountById(customerId);
  if (!party) return toast('الحساب غير موجود', 'error');
  const partyRef = makeRef('party', customerId);

  if (to === 'cash') {
    const cashRef = makeRef('cash');
    originalTxId = addTx('income', partyRef, incomeAccount, partyRef,
      desc || `إيراد: ${fullIncomeName} (من ${party.name})`);
    addTx('income', cashRef, partyRef, partyRef,
      `تسوية إيراد: ${fullIncomeName} مع ${party.name}`,
      { isAutoSettlement: true, settlementOf: originalTxId },
      originalTxId);
  }
  else if (to === 'bank') {
    const bankRef = makeRef('bank', bank);
    originalTxId = addTx('income', partyRef, incomeAccount, partyRef,
      desc || `إيراد: ${fullIncomeName} (من ${party.name})`);
    addTx('income', bankRef, partyRef, partyRef,
      `تسوية إيراد: ${fullIncomeName} مع ${party.name}`,
      { isAutoSettlement: true, settlementOf: originalTxId },
      originalTxId);
  }
  else if (to === 'credit') {
    originalTxId = addTx('income', partyRef, incomeAccount, partyRef,
      desc || `إيراد آجل: ${fullIncomeName} (على ${party.name})`);
  }

  // ربط معرفات التسوية بالعملية الأصلية
  const settlementIds = transactionsToAdd
    .filter(tx => tx.originalTxId === originalTxId && tx.isAutoSettlement)
    .map(tx => tx.id);
  const originalTx = transactionsToAdd.find(tx => tx.id === originalTxId);
  if (originalTx && settlementIds.length) {
    originalTx.settlementTxIds = settlementIds;
  }

  db.transactions.push(...transactionsToAdd);
  save();
  nav('transactions');
  toast('تم تسجيل الإيراد بنجاح');
}// --- المصروفات ---
// ============================================================
//                      دالة حفظ المصروف (معدلة بالكامل)
// ============================================================
function saveExpense() {
  console.log('💰 saveExpense called');
  const check = validAmount('exAmount');
  if (!check.ok) return toast(check.message, 'error');

  const expenseType = document.getElementById('exType').value;
  const expenseItem = document.getElementById('exItem')?.value || 'عام';
  const from = document.getElementById('exFrom').value;
  const bank = document.getElementById('exBank')?.value;
  const creditorId = document.getElementById('creditor')?.value;
  const desc = document.getElementById('exDesc').value.trim();

  // إلزامية اختيار الحساب (الطرف)
  if (!creditorId) {
    return toast('يرجى اختيار الحساب المقابل (المورد أو الشخص)', 'error');
  }

  if (from === 'bank' && !bank) return toast('اختر البنك', 'error');

  const fullExpenseCategory = `${expenseType} - ${expenseItem}`;
  const currency = document.getElementById('exCurrency').value;
  const txDate = document.getElementById('exDate').value;
  const amount = check.value;

  const transactionsToAdd = [];
  const expenseAccount = systemAccountRef('expense', fullExpenseCategory);

  // دالة مساعدة لإضافة معاملة مع ربط التسوية
  function addTx(kind, debitRef, creditRef, partyRef, desc, extra = {}, originalId = null) {
    const id = Date.now().toString() + '-' + Math.random().toString(36).substr(2, 6);
    const tx = {
      id,
      kind,
      amount,
      currency,
      date: txDate,
      description: desc,
      debitRef,
      creditRef,
      partyRef: partyRef || null,
      ...extra,
      fromName: creditRef?.name || '',
      toName: debitRef?.name || ''
    };
    if (originalId) tx.originalTxId = originalId;
    transactionsToAdd.push(tx);
    return id;
  }

  let originalTxId = null;
  const party = accountById(creditorId);
  if (!party) return toast('الحساب غير موجود', 'error');
  const partyRef = makeRef('party', creditorId);

  if (from === 'cash') {
    const cashRef = makeRef('cash');
    originalTxId = addTx('expense', expenseAccount, partyRef, partyRef,
      desc || `مصروف: ${fullExpenseCategory} (لـ ${party.name})`);
    addTx('expense', partyRef, cashRef, partyRef,
      `تسوية مصروف: ${fullExpenseCategory} مع ${party.name}`,
      { isAutoSettlement: true, settlementOf: originalTxId },
      originalTxId);
  }
  else if (from === 'bank') {
    const bankRef = makeRef('bank', bank);
    originalTxId = addTx('expense', expenseAccount, partyRef, partyRef,
      desc || `مصروف: ${fullExpenseCategory} (لـ ${party.name})`);
    addTx('expense', partyRef, bankRef, partyRef,
      `تسوية مصروف: ${fullExpenseCategory} مع ${party.name}`,
      { isAutoSettlement: true, settlementOf: originalTxId },
      originalTxId);
  }
  else if (from === 'credit') {
    originalTxId = addTx('expense', expenseAccount, partyRef, partyRef,
      desc || `مصروف آجل: ${fullExpenseCategory} (على ${party.name})`);
  }

  // ربط معرفات التسوية بالعملية الأصلية
  const settlementIds = transactionsToAdd
    .filter(tx => tx.originalTxId === originalTxId && tx.isAutoSettlement)
    .map(tx => tx.id);
  const originalTx = transactionsToAdd.find(tx => tx.id === originalTxId);
  if (originalTx && settlementIds.length) {
    originalTx.settlementTxIds = settlementIds;
  }

  db.transactions.push(...transactionsToAdd);
  save();
  nav('transactions');
  toast('تم تسجيل المصروف بنجاح');
}// --- 1. التنقل بين التبويبات (Tab Toggle) ---
function switchDebtTab(tabId) {
    document.querySelectorAll('.tab-content').forEach(tab => tab.style.display = 'none');
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    
    document.getElementById(tabId).style.display = 'block';
    event.currentTarget.classList.add('active');

    if(tabId === 'debt-settlement') {
        updateAccountBalanceDisplay();
    }
}

// --- 2. جلب بيانات المديونيات المعزولة عن الإيراد والمصروف ---
function getDebtData() {
    return JSON.parse(localStorage.getItem('debt_records')) || [];
}

function saveDebtData(data) {
    localStorage.setItem('debt_records', JSON.stringify(data));
}

// --- 3. حساب رصيد المديونية الفعلي المتبقي للحساب ---

// --- 4. عرض الرصيد الفعلي في النافذة قبل إدخال المبلغ ---
function updateAccountBalanceDisplay() {
  // استخدام المعرفات الصحيحة من شاشة السداد
  const accountId = document.getElementById('settleParty')?.value;
  const currency = document.getElementById('settleCurrency')?.value || db.mainCurrency;
  const dir = document.getElementById('settleDirection')?.value;
  const box = document.getElementById('settlementBalanceNotice');

  if (!box) return;

  if (!accountId) {
    box.innerHTML = `يرجى اختيار الحساب لمعرفة الرصيد المستحق عليه أو له.`;
    return;
  }

  const targetDir = dir === 'settleDebtOut' ? 'debtOut' : 'debtIn';
  const balance = getSpecificDebtBalance(accountId, currency, targetDir);
  const party = accountById(accountId);

  const dirLabel = dir === 'settleDebtOut' ? 'عالينا واجب سداده لـ' : 'لنا مستحق سداده من';
  box.innerHTML = `الرصيد الفعلي للبند (${dirLabel} ${esc(party?.name || '')}): <b style="font-size:1.1em; color:#0284c7;">${money(balance)} ${esc(currency)}</b>`;
}
// --- 5. تسجيل دائن أو مدين جديد (تبويب 1 وتبويب 2) ---
function addDebtEntry(type) {
    const accountId = document.getElementById(`${type}-account`).value;
    const amount = parseFloat(document.getElementById(`${type}-amount`).value);
    const desc = document.getElementById(`${type}-desc`).value;

    if (!amount || amount <= 0) {
        alert("يرجى إدخال مبلغ صحيح.");
        return;
    }

    const records = getDebtData();
    records.push({
        id: Date.now(),
        accountId: accountId,
        type: type, // 'receivable' (لنا) أو 'payable' (علينا)
        amount: amount,
        desc: desc,
        date: new Date().toISOString()
    });

    saveDebtData(records);
    alert("تم تسجيل المديونية بنجاح!");
    document.getElementById(`${type}-amount`).value = '';
}

// --- 6. معالجة عمليات السداد والتسوية (تبويب 3) ---
function processDebtPayment() {
    const actionType = document.getElementById('pay-action-type').value; // pay_receivable أو pay_payable
    const accountId = document.getElementById('settlement-account').value;
    const amount = parseFloat(document.getElementById('settlement-amount').value);
    const method = document.getElementById('pay-method').value; // نقد، بنك، عفو، تسوية
    const desc = document.getElementById('settlement-desc').value;

    const debtType = (actionType === 'pay_receivable') ? 'receivable' : 'payable';
    const actualBalance = getSpecificDebtBalance(accountId, db.mainCurrency, debtType);

    if (!amount || amount <= 0) {
        alert("يرجى إدخال مبلغ سداد صحيح.");
        return;
    }

    // شرط حماية: الرفض إذا كان المبلغ أكبر من الرصيد المتاح لهذه المديونية
    if (amount > actualBalance) {
        alert(`رفض العملية! المبلغ المدخل (${amount}) أكبر من رصيد المديونية الفعلي المسجل (${actualBalance}).\nيرجى تسجيل الفارق كإيراد/مصروف أو كمديونية جديدة بشكل مستقل.`);
        return;
    }

    const records = getDebtData();

    if (method === 'settlement') {
        // آلية التسوية: خفض الدين المباشر عن طريق إضافة عملية خصم عكسية تسوي الحساب دون التأثير على حركة الصندوق الإيرادية
        records.push({
            id: Date.now(),
            accountId: accountId,
            type: debtType,
            amount: -amount, // خصم من رصيد المديونية
            method: 'settlement',
            desc: `تسوية حساب: ${desc}`,
            date: new Date().toISOString()
        });
    } else {
        // آلية السداد العادي (نقد / بنك / عفو)
        records.push({
            id: Date.now(),
            accountId: accountId,
            type: debtType,
            amount: -amount, // خفض المديونية
            method: method,
            desc: desc,
            date: new Date().toISOString()
        });

        // إذا كان السداد (نقد أو بنك) يمكن توجيهه للقيود المالية العامة هنا
    }

    saveDebtData(records);
    alert("تمت عملية السداد/التسوية بنجاح!");
    
    // إعادة تحديث الواجهة والرصيد المتبقي
    document.getElementById('settlement-amount').value = '';
    updateAccountBalanceDisplay();
}



function expenseTypeChanged() {
  const type = document.getElementById('exType')?.value;
  if (!type) return;
  const items = db.expenseStructure[type] || ['عام'];
  const container = document.getElementById('expenseItemContainer');
  if (!container) return;

  container.innerHTML = `
    <label>${t('expenseItem')} (${esc(type)})</label>
    <div class="inline">
      <select id="exItem" class="select">
        ${items.map(item => `<option value="${esc(item)}">${esc(item)}</option>`).join('')}
      </select>
      <button class="mini" onclick="addExpenseItemModal('${esc(type)}')">${t('addExpenseItem')}</button>
    </div>
  `;
}

function addExpenseTypeModal() {
  openModal(t('addExpenseType'), `
    ${field(t('newExpenseTypeName'), 'newExTypeName', 'text', t('newExpenseTypePlaceholder'))}
    <button class="wide primary" onclick="saveExpenseType()">${t('save')}</button>
  `);
  setTimeout(() => document.getElementById('newExTypeName')?.focus(), 50);
}
function saveExpenseType() {
  const name = document.getElementById('newExTypeName')?.value.trim();
  if (!name) return toast('ادخل اسم نوع المصروف', 'error');
  if (db.expenseStructure[name]) return toast('نوع المصروف موجود بالفعل', 'error');

  db.expenseStructure[name] = ['عام'];
  save(); closeModal();
  render('expense');
  toast('تمت إضافة نوع المصروف بنجاح');
}

function addExpenseItemModal(expenseType) {
  openModal(`${t('addExpenseItem')} (${expenseType})`, `
    ${field(t('newItemName'), 'newExItemName', 'text', t('newItemPlaceholder'))}
    <button class="wide primary" onclick="saveExpenseItem('${esc(expenseType)}')">${t('save')}</button>
  `);
  setTimeout(() => document.getElementById('newExItemName')?.focus(), 50);
}

function saveExpenseItem(expenseType) {
  const itemName = document.getElementById('newExItemName')?.value.trim();
  if (!itemName) return toast('ادخل اسم البند', 'error');
  
  if (!db.expenseStructure[expenseType]) {
    db.expenseStructure[expenseType] = [];
  }

  const exists = db.expenseStructure[expenseType].some(i => i.trim().toLowerCase() === itemName.toLowerCase());
  if (exists) return toast('البند موجود بالفعل في هذه القائمة', 'error');

  db.expenseStructure[expenseType].push(itemName);
  save(); closeModal();
  expenseTypeChanged();
  const select = document.getElementById('exItem');
  if (select) select.value = itemName;
  toast('تمت إضافة البند بنجاح');
}

function expenseFromChanged() {
  const v = document.getElementById('exFrom').value;
  document.getElementById('expenseBankBox').innerHTML = v === 'bank' ? bankPicker('exBank', t('fromBank')) : '';
  const lbl = document.getElementById('expenseAccountLabel');
  if (lbl) lbl.textContent = v === 'credit' ? t('creditorRequired') : t('accountPartyOptionalExpense');
}
// ============================================================
//                      دالة حفظ المصروف (معدلة)
// ============================================================

// --- شاشة المديونيات ---
function debt() {
  return `${header(t('debtManagement'))}
  ${renderDebtTabToggle(currentDebtTab)}
  <div class="card" id="debtTabContent">
    ${renderDebtFormContent()}
  </div>`;
}
function switchDebtTab(tabName) {
  currentDebtTab = tabName;
  const container = document.getElementById('debtTabContent');
  const toggleContainer = document.querySelector('.tab-toggle-container');
  if (toggleContainer) toggleContainer.outerHTML = renderDebtTabToggle(currentDebtTab);
  if (container) container.innerHTML = renderDebtFormContent();
  bindAmountInputs();
}

function renderDebtFormContent() {
  if (currentDebtTab === 'debtOut') {
    return `
      <h3 style="margin-bottom:12px; color:#e11d48;">${t('debtOutRegistration')}</h3>
      <div class="field">
        <label>${t('debtor')}</label>
        <div class="inline">
          ${accountSelect('debtOutParty', t('selectAccount'))}
          <button class="mini" onclick="quickAddAccountModal('debtOutParty')">${t('addAccountQuick')}</button>
        </div>
      </div>
      <div class="actions">
        ${field(t('amount'), 'debtOutAmount', 'number', '0.00')}
        <div class="field"><label>${t('currency')}</label>${currencySelect('debtOutCurrency')}</div>
      </div>
      <div class="card" style="margin-top:10px; padding:12px; background:#f8fafc; border:1px solid #e2e8f0;">
        <div style="font-weight:700; margin-bottom:10px;">كيف تسلّم الدين/السلع والخدمات؟</div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;" role="radiogroup" aria-label="آلية الدين">
          <label style="flex:1 1 90px; min-width:90px; display:flex; align-items:center; justify-content:center; gap:6px; padding:10px 8px; border:1px solid #cbd5e1; border-radius:10px; background:#fff; cursor:pointer; font-weight:600;"><input type="radio" name="debtOutPayType" value="آجل" checked onchange="debtPayTypeChanged('debtOut')"><span>${t('debtMechanismCredit')}</span></label>
          <label style="flex:1 1 90px; min-width:90px; display:flex; align-items:center; justify-content:center; gap:6px; padding:10px 8px; border:1px solid #cbd5e1; border-radius:10px; background:#fff; cursor:pointer; font-weight:600;"><input type="radio" name="debtOutPayType" value="نقد" onchange="debtPayTypeChanged('debtOut')"><span>${t('cash')}</span></label>
          <label style="flex:1 1 90px; min-width:90px; display:flex; align-items:center; justify-content:center; gap:6px; padding:10px 8px; border:1px solid #cbd5e1; border-radius:10px; background:#fff; cursor:pointer; font-weight:600;"><input type="radio" name="debtOutPayType" value="بنك" onchange="debtPayTypeChanged('debtOut')"><span>${t('bank')}</span></label>
        </div>
      </div>
      <div id="debtOutBankContainer"></div>
      
      <div class="card" style="background:#f8fafc; padding:10px; margin-top:10px;">
        <div class="field">
          <label>${t('dueDate')}</label>
          <input id="debtOutDueDate" class="input" type="date">
        </div>
        <div class="field">
          <label style="display:flex; align-items:center; gap:8px; cursor:pointer;">
            <input type="checkbox" id="debtOutEnableNotify" style="width:18px; height:18px;" onchange="toggleDebtNotifyDays('debtOut')">
            ${t('enableNotification')}
          </label>
        </div>
        <div class="field" id="debtOutNotifyDaysBox" style="display:none;">
          ${field(t('notifyDays'), 'debtOutNotifyDays', 'number', '2', '2')}
        </div>
      </div>

      <div class="field" style="margin-top:10px;">
        <label>${t('registerDate')}</label>
        <input id="debtOutDate" class="input" type="date" value="${today()}">
      </div>
      ${field(t('description'), 'debtOutDesc', 'text', t('debtDescriptionPlaceholder'))}
      <button class="wide primary" style="background:#e11d48; border-color:#e11d48; margin-top:10px;" onclick="saveDebtForm('debtOut')">${t('saveDebt')}</button>
    `;
  } else if (currentDebtTab === 'debtIn') {
    return `
      <h3 style="margin-bottom:12px; color:#059669;">${t('debtInRegistration')}</h3>
      <div class="field">
        <label>${t('creditor')}</label>
        <div class="inline">
          ${accountSelect('debtInParty', t('selectAccount'))}
          <button class="mini" onclick="quickAddAccountModal('debtInParty')">${t('addAccountQuick')}</button>
        </div>
      </div>
      <div class="actions">
        ${field(t('amount'), 'debtInAmount', 'number', '0.00')}
        <div class="field"><label>${t('currency')}</label>${currencySelect('debtInCurrency')}</div>
      </div>
      <div class="card" style="margin-top:10px; padding:12px; background:#f8fafc; border:1px solid #e2e8f0;">
        <div style="font-weight:700; margin-bottom:10px;">كيف تسلّم الدين/السلع والخدمات؟</div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;" role="radiogroup" aria-label="آلية الدين">
          <label style="flex:1 1 90px; min-width:90px; display:flex; align-items:center; justify-content:center; gap:6px; padding:10px 8px; border:1px solid #cbd5e1; border-radius:10px; background:#fff; cursor:pointer; font-weight:600;"><input type="radio" name="debtInPayType" value="آجل" checked onchange="debtPayTypeChanged('debtIn')"><span>${t('debtMechanismCredit')}</span></label>
          <label style="flex:1 1 90px; min-width:90px; display:flex; align-items:center; justify-content:center; gap:6px; padding:10px 8px; border:1px solid #cbd5e1; border-radius:10px; background:#fff; cursor:pointer; font-weight:600;"><input type="radio" name="debtInPayType" value="نقد" onchange="debtPayTypeChanged('debtIn')"><span>${t('cash')}</span></label>
          <label style="flex:1 1 90px; min-width:90px; display:flex; align-items:center; justify-content:center; gap:6px; padding:10px 8px; border:1px solid #cbd5e1; border-radius:10px; background:#fff; cursor:pointer; font-weight:600;"><input type="radio" name="debtInPayType" value="بنك" onchange="debtPayTypeChanged('debtIn')"><span>${t('bank')}</span></label>
        </div>
      </div>
      <div id="debtInBankContainer"></div>

      <div class="card" style="background:#f8fafc; padding:10px; margin-top:10px;">
        <div class="field">
          <label>${t('dueDate')}</label>
          <input id="debtInDueDate" class="input" type="date">
        </div>
        <div class="field">
          <label style="display:flex; align-items:center; gap:8px; cursor:pointer;">
            <input type="checkbox" id="debtInEnableNotify" style="width:18px; height:18px;" onchange="toggleDebtNotifyDays('debtIn')">
            ${t('enableNotification')}
          </label>
        </div>
        <div class="field" id="debtInNotifyDaysBox" style="display:none;">
          ${field(t('notifyDays'), 'debtInNotifyDays', 'number', '2', '2')}
        </div>
      </div>

      <div class="field" style="margin-top:10px;">
        <label>${t('registerDate')}</label>
        <input id="debtInDate" class="input" type="date" value="${today()}">
      </div>
      ${field(t('description'), 'debtInDesc', 'text', t('debtDescriptionPlaceholder'))}
      <button class="wide primary" style="background:#059669; border-color:#059669; margin-top:10px;" onclick="saveDebtForm('debtIn')">${t('saveDebt')}</button>
    `;
  } else {
    return `
      <h3 style="margin-bottom:12px; color:#2563eb;">${t('debtSettlement')}</h3>
      <div class="field">
        <label>${t('settlementDirection')}</label>
        <select id="settleDirection" class="select" onchange="updateSettlementBalanceNotice()">
          <option value="settleDebtOut">${t('settleDebtOutDescription')}</option>
          <option value="settleDebtIn">${t('settleDebtInDescription')}</option>
        </select>
      </div>

      <div class="field">
        <label>${t('accounts')}</label>
        <div class="inline">
          ${accountSelect('settleParty', t('selectAccount'), '', 'onchange="updateSettlementBalanceNotice()"')}
          <button class="mini" onclick="quickAddAccountModal('settleParty')">${t('addAccountQuick')}</button>
        </div>
      </div>

      <div class="field">
        <label>${t('currency')}</label>
        ${currencySelect('settleCurrency', db.mainCurrency, 'onchange="updateSettlementBalanceNotice()"')}
      </div>

      <div id="settlementBalanceNotice" class="debt-balance-notice">
        ${t('settlementBalanceNotice')}: <b>0.00</b>
      </div>

      <div class="field">
        ${field(t('settlementAmount'), 'settleAmount', 'number', '0.00')}
      </div>

      <div class="field">
        <label>${t('paymentType')}</label>
        <select id="settlePayType" class="select" onchange="settlePayTypeChanged()">
          <option value="نقد">${t('cash')}</option>
          <option value="بنك">${t('bank')}</option>
          <option value="عفو">${t('forgiveness')}</option>
          <option value="تسوية">${t('settlement')}</option>
        </select>
      </div>
      <div id="settleBankContainer"></div>
      <div id="settleBearerBox" class="field" style="display:none; margin-top:10px;">
        <label>الطرف الذي يتحمل التسوية</label>
        <select id="settleBearer" class="select" onchange="updateSettlementBearerBalance()">
          <option value="__OUR_ACCOUNT__">حسابنا</option>
          ${db.accounts.map(a => `<option value="${esc(a.id)}">${esc(a.name)}</option>`).join('')}
        </select>
        <div id="settleBearerBalance" class="debt-balance-notice" style="margin-top:6px;"></div>
      </div>

      <div class="field" style="margin-top:10px;">
        <label>${t('date')}</label>
        <input id="settleDate" class="input" type="date" value="${today()}">
      </div>
      ${field(t('description'), 'settleDesc', 'text', t('settlementDescriptionPlaceholder'))}

      <button class="wide primary" style="background:#2563eb; border-color:#2563eb; margin-top:10px;" onclick="saveSettlementForm()">${t('settleDebt')}</button>
    `;
  }
}

function debtPayTypeChanged(prefix) {
  const val = document.getElementById(`${prefix}PayType`).value;
  const box = document.getElementById(`${prefix}BankContainer`);
  if (box) {
    box.innerHTML = val === 'بنك' ? bankPicker(`${prefix}Bank`, 'اختر البنك') : '';
  }
}

function settlePayTypeChanged() {
  const type = document.getElementById('settlePayType')?.value;
  const bankBox = document.getElementById('settleBankContainer');
  const bearerBox = document.getElementById('settleBearerBox');
  if (bankBox) bankBox.innerHTML = type === 'بنك' ? bankPicker('settleBank', t('bank')) : '';
  if (bearerBox) bearerBox.style.display = type === 'تسوية' ? 'block' : 'none';
  if (type === 'تسوية') updateSettlementBearerBalance();
}

function getGeneralAccountId() { return accountByName('حساب عام')?.id || 'ACC-GENERAL'; }
function updateSettlementBearerBalance() {
  const box = document.getElementById('settleBearerBalance');
  const bearerId = document.getElementById('settleBearer')?.value || '__OUR_ACCOUNT__';
  const dir = document.getElementById('settleDirection')?.value;
  if (!box) return;
  const currency = document.getElementById('settleCurrency')?.value || db.mainCurrency;
  const raw = bearerId === '__OUR_ACCOUNT__' ? balanceOfParty(getGeneralAccountId(), currency) : balanceOfParty(bearerId, currency);
  const bal = dir === 'settleDebtOut' ? Math.max(0, raw) : Math.max(0, -raw);
  const side = dir === 'settleDebtOut' ? 'مدين (له)' : 'دائن (عليه)';
  box.innerHTML = `الرصيد المتاح للتحمل (${side}): <b>${money(bal)} ${esc(currency)}</b>`;
}


function toggleDebtNotifyDays(prefix) {
  const chk = document.getElementById(`${prefix}EnableNotify`);
  const box = document.getElementById(`${prefix}NotifyDaysBox`);
  if (box && chk) {
    box.style.display = chk.checked ? 'block' : 'none';
  }
}

function updateSettlementBalanceNotice() {
  const partyId = document.getElementById('settleParty')?.value;
  const currency = document.getElementById('settleCurrency')?.value || db.mainCurrency;
  const dir = document.getElementById('settleDirection')?.value;
  const box = document.getElementById('settlementBalanceNotice');

  if (!box) return;

  if (!partyId) {
    box.innerHTML = `يرجى اختيار الحساب لمعرفة الرصيد المستحق عليه أو له.`;
    return;
  }

  // تحديد الاتجاه المطلوب: settleDebtOut → debtOut، settleDebtIn → debtIn
  const targetDir = dir === 'settleDebtOut' ? 'debtOut' : 'debtIn';
  const balance = getSpecificDebtBalance(partyId, currency, targetDir);
  const party = accountById(partyId);

  const dirLabel = dir === 'settleDebtOut' ? 'عالينا واجب سداده لـ' : 'لنا مستحق سداده من';
  box.innerHTML = `الرصيد الفعلي للبند (${dirLabel} ${esc(party?.name || '')}): <b style="font-size:1.1em; color:#0284c7;">${money(balance)} ${esc(currency)}</b>`;
}
/* ===================== فحص سلامة المديونية ===================== */
function auditDebtIntegrity() {
  const issues = [];
  const transactions = Array.isArray(db.transactions) ? db.transactions : [];
  const debtTx = transactions.filter(t => t.isDebt === true);

  debtTx.forEach((t, index) => {
    if (!t.partyId && !t.partyRef?.id) issues.push(`عملية مديونية بدون طرف: ${t.id || index}`);
    if (!t.debtCategory) issues.push(`عملية مديونية بدون اتجاه: ${t.id || index}`);
    if (!t.currency) issues.push(`عملية مديونية بدون عملة: ${t.id || index}`);
    if (!(Number(t.amount) > 0)) issues.push(`عملية مديونية بمبلغ غير صالح: ${t.id || index}`);
    const cashBankCheck = validateDebtCashBankRefs(t);
    if (!cashBankCheck.ok) {
      issues.push(`حركة الصندوق/البنك لا تطابق اتجاه المديونية: ${t.id || index} (المتوقع ${cashBankCheck.expected}، المسجل ${cashBankCheck.actual})`);
    }
    if (t.isSettlement && !(Number(t.settlementAmount ?? t.amount) > 0)) {
      issues.push(`تسوية بمبلغ غير صالح: ${t.id || index}`);
    }
    if (t.isSettlement && !['debtIn', 'debtOut'].includes(t.debtCategory)) {
      issues.push(`تسوية بدون اتجاه صحيح: ${t.id || index}`);
    }
  });

  return {
    ok: issues.length === 0,
    totalDebtTransactions: debtTx.length,
    issues
  };
}

function showDebtIntegrityCheck() {
  const result = auditDebtIntegrity();
  if (result.ok) {
    toast(`فحص المديونية سليم: ${result.totalDebtTransactions} عملية`);
  } else {
    console.warn('Debt integrity issues:', result.issues);
    toast(`تم العثور على ${result.issues.length} ملاحظة في بيانات المديونية`, 'error');
  }
  return result;
}

/* ===================== قواعد الحركة النقدية للمديونية =====================
   debtOut + نقد/بنك عند الإنشاء = زيادة الصندوق/البنك (استلام تمويل/دين علينا).
   debtIn  + نقد/بنك عند الإنشاء = نقص الصندوق/البنك (إعطاء مبلغ مستحق لنا).
   سداد debtOut + نقد/بنك = نقص الصندوق/البنك.
   سداد debtIn  + نقد/بنك = زيادة الصندوق/البنك.
   العفو والتسوية لا تغيّران الصندوق/البنك.
   هذه القواعد تخص المديونية فقط ولا تعدّل منطق الإيرادات/المصروفات العادية.
====================================================================== */
function debtCashBankEffect(tx) {
  if (!tx || tx.isDebt !== true) return 0;
  const cashOrBank = ref => ref && (ref.type === 'cash' || ref.type === 'bank');
  if (!cashOrBank(tx.debitRef) && !cashOrBank(tx.creditRef)) return 0;

  const isSettlement = tx.isSettlement === true;
  const method = tx.settlePayType || tx.method || tx.payType || '';
  if (isSettlement) {
    if (method === 'عفو' || method === 'تسوية' || method === 'forgiveness' || method === 'settlement') return 0;
    if (tx.debtCategory === 'debtOut') return -Number(tx.amount || 0);
    if (tx.debtCategory === 'debtIn') return Number(tx.amount || 0);
    return 0;
  }

  if (tx.debtCategory === 'debtOut') return Number(tx.amount || 0);
  if (tx.debtCategory === 'debtIn') return -Number(tx.amount || 0);
  return 0;
}

function validateDebtCashBankRefs(tx) {
  if (!tx || tx.isDebt !== true) return { ok: true, expected: 0, actual: 0 };
  const effect = debtCashBankEffect(tx);
  let actual = 0;
  if (tx.debitRef && (tx.debitRef.type === 'cash' || tx.debitRef.type === 'bank')) actual += Number(tx.amount || 0);
  if (tx.creditRef && (tx.creditRef.type === 'cash' || tx.creditRef.type === 'bank')) actual -= Number(tx.amount || 0);
  return { ok: Math.abs(actual - effect) < 0.0000001, expected: effect, actual };
}

function saveDebtForm(direction) {
  const isOut = direction === 'debtOut';
  const prefix = isOut ? 'debtOut' : 'debtIn';

  const check = validAmount(`${prefix}Amount`);
  if (!check.ok) return toast(check.message, 'error');

  const partyId = document.getElementById(`${prefix}Party`).value;
  if (!partyId) return toast('يرجى اختيار الحساب المقابل للمديونية', 'error');

  const payType = document.querySelector(`input[name=\"${prefix}PayType\"]:checked`)?.value;
  const bank = document.getElementById(`${prefix}Bank`)?.value;
  const currency = document.getElementById(`${prefix}Currency`).value;
  const dueDate = document.getElementById(`${prefix}DueDate`).value;
  const enableNotify = document.getElementById(`${prefix}EnableNotify`)?.checked;
  const notifyDays = document.getElementById(`${prefix}NotifyDays`)?.value || 2;
  const desc = document.getElementById(`${prefix}Desc`).value.trim();

  if (!payType) return toast('اختر آلية الدين: آجل أو نقد أو بنك', 'error');
  if (payType === 'بنك' && !bank) return toast('اختر البنك', 'error');

  let debitRef, creditRef;
  const partyRef = makeRef('party', partyId);

  if (isOut) {
    creditRef = partyRef;
    if (payType === 'نقد') debitRef = makeRef('cash');
    else if (payType === 'بنك') debitRef = makeRef('bank', bank);
    else debitRef = systemAccountRef('expense', 'التزامات ومديونيات جديدة');
  } else {
    debitRef = partyRef;
    if (payType === 'نقد') creditRef = makeRef('cash');
    else if (payType === 'بنك') creditRef = makeRef('bank', bank);
    else creditRef = systemAccountRef('income', 'استحقاقات ومديونيات لنا');
  }

  db.transactions.push({
    id: Date.now().toString(),
    kind: isOut ? 'expense' : 'income',
    isDebt: true,
    debtCategory: isOut ? 'debtOut' : 'debtIn',
    expenseType: isOut ? 'مديونية علينا' : 'مديونية لنا',
    incomeType: isOut ? 'مديونية علينا' : 'مديونية لنا',
    amount: check.value,
    currency: currency,
    fromType: creditRef.type,
    fromName: creditRef.name,
    toType: debitRef.type,
    toName: debitRef.name,
    partyId: partyId,
    date: document.getElementById(`${prefix}Date`).value,
    dueDate: dueDate || '',
    hasDueDate: !!dueDate,
    notifyBeforeDays: enableNotify ? notifyDays : null,
    description: desc || `${isOut ? 'مديونية علينا لـ' : 'مديونية لنا عند'} ${partyRef.name} (${payType})`,
    debitRef, creditRef, partyRef
  });

  save();
  render('debt');
  toast('تم تسجيل المديونية وتحديث رصيد المديونية مباشرة');
}

function saveSettlementForm() {
  const check = validAmount('settleAmount');
  if (!check.ok) return toast(check.message, 'error');
  const partyId = document.getElementById('settleParty')?.value;
  if (!partyId) return toast('اختر الحساب المطلوب سداد مديونيته', 'error');
  const currency = document.getElementById('settleCurrency').value;
  const settleDir = document.getElementById('settleDirection').value;
  const payType = document.getElementById('settlePayType').value;
  const bank = document.getElementById('settleBank')?.value;
  const desc = document.getElementById('settleDesc').value.trim();
  if (payType === 'بنك' && !bank) return toast('اختر البنك', 'error');
  const targetDir = settleDir === 'settleDebtOut' ? 'debtOut' : 'debtIn';
  const actualDebtBalance = getSpecificDebtBalance(partyId, currency, targetDir);
  if (actualDebtBalance <= 0) return toast('لا يوجد رصيد مستحق لهذا الحساب ليتم سداده', 'error');
  if (check.value > actualDebtBalance) return toast(`المبلغ (${money(check.value)}) أكبر من الرصيد المستحق (${money(actualDebtBalance)})`, 'error');

  const partyRef = makeRef('party', partyId);
  let debitRef, creditRef;
  let bearerId = null, bearerRef = null;

  if (payType === 'تسوية') {
    bearerId = document.getElementById('settleBearer')?.value || '__OUR_ACCOUNT__';
    const bearerIsUs = bearerId === '__OUR_ACCOUNT__';
    // في تسوية دين علينا نحتاج رصيداً مديناً (له) عند الطرف المتحمل؛ وفي تسوية دين لنا نحتاج رصيداً دائناً (عليه).
    const rawBearerBalance = bearerIsUs
      ? balanceOfParty(getGeneralAccountId(), currency)
      : balanceOfParty(bearerId, currency);
    // دين علينا: المتحمل يجب أن يكون له رصيد مدين متاح. دين لنا: المتحمل يجب أن يكون عليه رصيد دائن متاح.
    const bearerBalance = targetDir === 'debtOut' ? Math.max(0, rawBearerBalance) : Math.max(0, -rawBearerBalance);
    if (bearerBalance < check.value) return toast(`رصيد الطرف الذي يتحمل التسوية غير كافٍ. المتاح للتحمل: ${money(bearerBalance)} ${currency}`, 'error');
    bearerRef = bearerIsUs
      ? { ...makeRef('party', getGeneralAccountId()), name: 'حسابنا' }
      : makeRef('party', bearerId);
  }

  if (settleDir === 'settleDebtOut') {
    debitRef = partyRef;
    if (payType === 'نقد') creditRef = makeRef('cash');
    else if (payType === 'بنك') creditRef = makeRef('bank', bank);
    else if (payType === 'عفو') creditRef = systemAccountRef('income');
    else creditRef = bearerRef;
  } else {
    creditRef = partyRef;
    if (payType === 'نقد') debitRef = makeRef('cash');
    else if (payType === 'بنك') debitRef = makeRef('bank', bank);
    else if (payType === 'عفو') debitRef = systemAccountRef('expense');
    else debitRef = bearerRef;
  }

  const tx = {
    id: Date.now().toString() + '-' + Math.random().toString(36).slice(2,7),
    kind: settleDir === 'settleDebtOut' ? 'expense' : 'income',
    isDebt: true, isSettlement: true, settleDirection: settleDir, settlePayType: payType,
    debtCategory: targetDir, amount: check.value, settlementAmount: check.value, currency, partyId, partyRef,
    bearerId, bearerRef, date: document.getElementById('settleDate').value,
    description: desc || `سداد/تسوية ${settleDir === 'settleDebtOut' ? 'دين علينا' : 'دين لنا'} لـ ${partyRef.name} (${payType})`,
    debitRef, creditRef, fromType: creditRef?.type, fromName: creditRef?.name || '', toType: debitRef?.type, toName: debitRef?.name || ''
  };
  const debtCashCheck = validateDebtCashBankRefs(tx);
  if (!debtCashCheck.ok) {
    console.error('Debt cash/bank reference mismatch:', tx, debtCashCheck);
    return toast('تعذر تسجيل المديونية لأن حركة الصندوق/البنك لا تطابق اتجاه المديونية.', 'error');
  }
  db.transactions.push(tx);
  save();
  updateSettlementBalanceNotice();
  if (payType === 'تسوية') updateSettlementBearerBalance();
  render('debt');
  toast('تمت عملية السداد وتحديث المديونية مباشرة');
}

// --- عملية التحويل بين الحسابات ---
function transfer() {
  return `${header(t('transferMoney'))}
  <div class="card">
    <div class="actions">
      ${field(t('amount'), 'trAmount', 'number', '0.00')}
      <div class="field"><label>${t('currency')}</label>${currencySelect('trCurrency')}</div>
    </div>
    
    <div class="field">
      <label>${t('fromAccount')}</label>
      <select id="trFromType" class="select" onchange="transferFromChanged()">
        <option value="cash">${t('cash')}</option>
        <option value="bank">${t('bank')}</option>
        <option value="party">${t('party')}</option>
      </select>
    </div>
    <div id="trFromContainer"></div>

    <div class="field">
      <label>${t('toAccount')}</label>
      <select id="trToType" class="select" onchange="transferToChanged()">
        <option value="cash">${t('cash')}</option>
        <option value="bank">${t('bank')}</option>
        <option value="party">${t('party')}</option>
      </select>
    </div>
    <div id="trToContainer"></div>

    <div class="field" style="margin-top:10px;">
      <label>${t('date')}</label>
      <input id="trDate" class="input" type="date" value="${today()}">
    </div>
    ${field(t('description'), 'trDesc', 'text', t('enterTransferDescription'))}
    <button type="button" class="wide primary" onclick="saveTransfer()">${t('saveTransfer')}</button>
  </div>`;
}

function transferFromChanged() {
  const type = document.getElementById('trFromType').value;
  const container = document.getElementById('trFromContainer');
  if (type === 'bank') container.innerHTML = bankPicker('trFromBank', t('fromBank'));
  else if (type === 'party') container.innerHTML = `<div class="field"><label>${t('fromAccount')}</label>${accountSelect('trFromParty', t('selectAccount'))}</div>`;
  else container.innerHTML = '';
}

function transferToChanged() {
  const type = document.getElementById('trToType').value;
  const container = document.getElementById('trToContainer');
  if (type === 'bank') container.innerHTML = bankPicker('trToBank', t('toBank'));
  else if (type === 'party') container.innerHTML = `<div class="field"><label>${t('toAccount')}</label>${accountSelect('trToParty', t('selectAccount'))}</div>`;
  else container.innerHTML = '';
}

function saveTransfer() {
  const check = validAmount('trAmount');
  if (!check.ok) return toast(check.message, 'error');

  const fromType = document.getElementById('trFromType').value;
  const toType = document.getElementById('trToType').value;
  let creditRef, debitRef;

  if (fromType === 'cash') creditRef = makeRef('cash');
  else if (fromType === 'bank') {
    const bank = document.getElementById('trFromBank')?.value;
    if (!bank) return toast('اختر البنك المحول منه', 'error');
    creditRef = makeRef('bank', bank);
  } else if (fromType === 'party') {
    const partyId = document.getElementById('trFromParty')?.value;
    if (!partyId) return toast('اختر الحساب المحول منه', 'error');
    creditRef = makeRef('party', partyId);
  }

  if (toType === 'cash') debitRef = makeRef('cash');
  else if (toType === 'bank') {
    const bank = document.getElementById('trToBank')?.value;
    if (!bank) return toast('اختر البنك المحول إليه', 'error');
    debitRef = makeRef('bank', bank);
  } else if (toType === 'party') {
    const partyId = document.getElementById('trToParty')?.value;
    if (!partyId) return toast('اختر الحساب المحول إليه', 'error');
    debitRef = makeRef('party', partyId);
  }

  if (JSON.stringify(creditRef) === JSON.stringify(debitRef)) {
    return toast('لا يمكن التحويل من وإلى نفس الحساب', 'error');
  }

  const desc = document.getElementById('trDesc').value.trim();

  db.transactions.push({
    id: Date.now().toString(),
    kind: 'transfer',
    amount: check.value,
    currency: document.getElementById('trCurrency').value,
    fromType,
    fromName: creditRef.name,
    toType,
    toName: debitRef.name,
    date: document.getElementById('trDate').value,
    description: desc || `تحويل من ${creditRef.name} إلى ${debitRef.name}`,
    debitRef, creditRef
  });

  save(); nav('transactions'); toast('تمت عملية التحويل بنجاح');
}

/* ===================== تعديل وحذف العمليات ===================== */
function editTx(id) {
  console.log('editTx called with id:', id);
  const tx = db.transactions.find(x => String(x.id) === String(id));
  if (!tx) {
    toast('العملية غير موجودة', 'error');
    return;
  }

  // بناء نموذج التعديل الأساسي
  const formHtml = `
    <div class="field">
      <label>${t('editMode')}</label>
      <select id="editTxType" class="select" onchange="txTypeEditChanged('${esc(id)}')">
        <option value="normal">${t('normalEdit')}</option>
        <option value="transfer_account">${t('transferAccount')}</option>
      </select>
    </div>

    <div id="editTxDynamicContainer">
      ${renderNormalTxEditForm(tx)}
    </div>

    <button class="wide primary" style="margin-top:15px;" onclick="saveTxEdit('${esc(id)}')">${t('saveEdit')}</button>
  `;

  // فتح النافذة المنبثقة
  openModal(t('editTransaction'), formHtml);

  // بعد فتح النافذة، تأكد من ربط الأحداث الإضافية
  setTimeout(() => {
    const select = document.getElementById('editTxType');
    if (select) {
      // إعادة تعيين الحدث إذا لزم الأمر (للتأكد من أنه يعمل)
      select.onchange = function() { txTypeEditChanged(id); };
    }
    // ربط حقول المبلغ
    bindAmountInputs();
  }, 50);
}

// دالة saveTxEdit معدلة لتحديث التسويات
function saveTxEdit(id) {
  const t = db.transactions.find(x => x.id === id);
  if (!t) return;

  const mode = document.getElementById('editTxType')?.value || 'normal';
  const check = validAmount('editTxAmount');
  if (!check.ok) return toast(check.message, 'error');

  // حفظ البيانات الجديدة
  const newDate = document.getElementById('editTxDate').value;
  const newAmount = check.value;
  const newDesc = document.getElementById('editTxDesc').value.trim();

  // تحديث العملية الأصلية
  t.date = newDate;
  t.amount = newAmount;
  t.description = newDesc;

  if (mode === 'normal') {
    t.currency = document.getElementById('editTxCurrency').value;
    const partyId = document.getElementById('editTxParty').value;
    if (partyId) {
      t.partyId = partyId;
      t.partyRef = makeRef('party', partyId);
    } else {
      t.partyId = '';
      t.partyRef = null;
    }
  } else if (mode === 'transfer_account') {
    const newAccId = document.getElementById('editTxNewAccount').value;
    if (!newAccId) return toast('اختر الحساب الجديد', 'error');
    const newAcc = accountById(newAccId);
    t.partyId = newAccId;
    t.partyRef = makeRef('party', newAccId);
    if (t.fromType === 'party') { t.fromName = newAcc.name; t.creditRef = t.partyRef; }
    if (t.toType === 'party') { t.toName = newAcc.name; t.debitRef = t.partyRef; }
  }

  // --- إعادة إنشاء التسويات التلقائية إذا كانت العملية من نوع إيراد/مصروف ولها طرف ---
  // نحدد إذا كانت العملية من نوع income/expense مع وجود طرف (party) وتم إنشاء تسوية تلقائية سابقاً
  const hasSettlements = t.settlementTxIds && t.settlementTxIds.length > 0;

  if (hasSettlements && (t.kind === 'income' || t.kind === 'expense') && t.partyRef) {
    // حذف التسويات القديمة
    if (t.settlementTxIds) {
      db.transactions = db.transactions.filter(tx => !t.settlementTxIds.includes(tx.id));
    }
    // أيضاً نزيل أي تسوية تشير إليها
    db.transactions = db.transactions.filter(tx => tx.settlementOf !== t.id);

    // إعادة إنشاء التسوية بناءً على البيانات الجديدة
    const newSettlementTx = createSettlementFor(t);
    if (newSettlementTx) {
      db.transactions.push(newSettlementTx);
      // تحديث settlementTxIds
      t.settlementTxIds = [newSettlementTx.id];
    } else {
      t.settlementTxIds = [];
    }
  }

  save(); 
  closeModal();
  const current = decodeURIComponent(location.hash.slice(1) || 'home');
  render(current);
  toast('تم تعديل العملية وتحديث كافة السجلات المرفقة بنجاح');
}

// دالة مساعدة لإنشاء تسوية تلقائية بناءً على العملية الأصلية
function createSettlementFor(originalTx) {
  if (!originalTx || !originalTx.partyRef) return null;
  const amount = Number(originalTx.amount);
  const currency = originalTx.currency;
  const date = originalTx.date;
  const desc = `تسوية ${originalTx.kind === 'income' ? 'إيراد' : 'مصروف'}: ${originalTx.description || ''}`;

  let debitRef, creditRef;
  if (originalTx.kind === 'income') {
    // إيراد: التسوية تكون من الصندوق/البنك إلى الطرف
    // نحدد طريقة القبض من العملية الأصلية (نبحث عن الحساب المقابل)
    // نفترض أن الطرف هو المدين (debitRef) والحساب النقدي هو الدائن (creditRef)
    // لكن الأسهل: نأخذ المراجع من العملية الأصلية ونعكسها
    // في الإيراد: debitRef = الطرف، creditRef = الإيراد
    // التسوية: debitRef = النقد، creditRef = الطرف
    const partyRef = originalTx.partyRef;
    // نبحث عن حساب نقدي أو بنكي في العملية الأصلية (قد يكون cash أو bank)
    let cashRef = null;
    if (originalTx.debitRef && (originalTx.debitRef.type === 'cash' || originalTx.debitRef.type === 'bank')) {
      cashRef = originalTx.debitRef;
    } else if (originalTx.creditRef && (originalTx.creditRef.type === 'cash' || originalTx.creditRef.type === 'bank')) {
      cashRef = originalTx.creditRef;
    } else {
      // افتراضي: صندوق
      cashRef = makeRef('cash');
    }
    debitRef = cashRef;
    creditRef = partyRef;
  } else if (originalTx.kind === 'expense') {
    // مصروف: التسوية تكون من الطرف إلى الصندوق/البنك
    const partyRef = originalTx.partyRef;
    let cashRef = null;
    if (originalTx.creditRef && (originalTx.creditRef.type === 'cash' || originalTx.creditRef.type === 'bank')) {
      cashRef = originalTx.creditRef;
    } else if (originalTx.debitRef && (originalTx.debitRef.type === 'cash' || originalTx.debitRef.type === 'bank')) {
      cashRef = originalTx.debitRef;
    } else {
      cashRef = makeRef('cash');
    }
    debitRef = partyRef;
    creditRef = cashRef;
  } else {
    return null; // ليس إيراد/مصروف
  }

  const settlementId = Date.now().toString() + '-' + Math.random().toString(36).substr(2, 6);
  const settlementTx = {
    id: settlementId,
    kind: originalTx.kind,
    amount: amount,
    currency: currency,
    date: date,
    description: desc,
    debitRef: debitRef,
    creditRef: creditRef,
    partyRef: originalTx.partyRef,
    isAutoSettlement: true,
    settlementOf: originalTx.id,
    originalTxId: originalTx.id,
    fromName: creditRef?.name || '',
    toName: debitRef?.name || ''
  };
  return settlementTx;
}

function renderNormalTxEditForm(t) {
  return `
    <div class="field"><label>تاريخ العملية</label><input id="editTxDate" class="input" type="date" value="${esc(t.date)}"></div>
    ${field('المبلغ', 'editTxAmount', 'number', '', t.amount)}
    <div class="field"><label>العملة</label>${currencySelect('editTxCurrency', t.currency)}</div>
    <div class="field">
      <label>اسم صاحب الحساب المقابل</label>
      ${accountSelect('editTxParty', 'بدون حساب', t.partyId || (t.partyRef?.id || ''))}
    </div>
    ${field('البيان / التفاصيل', 'editTxDesc', 'text', '', t.description || '')}
  `;
}

function txTypeEditChanged(id) {
  const t = db.transactions.find(x => x.id === id);
  if (!t) return;
  const mode = document.getElementById('editTxType').value;
  const container = document.getElementById('editTxDynamicContainer');

  if (mode === 'normal') {
    container.innerHTML = renderNormalTxEditForm(t);
  } else if (mode === 'transfer_account') {
    container.innerHTML = `
      <div class="notice" style="background:#eff6ff; border:1px solid #3b82f6; padding:8px; border-radius:6px; margin-bottom:10px;">سيتم نقل العملية وسجلاتها بالكامل إلى الحساب الجديد المختار.</div>
      <div class="field">
        <label>اختر الحساب الجديد المحول إليه العملية</label>
        ${accountSelect('editTxNewAccount', 'اختر الحساب الجديد')}
      </div>
      <div class="field"><label>تاريخ العملية</label><input id="editTxDate" class="input" type="date" value="${esc(t.date)}"></div>
      ${field('المبلغ', 'editTxAmount', 'number', '', t.amount)}
      ${field('البيان / التفاصيل', 'editTxDesc', 'text', '', t.description || '')}
    `;
  }
  bindAmountInputs();
}

function saveTxEdit(id) {
  const t = db.transactions.find(x => x.id === id);
  if (!t) return;

  const mode = document.getElementById('editTxType')?.value || 'normal';
  const check = validAmount('editTxAmount');
  if (!check.ok) return toast(check.message, 'error');

  t.date = document.getElementById('editTxDate').value;
  t.amount = check.value;
  t.description = document.getElementById('editTxDesc').value.trim();

  if (mode === 'normal') {
    t.currency = document.getElementById('editTxCurrency').value;
    const partyId = document.getElementById('editTxParty').value;
    if (partyId) {
      t.partyId = partyId;
      t.partyRef = makeRef('party', partyId);
    } else {
      t.partyId = '';
      t.partyRef = null;
    }
  } else if (mode === 'transfer_account') {
    const newAccId = document.getElementById('editTxNewAccount').value;
    if (!newAccId) return toast('اختر الحساب الجديد', 'error');
    const newAcc = accountById(newAccId);
    
    t.partyId = newAccId;
    t.partyRef = makeRef('party', newAccId);
    if (t.fromType === 'party') { t.fromName = newAcc.name; t.creditRef = t.partyRef; }
    if (t.toType === 'party') { t.toName = newAcc.name; t.debitRef = t.partyRef; }
  }

  save(); closeModal();
  const current = decodeURIComponent(location.hash.slice(1) || 'home');
  render(current);
  toast('تم تعديل العملية وتحديث كافة السجلات المرفقة بنجاح');
}

function deleteTx(id) { 
  if (!confirm(t('deleteConfirm'))) return; 
  
  // البحث عن العملية الأصلية
  const originalTx = db.transactions.find(tx => tx.id === id);
  if (originalTx) {
    // حذف جميع عمليات التسوية المرتبطة (إن وجدت)
    if (originalTx.settlementTxIds && originalTx.settlementTxIds.length) {
      db.transactions = db.transactions.filter(tx => !originalTx.settlementTxIds.includes(tx.id));
    }
    // أيضاً حذف أي عمليات تسوية تشير إلى هذه العملية كـ settlementOf (في حالة عدم وجود settlementTxIds)
    db.transactions = db.transactions.filter(tx => tx.settlementOf !== id);
  }

  // حذف العملية الأصلية نفسها
  db.transactions = db.transactions.filter(t => t.id !== id); 
  
  save(); 
  const current = decodeURIComponent(location.hash.slice(1) || 'home');
  render(current); 
  toast(t('deleteSuccess')); 
}
/* ===================== الإعدادات والضبط ===================== */
function settings() {
  const rs = db.reportSettings || {};
  return `${header(t('settingsTitle'))}
    <div class="setting-title" style="font-weight:bold; margin:10px 0 5px;">${t('appearance')}</div>
    <div class="card">
      <div class="setting-row" style="display:flex; justify-content:space-between; align-items:center;">
        <span>${t('fontSize')}</span>
        <div class="font-buttons">
          <button class="${db.fontSize==='small'?'chosen':''}" onclick="changeFont('small')">${t('small')}</button>
          <button class="${db.fontSize==='medium'?'chosen':''}" onclick="changeFont('medium')">${t('medium')}</button>
          <button class="${db.fontSize==='large'?'chosen':''}" onclick="changeFont('large')">${t('large')}</button>
        </div>
      </div>
    </div>

    <div class="setting-title" style="font-weight:bold; margin:15px 0 5px;">📋 ${t('reportHeader')}</div>
    <div class="card">
      <div class="field">
        <label>${t('logo')}</label>
        <input type="file" id="logoFileInput" accept="image/*" class="input" onchange="handleLogoUpload(event)">
        ${rs.logoUrl ? `<img id="logoPreview" src="${esc(rs.logoUrl)}" class="logo-preview-box" alt="${t('logoPlaceholder')}"><br><button class="mini danger" style="margin-top:5px" onclick="removeLogo()">${t('removeLogo')}</button>` : '<img id="logoPreview" class="logo-preview-box" style="display:none;" alt="logo">'}
      </div>
      <div class="field">
        <label>${t('headerAlignment')}</label>
        <select id="setHeaderAlign" class="select">
          <option value="center" ${rs.headerAlign==='center'?'selected':''}>${t('center')}</option>
          <option value="right" ${rs.headerAlign==='right'?'selected':''}>${t('right')}</option>
          <option value="left" ${rs.headerAlign==='left'?'selected':''}>${t('left')}</option>
        </select>
      </div>
      <div class="field">
        <label>${t('headerFontSize')}</label>
        <select id="setHeaderFontSize" class="select">
          <option value="14px" ${rs.headerFontSize==='14px'?'selected':''}>${t('small')} (14px)</option>
          <option value="16px" ${rs.headerFontSize==='16px'?'selected':''}>${t('medium')} (16px)</option>
          <option value="20px" ${rs.headerFontSize==='20px'?'selected':''}>${t('large')} (20px)</option>
        </select>
      </div>
      <div class="field">
        <label>${t('headerTextColor')}</label>
        <input id="setHeaderTextColor" type="color" class="input" style="height:40px; padding:2px;" value="${rs.headerTextColor||'#0b132b'}">
      </div>
      ${field(t('userName'), 'setUserName', 'text', '', rs.userName||'')}
      ${field(t('userPhone'), 'setUserPhone', 'tel', '', rs.userPhone||'')}
      ${field(t('userAddress'), 'setUserAddress', 'text', '', rs.userAddress||'')}
     ${field(t('email'), 'setUserEmail', 'email', '', rs.userEmail||'')}
      <label style="display:flex;align-items:center;gap:8px;margin:10px 0;cursor:pointer;"><input type="checkbox" id="setHomeExpenseChart" ${rs.showHomeExpenseChart ? 'checked' : ''} onchange="saveHomeExpenseChartSetting(this.checked)"> عرض رسم بياني دائري للمصروفات في الشاشة الرئيسية</label>
      <button class="btn primary wide" style="margin-top:10px;" onclick="saveReportSettingsBtn()">${t('saveSettings')}</button>
    </div>

    <div class="setting-title" style="font-weight:bold; margin:15px 0 5px;">✏️ ${t('manageTransactions')}</div>
    <div class="card">
      <button class="btn dark wide" onclick="openManageTransactionsModal()">${t('openManager')}</button>
    </div>

    <div class="setting-title" style="font-weight:bold; margin:15px 0 5px;">${t('currencies')}</div>
    <div class="card">
      <div class="setting-row" style="display:flex; justify-content:space-between; align-items:center;">
        <span>${t('mainCurrency')}: <b>${esc(db.mainCurrency)}</b></span>
        <button class="mini" onclick="currencyModal()">${t('manageCurrencies')}</button>
      </div>
      <div class="setting-row" style="display:flex; justify-content:space-between; align-items:center; margin-top:10px">
        <span>${t('banks')}</span>
        <button class="mini" onclick="bankModal()">${t('manageBanks')}</button>
      </div>
    </div>

    <div class="setting-title" style="font-weight:bold; margin:15px 0 5px;">💾 ${t('dataBackup')}</div>
    <div class="card">
      <div class="actions">
        <button class="btn primary wide" onclick="exportBackupWithFolderPicker()">${t('exportBackup')}</button>
        <button class="btn dark wide" onclick="openRestoreDialog()">${t('restoreBackup')}</button>
      </div>
      <hr style="margin: 15px 0; border: none; border-top: 1px dashed #cbd5e1;">
      <button class="btn danger wide" onclick="resetAllDataModal()">${t('resetApp')}</button>
      <button class="btn dark wide" style="background:#6b21a5; margin-top:10px;" onclick="debugLastTransactions()">
        🔍 فحص العمليات الأخيرة (التسويات)
      </button>
 
      
    </div>`;
}
function resetAllDataModal() {
  openModal(t('resetApp'), `
    <div class="notice" style="background:#fef2f2; border-color:#fecaca; color:#991b1b; padding:10px; border-radius:6px; margin-bottom:10px;">
      <b>${t('resetWarning')}</b>
    </div>
    <div class="field">
      <label>${t('confirmReset')}</label>
      <input id="confirmResetInput" class="input" placeholder="${t('writeConfirmWord')}">
    </div>
    <button class="wide danger" onclick="confirmResetAllData()">${t('resetConfirmMessage')}</button>
  `);
}


function confirmResetAllData() {
  const input = document.getElementById('confirmResetInput')?.value.trim();
  if (input !== 'حذف') {
    return toast('يرجى كتابة كلمة (حذف) بشكل صحيح للتأكيد', 'error');
  }

  localStorage.removeItem(KEY);
  localStorage.removeItem(OLD);
  db = initDatabase();
  save();
  closeModal();
  render('home');
  toast('تمت تهيئة التطبيق وإعادة ضبط كل البيانات بنجاح');
}
// ===================== أداة الفحص المدمجة (للهاتف) =====================
function debugLastTransactions() {
  // خذ آخر 4 عمليات مسجلة
  const lastTx = db.transactions.slice(-6).reverse();
  
  if (!lastTx.length) {
    return toast('لا توجد عمليات مسجلة', 'error');
  }

  let html = `
    <div style="direction: ltr; text-align: left; font-family: monospace; font-size: 12px; max-height: 400px; overflow-y: auto;">
    <table style="width:100%; border-collapse: collapse; font-size: 11px;">
      <thead>
        <tr style="background:#1e293b; color:#fff;">
          <th style="padding:4px; border:1px solid #333;">#</th>
          <th style="padding:4px; border:1px solid #333;">الوصف</th>
          <th style="padding:4px; border:1px solid #333;">مدين (debitRef)</th>
          <th style="padding:4px; border:1px solid #333;">دائن (creditRef)</th>
          <th style="padding:4px; border:1px solid #333;">تسوية؟</th>
        </tr>
      </thead>
      <tbody>
  `;

  lastTx.forEach((t, index) => {
    const debitName = t.debitRef?.name || '—';
    const creditName = t.creditRef?.name || '—';
    const isAuto = t.isAutoSettlement ? '✅ نعم' : '—';
    const isSettlement = t.isSettlement ? '✅ (يدوي)' : '';
    const label = t.description || t.incomeType || t.expenseType || 'بدون وصف';
    
    // لون الخلفية للتمييز
    const bgColor = t.isAutoSettlement ? '#fef3c7' : (t.isSettlement ? '#dbeafe' : '#ffffff');
    
    html += `
      <tr style="background:${bgColor}; border-bottom:1px solid #ddd;">
        <td style="padding:4px; border:1px solid #ddd; text-align:center;">${index + 1}</td>
        <td style="padding:4px; border:1px solid #ddd; max-width:80px; word-break:break-word;">${esc(label)}</td>
        <td style="padding:4px; border:1px solid #ddd; color:#16a34a; font-weight:bold;">${esc(debitName)}</td>
        <td style="padding:4px; border:1px solid #ddd; color:#dc2626; font-weight:bold;">${esc(creditName)}</td>
        <td style="padding:4px; border:1px solid #ddd; text-align:center;">${isAuto} ${isSettlement}</td>
      </tr>
    `;
  });

  html += `
      </tbody>
    </table>
    <div style="margin-top:10px; background:#f1f5f9; padding:8px; border-radius:6px; font-size:12px; direction:rtl; text-align:right;">
      <b>🔍 كيف تقرأ الجدول؟</b><br>
      • <span style="color:#16a34a;">مدين</span> = الطرف الذي يظهر في الجانب الأيسر من القيد.<br>
      • <span style="color:#dc2626;">دائن</span> = الطرف الذي يظهر في الجانب الأيمن من القيد.<br>
      • ✅ <b>تسوية</b> = عملية التسوية التلقائية.<br>
      • <span style="background:#fef3c7;">خلفية صفراء</span> = عملية تسوية تلقائية.<br>
      • <span style="background:#dbeafe;">خلفية زرقاء</span> = تسوية يدوية.
    </div>
    </div>
  `;

  openModal('🔍 فحص آخر العمليات المسجلة', html);
}





function handleLogoUpload(event) {
  const file = event.target.files[0];
  if (!file) return;
  if (!file.type.startsWith('image/')) return toast('يرجى اختيار ملف صورة صالح', 'error');

  const reader = new FileReader();
  reader.onload = function(e) {
    db.reportSettings.logoUrl = e.target.result;
    const preview = document.getElementById('logoPreview');
    if (preview) {
      preview.src = e.target.result;
      preview.style.display = 'block';
    }
    toast('تم رفع الشعار بنجاح');
  };
  reader.readAsDataURL(file);
}

function removeLogo() {
  db.reportSettings.logoUrl = '';
  save(); render('settings'); toast('تم حذف الشعار');
}

function saveHomeExpenseChartSetting(enabled) {
  db.reportSettings = db.reportSettings || {};
  db.reportSettings.showHomeExpenseChart = !!enabled;
  save();
  // نبقى في الإعدادات، وعند العودة للرئيسية يظهر/يختفي الرسم مباشرة.
  toast(enabled ? 'تم تفعيل الرسم البياني في الرئيسية' : 'تم إيقاف الرسم البياني في الرئيسية');
}

function saveReportSettingsBtn() {
  db.reportSettings.headerAlign = document.getElementById('setHeaderAlign')?.value || 'center';
  db.reportSettings.headerFontSize = document.getElementById('setHeaderFontSize')?.value || '16px';
  db.reportSettings.headerTextColor = document.getElementById('setHeaderTextColor')?.value || '#0b132b';
  db.reportSettings.userName = document.getElementById('setUserName')?.value.trim() || '';
  db.reportSettings.userPhone = document.getElementById('setUserPhone')?.value.trim() || '';
  db.reportSettings.userAddress = document.getElementById('setUserAddress')?.value.trim() || '';
  db.reportSettings.userEmail = document.getElementById('setUserEmail')?.value.trim() || '';
  db.reportSettings.showHomeExpenseChart = !!document.getElementById('setHomeExpenseChart')?.checked;
  save();
  render('settings');
  toast('تم حفظ إعدادات الترويسة بنجاح');
}

function openManageTransactionsModal() {
  openModal(t('manageTransactionsTitle'), `
    <input class="input search" placeholder="${t('searchPlaceholder')}" oninput="filterManageTx()">
    <div class="actions" style="margin-bottom:10px;">
      <div><label><small>${t('filterFromDate')}</small></label><input type="date" id="mTxStartDate" class="input" onchange="filterManageTx()"></div>
      <div><label><small>${t('filterToDate')}</small></label><input type="date" id="mTxEndDate" class="input" onchange="filterManageTx()"></div>
    </div>
    <div id="manageTxList" style="max-height: 350px; overflow-y: auto; margin-top:10px;">
      ${renderManageTxList()}
    </div>
  `);
}
function renderManageTxList() {
  const query = document.querySelector('.search')?.value.trim().toLowerCase() || '';
  const start = document.getElementById('mTxStartDate')?.value || '';
  const end = document.getElementById('mTxEndDate')?.value || '';

  let arr = [...db.transactions].sort((a,b) => (b.date||'').localeCompare(a.date||''));
  
  if (start || end) {
    arr = arr.filter(t => transactionDateInRange(t, start, end));
  }
  if (query) {
    arr = arr.filter(t => JSON.stringify(t).toLowerCase().includes(query));
  }
  if (!arr.length) return `<div class="empty">${t('noMatchingTx')}</div>`;

  return arr.map(tx => `
    <div class="tx-line" style="border-bottom: 1px solid #eee; padding: 8px 0; display:flex; justify-content:space-between; align-items:center;">
      <div>
        <b>${esc(tx.description || t('unknown'))}</b>
        <div class="subtle"><small>${esc(tx.date)} · ${esc(tx.currency)} · ${t('from')}: ${esc(tx.fromName)} ${t('to')}: ${esc(tx.toName)}</small></div>
      </div>
      <div>
        <span style="font-weight:bold; margin-left:8px;">${money(tx.amount)}</span>
        <button class="mini" onclick="editTx('${esc(tx.id)}')">✏️ ${t('edit')}</button>
        <button class="mini danger" onclick="deleteTx('${esc(tx.id)}')">🗑️</button>
      </div>
    </div>
  `).join('');
}

function filterManageTx() {
  const container = document.getElementById('manageTxList');
  if (container) container.innerHTML = renderManageTxList();
}

function currencyModal() {
  openModal(t('manageCurrencies'), `
    <div class="card" style="margin-bottom:15px; padding:10px; background:#f8fafc;">
      <h4 style="margin-bottom:8px;">${t('addCurrency')}</h4>
      ${field(t('currencyCode'), 'cCodeInput', 'text', t('currencyCode'))}
      ${field(t('currencyName'), 'cNameInput', 'text', t('currencyName'))}
      <button class="wide primary" onclick="addCurrencyFromModal()">${t('save')}</button>
    </div>

    <h4 style="margin-bottom:8px;">${t('availableCurrencies')}</h4>
    <div class="currency-list">
      ${db.currencies.map(c => `
        <div class="currency-item" style="display:flex; justify-content:space-between; align-items:center; padding:8px 0; border-bottom:1px solid #eee;">
          <div class="currency-info">
            <b>${esc(c.name)}</b> <small>(${esc(c.code)})</small>
            ${c.code === db.mainCurrency ? `<br><small class="main-badge" style="color:green; font-weight:bold;">${t('mainCurrency')}</small>` : ''}
          </div>
          ${c.code !== db.mainCurrency ? `<button class="mini" onclick="setMainCurrency('${esc(c.code)}')">${t('setMainCurrency')}</button>` : ''}
        </div>
      `).join('')}
    </div>
  `);
}

function addCurrencyFromModal() {
  const code = document.getElementById('cCodeInput')?.value.trim().toUpperCase();
  const name = document.getElementById('cNameInput')?.value.trim();

  if (!code || !name) return toast('يرجى كتابة رمز واسم العملة', 'error');
  if (db.currencies.some(c => c.code === code)) return toast('رمز العملة مكرر بالفعل', 'error');

  db.currencies.push({ code, name });
  save(); currencyModal(); toast(`تمت إضافة عملة ${name} بنجاح`);
}

function setMainCurrency(code){
  if(!db.currencies.some(c=>c.code===code)) return;
  db.mainCurrency=code; save(); closeModal(); render('settings'); toast(`تم تثبيت ${code} كعملة رئيسية`);
}

function bankModal() {
  openModal(t('manageBanks'), `
    <div class="inline" style="margin-bottom:15px; display:flex; gap:8px;">
      <input id="newBankInput" class="input" placeholder="${t('newBank')}">
      <button class="mini primary" onclick="addBankSave()">${t('addBankButton')}</button>
    </div>
    <div class="bank-list">
      ${db.banks.length ? db.banks.map(b => `<div style="padding:6px 0; border-bottom:1px solid #eee;">🏦 ${esc(b)}</div>`).join('') : `<div class="empty">${t('noBanks')}</div>`}
    </div>
  `);
}

function addBankSave(){
  const name = document.getElementById('newBankInput')?.value.trim();
  if(!name) return toast('ادخل اسم البنك', 'error');
  if(db.banks.includes(name)) return toast('البنك موجود بالفعل', 'error');
  
  db.banks.push(name);
  save(); 
  updateAllBankSelects(name);
  bankModal(); 
  toast('تمت إضافة البنك بنجاح');
}

/* ===================== النسخ الاحتياطي والاستعادة ===================== */
async function exportBackupWithFolderPicker() {
  const dataStr = JSON.stringify(db, null, 2);
  const defaultName = `mahaseby_backup_${today()}.json`;

  if ('showSaveFilePicker' in window) {
    try {
      const handle = await window.showSaveFilePicker({
        suggestedName: defaultName,
        types: [{ description: 'JSON Backup File', accept: { 'application/json': ['.json'] } }]
      });
      const writable = await handle.createWritable();
      await writable.write(dataStr);
      await writable.close();
      return toast('تم حفظ النسخة الاحتياطية 💾');
    } catch (err) {
      if (err.name === 'AbortError') return;
    }
  }

  const blob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = defaultName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  toast('تم تحميل النسخة الاحتياطية 💾');
}

function openRestoreDialog() {
  openModal('استعادة نسخة احتياطية 🔄', `<p style="margin-bottom:15px;">اختر ملف النسخة الاحتياطية (.json):</p><input type="file" id="importFileInput" accept=".json" onchange="importBackup(event)"><br><br>`);
}

function importBackup(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(e) {
    try {
      const importedData = JSON.parse(e.target.result);
      if (confirm("⚠️ هل أنت متأكد من استعادة هذه النسخة؟ سيتم استبدال البيانات الحالية.")) {
        db = importedData; save(); toast("تمت استعادة البيانات بنجاح 🔄");
        setTimeout(() => window.location.reload(), 800);
      }
    } catch (err) { toast("الملف غير صالح", "error"); }
  };
  reader.readAsText(file);
}

/* ===================== كشف الحساب والتقارير العامة ===================== */
function accountDetail(id) {
  const acc = db.accounts.find(a => a.id === id);
  if (!acc) return `${header(t('accounts'), 'accounts')}<div class="empty">${t('accountNotFound')}</div>`;

  const showSettlements = db.showSettlements !== undefined ? db.showSettlements : true;

  const toggleBtn = `
    <button onclick="toggleReportSettlements()" 
            style="background: ${showSettlements ? '#16a34a' : '#dc2626'}; 
                   color:#fff; border:none; padding:6px 14px; 
                   border-radius:8px; font-weight:bold; cursor:pointer;"
            title="${showSettlements ? t('hideSettlements') : t('showSettlements')}">
      ${showSettlements ? '✅ ' + t('showSettlements') : '🚫 ' + t('hideSettlements')}
    </button>
  `;

  // 1. جلب جميع المعاملات المرتبطة بهذا الحساب
  let tx = db.transactions.filter(t =>
    (t.debitRef && String(t.debitRef.id) === String(id)) ||
    (t.creditRef && String(t.creditRef.id) === String(id)) ||
    (t.partyRef && String(t.partyRef.id) === String(id)) ||
    (t.partyId && String(t.partyId) === String(id))
  );

  // 2. تصفية معاملات التسوية إذا كان الخيار مخفياً
  if (!showSettlements) {
    tx = tx.filter(t => !t.isSettlement && !t.isAutoSettlement);
  }

  // 3. ترتيب حسب التاريخ (من الأقدم إلى الأحدث)
  tx.sort((a, b) => (a.date || '').localeCompare(b.date || ''));

  // 4. حساب الرصيد التراكمي وعرض الجدول (معالجة يدوية دقيقة)
  let runningBalance = 0;
  let totalDebit = 0;
  let totalCredit = 0;

  const rows = tx.map(t => {
    const amount = Number(t.amount || 0);
    let debit = 0;
    let credit = 0;
    const idStr = String(id);

    // التحقق من debitRef
    if (t.debitRef && String(t.debitRef.id) === idStr) {
      debit = amount;
    }
    // التحقق من creditRef
    if (t.creditRef && String(t.creditRef.id) === idStr) {
      credit = amount;
    }

    // إذا لم يتطابق عبر id، نبحث عبر name (للتغلب على أي اختلاف في التنسيق)
    if (debit === 0 && credit === 0) {
      if (t.debitRef && t.debitRef.name && t.debitRef.name === acc.name) {
        debit = amount;
      }
      if (t.creditRef && t.creditRef.name && t.creditRef.name === acc.name) {
        credit = amount;
      }
    }

    // إذا لم يتطابق حتى عبر name، نبحث في partyRef (للعمليات القديمة أو التحويلات)
    if (debit === 0 && credit === 0) {
      if (t.partyRef) {
        if (String(t.partyRef.id) === idStr || t.partyRef.name === acc.name) {
          // نحدد الاتجاه حسب نوع العملية
          if (t.kind === 'income') {
            debit = amount; // إيراد: الطرف مدين
          } else if (t.kind === 'expense') {
            credit = amount; // مصروف: الطرف دائن
          } else if (t.kind === 'transfer') {
            // تحويل: نحدد من fromName/toName
            if (t.fromName && (String(t.fromName) === acc.name || t.fromName === acc.name)) {
              credit = amount;
            } else if (t.toName && (String(t.toName) === acc.name || t.toName === acc.name)) {
              debit = amount;
            }
          }
        }
      }
    }

    // تحديث الإجماليات
    totalDebit += debit;
    totalCredit += credit;
    runningBalance += (debit - credit);

    // عرض الأعمدة
    return `
      <tr>
        <td>${esc(t.date)}</td>
        <td>${esc(t.description || t.incomeType || t.expenseType || '')}</td>
        <td style="color:green; font-weight:bold;">${debit ? money(debit) : '-'}</td>
        <td style="color:red; font-weight:bold;">${credit ? money(credit) : '-'}</td>
        <td style="font-weight:bold;">${money(runningBalance)} ${esc(t.currency)}</td>
      </tr>
    `;
  }).join('');

  // 5. عرض الصفحة مع إجماليات وملخص الرصيد النهائي
  return `
    ${header(`${t('accountStatement')}: ${acc.name}`, 'accounts', toggleBtn)}
    <div class="card">
      ${tx.length ? `
        <table class="report-exportable-table">
          <thead>
            <tr>
              <th>${t('date')}</th>
              <th>${t('description')}</th>
              <th>${t('debit')}</th>
              <th>${t('credit')}</th>
              <th>${t('runningBalance')}</th>
            </tr>
          </thead>
          <tbody>
            ${rows}
          </tbody>
          <tfoot>
            <tr style="background:#f1f5f9; font-weight:bold;">
              <td colspan="2" style="text-align:left;">إجمالي الحركة:</td>
              <td style="color:#16a34a;">${money(totalDebit)}</td>
              <td style="color:#dc2626;">${money(totalCredit)}</td>
              <td style="background:#e2e8f0;">—</td>
            </tr>
          </tfoot>
        </table>
        <div style="margin-top:15px; background:#eff6ff; border:2px solid #3b82f6; border-radius:8px; padding:12px; display:flex; justify-content:space-between; align-items:center;">
          <span style="font-size:1.05em; font-weight:bold; color:#1e3a8a;">${t('currentBalance')}:</span>
          <span style="font-size:1.25em; font-weight:bold; color:${runningBalance >= 0 ? '#16a34a' : '#dc2626'};">
            ${money(runningBalance)} ${esc(db.mainCurrency)} 
            ${runningBalance >= 0 ? '(له / مدين)' : '(عليه / دائن)'}
          </span>
        </div>
      ` : `
        <div class="empty">${t('noTransactionsForAccount')}</div>
      `}
    </div>
  `;
}
function toggleLedgerSettlements(accountId) {
  // تبديل الحالة
  ledgerShowSettlements = !ledgerShowSettlements;

  // تحديث حالة الـ checkbox (للمزامنة)
  const chk = document.getElementById('showSettleCheckbox');
  if (chk) chk.checked = ledgerShowSettlements;

  // إعادة رسم كشف الحساب مع الحالة الجديدة (دون مغادرة الصفحة)
  render('accountDetail_' + accountId);
}
function quickAddAccountModal(targetSelectId) {
  openModal(t('addAccount'), `
    ${field(t('accountName'), 'quickAccName', 'text', t('accountNamePlaceholder'))}
    ${field(t('phone'), 'quickAccPhone', 'tel', t('phoneOptional'))}
    <button class="wide primary" onclick="saveQuickAccount('${esc(targetSelectId)}')">${t('save')}</button>
  `);
  setTimeout(() => document.getElementById('quickAccName')?.focus(), 50);
}
function saveQuickAccount(targetSelectId) {
  const name = document.getElementById('quickAccName')?.value.trim();
  const phone = document.getElementById('quickAccPhone')?.value.trim();
  if (!name) return toast('يرجى أدخال اسم الحساب', 'error');

  const acc = ensureAccount(name, { phone });
  save(); closeModal();

  const selects = document.querySelectorAll(`select[id="${targetSelectId}"], select.account-select-dropdown`);
  selects.forEach(select => {
    select.innerHTML = '<option value="">اختر الحساب</option>' + 
      db.accounts.map(a => `<option value="${esc(a.id)}" ${a.id===acc.id?'selected':''}>${esc(a.name)}</option>`).join('');
    select.value = acc.id;
  });

  if (targetSelectId === 'settleParty') {
    updateSettlementBalanceNotice();
  }

  toast('تمت إضافة الحساب بنجاح');
}

function editAccount(id) {
  const acc = accountById(id);
  if (!acc) return;
  openModal(t('editAccount'), `
    ${field(t('accountName'), 'editAccName', 'text', '', acc.name)}
    ${field(t('phone'), 'editAccPhone', 'tel', '', acc.phone || '')}
    ${field(t('email'), 'editAccEmail', 'email', '', acc.email || '')}
    <button class="wide primary" onclick="saveEditAccount('${esc(id)}')">${t('saveEdit')}</button>
  `);
}

function saveEditAccount(id) {
  const acc = accountById(id);
  if (!acc) return;
  const name = document.getElementById('editAccName')?.value.trim();
  if (!name) return toast('اسم الحساب مطلوب', 'error');

  acc.name = name;
  acc.phone = document.getElementById('editAccPhone')?.value.trim() || '';
  acc.email = document.getElementById('editAccEmail')?.value.trim() || '';

  save(); closeModal();
  render('accountDetail_' + id);
  toast('تم تعديل بيانات الحساب');
}

/* ===================== مركز التقارير والرسوم البيانية ===================== */
function openReportsHub() {
  closeFab();

  const expenseTypes = Object.keys(db.expenseStructure || {});
  const incomeTypes = db.incomeTypes || INCOME_TYPES;

  openModal(t('reportsHub'), `
    <div class="card" style="padding: 12px; background: #f8fafc; margin-bottom: 10px;">
      <div class="field">
        <label>${t('reportType')}</label>
        <select id="repTypeSelect" class="select" onchange="reportTypeChanged()">
          <option value="general">${t('generalReport')}</option>
          <option value="income">${t('incomeReport')}</option>
          <option value="expense">${t('expenseReport')}</option>
          <option value="income_summary">📊 إجماليات الإيرادات</option>
          <option value="expense_summary">📊 إجماليات المصروفات</option>
          <option value="expense_tree">🌳 شجرة المصروفات</option>
          <option value="operations_period">📋 ${t('reportOperationsPeriod')}</option>
          <option value="debt">📋 تقرير المديونية التفصيلي</option>
          <option value="debt_summary">📊 إجماليات المديونية</option>
          <option value="account">${t('accountReport')}</option>
          <option value="chart">${t('chartReport')}</option>
        </select>
      </div>

      <div id="repTypeFilterBox" class="field" style="display:none; margin-top:10px;">
        <label id="repTypeFilterLabel">اختر النوع المطلوب</label>
        <select id="repTypeFilter" class="select">
          <option value="">جميع الأنواع</option>
        </select>
      </div>
      <div id="repItemFilterBox" class="field" style="display:none; margin-top:10px;">
        <label id="repItemFilterLabel">اختر بند المصروف</label>
        <select id="repItemFilter" class="select">
          <option value="">جميع البنود</option>
        </select>
      </div>
      <div id="debtEntryFilterBox" class="field" style="display:none; margin-top:10px;">
        <label>نوع الحركة في المديونية</label>
        <select id="debtEntryFilter" class="select">
          <option value="all">جميع العمليات الدائنة والمدينة</option>
          <option value="debit">العمليات المدينة فقط</option>
          <option value="credit">العمليات الدائنة فقط</option>
        </select>
      </div>

      <div id="reportDisplayModeBox" class="field" style="display:none; margin-top:10px;">
        <label>${t('reportDisplayModeLabel')}</label>
        <select id="reportDisplayMode" class="select">
          <option value="normal">${t('reportNormalMode')}</option>
          <option value="chart">${t('reportChartMode')}</option>
        </select>
      </div>

      <div id="chartOptionsBox" class="card" style="display:none; background:#eff6ff; border:1px dashed #3b82f6; padding:10px; margin-bottom:10px;">
        <div class="field">
          <label>${t('chartType')}</label>
          <select id="chartShapeSelect" class="select">
            <option value="pie">${t('pieChart')}</option>
            <option value="bar">${t('barChart')}</option>
          </select>
        </div>
        <div class="field">
          <label>${t('chartSubject')}</label>
          <select id="chartSubjectSelect" class="select" onchange="chartSubjectChanged()">
            <option value="all_overview">${t('allOverview')}</option>
            <option value="income_by_type">${t('incomeByType')}</option>
            <option value="income_income_detail">${t('incomeDetail')}</option>
            <option value="expense_by_type">${t('expenseByType')}</option>
            <option value="expense_by_item">${t('expenseByItem')}</option>
          </select>
        </div>
        <div id="chartSubFilterContainer"></div>
      </div>

      <div id="repAccountBox" class="field" style="display:none;">
        <label>${t('selectAccount')}</label>
        ${accountSelect('repAccountSelect', t('selectAccount'))}
      </div>

      <div class="actions" style="display:flex; gap:10px; margin-top:8px;">
        <div style="flex:1;"><label><small>${t('fromDate')}</small></label><input type="date" id="repStartDate" class="input" value="${startOfYear()}"></div>
        <div style="flex:1;"><label><small>${t('toDate')}</small></label><input type="date" id="repEndDate" class="input" value="${today()}"></div>
      </div>

      <div class="field" style="margin-top:10px;">
        <label>${t('currency')}</label>
        ${currencySelect('repCurrencySelect', db.mainCurrency)}
      </div>

      <button class="wide primary" style="margin-top:15px; width:100%;" onclick="generateReportResult()">${t('generateReport')}</button>
    </div>
  `);

  setTimeout(() => {
    const select = document.getElementById('repTypeSelect');
    if (select) {
      reportTypeChanged();
      select.onchange = function() { reportTypeChanged(); };
    }
  }, 50);
}
function reportTypeChanged() {
  const type = document.getElementById('repTypeSelect')?.value;
  const accBox = document.getElementById('repAccountBox');
  const chartBox = document.getElementById('chartOptionsBox');
  const displayBox = document.getElementById('reportDisplayModeBox');
  const filterBox = document.getElementById('repTypeFilterBox');
  const filterSelect = document.getElementById('repTypeFilter');
  const itemBox = document.getElementById('repItemFilterBox');
  const itemSelect = document.getElementById('repItemFilter');
  const itemLabel = document.getElementById('repItemFilterLabel');
  const debtEntryBox = document.getElementById('debtEntryFilterBox');

  if (accBox) accBox.style.display = type === 'account' ? 'block' : 'none';
  if (chartBox) chartBox.style.display = type === 'chart' ? 'block' : 'none';
  if (displayBox) displayBox.style.display = ['income','expense','income_summary','expense_summary','expense_tree'].includes(type) ? 'block' : 'none';
  if (debtEntryBox) debtEntryBox.style.display = ['debt','debt_summary'].includes(type) ? 'block' : 'none';
  if (itemBox) itemBox.style.display = 'none';

  if (type === 'operations_period') {
    if (filterBox) filterBox.style.display = 'none';
    if (displayBox) displayBox.style.display = 'none';
    return;
  }

  if (['income','expense','income_summary','expense_summary','expense_tree','debt','debt_summary'].includes(type)) {
    if (filterBox) filterBox.style.display = 'block';
    const label = document.getElementById('repTypeFilterLabel');
    if (type === 'income' || type === 'income_summary') {
      if (label) label.textContent = t('reportIncomeTypeFilterLabel');
      const types = db.incomeTypes || INCOME_TYPES;
      filterSelect.innerHTML = `<option value="">${esc(t('allExpenseTypesOption'))}</option>` + types.map(x => `<option value="${esc(x)}">${esc(x)}</option>`).join('');
    } else if (type === 'debt' || type === 'debt_summary') {
      if (label) label.textContent = t('debtDirectionLabel');
      filterSelect.innerHTML = `<option value="">${esc(t('allExpenseTypesOption'))}</option><option value="debtIn">${currentLang === 'ar' ? 'مديونية لنا' : 'Receivable'}</option><option value="debtOut">${currentLang === 'ar' ? 'مديونية علينا' : 'Payable'}</option>`;
    } else {
      if (label) label.textContent = t('reportTypeFilterLabel');
      const types = Object.keys(db.expenseStructure || {});
      filterSelect.innerHTML = `<option value="">${esc(t('allExpenseTypesOption'))}</option>` + types.map(x => `<option value="${esc(x)}">${esc(x)}</option>`).join('');
      if (itemBox && itemSelect) {
        itemBox.style.display = 'block';
        if (itemLabel) itemLabel.textContent = t('expenseItemFilter');
        const selectedType = filterSelect.value || '';
        const items = selectedType ? (db.expenseStructure[selectedType] || ['عام']) : [];
        itemSelect.innerHTML = `<option value="">${esc(t('allExpenseItems'))}</option>` + items.map(x => `<option value="${esc(x)}">${esc(x)}</option>`).join('');
      }
      filterSelect.onchange = function() {
        const selectedType = filterSelect.value || '';
        if (itemBox && itemSelect) {
          itemBox.style.display = 'block';
          const items = selectedType ? (db.expenseStructure[selectedType] || ['عام']) : [];
          itemSelect.innerHTML = `<option value="">${esc(t('allExpenseItems'))}</option>` + items.map(x => `<option value="${esc(x)}">${esc(x)}</option>`).join('');
        }
      };
    }
  } else {
    if (filterBox) filterBox.style.display = 'none';
  }
}
function chartSubjectChanged() {
  const subject = document.getElementById('chartSubjectSelect')?.value;
  const container = document.getElementById('chartSubFilterContainer');
  if (!container) return;

  if (subject === 'expense_by_item') {
    const expenseTypes = Object.keys(db.expenseStructure);
    container.innerHTML = `
      <div class="field" style="margin-top:8px;">
        <label>تصفية بنوع مصروف معين (اختياري)</label>
        <select id="chartExpenseTypeFilter" class="select">
          <option value="">جميع أنواع المصروفات</option>
          ${expenseTypes.map(t => `<option value="${esc(t)}">${esc(t)}</option>`).join('')}
        </select>
      </div>
    `;
  } else {
    container.innerHTML = '';
  }
}
// ============================================================
//            دالة توليد التقرير (كاملة مع تحسينات)
// ============================================================
// ============================================================
//            generateReportResult (نسخة مطورة كاملة)
// ============================================================
function normalizeReportText(value) {
  return String(value ?? '').replace(/\s+/g, ' ').trim();
}

function getExpenseClassification(tx) {
  let mainType = normalizeReportText(tx.mainExpenseType || '');
  let item = normalizeReportText(tx.expenseItem || '');
  const raw = normalizeReportText(tx.expenseType || '');
  if ((!mainType || !item) && raw) {
    const parts = raw.split(/\s+-\s+/);
    if (!mainType) mainType = normalizeReportText(parts[0]);
    if (!item && parts.length > 1) item = normalizeReportText(parts.slice(1).join(' - '));
  }
  if (!mainType) mainType = 'مصاريف عامة';
  if (!item) item = 'عام';
  return { mainType, item };
}

function getIncomeClassification(tx) {
  return normalizeReportText(tx.mainIncomeType || tx.incomeType || 'غير مصنف') || 'غير مصنف';
}

function isDebtTransaction(tx) {
  return tx?.isDebt === true || !!tx?.debtCategory;
}

function generateReportResult() {
  window._reportChartConfig = null;
  console.log('📊 generateReportResult called');
  const type = document.getElementById('repTypeSelect').value;
  const start = document.getElementById('repStartDate').value;
  const end = document.getElementById('repEndDate').value;
  const currency = document.getElementById('repCurrencySelect').value;

  const filterType = document.getElementById('repTypeFilter')?.value || '';
  const filterItem = document.getElementById('repItemFilter')?.value || '';
  const debtEntryFilter = document.getElementById('debtEntryFilter')?.value || 'all';
  const displayMode = document.getElementById('reportDisplayMode')?.value || 'normal';

  const chartShape = document.getElementById('chartShapeSelect')?.value || 'pie';
  const chartSubject = document.getElementById('chartSubjectSelect')?.value || 'all_overview';
  const chartExpenseTypeFilter = document.getElementById('chartExpenseTypeFilter')?.value || (type === 'expense' || type === 'expense_summary' || type === 'expense_tree' ? filterType : '');

  // تصفية المعاملات حسب العملة والتاريخ
  let filteredTx = db.transactions.filter(t => 
    t.currency === currency && transactionDateInRange(t, start, end)
  );

  // تقارير المديونية تحتاج أصل المديونية وعمليات السداد/العفو/التسوية معاً،
  // بينما تقارير الإيراد والمصروف العادية تستبعد قيود التسوية حتى لا تتكرر القيم.
  let reportTx;
  if (type === 'account' || type === 'debt' || type === 'debt_summary' || type === 'operations_period') {
    reportTx = filteredTx;
  } else {
    // التقارير المالية العادية لا تعرض المديونيات أو قيود التسوية الداخلية.
    reportTx = filteredTx.filter(t => !t.isAutoSettlement && !t.isSettlement && !isDebtTransaction(t));
  }

  // تطبيق فلتر النوع حسب نوع التقرير
  if (type === 'income' || type === 'income_summary') {
    reportTx = reportTx.filter(t => t.kind === 'income');
    if (filterType) {
      reportTx = reportTx.filter(t => getIncomeClassification(t) === normalizeReportText(filterType));
    }
  } else if (type === 'expense' || type === 'expense_summary' || type === 'expense_tree') {
    reportTx = reportTx.filter(t => t.kind === 'expense');
    if (filterType) {
      reportTx = reportTx.filter(t => getExpenseClassification(t).mainType === normalizeReportText(filterType));
    }
    if (filterItem) {
      reportTx = reportTx.filter(t => getExpenseClassification(t).item === normalizeReportText(filterItem));
    }
  } else if (type === 'operations_period') {
    // هذا التقرير هو الاستثناء الوحيد: يعرض جميع العمليات المسجلة في الفترة، بما فيها المديونية والتسويات.
    reportTx = filteredTx.slice();
  } else if (type === 'debt' || type === 'debt_summary') {
    reportTx = reportTx.filter(t => t.isDebt === true);
    if (filterType === 'debtIn') reportTx = reportTx.filter(t => t.debtCategory === 'debtIn');
    if (filterType === 'debtOut') reportTx = reportTx.filter(t => t.debtCategory === 'debtOut');
    if (debtEntryFilter !== 'all') {
      reportTx = reportTx.filter(t => {
        const partyId = t.partyId || t.partyRef?.id;
        if (!partyId) return false;
        const eff = ledgerEffect(t, partyId);
        return debtEntryFilter === 'debit' ? eff.debit > 0 : eff.credit > 0;
      });
    }
  } else {
    // التقارير الأخرى لا تطبق فلتر النوع
  }

  const rs = db.reportSettings || {};
  const logoHtml = rs.logoUrl ? `<img src="${esc(rs.logoUrl)}" style="max-height:60px; margin-bottom:8px; display:block; margin-left:auto; margin-right:auto;">` : '';

  let headerHtml = `
    <div class="report-header-box" style="text-align: ${rs.headerAlign || 'center'}; border: 1px solid #cbd5e1; border-radius:10px; padding: 15px; margin-bottom: 20px; background:#f8fafc; height:20%;">
      ${logoHtml}
      <h2 style="margin:2px 0; color:${rs.headerTextColor || '#0b132b'}; font-size:${rs.headerFontSize || '18px'}; font-weight:bold;">${esc(rs.userName || 'تطبيق محاسبي')}</h2>
      ${rs.userPhone ? `<div style="font-size:0.9em; color:#475569; margin-top:2px;">📞 ${esc(rs.userPhone)}</div>` : ''}
      ${rs.userAddress ? `<div style="font-size:0.85em; color:#64748b;">📍 ${esc(rs.userAddress)}</div>` : ''}
      <div class="report-period-box" style="margin-top:10px; font-size:0.85em; background:#eff6ff; border:1px dashed #3b82f6; color:#1e40af; padding:4px 12px; border-radius:6px; display:inline-block; font-weight:bold;">
        الفترة من: <b>${start || '01/01'}</b> إلى: <b>${end || today()}</b>
        ${filterType ? ` | النوع المختار: <b>${esc(filterType)}</b>` : ''}${filterItem ? ` | البند المختار: <b>${esc(filterItem)}</b>` : ''}
      </div>
    </div>
  `;

  let bodyHtml = '';
  let reportTitle = 'نتيجة التقرير';
  let isChartReport = false;

  // ============================================================
  // 1. تقرير الإيرادات التفصيلي
  // ============================================================
  if (type === 'income') {
    reportTitle = filterType ? `📊 تقرير إيرادات ${esc(filterType)}` : '📊 تقرير الإيرادات التفصيلي';
    const incomeTx = reportTx.filter(t => t.kind === 'income');

    const incomeGroups = {};
    incomeTx.forEach(t => {
      const typeKey = getIncomeClassification(t);
      if (!incomeGroups[typeKey]) incomeGroups[typeKey] = [];
      incomeGroups[typeKey].push(t);
    });

    let totalAllIncome = 0;
    let htmlRows = '';

    for (const [typeName, transactions] of Object.entries(incomeGroups)) {
      const typeTotal = transactions.reduce((sum, t) => sum + Number(t.amount), 0);
      totalAllIncome += typeTotal;

      htmlRows += `
        <tr style="background:#e2e8f0; font-weight:bold;">
          <td colspan="2">📌 ${esc(typeName)}</td>
          <td style="color:#16a34a;">${money(typeTotal)}</td>
          <td></td>
        </tr>
      `;

      transactions.forEach(t => {
        htmlRows += `
          <tr>
            <td>${esc(t.date)}</td>
            <td>${esc(t.description || '')}</td>
            <td style="color:#16a34a;">${money(t.amount)}</td>
            <td><small>${esc(t.currency)}</small></td>
          </tr>
        `;
      });
    }

    bodyHtml = `
      <h3 style="text-align:center; margin-bottom:10px;">إجمالي الإيرادات: ${money(totalAllIncome)} ${esc(currency)}</h3>
      ${incomeTx.length ? `
        <table class="report-exportable-table">
          <thead><tr><th>النوع / التاريخ</th><th>البيان</th><th>المبلغ</th><th>العملة</th></tr></thead>
          <tbody>${htmlRows}</tbody>
          <tfoot><tr style="background:#f1f5f9; font-weight:bold;"><td colspan="2">الإجمالي الكلي</td><td style="color:#16a34a;">${money(totalAllIncome)}</td><td></td></tr></tfoot>
        </table>
      ` : '<div style="text-align:center; padding:20px;">لا توجد إيرادات في هذه الفترة</div>'}
    `;
  }

  // ============================================================
  // 2. تقرير المصروفات التفصيلي
  // ============================================================
  else if (type === 'expense') {
    reportTitle = filterType ? `📊 تقرير مصروفات ${esc(filterType)}` : '📊 تقرير المصروفات التفصيلي';
    const expenseTx = reportTx.filter(t => t.kind === 'expense');

    const expenseGroups = {};
    expenseTx.forEach(t => {
      const { mainType, item } = getExpenseClassification(t);
      if (!expenseGroups[mainType]) expenseGroups[mainType] = {};
      if (!expenseGroups[mainType][item]) expenseGroups[mainType][item] = [];
      expenseGroups[mainType][item].push(t);
    });

    let totalAllExpense = 0;
    let htmlRows = '';

    for (const [mainType, items] of Object.entries(expenseGroups)) {
      let typeTotal = 0;
      for (const [item, transactions] of Object.entries(items)) {
        const itemTotal = transactions.reduce((sum, t) => sum + Number(t.amount), 0);
        typeTotal += itemTotal;
      }
      totalAllExpense += typeTotal;

      htmlRows += `
        <tr style="background:#e2e8f0; font-weight:bold;">
          <td colspan="2">📌 ${esc(mainType)}</td>
          <td style="color:#dc2626;">${money(typeTotal)}</td>
          <td></td>
        </tr>
      `;

      for (const [item, transactions] of Object.entries(items)) {
        const itemTotal = transactions.reduce((sum, t) => sum + Number(t.amount), 0);
        htmlRows += `
          <tr style="background:#f8fafc;">
            <td style="padding-right: 20px;">🔹 ${esc(item)}</td>
            <td>(${transactions.length} عمليات)</td>
            <td style="color:#dc2626;">${money(itemTotal)}</td>
            <td></td>
          </tr>
        `;
        transactions.forEach(t => {
          htmlRows += `
            <tr>
              <td>${esc(t.date)}</td>
              <td>${esc(t.description || '')}</td>
              <td style="color:#dc2626;">${money(t.amount)}</td>
              <td><small>${esc(t.currency)}</small></td>
            </tr>
          `;
        });
      }
    }

    bodyHtml = `
      <h3 style="text-align:center; margin-bottom:10px;">إجمالي المصروفات: ${money(totalAllExpense)} ${esc(currency)}</h3>
      ${expenseTx.length ? `
        <table class="report-exportable-table">
          <thead><tr><th>النوع / البند</th><th>البيان</th><th>المبلغ</th><th>العملة</th></tr></thead>
          <tbody>${htmlRows}</tbody>
          <tfoot><tr style="background:#f1f5f9; font-weight:bold;"><td colspan="2">الإجمالي الكلي</td><td style="color:#dc2626;">${money(totalAllExpense)}</td><td></td></tr></tfoot>
        </table>
      ` : '<div style="text-align:center; padding:20px;">لا توجد مصروفات في هذه الفترة</div>'}
    `;
  }

  // ============================================================
  // 3. تقرير إجماليات الإيرادات (بدون تفاصيل العمليات)
  // ============================================================
  else if (type === 'income_summary') {
    reportTitle = filterType ? `📊 إجماليات إيرادات ${esc(filterType)}` : '📊 إجماليات الإيرادات';
    const incomeTx = reportTx.filter(t => t.kind === 'income');

    const incomeGroups = {};
    incomeTx.forEach(t => {
      const typeKey = getIncomeClassification(t);
      if (!incomeGroups[typeKey]) incomeGroups[typeKey] = [];
      incomeGroups[typeKey].push(t);
    });

    let totalAllIncome = 0;
    let htmlRows = '';

    for (const [typeName, transactions] of Object.entries(incomeGroups)) {
      const typeTotal = transactions.reduce((sum, t) => sum + Number(t.amount), 0);
      totalAllIncome += typeTotal;

      htmlRows += `
        <tr style="background:#e2e8f0; font-weight:bold;">
          <td>📌 ${esc(typeName)}</td>
          <td style="color:#16a34a;">${money(typeTotal)}</td>
          <td>(${transactions.length} عمليات)</td>
        </tr>
      `;
    }

    bodyHtml = `
      <h3 style="text-align:center; margin-bottom:10px;">إجمالي الإيرادات: ${money(totalAllIncome)} ${esc(currency)}</h3>
      ${incomeTx.length ? `
        <table class="report-exportable-table">
          <thead><tr><th>نوع الإيراد</th><th>الإجمالي</th><th>عدد العمليات</th></tr></thead>
          <tbody>${htmlRows}</tbody>
          <tfoot><tr style="background:#f1f5f9; font-weight:bold;"><td>الإجمالي الكلي</td><td style="color:#16a34a;">${money(totalAllIncome)}</td><td></td></tr></tfoot>
        </table>
      ` : '<div style="text-align:center; padding:20px;">لا توجد إيرادات في هذه الفترة</div>'}
    `;
  }

  // ============================================================
  // 4. تقرير إجماليات المصروفات (بدون تفاصيل العمليات)
  // ============================================================
  else if (type === 'expense_summary') {
    reportTitle = filterType ? `📊 إجماليات مصروفات ${esc(filterType)}` : '📊 إجماليات المصروفات';
    const expenseTx = reportTx.filter(t => t.kind === 'expense');

    const expenseGroups = {};
    expenseTx.forEach(t => {
      const { mainType, item } = getExpenseClassification(t);
      if (!expenseGroups[mainType]) expenseGroups[mainType] = {};
      if (!expenseGroups[mainType][item]) expenseGroups[mainType][item] = [];
      expenseGroups[mainType][item].push(t);
    });

    let totalAllExpense = 0;
    let htmlRows = '';

    for (const [mainType, items] of Object.entries(expenseGroups)) {
      let typeTotal = 0;
      for (const [item, transactions] of Object.entries(items)) {
        const itemTotal = transactions.reduce((sum, t) => sum + Number(t.amount), 0);
        typeTotal += itemTotal;
      }
      totalAllExpense += typeTotal;

      htmlRows += `
        <tr style="background:#e2e8f0; font-weight:bold;">
          <td colspan="2">📌 ${esc(mainType)}</td>
          <td style="color:#dc2626;">${money(typeTotal)}</td>
          <td></td>
        </tr>
      `;

      for (const [item, transactions] of Object.entries(items)) {
        const itemTotal = transactions.reduce((sum, t) => sum + Number(t.amount), 0);
        htmlRows += `
          <tr style="background:#f8fafc;">
            <td style="padding-right: 20px;">🔹 ${esc(item)}</td>
            <td>${money(itemTotal)}</td>
            <td>(${transactions.length} عمليات)</td>
          </tr>
        `;
      }
    }

    bodyHtml = `
      <h3 style="text-align:center; margin-bottom:10px;">إجمالي المصروفات: ${money(totalAllExpense)} ${esc(currency)}</h3>
      ${expenseTx.length ? `
        <table class="report-exportable-table">
          <thead><tr><th>النوع / البند</th><th>الإجمالي</th><th>عدد العمليات</th></tr></thead>
          <tbody>${htmlRows}</tbody>
          <tfoot><tr style="background:#f1f5f9; font-weight:bold;"><td>الإجمالي الكلي</td><td style="color:#dc2626;">${money(totalAllExpense)}</td><td></td></tr></tfoot>
        </table>
      ` : '<div style="text-align:center; padding:20px;">لا توجد مصروفات في هذه الفترة</div>'}
    `;
  }

  // ============================================================
  // 4.5 تقرير شجرة المصروفات (النوع ← البند ← الحساب)
  // ============================================================
  else if (type === 'expense_tree') {
    reportTitle = filterType ? `🌳 شجرة مصروفات ${esc(filterType)}` : '🌳 شجرة المصروفات';
    const expenseTx = reportTx.filter(t => t.kind === 'expense');

    // بناء الشجرة: النوع → البند → الحساب (طريقة الدفع / المورد)
    const tree = {};
    expenseTx.forEach(t => {
      const { mainType, item } = getExpenseClassification(t);
      const accName = t.fromName || t.creditRef?.name || 'غير محدد';

      if (!tree[mainType]) tree[mainType] = { total: 0, count: 0, items: {} };
      tree[mainType].total += Number(t.amount || 0);
      tree[mainType].count += 1;

      if (!tree[mainType].items[item]) tree[mainType].items[item] = { total: 0, count: 0, accounts: {} };
      tree[mainType].items[item].total += Number(t.amount || 0);
      tree[mainType].items[item].count += 1;

      if (!tree[mainType].items[item].accounts[accName]) tree[mainType].items[item].accounts[accName] = { total: 0, count: 0 };
      tree[mainType].items[item].accounts[accName].total += Number(t.amount || 0);
      tree[mainType].items[item].accounts[accName].count += 1;
    });

    const grandTotal = Object.values(tree).reduce((s, n) => s + n.total, 0);
    const typeEntries = Object.entries(tree).sort((a, b) => b[1].total - a[1].total);

    let treeHtml = '';
    typeEntries.forEach(([mainType, node], idx) => {
      const isLastType = idx === typeEntries.length - 1;
      const pct = grandTotal ? ((node.total / grandTotal) * 100).toFixed(1) : '0.0';
      treeHtml += `
        <div style="margin-bottom:8px;">
          <div style="display:flex; justify-content:space-between; align-items:center; background:#1e293b; color:#fff; padding:8px 12px; border-radius:6px;">
            <span>${isLastType ? '└─' : '├─'} 📁 <b>${esc(mainType)}</b> <small style="opacity:0.75;">(${node.count} عملية)</small></span>
            <b style="color:#fca5a5;">${money(node.total)} <small style="opacity:0.7;">(${pct}%)</small></b>
          </div>
      `;

      const itemEntries = Object.entries(node.items).sort((a, b) => b[1].total - a[1].total);
      itemEntries.forEach(([item, itemNode], iIdx) => {
        const isLastItem = iIdx === itemEntries.length - 1;
        const itemPct = node.total ? ((itemNode.total / node.total) * 100).toFixed(1) : '0.0';
        treeHtml += `
          <div style="display:flex; justify-content:space-between; align-items:center; background:#e2e8f0; padding:6px 12px; margin:3px 0 3px 24px; border-radius:5px; border-right:3px solid #64748b;">
            <span>${isLastItem ? '└─' : '├─'} 🔹 ${esc(item)} <small style="color:#64748b;">(${itemNode.count})</small></span>
            <b style="color:#dc2626;">${money(itemNode.total)} <small style="color:#64748b;">(${itemPct}%)</small></b>
          </div>
        `;

        const accEntries = Object.entries(itemNode.accounts).sort((a, b) => b[1].total - a[1].total);
        const showAccounts = accEntries.length > 1 || (accEntries.length === 1 && accEntries[0][0] !== 'غير محدد');
        if (showAccounts) {
          accEntries.forEach(([accName, accNode], aIdx) => {
            const isLastAcc = aIdx === accEntries.length - 1;
            treeHtml += `
              <div style="display:flex; justify-content:space-between; font-size:0.85em; color:#475569; margin:1px 0 1px 48px; padding:3px 10px; border-right:2px dotted #94a3b8;">
                <span>${isLastAcc ? '└─' : '├─'} 💳 ${esc(accName)} <small>(${accNode.count})</small></span>
                <span>${money(accNode.total)}</span>
              </div>
            `;
          });
        }
      });

      treeHtml += `</div>`;
    });

    bodyHtml = `
      <div style="background:#eff6ff; border:1px dashed #3b82f6; color:#1e40af; padding:8px 12px; border-radius:6px; margin-bottom:12px; font-size:0.85em;">
        ⚠️ جميع المبالغ المعروضة في هذه الشجرة بعملة واحدة فقط (${esc(currency)}) — لا يتم خلط أي عملة أخرى ضمن الإجماليات. لعرض عملة مختلفة اختَرها من قائمة العملة أعلاه وأعد توليد التقرير.
      </div>
      <h3 style="text-align:center; margin-bottom:12px;">إجمالي المصروفات: ${money(grandTotal)} ${esc(currency)}</h3>
      ${typeEntries.length ? treeHtml : '<div style="text-align:center; padding:20px;">لا توجد مصروفات في هذه الفترة</div>'}
    `;
  }

  // ============================================================
  // 4.8 تقارير المديونية
  // ============================================================
  else if (type === 'debt' || type === 'debt_summary') {
    reportTitle = type === 'debt_summary' ? '📊 إجماليات المديونية حسب الحساب' : '📋 تقرير المديونية التفصيلي';
    const debtTx = reportTx.filter(t => t.isDebt === true);
    if (type === 'debt_summary') {
      const groups = {};
      debtTx.forEach(t => {
        const partyId = t.partyId || t.partyRef?.id || '';
        const acc = accountById(partyId);
        const name = acc?.name || t.partyRef?.name || partyId || 'غير محدد';
        if (!groups[name]) groups[name] = { debit: 0, credit: 0, in: 0, out: 0 };
        const eff = ledgerEffect(t, partyId);
        groups[name].debit += eff.debit;
        groups[name].credit += eff.credit;
        if (t.debtCategory === 'debtIn') groups[name].in += Math.abs(Number(t.amount || 0));
        if (t.debtCategory === 'debtOut') groups[name].out += Math.abs(Number(t.amount || 0));
      });
      const rows = Object.entries(groups).sort((a,b)=>(b[1].debit+b[1].credit)-(a[1].debit+a[1].credit)).map(([name,g]) => `
        <tr><td>${esc(name)}</td><td style="color:#16a34a;font-weight:bold;">${money(g.debit)}</td><td style="color:#dc2626;font-weight:bold;">${money(g.credit)}</td><td>${money(g.in)}</td><td>${money(g.out)}</td><td style="font-weight:bold;">${money(g.debit-g.credit)}</td></tr>`).join('');
      const totalDebit = Object.values(groups).reduce((s,g)=>s+g.debit,0);
      const totalCredit = Object.values(groups).reduce((s,g)=>s+g.credit,0);
      bodyHtml = `<table class="report-exportable-table"><thead><tr><th>الحساب</th><th>إجمالي مدين</th><th>إجمالي دائن</th><th>مديونية لنا</th><th>مديونية علينا</th><th>الرصيد</th></tr></thead><tbody>${rows || '<tr><td colspan="6" style="text-align:center">لا توجد بيانات</td></tr>'}</tbody><tfoot><tr style="font-weight:bold;background:#f1f5f9"><td>الإجمالي</td><td>${money(totalDebit)}</td><td>${money(totalCredit)}</td><td>${money(Object.values(groups).reduce((s,g)=>s+g.in,0))}</td><td>${money(Object.values(groups).reduce((s,g)=>s+g.out,0))}</td><td>${money(totalDebit-totalCredit)}</td></tr></tfoot></table>`;
    } else {
      const rows = debtTx.length ? debtTx.sort((a,b)=>(b.date||'').localeCompare(a.date||'')).map(x => {
        const partyId = x.partyId || x.partyRef?.id || '';
        const eff = ledgerEffect(x, partyId);
        const movement = eff.debit > 0 ? 'مدين' : (eff.credit > 0 ? 'دائن' : '—');
        const action = x.isSettlement ? (x.settlePayType || 'سداد') : 'تسجيل مديونية';
        return `<tr><td>${esc(x.date)}</td><td>${esc(x.partyRef?.name || partyId || '—')}</td><td>${x.debtCategory==='debtIn'?'لنا':'علينا'}</td><td>${movement}</td><td>${esc(action)}</td><td>${money(Math.abs(Number(x.amount||0)))}</td><td>${esc(x.description||'')}</td></tr>`;
      }).join('') : '<tr><td colspan="7" style="text-align:center">لا توجد مديونيات في الفترة المحددة</td></tr>';
      bodyHtml = `<table class="report-exportable-table"><thead><tr><th>التاريخ</th><th>الحساب</th><th>الاتجاه</th><th>مدين/دائن</th><th>الإجراء</th><th>المبلغ</th><th>البيان</th></tr></thead><tbody>${rows}</tbody></table>`;
    }
  }

  // ============================================================
  // 4.9 تقرير العمليات لفترة — يشمل جميع العمليات حتى المديونية
  // ============================================================
  else if (type === 'operations_period') {
    reportTitle = t('reportOperationsTitle');
    const rows = reportTx.slice().sort((a,b)=>(b.date||'').localeCompare(a.date||'')).map(x => {
      const kindLabel = isDebtTransaction(x)
        ? (currentLang === 'ar' ? 'مديونية' : 'Debt')
        : (x.kind === 'income' ? t('income') : (x.kind === 'expense' ? t('expense') : t('transfer')));
      const classification = x.kind === 'expense' ? getExpenseClassification(x).mainType + ' / ' + getExpenseClassification(x).item : getIncomeClassification(x);
      const action = x.isSettlement ? (currentLang === 'ar' ? 'سداد/تسوية' : 'Payment/Settlement') : (x.isAutoSettlement ? (currentLang === 'ar' ? 'قيد تسوية تلقائي' : 'Auto Settlement') : '');
      return `<tr><td>${esc(x.date || '')}</td><td>${esc(kindLabel)}</td><td>${esc(classification)}</td><td>${esc(action)}</td><td>${esc(x.description || '')}</td><td>${money(Math.abs(Number(x.amount || 0)))}</td><td>${esc(x.currency || currency)}</td></tr>`;
    }).join('');
    bodyHtml = `
      <h3 style="text-align:center; margin-bottom:10px;">${esc(t('reportOperationsTitle'))}</h3>
      <div class="summary-box-card" style="text-align:center; font-weight:bold;">${currentLang === 'ar' ? 'عدد العمليات' : 'Transactions'}: ${reportTx.length}</div>
      <table class="report-exportable-table"><thead><tr><th>${t('date')}</th><th>${t('type')}</th><th>${currentLang === 'ar' ? 'التصنيف' : 'Classification'}</th><th>${currentLang === 'ar' ? 'الإجراء' : 'Action'}</th><th>${t('description')}</th><th>${t('amount')}</th><th>${t('currency')}</th></tr></thead><tbody>${rows || `<tr><td colspan="7" style="text-align:center;">${t('noData')}</td></tr>`}</tbody></table>`;
  }

  // ============================================================
  // 5. كشف حساب (بدون تغيير)
  // ============================================================
  else if (type === 'account') {
    const accId = document.getElementById('repAccountSelect')?.value;
    if (!accId) return toast('يرجى اختيار الحساب أولاً', 'error');
    const acc = accountById(accId);
    reportTitle = `📄 كشف حساب: ${esc(acc?.name)}`;

    const accTx = reportTx.filter(t => 
      (t.debitRef && t.debitRef.id === accId) || 
      (t.creditRef && t.creditRef.id === accId) || 
      (t.partyRef && t.partyRef.id === accId) ||
      (t.partyId && String(t.partyId) === String(accId))
    );

    let currentBalance = 0, totalDebit = 0, totalCredit = 0;
    const tableRows = accTx.length ? accTx.map(t => {
      const eff = ledgerEffect(t, accId, acc?.name);
      let debit = Number(eff.debit || 0), credit = Number(eff.credit || 0);
      totalDebit += debit; totalCredit += credit; currentBalance += (debit - credit);
      const isSettlement = t.isAutoSettlement || t.isSettlement;
      const settlementBadge = isSettlement ? ' <span style="background:#fef08a; padding:1px 6px; border-radius:4px; font-size:0.7em; font-weight:bold;">تسوية</span>' : '';
      return `<tr><td>${esc(t.date)}</td><td>${esc(t.description || '—')}${settlementBadge}</td><td style="color:#16a34a;">${debit > 0 ? money(debit) : '—'}</td><td style="color:#dc2626;">${credit > 0 ? money(credit) : '—'}</td><td style="font-weight:bold;">${money(currentBalance)}</td></tr>`;
    }).join('') : '<tr><td colspan="5" style="text-align:center;">لا توجد عمليات</td></tr>';

    bodyHtml = `
      <div style="text-align:center; margin: 10px 0 5px 0; font-size: 1.6em; font-weight:bold; color: #1e293b; border-bottom: 3px solid #3b82f6; display:inline-block; padding-bottom:5px;">كشف حساب: ${esc(acc?.name)}</div>
      <table class="report-exportable-table"><thead><tr><th>التاريخ</th><th>البيان</th><th>مدين</th><th>دائن</th><th>الرصيد</th></tr></thead><tbody>${tableRows}</tbody><tfoot><tr style="background:#f1f5f9;font-weight:bold;"><td colspan="2">إجمالي الحركة</td><td>${money(totalDebit)}</td><td>${money(totalCredit)}</td><td>—</td></tr></tfoot></table>
      <div style="margin-top:15px; background:#eff6ff; border:2px solid #3b82f6; border-radius:8px; padding:12px; display:flex; justify-content:space-between; align-items:center;"><span style="font-weight:bold;">الرصيد النهائي:</span><span style="font-weight:bold; color:${currentBalance >= 0 ? '#16a34a' : '#dc2626'};">${money(Math.abs(currentBalance))} ${esc(currency)} ${currentBalance >= 0 ? '(له)' : '(عليه)'}</span></div>
    `;
  }

  // ============================================================
  // 6. تقرير الرسم البياني
  // ============================================================
  else if (type === 'chart') {
    reportTitle = '📊 تقرير الرسم البياني';
    isChartReport = true;
    bodyHtml = `
      <div id="chartPrintContainerBox" style="position:relative; width:100%; min-height:350px; margin-top:15px;">
        <canvas id="financialReportChart" style="width:100% !important; height:350px !important;"></canvas>
      </div>
      <div id="chartSummaryLegend" class="summary-box-card"></div>
    `;
  }

  // ============================================================
  // 7. التقرير العمومي (الافتراضي)
  // ============================================================
  else {
    reportTitle = '📊 التقرير العمومي';
    const incomeTotal = reportTx.filter(t => t.kind === 'income').reduce((s, t) => s + Number(t.amount || 0), 0);
    const expenseTotal = reportTx.filter(t => t.kind === 'expense').reduce((s, t) => s + Number(t.amount || 0), 0);
    const netProfit = incomeTotal - expenseTotal;
    bodyHtml = `
      <div class="summary-box-card" style="display:flex; flex-wrap:wrap; gap:20px; justify-content:center;">
        <div style="flex:1; min-width:150px; background:#f0fdf4; padding:15px; border-radius:8px; text-align:center;"><div style="font-weight:bold; color:#16a34a;">إجمالي الإيرادات</div><div style="font-size:1.5em; font-weight:bold;">${money(incomeTotal)} ${esc(currency)}</div></div>
        <div style="flex:1; min-width:150px; background:#fef2f2; padding:15px; border-radius:8px; text-align:center;"><div style="font-weight:bold; color:#dc2626;">إجمالي المصروفات</div><div style="font-size:1.5em; font-weight:bold;">${money(expenseTotal)} ${esc(currency)}</div></div>
        <div style="flex:1; min-width:150px; background:#eff6ff; padding:15px; border-radius:8px; text-align:center;"><div style="font-weight:bold; color:#2563eb;">صافي الربح/الخسارة</div><div style="font-size:1.5em; font-weight:bold; color:${netProfit >= 0 ? '#16a34a' : '#dc2626'};">${money(netProfit)} ${esc(currency)}</div></div>
      </div>
      <div style="margin-top:20px; max-height:300px; overflow-y:auto;">
        <table class="report-exportable-table"><thead><tr><th>التاريخ</th><th>البيان</th><th>النوع</th><th>المبلغ</th></tr></thead><tbody>
          ${reportTx.length ? reportTx.sort((a,b)=> (b.date||'').localeCompare(a.date||'')).map(t => {
            const kindLabel = t.kind === 'income' ? 'إيراد' : (t.kind === 'expense' ? 'مصروف' : 'تحويل');
            const color = t.kind === 'income' ? '#16a34a' : (t.kind === 'expense' ? '#dc2626' : '#2563eb');
            return `<tr><td>${esc(t.date)}</td><td>${esc(t.description || '')}</td><td>${kindLabel}</td><td style="color:${color};">${money(t.amount)}</td></tr>`;
          }).join('') : '<tr><td colspan="4" style="text-align:center;">لا توجد عمليات</td></tr>'}
        </tbody></table>
      </div>
    `;
  }

  // خيار التقرير مع الرسم البياني: الرسم مبني حصراً على نفس بيانات التقرير المفلترة
  if (displayMode === 'chart' && ['income','expense','income_summary','expense_summary','expense_tree'].includes(type)) {
    isChartReport = true;
    let reportChartSubject = 'all_overview';
    let reportChartFilter = '';
    if (type === 'income' || type === 'income_summary') {
      reportChartSubject = 'income_by_type';
    } else {
      reportChartSubject = filterType ? 'expense_by_item' : 'expense_by_type';
      reportChartFilter = filterType;
    }
    bodyHtml += `
      <div class="report-chart-page-break" style="page-break-before:always; break-before:page; margin-top:25px; padding-top:20px;">
        <h3 style="text-align:center; margin-bottom:15px;">📊 الرسم البياني لبيانات هذا التقرير</h3>
        <div id="chartPrintContainerBox" style="position:relative;width:100%;min-height:420px;margin-top:15px;">
          <canvas id="financialReportChart" style="width:100% !important;height:420px !important;"></canvas>
        </div>
        <div id="chartSummaryLegend" class="summary-box-card"></div>
      </div>`;
    window._reportChartConfig = { subject: reportChartSubject, filter: reportChartFilter, shape: chartShape };
  }

  // CSS للطباعة
  const printStyles = `
    <style>
      @media print {
        .report-header-box { height: 20% !important; max-height: 20vh; min-height: 20vh; display: flex; flex-direction: column; justify-content: center; }
        #printArea { height: 100vh; display: flex; flex-direction: column; }
        #printArea > .report-header-box { flex: 0 0 20%; }
        #printArea > :not(.report-header-box) { flex: 1; }
        .report-exportable-table { page-break-inside: auto; }
        .report-exportable-table tbody tr { page-break-inside: avoid; }
      }
    </style>
  `;

  openModal(reportTitle, `
    ${printStyles}
    <div style="display:flex; gap:8px; margin-bottom:12px;">
      <button class="btn primary" style="flex:1;" onclick="printReportDirect()">🖨️ طباعة</button>
      <button class="btn dark" style="flex:1; background:#475569; color:#fff;" onclick="printDraft()">📄 طباعة مسودة</button>
      <button class="btn success" style="flex:1; background:#16a34a; color:#fff;" onclick="exportReportToExcel()">📊 تصدير Excel</button>
    </div>
    <div id="printArea" style="background:#fff; border:1px solid #cbd5e1; border-radius:8px; padding:15px; max-height:70vh; overflow-y:auto; display:flex; flex-direction:column;">
      ${headerHtml}
      ${bodyHtml}
    </div>
  `);

  if (isChartReport) {
    setTimeout(() => {
      const cfg = window._reportChartConfig || {};
      requestAnimationFrame(() => renderFinancialChart(reportTx, currency, cfg.shape || chartShape, cfg.subject || chartSubject, cfg.filter || chartExpenseTypeFilter));
    }, 150);
  }
}function renderFinancialChart(transactionsList, currency, shapeArg, subjectArg, expenseFilterArg) {
  const cfg = window._reportChartConfig || {};
  const shape = shapeArg || cfg.shape || document.getElementById('chartShapeSelect')?.value || 'pie';
  const subject = subjectArg || cfg.subject || document.getElementById('chartSubjectSelect')?.value || 'all_overview';
  const expenseTypeFilter = expenseFilterArg || cfg.filter || document.getElementById('chartExpenseTypeFilter')?.value || '';

  const ctx = document.getElementById('financialReportChart')?.getContext('2d');
  if (!ctx) return;

  if (currentChartInstance) {
    currentChartInstance.destroy();
  }

  let labels = [];
  let dataValues = [];
  let bgColors = [
    '#2563eb', '#16a34a', '#dc2626', '#d97706', '#9333ea', 
    '#0891b2', '#f43f5e', '#059669', '#6366f1', '#84cc16'
  ];

  if (subject === 'all_overview') {
    const incTotal = transactionsList.filter(t => t.kind === 'income').reduce((s, t) => s + Number(t.amount || 0), 0);
    const expTotal = transactionsList.filter(t => t.kind === 'expense').reduce((s, t) => s + Number(t.amount || 0), 0);
    labels = ['إجمالي الإيرادات', 'إجمالي المصروفات'];
    dataValues = [incTotal, expTotal];
    bgColors = ['#16a34a', '#dc2626'];
  } 
  else if (subject === 'income_by_type') {
    const map = {};
    transactionsList.filter(t => t.kind === 'income').forEach(t => {
      const type = getIncomeClassification(t);
      map[type] = (map[type] || 0) + Number(t.amount || 0);
    });
    labels = Object.keys(map);
    dataValues = Object.values(map);
  } 
  else if (subject === 'income_income_detail') {
    const map = {};
    transactionsList.filter(t => t.kind === 'income' && (t.rawIncomeType === 'دخل' || t.incomeType?.includes('دخل'))).forEach(t => {
      const sub = t.incomeSubType || (t.incomeType?.includes('-') ? t.incomeType.split('-')[1].trim() : 'عام');
      map[sub] = (map[sub] || 0) + Number(t.amount || 0);
    });
    labels = Object.keys(map);
    dataValues = Object.values(map);
  } 
  else if (subject === 'expense_by_type') {
    const map = {};
    transactionsList.filter(t => t.kind === 'expense').forEach(t => {
      const type = getExpenseClassification(t).mainType;
      map[type] = (map[type] || 0) + Number(t.amount || 0);
    });
    labels = Object.keys(map);
    dataValues = Object.values(map);
  } 
  else if (subject === 'expense_by_item') {
    const map = {};
    transactionsList.filter(t => t.kind === 'expense').forEach(t => {
      const { mainType, item } = getExpenseClassification(t);
      if (!expenseTypeFilter || mainType === expenseTypeFilter) {
        map[item] = (map[item] || 0) + Number(t.amount || 0);
      }
    });
    labels = Object.keys(map);
    dataValues = Object.values(map);
  }

  const grandTotal = dataValues.reduce((a, b) => a + b, 0);

  const legendBox = document.getElementById('chartSummaryLegend');
  if (legendBox) {
    legendBox.innerHTML = `
      <div class="summary-box-title">📊 ${esc(t('chartDataTitle'))}:</div>
      ${labels.map((lbl, idx) => {
        const val = dataValues[idx];
        const pct = grandTotal > 0 ? ((val / grandTotal) * 100).toFixed(1) : 0;
        return `
          <div class="summary-item-row">
            <span><span style="display:inline-block; width:12px; height:12px; background:${bgColors[idx % bgColors.length]}; border-radius:3px; margin-left:6px;"></span><b>${esc(lbl)}</b>:</span>
            <b>${money(val)} ${esc(currency)} (${pct}%)</b>
          </div>
        `;
      }).join('')}
    `;
  }

  const percentagePlugin = {
    id: 'mahasebyPercentageLabels',
    afterDatasetsDraw(chart) {
      const {ctx, chartArea} = chart;
      const meta = chart.getDatasetMeta(0);
      ctx.save();
      ctx.font = 'bold 12px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      meta.data.forEach((element, index) => {
        const value = Number(dataValues[index] || 0);
        if (!grandTotal || !value) return;
        const pct = ((value / grandTotal) * 100).toFixed(1) + '%';
        const pos = element.tooltipPosition();
        if (shape === 'pie' || shape === 'doughnut') {
          ctx.fillStyle = '#ffffff';
          ctx.fillText(pct, pos.x, pos.y);
        } else {
          ctx.fillStyle = '#0f172a';
          const y = pos.y - 8;
          ctx.fillText(pct, pos.x, Math.max(chartArea.top + 10, y));
        }
      });
      ctx.restore();
    }
  };

  currentChartInstance = new Chart(ctx, {
    type: shape,
    data: {
      labels: labels,
      datasets: [{
        label: `${currentLang === 'ar' ? 'المبلغ بـ' : 'Amount in'} ${currency}`,
        data: dataValues,
        backgroundColor: bgColors.slice(0, labels.length),
        borderWidth: 2,
        borderColor: '#ffffff'
      }]
    },
    plugins: [percentagePlugin],
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: { duration: 350 },
      plugins: {
        legend: {
          position: 'bottom',
          labels: { font: { size: 14, weight: 'bold' }, color: '#0f172a' }
        },
        datalabels: { display: false },
        tooltip: {
          callbacks: {
            label(context) {
              const value = Number(context.raw || 0);
              const pct = grandTotal ? ((value / grandTotal) * 100).toFixed(1) : '0.0';
              return `${context.label}: ${money(value)} ${currency} (${pct}%)`;
            }
          }
        }
      },
      scales: shape === 'bar' ? {
        y: { beginAtZero: true, ticks: { font: { size: 12, weight: 'bold' } } },
        x: { ticks: { font: { size: 13, weight: 'bold' } } }
      } : {}
    }
  });
}

/* ===================== وظائف الطباعة والتصدير ===================== */
function getPrintableContent() {
  const printArea = document.getElementById('printArea');
  if (!printArea) return '';

  const clone = printArea.cloneNode(true);
  const canvas = printArea.querySelector('#financialReportChart');

  if (canvas && typeof canvas.toDataURL === 'function') {
    const dataUrl = canvas.toDataURL('image/png');
    const chartBox = clone.querySelector('#chartPrintContainerBox');
    if (chartBox) {
      chartBox.innerHTML = `<img src="${dataUrl}" style="max-width:100%; height:auto; display:block; margin:0 auto;">`;
    }
  }

  return clone.innerHTML;
}

function printReportDirect() {
  // 1. الحصول على المحتوى المطلوب طباعته (نفترض أن الدالة موجودة)
  const content = getPrintableContent();

  // 2. إنشاء iframe أو إعادة استخدامه (لتجنب pop-up)
  let iframe = document.getElementById('reportPrintIframe');
  if (!iframe) {
    iframe = document.createElement('iframe');
    iframe.id = 'reportPrintIframe';
    iframe.style.position = 'fixed';
    iframe.style.right = '0';
    iframe.style.bottom = '0';
    iframe.style.width = '0';
    iframe.style.height = '0';
    iframe.style.border = '0';
    document.body.appendChild(iframe);
  }

  // 3. نسخ جميع أنماط CSS من الصفحة الحالية (مثل الكود الثاني)
  const allStyles = Array.from(document.querySelectorAll('style, link[rel="stylesheet"]'))
    .map(el => el.outerHTML)
    .join('');

  // 4. كتابة المحتوى داخل iframe
  const doc = iframe.contentWindow.document;
  doc.open();
  doc.write(`
    <!DOCTYPE html>
    <html dir="${currentLang === 'ar' ? 'rtl' : 'ltr'}" lang="${currentLang}">
    <head>
      <meta charset="UTF-8">
      <title>${esc(currentLang === 'ar' ? 'طباعة التقرير المالي' : 'Financial Report')}</title>
      ${allStyles} <!-- تضمين تنسيقات التطبيق الأساسية -->
      <style>
        /* إجبار المتصفح على طباعة الألوان والخلفيات */
        * {
          -webkit-print-color-adjust: exact !important;
          print-color-adjust: exact !important;
          color-adjust: exact !important;
        }
        body {
          font-family: system-ui, -apple-system, sans-serif;
          padding: 20px;
          color: #0f172a;
          background: #fff;
        }
        table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 15px;
        }
        th, td {
          border: 1px solid #cbd5e1;
          padding: 8px 10px;
          text-align: right;
        }
        th {
          background: #1e293b !important;
          color: #fff !important;
        }
        .report-header-box {
          border: 1px solid #cbd5e1;
          padding: 15px;
          margin-bottom: 20px;
          border-radius: 8px;
        }
        .summary-box-card {
          border: 1px solid #cbd5e1;
          padding: 10px;
          margin-top: 10px;
          border-radius: 6px;
        }
        .summary-item-row {
          display: flex;
          justify-content: space-between;
          padding: 4px 0;
          border-bottom: 1px dashed #e2e8f0;
        }
        @media print {
          body { padding: 0; }
        }
        @page {
          margin: 10mm;
          size: auto;
        }
      </style>
    </head>
    <body>
      ${content}
    </body>
    </html>
  `);
  doc.close();

  // 5. تأخير الطباعة قليلاً لضمان اكتمال التحميل (مثل الكود الثاني)
  setTimeout(() => {
    iframe.contentWindow.focus();
    iframe.contentWindow.print();
    // لا نغلق الإطار تلقائياً – يمكن إضافة إغلاق بعد وقت كافٍ إذا أردت
    // setTimeout(() => iframe.remove(), 1000);
  }, 300);
}

function printDraft() {
  // الحصول على المحتوى المراد طباعته (من المفترض أن الدالة موجودة)
  const content = getPrintableContent();

  // إنشاء أو إعادة استخدام iframe مخفي (لتجنب حظر النوافذ المنبثقة)
  let iframe = document.getElementById('reportPrintIframe');
  if (!iframe) {
    iframe = document.createElement('iframe');
    iframe.id = 'reportPrintIframe';
    iframe.style.position = 'fixed';
    iframe.style.right = '0';
    iframe.style.bottom = '0';
    iframe.style.width = '0';
    iframe.style.height = '0';
    iframe.style.border = '0';
    document.body.appendChild(iframe);
  }

  // نسخ جميع أنماط CSS المطبقة في الصفحة الحالية
  const allStyles = Array.from(document.querySelectorAll('style, link[rel="stylesheet"]'))
    .map(el => el.outerHTML)
    .join('');

  // كتابة المحتوى داخل iframe
  const doc = iframe.contentWindow.document;
  doc.open();
  doc.write(`
    <!DOCTYPE html>
    <html dir="${currentLang === 'ar' ? 'rtl' : 'ltr'}" lang="${currentLang}">
    <head>
      <meta charset="UTF-8">
      <title>${esc(currentLang === 'ar' ? 'طباعة مسودة التقرير' : 'Financial Report Draft')}</title>

      ${allStyles}

      <style>
        /* أنماط المسودة الأساسية (تظهر في الشاشة والطباعة) */
        body {
          font-family: system-ui, -apple-system, 'Segoe UI', Tahoma, Arial, sans-serif;
          padding: 15px;
          background: #fff;
          color: #000 !important;
        }
        body * { color: #000 !important; text-shadow: none !important; }
        h1, h2, h3, h4, h5, h6, b, strong, th, td, span, div, small {
          color: #000 !important;
          opacity: 1 !important;
          visibility: visible !important;
        }
        table { 
          width: 100%; 
          border-collapse: collapse; 
          margin: 10px 0; 
        }
        th, td { 
          border:2px dashed #000; 
          padding: 6px; 
          text-align: right; 
        }
        .report-header-box { 
          border: 2px dashed #000; 
          padding: 10px; 
          text-align: center; 
        }

        /* ========================================================== */
        /* أنماط خاصة بالطباعة فقط – تحل مشكلة خلفية رؤوس الأعمدة    */
        /* ========================================================== */
        @media print {
          @page { margin: 10mm; }

          /* 1. إلغاء كل الخلفيات من كل العناصر (بأعلى خصوصية) */
          
          html body *,
          html body table,
          html body table thead,
          html body table tbody,
          html body table tfoot,
          html body table tr,
          html body table th,
          html body table td {
            background: none !important;
            background-color: transparent !important;
            background-image: none !important;
            box-shadow: none !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
            color: #000 !important;
            opacity: 1 !important;
            visibility: visible !important;
          }

          /* 2. رؤوس الأعمدة: بدون خلفية، ونص أسود عريض */
          html body table thead th,
          html body table th,
          html body thead th,
          html body th,
          table thead th,
          table th,
          thead th,
          th {
            background: none !important;
            background-color: transparent !important;
            background-image: none !important;
            color: #000 !important;
            font-weight: bold !important;
          }

          /* 3. تجاوز أي أنماط مضمنة مباشرة في عناصر <th> */
          th[style],
          thead th[style],
          table th[style] {
            background: none !important;
            background-color: transparent !important;
            background-image: none !important;
            color: #000 !important;
          }
        }
      </style>
    </head>
    <body>
      <div style="text-align:center; font-weight:bold; margin-bottom:10px; color:#000;">[ ${esc(t('draftReportTitle'))} ]</div>
      ${content}
    </body>
    </html>
  `);
  doc.close();

  // تأخير الطباعة لضمان تحميل المحتوى بالكامل
  setTimeout(() => {
    iframe.contentWindow.focus();
    iframe.contentWindow.print();

    // اختياري: إغلاق الإطار بعد انتهاء الطباعة (يمكن تفعيله)
    // setTimeout(() => iframe.remove(), 1500);
  }, 300);
}
function exportReportToExcel() {
  const printArea = document.getElementById('printArea');
  if (!printArea) return toast('لا يوجد تقرير لتصديره', 'error');
  
  const table = printArea.querySelector('table');
  if (!table) return toast('لا يوجد جدول بيانات للتصدير إلى Excel', 'error');

  let html = table.outerHTML;
  const blob = new Blob(['\ufeff' + html], { type: 'application/vnd.ms-excel' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `mahaseby_report_${today()}.xls`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  toast('تم تصدير التقرير إلى ملف Excel 📊');
}

/* ===================== موجّه الشاشات وقوائم العرض الرئيسية ===================== */
function render(screenName) {
  setFont();
  checkDueDateAlerts();
  updateUILanguage(); // <-- أضف هذا السطر

  if (screenName.startsWith('accountDetail_')) {
    const id = screenName.replace('accountDetail_', '');
    screenEl.innerHTML = accountDetail(id);
    bindAmountInputs();
    return;
  }

  switch (screenName) {
    case 'home': screenEl.innerHTML = home(); break;
    case 'income': screenEl.innerHTML = income(); break;
    case 'expense': screenEl.innerHTML = expense(); break;
    case 'debt': screenEl.innerHTML = debt(); break;
    case 'transfer': screenEl.innerHTML = transfer(); break;
    case 'accounts': screenEl.innerHTML = accounts(); break;
    case 'transactions': screenEl.innerHTML = transactions(); break;
    case 'settings': screenEl.innerHTML = settings(); break;
    default: screenEl.innerHTML = home(); break;
  }
  bindAmountInputs();
  updateUILanguage(); // تحديث النصوص بعد رسم المحتوى الجديد
  if (screenName === 'home' && db.reportSettings?.showHomeExpenseChart) setTimeout(renderHomeExpenseChart, 60);
}
function home() {
  const cashBankBal = balanceOfCashAndBanks(db.mainCurrency);
  const debts = calculateDebts(db.mainCurrency);
  const recentTx = [...db.transactions].sort((a,b) => (b.date||'').localeCompare(a.date||'')).slice(0, 5);

  return `
    <div class="header-main" style="display:flex; justify-content:space-between; align-items:center; margin-bottom:15px;">
      <h2>${t('homeTitle')}</h2>
      <button class="mini dark" onclick="openReportsHub()">📊 ${t('reports')}</button>
    </div>

    <div class="card summary-card" style="padding:15px; background:#f8fafc; border-radius:10px; margin-bottom:15px;">
      <div class="stat-item" style="margin-bottom:10px;">
        <span>${t('availableLiquidity')}</span><br>
        <b class="${cashBankBal >= 0 ? 'green' : 'red'}" style="font-size:1.3em;">${money(cashBankBal)} ${esc(db.mainCurrency)}</b>
      </div>
      <div class="two-stats" style="display:flex; gap:10px;">
        <div class="stat" style="flex:1; background:#fff; padding:8px; border-radius:6px; border:1px solid #e2e8f0;"><span>${t('debt')} (${t('forUs')})</span><br><b class="green">${money(debts.debtIn)}</b></div>
        <div class="stat" style="flex:1; background:#fff; padding:8px; border-radius:6px; border:1px solid #e2e8f0;"><span>${t('debt')} (${t('onUs')})</span><br><b class="red">${money(debts.debtOut)}</b></div>
      </div>
    </div>

    <div class="quick-actions-grid" style="display:grid; grid-template-columns:1fr 1fr; gap:12px; margin-bottom:20px;">
      <button class="btn-quick expense" onclick="nav('expense')">
        <span class="icon">↑</span>
        <span class="label">${t('quickExpense')}</span>
      </button>
      <button class="btn-quick income" onclick="nav('income')">
        <span class="icon">↓</span>
        <span class="label">${t('quickIncome')}</span>
      </button>
      <button class="btn-quick debt" onclick="nav('debt')">
        <span class="icon">🤝</span>
        <span class="label">${t('quickDebt')}</span>
      </button>
      <button class="btn-quick transfer" onclick="nav('transfer')">
        <span class="icon">⇄</span>
        <span class="label">${t('quickTransfer')}</span>
      </button>
    </div>

    ${db.reportSettings?.showHomeExpenseChart ? `<div class="card" style="margin-bottom:15px;"><h3 style="margin-bottom:8px;">📊 مقارنة أنواع المصروفات</h3><div style="height:300px;position:relative;"><canvas id="homeExpenseChart"></canvas></div></div>` : ''}

    <div class="section-heading" style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
      <h3>${t('recentTransactions')}</h3>
      <button class="mini" onclick="nav('transactions')">${t('viewAll')}</button>
    </div>

    <div class="card">
      ${recentTx.length ? recentTx.map(tx => `
        <div class="tx-line" style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid #f1f5f9; padding:8px 0;">
          <div>
            <b>${esc(tx.description || tx.incomeType || tx.expenseType || t('transaction'))}</b>
            <div class="subtle" style="font-size:0.8em; color:#64748b;">${esc(tx.date)} · ${esc(tx.currency)}</div>
          </div>
          <b class="${tx.kind === 'income' ? 'green' : (tx.kind === 'expense' ? 'red' : '')}">${tx.kind === 'income' ? '+' : (tx.kind === 'expense' ? '-' : '')}${money(tx.amount)}</b>
        </div>
      `).join('') : `<div class="empty">${t('noTransactions')}</div>`}
    </div>
  `;
}
function renderHomeExpenseChart() {
  const canvas = document.getElementById('homeExpenseChart');
  if (!canvas || typeof Chart === 'undefined') return;

  const map = {};
  db.transactions
    .filter(x => x.kind === 'expense' && !x.isAutoSettlement && !x.isSettlement && !isDebtTransaction(x) && x.currency === db.mainCurrency)
    .forEach(x => {
      const type = getExpenseClassification(x).mainType;
      map[type] = (map[type] || 0) + Number(x.amount || 0);
    });

  const labels = Object.keys(map);
  const values = Object.values(map);
  const total = values.reduce((a,b) => a + Number(b || 0), 0);
  // ألوان ثابتة وواضحة للرسم الرئيسي؛ بدونها يستخدم Chart.js اللون الافتراضي الرمادي.
  const homeChartColors = [
    '#2563eb', '#16a34a', '#dc2626', '#d97706', '#9333ea',
    '#0891b2', '#f43f5e', '#059669', '#6366f1', '#84cc16',
    '#0ea5e9', '#ea580c', '#7c3aed', '#14b8a6', '#e11d48'
  ];
  if (window.homeExpenseChartInstance) {
    try { window.homeExpenseChartInstance.destroy(); } catch (_) {}
    window.homeExpenseChartInstance = null;
  }

  const parent = canvas.parentElement;
  if (parent) {
    if (!parent.style.height) parent.style.height = '300px';
    parent.style.position = 'relative';
  }
  canvas.style.width = '100%';
  canvas.style.height = '100%';

  const plugin = {
    id: 'mahasebyHomeExpensePercentages',
    afterDatasetsDraw(chart) {
      const meta = chart.getDatasetMeta(0);
      const ctx = chart.ctx;
      ctx.save();
      ctx.font = 'bold 12px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      meta.data.forEach((element, index) => {
        const value = Number(values[index] || 0);
        if (!total || !value) return;
        const pct = ((value / total) * 100).toFixed(1) + '%';
        const pos = element.tooltipPosition();
        ctx.fillStyle = '#ffffff';
        ctx.fillText(pct, pos.x, pos.y);
      });
      ctx.restore();
    }
  };

  window.homeExpenseChartInstance = new Chart(canvas.getContext('2d'), {
    type: 'pie',
    data: {
      labels,
      datasets: [{
        data: values,
        backgroundColor: homeChartColors.slice(0, labels.length),
        borderWidth: 2,
        borderColor: '#ffffff'
      }]
    },
    plugins: [plugin],
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: { duration: 350 },
      plugins: {
        legend: {
          position: 'bottom',
          labels: { font: { size: 13, weight: 'bold' } }
        },
        datalabels: { display: false },
        tooltip: {
          callbacks: {
            label(context) {
              const value = Number(context.raw || 0);
              const pct = total ? ((value / total) * 100).toFixed(1) : '0.0';
              return `${context.label}: ${money(value)} ${db.mainCurrency} (${pct}%)`;
            }
          }
        }
      }
    }
  });
}

function accounts() {
  return `
    ${header(t('accountsManagement'))}
    <div class="card">
      <div class="inline" style="display:flex; gap:8px;">
        <input id="newAccNameInput" class="input" placeholder="${t('newAccountPlaceholder')}">
        <button class="mini primary" onclick="addAccountFromScreen()">${t('addAccountQuick')}</button>
      </div>
    </div>

    <div class="section-heading" style="margin:12px 0 6px;"><h3>${t('accountsList')} (${db.accounts.length})</h3></div>
    <div class="card">
      ${db.accounts.length ? db.accounts.map(a => {
        const bal = balanceOfParty(a.id, db.mainCurrency);
        return `
          <div class="tx-line" onclick="nav('accountDetail_${esc(a.id)}')" style="cursor:pointer; display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid #f1f5f9; padding:10px 0;">
            <div>
              <b>👤 ${esc(a.name)}</b>
              <div class="subtle" style="font-size:0.8em; color:#64748b;">${t('code')}: ${esc(a.code)} ${a.phone ? '· ' + esc(a.phone) : ''}</div>
            </div>
            <b class="${bal >= 0 ? 'green' : 'red'}">${money(bal)} ${esc(db.mainCurrency)}</b>
          </div>
        `;
      }).join('') : `<div class="empty">${t('noAccounts')}</div>`}
    </div>
  `;
}


function addAccountFromScreen() {
  const name = document.getElementById('newAccNameInput')?.value.trim();
  if (!name) return toast('ادخل اسم الحساب', 'error');
  ensureAccount(name);
  save();
  render('accounts');
  toast('تمت إضافة الحساب بنجاح');
}

function transactions() {
  // نفلتر المعاملات بحيث نستبعد التسويات التلقائية والتسويات اليدوية
  const list = [...db.transactions]
    .filter(tx => !tx.isAutoSettlement && !tx.isSettlement)
    .sort((a,b) => (b.date||'').localeCompare(a.date||''));

  return `
    ${header(t('allTransactions'))}
    <div class="card">
      <input class="input search" id="txSearchInput" placeholder="${t('searchPlaceholder')}" oninput="filterTransactionsList()">
    </div>

    <div class="card" id="txListContainer">
      ${renderTxListItems(list)}
    </div>
  `;
}


function renderTxListItems(list) {
  if (!list.length) return `<div class="empty">${t('noTransactions')}</div>`;
  return list.map(tx => `
    <div class="tx-line" style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid #f1f5f9; padding:10px 0;">
      <div>
        <b>${esc(tx.description || t('unknown'))}</b>
        <div class="subtle" style="font-size:0.8em; color:#64748b;">${esc(tx.date)} · ${esc(tx.currency)} | ${t('from')}: ${esc(tx.fromName || '—')} ${t('to')}: ${esc(tx.toName || '—')}</div>
      </div>
      <div style="text-align:left;">
        <b class="${tx.kind === 'income' ? 'green' : (tx.kind === 'expense' ? 'red' : '')}">${tx.kind === 'income' ? '+' : (tx.kind === 'expense' ? '-' : '')}${money(tx.amount)}</b>
        <div>
          <button class="mini" onclick="editTx('${esc(tx.id)}')">✏️</button>
          <button class="mini danger" onclick="deleteTx('${esc(tx.id)}')">🗑️</button>
        </div>
      </div>
    </div>
  `).join('');
}

function filterTransactionsList() {
  const q = document.getElementById('txSearchInput')?.value.trim().toLowerCase() || '';
  const list = [...db.transactions]
    .filter(tx => !tx.isAutoSettlement && !tx.isSettlement)
    .sort((a,b) => (b.date||'').localeCompare(a.date||''))
    .filter(t => !q || JSON.stringify(t).toLowerCase().includes(q));
  
  const container = document.getElementById('txListContainer');
  if (container) container.innerHTML = renderTxListItems(list);
}

// ===================== إعداد أول تشغيل =====================
function showFirstRunSetup() {
  if (localStorage.getItem('mahaseby_initialized') === '1') return;
  // لا نعرض المعالج للمستخدمين الذين لديهم قاعدة بيانات سابقة.
  if (localStorage.getItem(KEY) || localStorage.getItem(OLD)) {
    localStorage.setItem('mahaseby_initialized', '1');
    return;
  }

  const currencies = Array.isArray(db.currencies) ? db.currencies : [];
  const overlay = document.createElement('div');
  overlay.id = 'firstRunSetup';
  overlay.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(11,19,43,.82);display:flex;align-items:center;justify-content:center;padding:18px;direction:rtl;';
  overlay.innerHTML = `
    <div style="width:min(520px,100%);max-height:92vh;overflow:auto;background:#fff;border-radius:18px;padding:22px;box-shadow:0 20px 60px rgba(0,0,0,.28);">
      <div style="text-align:center;margin-bottom:18px;">
        <div style="font-size:34px;margin-bottom:8px;">📊</div>
        <h2 id="firstRunTitle" style="margin:0 0 8px;">مرحبا بك في تطبيق محاسبي</h2>
        <p id="firstRunWelcome" style="margin:0;color:#475569;line-height:1.8;">نتمنى أن ينال ثقتكم.</p>
      </div>
      <div class="field" style="margin-bottom:12px;">
        <label id="firstRunLangLabel" style="font-weight:700;">اللغة</label>
        <select id="firstRunLang" class="input">
          <option value="ar">العربية</option>
          <option value="en">English</option>
        </select>
      </div>
      <div class="field" style="margin-bottom:16px;">
        <label id="firstRunCurrencyLabel" style="font-weight:700;">العملة الرئيسية</label>
        <select id="firstRunCurrency" class="input">
          ${currencies.map(c => `<option value="${esc(c.code)}">${esc(c.name || c.code)} (${esc(c.code)})</option>`).join('')}
        </select>
      </div>
      <div id="firstRunNotice" style="background:#fff7ed;border:1px solid #fed7aa;border-radius:12px;padding:13px;line-height:1.85;color:#7c2d12;font-size:.92em;margin-bottom:18px;">
        <b>تنبيه:</b><br>
        اخي المستخدم أي عمليات آجلة او تسديدها سواء تمت لك او عليك نقد او بنك او خدمات وسلع يتم تقييدها من نافذة المديونية.<br><br>
        وأي عمليات تتم كدخل وليست التزامات عليك او مصروف وليست استحقاقات لك عند احد يتم تقييدها من نافذة المصروف او الإيرادات.
      </div>
      <button id="firstRunContinue" class="wide primary" style="width:100%;">بدء استخدام التطبيق</button>
    </div>`;
  document.body.appendChild(overlay);

  const langSelect = overlay.querySelector('#firstRunLang');
  const currencySelectEl = overlay.querySelector('#firstRunCurrency');
  const applyWizardLanguage = () => {
    const en = langSelect.value === 'en';
    overlay.style.direction = en ? 'ltr' : 'rtl';
    overlay.querySelector('#firstRunTitle').textContent = en ? 'Welcome to Mahaseby' : 'مرحبا بك في تطبيق محاسبي';
    overlay.querySelector('#firstRunWelcome').textContent = en ? 'We hope it earns your trust.' : 'نتمنى أن ينال ثقتكم.';
    overlay.querySelector('#firstRunLangLabel').textContent = en ? 'Language' : 'اللغة';
    overlay.querySelector('#firstRunCurrencyLabel').textContent = en ? 'Main Currency' : 'العملة الرئيسية';
    overlay.querySelector('#firstRunContinue').textContent = en ? 'Start Using the App' : 'بدء استخدام التطبيق';
    overlay.querySelector('#firstRunNotice').innerHTML = en
      ? '<b>Notice:</b><br>Any credit transactions or their settlements, whether owed by you or to you, in cash, bank, goods, or services, must be recorded from the Debt window.<br><br>Any transaction that is income and not an obligation owed by you, or an expense and not a receivable due to you, must be recorded from the Income or Expense window.'
      : '<b>تنبيه:</b><br>اخي المستخدم أي عمليات آجلة او تسديدها سواء تمت لك او عليك نقد او بنك او خدمات وسلع يتم تقييدها من نافذة المديونية.<br><br>وأي عمليات تتم كدخل وليست التزامات عليك او مصروف وليست استحقاقات لك عند احد يتم تقييدها من نافذة المصروف او الإيرادات.';
  };
  langSelect.addEventListener('change', applyWizardLanguage);
  overlay.querySelector('#firstRunContinue').addEventListener('click', () => {
    currentLang = langSelect.value;
    localStorage.setItem('mahaseby_lang', currentLang);
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    const chosen = currencySelectEl.value;
    if (chosen && db.currencies.some(c => c.code === chosen)) db.mainCurrency = chosen;
    save();
    localStorage.setItem('mahaseby_initialized', '1');
    overlay.remove();
    render('home');
  });
}
// ===================== من نحن =====================
function showAboutUs() {
  const content = `
    <div style="text-align:center; padding:10px;">
      <h3>مرحباً بك عزيزي المستخدم</h3>
      <p style="margin:15px 0; line-height:1.8; font-size:1.1rem;">
        تطبيق <b>محاسبي</b> لإدارة حساباتك المالية بكل سهولة واحترافية.<br>
        للتواصل معنا أو الاستفسارات، يرجى مراسلتنا على البريد الإلكتروني:
      </p>
      <p style="font-size:1.2rem; font-weight:bold; color:#0b132b; background:#f1f5f9; padding:10px; border-radius:8px; direction:ltr; text-align:center;">
        mscgyem@gmail.com
      </p>
      <p style="color:#667085; font-size:0.9rem; margin-top:12px;">
        نتمنى لك تجربة ممتعة 😊
      </p>
    </div>
  `;
  openModal('ℹ️ من نحن', content);
}


// ===================== دليل المساعدة =====================
function showHelp() {
  const content = `
    <div style="max-height: 65vh; overflow-y: auto; padding: 4px 2px; text-align: right; line-height: 1.8; font-size: 0.95rem;">

      <p style="background: #f1f5f9; padding: 12px; border-radius: 10px; border-right: 4px solid var(--gold);">
        ${t('helpIntro')}
      </p>

      <!-- 1. المفاهيم الأساسية -->
      <details open style="margin-top: 16px; background: #f8fafc; padding: 6px 12px 12px; border-radius: 10px; border: 1px solid #e2e8f0;">
        <summary style="font-weight: 800; font-size: 1.1rem; cursor: pointer; padding: 6px 0; color: #0b132b;">
          ${t('helpCoreConcepts')}
        </summary>

        <div style="padding: 6px 4px;">
          <h4 style="margin: 12px 0 4px; color: #059669;">${t('helpIncome')}</h4>
          <p style="margin: 0 0 8px 0; color: #334155;">${t('helpIncomeDesc')}</p>

          <h4 style="margin: 12px 0 4px; color: #dc2626;">${t('helpExpense')}</h4>
          <p style="margin: 0 0 8px 0; color: #334155;">${t('helpExpenseDesc')}</p>

          <h4 style="margin: 12px 0 4px; color: #8b5cf6;">${t('helpDebt')}</h4>
          <p style="margin: 0 0 4px 0; color: #334155;">${t('helpDebtDesc')}</p>
          <p style="margin: 2px 0; font-size: 0.95rem; background: #f1f5f9; padding: 4px 8px; border-radius: 6px;">
            ${t('helpDebtOut')}
          </p>
          <p style="margin: 2px 0; font-size: 0.95rem; background: #f1f5f9; padding: 4px 8px; border-radius: 6px;">
            ${t('helpDebtIn')}
          </p>
        </div>
      </details>

      <!-- 2. السداد والتسوية -->
      <details style="margin-top: 12px; background: #f8fafc; padding: 6px 12px 12px; border-radius: 10px; border: 1px solid #e2e8f0;">
        <summary style="font-weight: 800; font-size: 1.1rem; cursor: pointer; padding: 6px 0; color: #0b132b;">
          ${t('helpSettlement')}
        </summary>
        <div style="padding: 6px 4px;">
          <p style="margin: 0 0 8px 0; color: #334155;">${t('helpSettlementDesc')}</p>
          <ul style="margin: 4px 0; padding-right: 20px; color: #334155;">
            <li>${t('helpSettleCash')}</li>
            <li>${t('helpSettleForgive')}</li>
            <li>${t('helpSettleOffset')}</li>
          </ul>
          <div style="background: #fff7ed; border: 1px solid #fed7aa; border-radius: 8px; padding: 8px 12px; margin-top: 8px;">
            <b>${t('helpAutoSettle')}</b>
            <p style="margin: 4px 0 0 0; font-size: 0.9rem;">${t('helpAutoSettleDesc')}</p>
          </div>
        </div>
      </details>

      <!-- 3. التقارير -->
      <details style="margin-top: 12px; background: #f8fafc; padding: 6px 12px 12px; border-radius: 10px; border: 1px solid #e2e8f0;">
        <summary style="font-weight: 800; font-size: 1.1rem; cursor: pointer; padding: 6px 0; color: #0b132b;">
          ${t('helpReports')}
        </summary>
        <div style="padding: 6px 4px;">
          <p style="margin: 0 0 8px 0; color: #334155;">${t('helpReportsDesc')}</p>
          <ul style="margin: 4px 0; padding-right: 20px; color: #334155;">
            <li>${t('helpRep1')}</li>
            <li>${t('helpRep2')}</li>
            <li>${t('helpRep3')}</li>
            <li>${t('helpRep4')}</li>
            <li>${t('helpRep5')}</li>
            <li>${t('helpRep6')}</li>
          </ul>
        </div>
      </details>

      <!-- 4. النصائح -->
      <details style="margin-top: 12px; background: #f8fafc; padding: 6px 12px 12px; border-radius: 10px; border: 1px solid #e2e8f0;">
        <summary style="font-weight: 800; font-size: 1.1rem; cursor: pointer; padding: 6px 0; color: #0b132b;">
          ${t('helpTips')}
        </summary>
        <div style="padding: 6px 4px;">
          <ul style="margin: 4px 0; padding-right: 20px; color: #334155;">
            <li>${t('helpTip1')}</li>
            <li>${t('helpTip2')}</li>
            <li>${t('helpTip3')}</li>
            <li>${t('helpTip4')}</li>
          </ul>
        </div>
      </details>

      <div style="margin-top: 18px; text-align: center; color: #94a3b8; font-size: 0.85rem;">
        ${t('appName')} v3.0 — 2026
      </div>
    </div>
  `;

  openModal(t('helpTitle'), content);
}

// ===================== استعادة كلمة المرور عبر البريد =====================
function showForgotPassword() {
  // التأكد من وجود reportSettings
  if (!db.reportSettings) {
    db.reportSettings = {};
    save();
  }
  
  const storedEmail = (db.reportSettings.userEmail || '').trim();
  
  if (!storedEmail) {
    // عرض رسالة خطأ داخل نافذة منبثقة لأن toast قد لا يظهر فوق القفل
    openModal('تنبيه', `
      <div style="text-align:center; padding:15px;">
        <p style="color:#991b1b; font-weight:bold; font-size:1.1rem;">⚠️ لم يتم تسجيل بريد إلكتروني في الإعدادات.</p>
        <p style="color:#64748b; margin:10px 0;">يجب عليك تعيين بريدك الإلكتروني أولاً من <b>الإعدادات → ترويسة التقارير</b> لتتمكن من استعادة كلمة المرور.</p>
        <button class="wide primary" onclick="closeModal(); nav('settings');">الذهاب إلى الإعدادات</button>
      </div>
    `);
    return;
  }

  // عرض نافذة إدخال البريد
  const content = `
    <div style="text-align:center;">
      <p style="color:#64748b; margin-bottom:16px;">${t('enterEmailToReset')}</p>
      <div class="field">
        <input id="resetEmailInput" class="input" type="email" placeholder="${t('email')}" style="text-align:center;">
      </div>
      <button class="wide primary" onclick="attemptResetPassword()">${t('resetPassword')}</button>
      <div id="resetError" style="color:#ef4444; margin-top:10px; font-size:0.9rem; height:20px;"></div>
    </div>
  `;
  openModal(t('forgotPassword'), content);
  setTimeout(() => document.getElementById('resetEmailInput')?.focus(), 100);
}

function attemptResetPassword() {
  const emailInput = document.getElementById('resetEmailInput');
  const errorDiv = document.getElementById('resetError');
  if (!emailInput) return;
  const enteredEmail = emailInput.value.trim().toLowerCase();
  if (!enteredEmail) {
    if (errorDiv) errorDiv.textContent = 'الرجاء إدخال البريد الإلكتروني';
    return;
  }

  const storedEmail = (db.reportSettings?.userEmail || '').trim().toLowerCase();
  if (!storedEmail) {
    if (errorDiv) errorDiv.textContent = 'لم يتم تسجيل بريد إلكتروني في الإعدادات.';
    return;
  }

  if (enteredEmail !== storedEmail) {
    if (errorDiv) errorDiv.textContent = t('emailNotFound');
    return;
  }

  // إنشاء كلمة مرور مؤقتة
  const tempPassword = Math.floor(100000 + Math.random() * 900000).toString();
  setAppPassword(tempPassword);
  closeModal();
  
  // عرض كلمة المرور المؤقتة في نافذة منبثقة واضحة
  openModal('🔑 كلمة المرور المؤقتة', `
    <div style="text-align:center; padding:10px;">
      <p style="font-size:1.2rem;">تم إعادة تعيين كلمة المرور بنجاح</p>
      <p style="font-size:2rem; font-weight:bold; background:#f1f5f9; padding:15px; border-radius:10px; letter-spacing:4px; margin:15px 0;">${tempPassword}</p>
      <p style="color:#64748b;">يمكنك استخدام هذه الكلمة لفتح التطبيق، ثم تغييرها من الإعدادات.</p>
      <button class="wide primary" onclick="closeModal(); lockApp();">موافق</button>
    </div>
  `);
}
document.addEventListener('DOMContentLoaded', () => {
  initAppLock(); // <-- أضف هذا السطر أولاً
  render(decodeURIComponent(location.hash.slice(1) || 'home'));
  showFirstRunSetup();
});

if (document.readyState === 'complete' || document.readyState === 'interactive') {
  initAppLock(); // <-- وأيضاً هنا
  render(decodeURIComponent(location.hash.slice(1) || 'home'));
}
// ===================== قفل التطبيق بكلمة مرور =====================
let isAppUnlocked = false;
let appLockTimeout = null;

function getAppPassword() {
  return localStorage.getItem('mahaseby_app_password') || null;
}

function setAppPassword(newPassword) {
  if (newPassword && newPassword.trim().length > 0) {
    localStorage.setItem('mahaseby_app_password', newPassword.trim());
  } else {
    localStorage.removeItem('mahaseby_app_password');
  }
}

function isAppLocked() {
  return getAppPassword() !== null;
}

function showAppLockSettings() {
  const hasPassword = isAppLocked();
  const reminderMsg = `
    <div style="background:#fef9c3; border:1px solid #facc15; padding:10px; border-radius:8px; margin-bottom:12px; color:#854d0e; font-size:0.95rem; text-align:center;">
      ⚠️ تأكد من تسجيل بريدك الإلكتروني في <b>الإعدادات</b> (ترويسة التقارير) لتتمكن من استعادة كلمة المرور في حال نسيانها.
    </div>
  `;

  if (!hasPassword) {
    // تعيين كلمة مرور جديدة
    const content = `
      ${reminderMsg}
      <div class="field">${field(t('enterNewPassword'), 'newPass1', 'password', '', '')}</div>
      <div class="field">${field(t('confirmNewPassword'), 'newPass2', 'password', '', '')}</div>
      <button class="wide primary" onclick="saveNewPassword()">${t('setPassword')}</button>
    `;
    openModal(t('setPassword'), content);
    setTimeout(() => document.getElementById('newPass1')?.focus(), 100);
  } else {
    // تغيير أو إلغاء كلمة المرور
    const content = `
      ${reminderMsg}
      <div class="field">${field(t('enterCurrentPassword'), 'oldPass', 'password', '', '')}</div>
      <div class="field">${field(t('enterNewPassword'), 'newPass1', 'password', '', '')}</div>
      <div class="field">${field(t('confirmNewPassword'), 'newPass2', 'password', '', '')}</div>
      <div style="display:flex; gap:8px; margin-top:10px;">
        <button class="wide primary" onclick="changePassword()">${t('changePassword')}</button>
        <button class="wide danger" onclick="removePassword()">${t('passwordRemoved')}</button>
      </div>
    `;
    openModal(t('changePassword'), content);
    setTimeout(() => document.getElementById('oldPass')?.focus(), 100);
  }
}
function saveNewPassword() {
  const p1 = document.getElementById('newPass1')?.value.trim();
  const p2 = document.getElementById('newPass2')?.value.trim();
  if (!p1 || p1.length < 4) return toast('كلمة المرور يجب أن تكون 4 أحرف على الأقل', 'error');
  if (p1 !== p2) return toast(t('passwordMismatch'), 'error');
  setAppPassword(p1);
  closeModal();
  toast(t('passwordSetSuccess'));
  // بعد تعيين كلمة المرور، قفل التطبيق فوراً
  lockApp();
}

function changePassword() {
  const old = document.getElementById('oldPass')?.value.trim();
  const p1 = document.getElementById('newPass1')?.value.trim();
  const p2 = document.getElementById('newPass2')?.value.trim();
  if (!old) return toast('أدخل كلمة المرور الحالية', 'error');
  if (old !== getAppPassword()) return toast(t('wrongPassword'), 'error');
  if (!p1 || p1.length < 4) return toast('كلمة المرور الجديدة يجب أن تكون 4 أحرف على الأقل', 'error');
  if (p1 !== p2) return toast(t('passwordMismatch'), 'error');
  setAppPassword(p1);
  closeModal();
  toast(t('passwordChangedSuccess'));
  lockApp();
}

function removePassword() {
  const old = document.getElementById('oldPass')?.value.trim();
  if (!old) return toast('أدخل كلمة المرور الحالية', 'error');
  if (old !== getAppPassword()) return toast(t('wrongPassword'), 'error');
  setAppPassword(null);
  closeModal();
  isAppUnlocked = true; // فتح فوراً
  toast(t('passwordRemoved'));
  removeLockOverlay();
}

function lockApp() {
  if (!isAppLocked()) return;
  isAppUnlocked = false;
  showLockOverlay();
}

function showLockOverlay() {
  removeLockOverlay();

  const overlay = document.createElement('div');
  overlay.id = 'appLockOverlay';
  overlay.style.cssText = `
    position: fixed; inset: 0; z-index: 99999;
    background: rgba(11, 19, 43, 0.92);
    backdrop-filter: blur(8px);
    display: flex; align-items: center; justify-content: center;
    flex-direction: column;
    padding: 20px;
    color: #fff;
  `;
  overlay.innerHTML = `
    <div style="max-width:380px; width:100%; background:#fff; border-radius:20px; padding:30px 24px; text-align:center; color:#0b132b;">
      <div style="font-size:48px; margin-bottom:12px;">🔒</div>
      <h3 style="margin:0 0 8px;">${t('unlockApp')}</h3>
      <p style="color:#64748b; font-size:0.95rem; margin-bottom:18px;">${t('enterPasswordToUnlock')}</p>
      <div class="field">
        <input id="unlockPasswordInput" class="input" type="password" placeholder="••••••" style="text-align:center; font-size:1.2rem; letter-spacing:4px;">
      </div>
      <button class="wide primary" onclick="attemptUnlock()" style="margin-top:6px;">${t('unlockApp')}</button>
      <div id="unlockError" style="color:#ef4444; margin-top:10px; font-size:0.9rem; height:20px;"></div>
      
      <div style="margin-top:15px;">
        <button class="mini" style="background:transparent; color:#2563eb; text-decoration:underline; font-size:0.9rem; cursor:pointer;" onclick="showForgotPassword()">${t('forgotPassword')}</button>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);
  setTimeout(() => document.getElementById('unlockPasswordInput')?.focus(), 100);

  document.getElementById('unlockPasswordInput')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') attemptUnlock();
  });
}
function removeLockOverlay() {
  const overlay = document.getElementById('appLockOverlay');
  if (overlay) overlay.remove();
}

function attemptUnlock() {
  const input = document.getElementById('unlockPasswordInput');
  const error = document.getElementById('unlockError');
  if (!input) return;
  const entered = input.value.trim();
  const stored = getAppPassword();
  if (entered === stored) {
    isAppUnlocked = true;
    removeLockOverlay();
    toast('تم فتح التطبيق');
  } else {
    if (error) error.textContent = t('wrongPassword');
    input.value = '';
    input.focus();
  }
}

function checkAppLockOnStart() {
  if (isAppLocked() && !isAppUnlocked) {
    // إذا كان هناك كلمة مرور ولم يتم فتحها بعد، نعرض القفل
    // لكن نؤجل العرض حتى يكتمل تحميل الصفحة
    setTimeout(showLockOverlay, 200);
  }
}

// استدعاء عند كل تغيير للشاشة للتأكد من القفل (اختياري)
// لكن الأفضل استدعاؤها عند بدء التشغيل وعند العودة من الخلفية.
// سنضيف مراقبة لتغيير الرؤية (visibilitychange) لإعادة القفل بعد فترة خمول.
function setupAppLockAutoLock() {
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      // عند تصغير التطبيق أو الخروج منه، نغلق القفل بعد 5 ثوانٍ (يمكن تغييرها)
      if (isAppLocked()) {
        clearTimeout(appLockTimeout);
        appLockTimeout = setTimeout(() => {
          if (document.hidden && isAppLocked()) {
            isAppUnlocked = false;
            showLockOverlay();
          }
        }, 5000); // 5 ثوانٍ
      }
    } else {
      // عند العودة، إذا كان القفل مفعلاً ولم يتم فتحه، نظهره
      clearTimeout(appLockTimeout);
      if (isAppLocked() && !isAppUnlocked) {
        showLockOverlay();
      }
    }
  });
}

// استدعاء في بداية التطبيق
function initAppLock() {
  // إذا كانت كلمة المرور موجودة، نغلق التطبيق فوراً
  if (isAppLocked()) {
    isAppUnlocked = false;
    // نعرض القفل بعد تحميل الصفحة
    setTimeout(showLockOverlay, 300);
  } else {
    isAppUnlocked = true;
  }
  setupAppLockAutoLock();
}