(function () {
  'use strict';

  const TRANSLATIONS = {
    ar: {
      pageTitle: 'BIMTunnel MCP Suite — اربط برامج الـ BIM و الـ CAD بالذكاء الاصطناعي',
      pageDesc: 'منصة BIMTunnel MCP Suite v{{version}} لربط Revit و Navisworks و AutoCAD و Civil 3D و ASD و Bentley SYNCHRO 4D Pro بالذكاء الاصطناعي مع 1,043 أداة هندسية.',
      skipToMain: 'انتقل إلى المحتوى الرئيسي',
      navWhy: 'لماذا BIMTunnel؟',
      navFeatures: 'المنصات والمميزات',
      navScreenshots: 'صور الواجهة',
      navTools: 'مكتبة الأدوات',
      navCompat: 'التوافق',
      navDownload: 'التثبيت والتحقق',
      navHelpGuide: 'الشرح',
      navAbout: 'عن المطوّر',
      navDownloadCta: 'تحميل',
      navContact: 'عن المطوّر',
      heroBadge: 'الإصدار {{version}} · Windows x64 · 1,043 أداة هندسية',
      heroTitle: 'اربط برامج الـ BIM و الـ CAD مباشرة بالذكاء الاصطناعي',
      heroSubtitle: 'اربط Revit و Navisworks و AutoCAD و Civil 3D و Structural Detailing و Bentley SYNCHRO 4D Pro مباشرة بعملاء الذكاء الاصطناعي الخارجيين مثل Antigravity و Claude و Codex و Cursor و OpenCode و DeepSeek و Hermes عبر 1,043 أداة MCP ومهارات Python/C# مخصصة (مع شات مدمج اختياري).',
      heroDownloadCta: 'تحميل البرنامج مباشرة',
      heroGalleryCta: 'شاهد صور الواجهة',
      metricTools: 'أداة MCP هندسية',
      metricHosts: 'برامج BIM / CAD / 4D',
      metricClients: 'عملاء MCP خارجيون',
      metricYears: 'إصدارات مدعومة',
      tabSetup: 'التثبيت التلقائي',
      tabGateway: 'بوابة MCP',
      tabTools: 'الأدوات والبروفايلات',
      tabActivity: 'سجل التراجع',
      tabSkills: 'المهارات',
      zoomImage: 'تكبير الصورة',
      whyKicker: 'أكثر بكثير من مجرد MCP تقليدي لبرنامج واحد',
      whyTitle: 'ما الذي يميّز BIMTunnel عن أي MCP هندسي آخر؟',
      whyLead: 'معظم أدوات BIM MCP تقتصر على جلسة Revit واحدة وتتوقف عند أول رسالة تحذير. صُمّم BIMTunnel كمنصة هندسية موحدة لربط الجلسات والإصدارات والبرامج المختلفة معاً في بيئة إنتاج حقيقية.',
      diff1Title: 'إدارة البورت الذكية والربط بين الإصدارات بدون ريستارت',
      diff1Desc: 'عدّل البورت حيّاً من داخل إعدادات Revit أو AutoCAD أو Navisworks واضغط ↻ Reload بدون إغلاق البرنامج. وعند فتح عدة إصدارات أو إغلاق مشروع وفتح مشروع جديد، يكتشف تلقائياً أول بورت متاح ويعيد الربط الذكي مع البوابة فوراً.',
      chipLivePort: 'تغيير البورت حيّاً ↻',
      chipAutoPort: 'أول بورت متاح تلقائياً',
      chipHotLoad: 'تثبيت Hot-Load لـ Revit',
      diff2Title: 'تبادل AutoCAD ⇄ Revit، إعادة بناء IFC، ومنظومة Multi-CAD',
      diff2Desc: 'اسحب المحاور والقواعد وجداول التسليح (BCRCHK) بدون تفجير DWG نحو Revit، وحوّل ملفات IFC إلى عناصر Revit أصلية (20 أداة)، مع ربط BricsCAD و ZWCAD و GstarCAD و Rhino و SolidWorks و Tekla و ETABS و Unreal Engine 5.',
      diff3Title: 'حل التعارضات تلقائياً من Navisworks إلى Revit',
      diff3Desc: 'اقرأ التعارضات النشطة ومعرّفات العناصر من Navisworks، صنّفها حسب السبب الجذري، افتح الفتحات في Revit الحي وتأكد من تصفير التداخل ثلاثي الأبعاد، مع مزامنة BCF 2.1 ونشر ملفات Sub-NWD.',
      chipRootCause: 'فرز السبب الجذري',
      chipVoidFix: 'فتح فتحات + 0 تداخل',
      diff4Title: 'حماية ثلاثية ضد التجمّد وأوتوبايلوت آمن (40ms)',
      diff4Desc: 'أوتوبايلوت أخطاء Revit الآمن يعمل أثناء مهمة الـ AI فقط ويرفض الحذف التدميري، وحارس متغيرات AutoCAD (CadSysVarGuard) يمنع نوافذ الحوار ويعيد إعداداتك، مع محرك UIA3 دافئ (40ms) ومنع سكون الجهاز.',
      chipWarmDaemon: '40ms UIA3 + منع السكون',
      diff5Title: 'التنفيذ المتوازي، Dynamo حيّاً، المهارات، والنماذج المحلية',
      diff5Desc: 'شغّل سلاسل عمل متعددة البرامج بمعاينة dryRun، وابنِ جرافات Dynamo حيّاً (11 أداة Opt-In)، وحوّل سكربتات Python/C# (Roslyn SHA-256) لمهارات MCP، مع وضع Facade وإخفاء البرامج المغلقة و 7 حزم للنماذج المحلية.',
      chipBatchChain: 'سلاسل عمل Batch و dryRun',
      chipLocalLlm: 'وضع Facade · 7 حزم مهارات',
      diff6Title: 'الأمان المؤسسي، الفحص أوفلاين، ومحاكاة 4D QSRA',
      diff6Desc: 'وضع Secret Mode يخفي أسماء المشاريع والعملاء بـ DPAPI قبل خروجها للسحابة، وفاحص Prompt Injection يحمي نصوص CAD/Revit، مع سياسة PathPolicy وفحص DWG/NWC/IFC بدون فتح البرامج ومحاكاة Monte Carlo QSRA في SYNCHRO.',
      pillarKicker: 'استكشاف البنية الهندسية التفاعلية',
      pillarTitle: 'تعرّف على كل محرك أساسي خلف BIMTunnel',
      pillarSubtitle: 'اضغط على أي تبويب لاستعراض قدراته الفعلية وكيفية عمله المباشر في الخلفية.',
      cmpTitle: 'مقارنة سريعة: BIMTunnel مقابل أي BIM MCP تقليدي',
      cmpSubtitle: 'الفرق الحقيقي بين سكربتات الربط البسيطة ومنصة بوابة هندسية متكاملة.',
      cmpColCap: 'الميزة الهندسية',
      cmpColOther: 'الـ BIM MCP التقليدي',
      cmpR1Cap: 'إدارة البورت وتعدد الإصدارات وإعادة الربط',
      cmpR1Other: 'جلسة واحدة وبورت ثابت يتعارض ويتطلب ريستارت',
      cmpR1Bt: 'تغيير البورت حيّاً بدون إغلاق (↻ Reload) + اكتشاف أول بورت متاح وإعادة ربط ذكي تلقائي لكل مشروع أو إصدار Revit 2020–2027',
      cmpR2Cap: 'ربط البرامج، IFC Rebuild، و Multi-CAD',
      cmpR2Other: 'معزول داخل برنامج واحد بدون IFC Rebuild أو Multi-CAD',
      cmpR2Bt: 'AutoCAD ⇄ Revit + حل تعارضات Navisworks → Revit + 20 أداة تحويل IFC لعناصر Revit أصلية + Rhino/Tekla/ETABS/UE5',
      cmpR3Cap: 'الحماية من تجمّد البرامج والنوافذ المنبثقة',
      cmpR3Other: 'يتجمد عند أول تحذير Revit أو نافذة FILEDIA في AutoCAD',
      cmpR3Bt: 'RevitFailureAutopilot الآمن + CadSysVarGuard لأوتوكاد + محرك UIA3 دافئ (40ms) + منع سكون الجهاز',
      cmpR4Cap: 'السرعة، التنفيذ المتوازي، والنماذج المحلية',
      cmpR4Other: 'يضخ JSON ضخم يفشل مع Ollama و Qwen بدون سلاسل عمل',
      cmpR4Bt: 'تنفيذ Batch/Parallel وسلاسل dryRun + وضع Facade + إخفاء البرامج المغلقة + 7 حزم لـ Ollama/Qwen + تقسيم >64KB',
      cmpR5Cap: 'التثبيت، التراجع، والأمان المؤسسي',
      cmpR5Other: 'يتطلب إغلاق Revit بدون تراجع حي ولا حماية خصوصية',
      cmpR5Bt: 'تثبيت Hot-Load + شريط HUD و Undo تراكمي + Secret Mode DPAPI + فاحص Prompt Injection + PathPolicy + تحديثات SHA-256',
      featuresKicker: 'منظومة هندسية متكاملة',
      featuresTitle: '6 منصات هندسية في بوابة ذكاء اصطناعي واحدة',
      featuresLead: 'كل برنامج هندسي يعمل عبر خادم محلي معزول يتصل مباشرة بـ BIMTunnel Gateway، مع ملفات تخصصية تقلل استهلاك التوكنز وتحفظ أمان ملفات المشروع.',
      countRevit: '636 أداة',
      descRevit: 'إدارة شاملة للموديل، محرر فاميلي بارامتري (.rfa + flex_test)، 20 أداة إعادة بناء IFC لعناصر Revit أصلية، عناصر 2024–2027 الحديثة (Toposolid و Sheet Collections و Parts و Room Finishes)، تسليح زلزالي ACI 318 / ECP 203، جسر ETABS/SAFE/SAP2000، فك تداخل التاجات، 11 أداة Dynamo حيّة (Opt-In)، فحص أكواد IBC/NFPA/SBC/ECP، وختم ISO 19650.',
      countCad: '217 أداة',
      titleCad: 'AutoCAD · Civil 3D · Plant · Map · ASD',
      descCad: 'رسم وتعديل 2D/3D عبر ObjectARX مع CadSysVarGuard لمنع نوافذ الحوار، كشف الأبعاد المزيفة وغيوم RevCloud، فحص DWG/DXF أوفلاين ودفعات accoreconsole، زائد 48 أداة Civil 3D (Corridors و Swept-Path و AASHTO و Earthwork) و 12 أداة ASD لتدقيق BCRCHK وأطوال التماسك وجداول BBS وهندسة ETABS.',
      countNavis: '132 أداة',
      descNavis: 'فرز التعارضات حسب السبب الجذري، إدارة مجموعات Clash Groups بالكامل، الموافقة التلقائية على التعارضات البسيطة، مقارنة المراجعات وخرائط حرارية 2D، مزامنة BCF 2.1 ثنائية الاتجاه، نشر Sub-NWD وتجميد Search Sets، بناء وتدقيق جداول 4D TimeLiner، وحصر UniFormat BOQ.',
      countSynchro: '30 أداة',
      descSynchro: 'أتمتة كاملة عبر البوابة بدون كتابة أي DLL داخل مجلد Bentley. يشمل Primavera P6 (.xer) وتدقيق DCMA-14، محاكاة What-If CPM و Monte Carlo QSRA، الربط الدلالي 4D ببوابة غموض، استيراد روابط IFC4 4D، فحص Rain Calendar و IDS Gate، خطة 3 أسابيع LPS، و Line of Balance / Earned Schedule و Bentley iTwin Cloud.',
      countSkills: 'شات + مهارات مخصصة',
      titleAiSkills: 'مساعد ذكاء اصطناعي مدمج ومهارات Python / C#',
      descAiSkills: '7 حزم مهارات مزدوجة الطبقة (للنماذج الكبرى وللنماذج المحلية Ollama/Qwen)، ومشغّل Python/C# بمخبّأ Roslyn SHA-256 يحوّل أي سكربت ناجح بضغطة زر إلى أداة MCP دائمة، مع شات مدمج اختياري يدعم OpenAI و Anthropic و Gemini و DeepSeek و Ollama و Custom API.',
      countGateway: '28 أداة',
      titleGateway: 'البوابة الذكية، Multi-CAD، الأمان، والسحابة الهندسية',
      descGateway: 'توجيه البورت الذكي و ↻ Live Reload عبر stdio و Streamable HTTP، سلاسل عمل متعددة البرامج (dryRun)، فحص NWC/NWD و IFC أوفلاين، دعم BricsCAD/ZWCAD/Rhino/SolidWorks/Tekla و Unreal Engine 5، ووضع Secret Mode بـ DPAPI وفاحص Prompt Injection و PathPolicy و HMAC-SHA256، وعارض 3D محمي، وموصلات ACC و Speckle و Power BI.',
      galleryKicker: 'لقطات حقيقية من الإصدار {{version}}',
      galleryTitle: 'استعرض واجهة BIMTunnel من الداخل',
      galleryLead: 'اختر أي قسم لاستعراض واجهته الحقيقية بالتفصيل، أو اضغط على الصورة لتكبيرها بملء الشاشة والتنقل بين اللقطات الثمانية.',
      clickToZoom: 'تكبير',
      toolsKicker: 'فهرس الإصدار v{{version}} الكامل',
      toolsTitle: 'ابحث داخل 1,043 أداة MCP مباشرة',
      toolsLead: 'جرّب البحث بأي مصطلح هندسي (مثل rebar أو clash أو boq أو dcma أو toposolid أو ifc) لاستعراض الأدوات المسجلة فعلياً داخل البرنامج.',
      searchLabel: 'ابحث في الأدوات',
      searchPlaceholder: 'ابحث باسم الأداة أو الوظيفة... مثل rebar, clash, boq, dcma',
      prodAll: 'الكل',
      loadMoreTools: 'عرض المزيد من الأدوات',
      toolsStatus: (shown, total) => `عرض ${shown} من أصل ${total} أداة مطابقة`,
      toolsLoading: 'جارٍ تحميل فهرس الأدوات...',
      toolsEmpty: 'لا توجد أدوات مطابقة لبحثك. جرّب كلمة أخرى مثل rebar أو clash أو boq.',
      toolsOptIn: 'اختياري (Opt-In)',
      compatKicker: 'توافق واسع وإعداد تلقائي',
      compatTitle: 'الإصدارات المدعومة وعملاء الذكاء الاصطناعي',
      colHost: 'البرنامج الهندسي',
      colVersions: 'الإصدارات المدعومة',
      colRuntime: 'بيئة التشغيل والاتصال',
      noteManage: '(أدوات Clash Detective تتطلب Manage)',
      noteSynchro: 'اتصال مباشر عبر Gateway (UIA3/MFC + External Data + iTwin Cloud) بدون أي ملفات DLL داخل مجلد Bentley',
      mcpClientsTitle: 'إعداد تلقائي لـ 8 عملاء MCP بضغطة واحدة',
      builtinProvidersTitle: 'مزوّدو الذكاء الاصطناعي داخل الشات المدمج',
      dlEyebrow: 'إصدار مستقر · تثبيت آمن بدون إغلاق البرامج',
      dlTitle: 'تحميل BIMTunnel MCP Suite',
      dlDesc: 'مثبّت Windows x64 مستقل بالكامل يكتشف برامج Autodesk و SYNCHRO وعملاء الذكاء الاصطناعي تلقائياً، ويدعم التحديثات الموثّقة بـ SHA-256 والإزالة النظيفة مع استعادة إعداداتك الأصلية.',
      factVersion: 'الإصدار',
      factPlatform: 'النظام',
      factSize: 'حجم الملف',
      factDate: 'تاريخ الإصدار',
      dlBtnPrimary: (file) => `تحميل ${file}`,
      dlCountLabel: 'تحميل',
      dlBtnReleases: 'جميع الإصدارات على GitHub',
      copySha: 'نسخ البصمة',
      copyVerifyCmd: 'نسخ أمر التحقق',
      copiedSha: 'تم نسخ بصمة SHA-256 بنجاح',
      copiedCmd: 'تم نسخ أمر PowerShell للتحقق من الملف',
      dlSmartScreenTitle: 'ملاحظة عند أول تشغيل (Windows SmartScreen)',
      dlSmartScreenDesc: 'لأن الإصدار المجاني غير موقّع بشهادة تجارية بعد، قد يعرض ويندوز رسالة "Windows protected your PC". اضغط More info ← Run anyway، ويمكنك التحقق من سلامة الملف عبر بصمة SHA-256 أعلاه.',
      qsTitle: 'ابدأ خلال 3 خطوات',
      qsStep1Title: 'شغّل المثبّت واختر برامجك',
      qsStep1Desc: 'حدد البرامج الهندسية وعملاء الذكاء الاصطناعي والمنفذ الأساسي (الافتراضي 9090) واضغط Install. يعمل التثبيت بسلاسة حتى أثناء تشغيل البرامج.',
      qsStep2Title: 'افتح برنامج الـ BIM أو الـ CAD',
      qsStep2Desc: 'سيظهر تبويب BIMTunnel تلقائياً مع أزرار Start | Stop | Scripts | Chat | Settings | Help | Info ويبدأ الخادم المحلي تلقائياً على 127.0.0.1.',
      qsStep3Title: 'ابدأ المحادثة أو التنفيذ الذكي',
      qsStep3Desc: 'استخدم الشات المدمج فوراً أو أعد تشغيل عميل MCP (مثل Antigravity أو Claude أو Cursor) وابدأ العمل على مشروعك الحي.',
      securitySummary: 'تعمل الاتصالات محلياً عبر 127.0.0.1 فقط، وتُشفَّر مفاتيح API محلياً باستخدام Windows DPAPI، وتبقى أدوات تشغيل الأكواد معطّلة افتراضياً حتى تفعّلها بنفسك.',
      openHelpGuide: 'افتح الدليل المصوّر الكامل وفيديو الشرح',
      aboutKicker: 'عن المطوّر والمشروع',
      aboutName: 'علي عامر',
      aboutRole: 'مهندس بيم إنشائي · مطوّر منصة BIMTunnel MCP Suite',
      aboutBio: 'طُوّرت منصة BIMTunnel من واقع تحديات التنسيق والتنفيذ الفعلي في مشاريع الـ BIM و الـ CAD لتوحيد Revit و Navisworks و AutoCAD و Civil 3D و ASD و Bentley SYNCHRO 4D Pro تحت جسر MCP محلي وآمن واحد بدون تعقيد أو رفع ملفاتك للسحابة.',
      aboutChip1: 'مجاني ومحلي بالكامل (127.0.0.1)',
      aboutChip2: 'نرحب بأفكارك واقتراحاتك للأدوات',
      aboutChip3: 'تواصل مباشر مع المطوّر',
      contactOpen: 'تواصل',
      contactChat: 'مراسلة',
      contactEmailTitle: 'البريد الإلكتروني',
      copyEmailBtn: 'نسخ',
      copiedEmailBtn: 'تم النسخ ✓',
      copiedEmailToast: 'تم نسخ البريد الإلكتروني بنجاح',
      contactReleases: 'الإصدارات',
      contactLiDesc: 'تواصل وتابع جديد BIMTunnel وتحديثات الـ BIM',
      contactWaDesc: 'رسالة سريعة للاستفسارات والملاحظات',
      contactEmDesc: 'الأفكار والمقترحات والتعاون الهندسي',
      contactGhDesc: 'ملفات التثبيت الرسمية وبصمة SHA-256 وسجل التحديثات',
      developedBy: 'تطوير علي عامر — مهندس بيم إنشائي',
      copyright: '© 2026 علي عامر (BIMTunnel). جميع الحقوق محفوظة.',
      footerLicense: 'الترخيص'
    },
    en: {
      pageTitle: 'BIMTunnel MCP Suite — Connect Live BIM & CAD to AI',
      pageDesc: 'BIMTunnel MCP Suite v{{version}} unifies live Revit, Navisworks, AutoCAD, Civil 3D, Structural Detailing (ASD), and Bentley SYNCHRO 4D Pro with 1,043 MCP engineering tools.',
      skipToMain: 'Skip to main content',
      navWhy: 'Why BIMTunnel',
      navFeatures: 'Platforms',
      navScreenshots: 'Interface Tour',
      navTools: 'Tool Catalog',
      navCompat: 'Compatibility',
      navDownload: 'Quick Start',
      navHelpGuide: 'Help',
      navAbout: 'About',
      navDownloadCta: 'Download',
      navContact: 'About',
      heroBadge: 'Version {{version}} · Windows x64 · 1,043 MCP Tools',
      heroTitle: 'Connect Your Live BIM & CAD Suite to AI',
      heroSubtitle: 'Connect live Revit, Navisworks, AutoCAD, Civil 3D, Structural Detailing (ASD), and Bentley SYNCHRO 4D Pro directly to Antigravity, Claude Desktop, Claude Code, Codex, Cursor, OpenCode, DeepSeek, and Hermes — with 1,043 MCP engineering tools, custom Python/C# skills, and optional built-in AI chat.',
      heroDownloadCta: 'Download Free Installer',
      heroGalleryCta: 'Explore Interface',
      metricTools: 'MCP Engineering Tools',
      metricHosts: 'BIM / CAD / 4D Hosts',
      metricClients: 'External MCP Clients',
      metricYears: 'Supported Releases',
      tabSetup: '1-Click Setup',
      tabGateway: 'MCP Gateway',
      tabTools: 'Tools & Profiles',
      tabActivity: 'Activity & Undo',
      tabSkills: 'Saved Skills',
      zoomImage: 'Expand screenshot',
      whyKicker: 'Built Beyond Ordinary Single-App MCPs',
      whyTitle: 'What Makes BIMTunnel Different From Any Other BIM MCP',
      whyLead: 'Most BIM MCP tools wrap one isolated Revit session and stall on the first popup dialog. BIMTunnel is a true multi-host, multi-version engineering orchestration platform built for real production projects.',
      diff1Title: 'Smart Auto-Port & Cross-Version Live Bridge',
      diff1Desc: 'Change ports live inside Revit, AutoCAD, or Navisworks via ↻ Reload without closing the app. Run multiple versions side-by-side — closing a project and opening a new one automatically claims the next free port and rebinds Gateway seamlessly.',
      chipLivePort: 'Live Port ↻ Reload',
      chipAutoPort: 'Auto Next-Free Port',
      chipHotLoad: 'Revit Hot-Load',
      diff2Title: 'AutoCAD ⇄ Revit, IFC Rebuild & Multi-CAD',
      diff2Desc: 'Transfer grids, footings & BCRCHK tables without exploding DWGs into Revit, reconstruct IFC files into native Revit elements (20 tools), and connect BricsCAD, ZWCAD, GstarCAD, Rhino, SolidWorks, Tekla, ETABS & Unreal Engine 5.',
      diff3Title: 'Closed-Loop Navisworks → Revit Clash Resolution',
      diff3Desc: 'Pull active clashes and Revit Element IDs directly from Navisworks, group them by root cause, cut verified void openings in live Revit with zero remaining 3D overlap, and sync bidirectional BCF 2.1 or publish sub-NWDs.',
      chipRootCause: 'Root-Cause Triage',
      chipVoidFix: 'Void Cut + 0 Overlap',
      diff4Title: '3-Layer Anti-Freeze & Guarded UI Autopilot',
      diff4Desc: 'Job-scoped RevitFailureAutopilot resolves safe warnings while refusing destructive deletes, AutoCAD CadSysVarGuard suppresses & restores FILEDIA/CMDDIA, and a 40ms warm UIA3 daemon + Keep-Awake prevent freezes overnight.',
      chipWarmDaemon: '40ms UIA3 + Keep-Awake',
      diff5Title: 'Batch/Parallel Chains, Skills, Dynamo & Local LLMs',
      diff5Desc: 'Run parallel cross-app chains (dryRun=true default), build live Dynamo graphs (11 opt-in tools), bake SHA-256 cached Roslyn C#/Python skills, prune schemas via Facade Mode & auto-hide closed apps, plus 7 Frontier/Local-LLM playbooks.',
      chipBatchChain: 'Batch & dryRun Chains',
      chipLocalLlm: 'Facade · 7 Playbooks',
      diff6Title: 'Enterprise Security, Offline Engines & 4D QSRA',
      diff6Desc: 'DPAPI Secret Mode pseudonymizes client/project names before cloud egress, Prompt Injection Scanner guards CAD/Revit text, PathPolicy locks system paths, while pure-C# engines inspect DWG/NWC/IFC offline alongside SYNCHRO Monte Carlo QSRA.',
      pillarKicker: 'Interactive Architecture Deep-Dive',
      pillarTitle: 'Explore Every Core Engine Under the Hood',
      pillarSubtitle: 'Select any pillar to inspect its verified desktop capabilities and live runtime behavior.',
      cmpTitle: 'BIMTunnel MCP Suite vs. Typical Single-App BIM MCPs',
      cmpSubtitle: 'Why engineering teams switch from basic single-host scripts to a unified multi-app gateway.',
      cmpColCap: 'Capability',
      cmpColOther: 'Typical BIM MCP',
      cmpR1Cap: 'Smart Ports, Multi-Version & Auto-Rebind',
      cmpR1Other: '1 host window; hardcoded port conflicts & requires restart',
      cmpR1Bt: 'Live ↻ Reload port change without closing + auto next-free-port & smart Gateway rebinding across Revit 2020–2027, CAD & Navisworks',
      cmpR2Cap: 'Cross-App, IFC Rebuild & Multi-CAD',
      cmpR2Other: 'Isolated Revit-only tools; no IFC rebuild or Multi-CAD',
      cmpR2Bt: 'AutoCAD ⇄ Revit, Navisworks → Revit clash fixing, 20-tool IFC-to-Native Revit rebuild & BricsCAD/Rhino/Tekla/ETABS/UE5',
      cmpR3Cap: 'Anti-Freeze, Modal Guard & Autopilot',
      cmpR3Other: 'Hangs on first Revit warning or AutoCAD FILEDIA dialog',
      cmpR3Bt: 'Safe RevitFailureAutopilot + AutoCAD CadSysVarGuard + 40ms warm UIA3 daemon + Windows Keep-Awake',
      cmpR4Cap: 'Speed, Batch Chains & Local LLMs',
      cmpR4Other: 'Bloated schemas break Ollama/Qwen; no parallel chains',
      cmpR4Bt: 'Batch/Parallel & dryRun chains + Facade Mode + auto-hide closed apps + 7 Frontier/Local-LLM playbooks + >64 KB paging',
      cmpR5Cap: 'Install, Rollback & Enterprise Security',
      cmpR5Other: 'Requires closing Revit; exposes raw paths & names',
      cmpR5Bt: 'Revit Hot-Load install + Live Undo HUD + DPAPI Secret Mode + Prompt Injection Scanner + PathPolicy + SHA-256 updates',
      featuresKicker: 'Unified Engineering Platform',
      featuresTitle: '6 Engineering Platforms Behind One AI Gateway',
      featuresLead: 'Each desktop host runs an isolated loopback session bridged by BIMTunnel Gateway, with role-based tool profiles that reduce token overhead and keep your project data local.',
      countRevit: '636 tools',
      descRevit: 'Full model control, Parametric Family Editor (.rfa + flex_test), 20-tool IFC-to-Native Revit rebuild, 2024–2027 elements (Toposolid, Sheet Collections, Parts, Room Finishes), ACI 318 & ECP 203 seismic rebar, ETABS/SAFE/SAP2000 bridge, tag auto-stagger, 11 live Dynamo tools (Opt-In), IBC/NFPA/SBC/ECP codes, and ISO 19650 sealing.',
      countCad: '217 tools',
      titleCad: 'AutoCAD · Civil 3D · Plant · Map · ASD',
      descCad: 'ObjectARX 2D/3D editing with CadSysVarGuard dialog protection, fake-dimension truth QA & RevCloud markups, offline DWG/DXF & accoreconsole batch runs, plus 48 Civil 3D tools (corridors, swept-path, AASHTO sight distance, earthwork) and 12 ASD BCRCHK, ECP 203/ACI 318 splice, ETABS & Excel BBS tools.',
      countNavis: '132 tools',
      descNavis: 'Deterministic root-cause clash triage, full native Clash Group lifecycle CRUD, auto-approve small MEP clashes, cross-revision diffs & 2D heatmaps, bidirectional BCF 2.1 sync, sub-NWD publishing & search-set freezing, bulk 4D TimeLiner authoring & deep audit, and UniFormat BOQ.',
      countSynchro: '30 tools',
      descSynchro: 'Gateway-native UIA3/MFC automation with zero DLLs in Bentley folders. Includes Primavera P6 (.xer) & DCMA-14 audit, What-If CPM & Monte Carlo QSRA simulation, AI semantic 4D linker with Ambiguity Gate, pure-C# IFC4 4D links, Rain Calendar & IDS Gate, 3-week LPS, Line of Balance / Earned Schedule, 5D EVA & iTwin Cloud.',
      countSkills: 'Chat + Custom Skills',
      titleAiSkills: 'Built-in Multi-Provider AI Chat & Python/C# Skills',
      descAiSkills: '7 pre-seeded Dual-Tier Playbooks (Frontier + Local-LLM for Ollama/Qwen/Gemma), SHA-256 cached Roslyn C#/Python runner with 1-click Save-as-Skill MCP publishing, plus optional built-in AI Chat for OpenAI, Anthropic, Gemini, DeepSeek, Ollama & Custom APIs.',
      countGateway: '28 tools',
      titleGateway: 'Smart Gateway, Multi-CAD, Zero-Trust Security & Cloud',
      descGateway: 'Smart Auto-Port & ↻ Live Reload over stdio + Streamable HTTP, declarative cross-app workflow chains (dryRun), pure .NET 10 offline NWC/NWD & IFC inspection, BricsCAD/ZWCAD/Rhino/SolidWorks/Tekla & Unreal Engine 5, DPAPI Secret Mode, Prompt Injection Scanner, PathPolicy, HMAC-SHA256 audit, authenticated 3D Viewer, and ACC/Speckle/Power BI.',
      galleryKicker: 'Real v{{version}} Interface Captures',
      galleryTitle: 'See BIMTunnel Inside Your Desktop Hosts',
      galleryLead: 'Select any chapter to inspect its real desktop UI up close, or click the preview to expand full-screen across all 8 captures.',
      clickToZoom: 'Zoom',
      toolsKicker: 'Complete v{{version}} Catalog',
      toolsTitle: 'Search All 1,043 Registered MCP Tools Live',
      toolsLead: 'Search any engineering workflow (such as rebar, clash, boq, dcma, toposolid, or ifc) to explore the exact tools shipped inside BIMTunnel v{{version}}.',
      searchLabel: 'Search MCP tools',
      searchPlaceholder: 'Search tool name or capability... e.g. rebar, clash, boq, dcma',
      prodAll: 'All',
      loadMoreTools: 'Load more tools',
      toolsStatus: (shown, total) => `Showing ${shown} of ${total} matching tools`,
      toolsLoading: 'Loading tool catalog...',
      toolsEmpty: 'No matching tools found. Try searching for rebar, clash, boq, or dcma.',
      toolsOptIn: 'Opt-In',
      compatKicker: 'Broad Version Coverage & Zero-Friction Setup',
      compatTitle: 'Supported Releases & AI Clients',
      colHost: 'Host Application',
      colVersions: 'Supported Versions',
      colRuntime: 'Runtime & Integration',
      noteManage: '(Clash Detective tools require Manage)',
      noteSynchro: 'Gateway-native UIA3/MFC + External Data + iTwin Cloud — zero DLLs written inside Bentley install directory',
      mcpClientsTitle: '1-Click Auto-Configuration for 8 MCP Clients',
      builtinProvidersTitle: 'Built-in AI Chat Providers',
      dlEyebrow: 'Stable Release · Side-by-Side Zero-Downtime Setup',
      dlTitle: 'Download BIMTunnel MCP Suite',
      dlDesc: 'Standalone Windows x64 installer that auto-detects installed Autodesk, SYNCHRO, and AI client tools, supports SHA-256 verified updates, and offers clean byte-for-byte uninstall rollback.',
      factVersion: 'Version',
      factPlatform: 'Platform',
      factSize: 'File Size',
      factDate: 'Release Date',
      dlBtnPrimary: (file) => `Download ${file}`,
      dlCountLabel: 'Downloads',
      dlBtnReleases: 'All GitHub Releases',
      copySha: 'Copy SHA-256',
      copyVerifyCmd: 'Copy Verify Command',
      copiedSha: 'SHA-256 checksum copied to clipboard',
      copiedCmd: 'PowerShell verification command copied',
      dlSmartScreenTitle: 'First-Run Note (Windows SmartScreen)',
      dlSmartScreenDesc: 'Because this free release is not yet signed with a commercial certificate, Windows may show "Windows protected your PC". Click More info → Run anyway, and verify file integrity using the SHA-256 checksum above.',
      qsTitle: 'Get Started in 3 Steps',
      qsStep1Title: 'Run the Installer & Select Hosts',
      qsStep1Desc: 'Choose your engineering apps, AI clients, and preferred base port (default 9090), then click Install. Installs cleanly even while Revit or AutoCAD are running.',
      qsStep2Title: 'Launch Your BIM or CAD App',
      qsStep2Desc: 'The BIMTunnel ribbon tab appears with Start | Stop | Scripts | Chat | Settings | Help | Info, starting its local loopback server automatically on 127.0.0.1.',
      qsStep3Title: 'Start Chatting or Running MCP Workflows',
      qsStep3Desc: 'Open Built-in AI Chat immediately or restart your MCP client (Antigravity, Claude, Cursor, Codex, etc.) and work directly on your live model.',
      securitySummary: 'All host connections stay local on 127.0.0.1, API keys are encrypted locally via Windows DPAPI, and runtime code execution stays opt-in until you explicitly enable it.',
      openHelpGuide: 'Open Illustrated Guide & Video Walkthrough',
      aboutKicker: 'About the Creator & Project',
      aboutName: 'Ali Amer',
      aboutRole: 'Structural BIM Engineer · Creator of BIMTunnel MCP Suite',
      aboutBio: 'Built from real production BIM & CAD coordination challenges to unite Revit, Navisworks, AutoCAD, Civil 3D, ASD, and Bentley SYNCHRO 4D Pro under one local, secure MCP engineering bridge — with zero cloud lock-in.',
      aboutChip1: '100% Free & Local (127.0.0.1)',
      aboutChip2: 'Suggestions & Feature Ideas Welcome',
      aboutChip3: 'Direct Contact with the Creator',
      contactOpen: 'Connect',
      contactChat: 'Message',
      contactEmailTitle: 'Email',
      copyEmailBtn: 'Copy',
      copiedEmailBtn: 'Copied ✓',
      copiedEmailToast: 'Email address copied to clipboard',
      contactReleases: 'Releases',
      contactLiDesc: 'Follow BIMTunnel updates & BIM workflows',
      contactWaDesc: 'Quick message, questions & feedback',
      contactEmDesc: 'Ideas, bug reports & collaborations',
      contactGhDesc: 'Official installers, SHA-256 & changelog',
      developedBy: 'Developed by Ali Amer — Structural BIM Engineer',
      copyright: '© 2026 Ali Amer (BIMTunnel). All rights reserved.',
      footerLicense: 'License'
    }
  };

  const CMD_DEMOS = {
    nw2revit: {
      arPrompt: '«اقرأ تعارضات المواسير مع الكمرات من Navisworks وافتح فتحات دائرية في Revit وتأكد من تصفير التداخل»',
      enPrompt: '"Pull active pipe-vs-beam clashes from Navisworks, cut void openings in live Revit & verify zero overlap"',
      calls: [
        'navisworks_workflow_navis_triage_clash_root_cause(status="Active")',
        'bimtunnel_workflow_chain_execute(from="navisworks", to="revit", action="cut_void_openings")'
      ],
      ok: 'OK 418ms · 14 clashes resolved in live Revit · 0 remaining 3D overlaps · Undo checkpoint saved'
    },
    cad2revit: {
      arPrompt: '«اسحب المحاور والقواعد وجدول الحديد من AutoCAD المفتوح وأنشئها مباشرة داخل Revit»',
      enPrompt: '"Read structural grids, footings & coordinates from live AutoCAD and generate them directly in Revit"',
      calls: [
        'autocad_workflow_extract_entities(layers=["S-GRID","S-FOOTING"])',
        'revit_workflow_create_isolated_foundation(source="autocad_session_2025")'
      ],
      ok: 'OK 285ms · 12 grids + 24 footings transferred AutoCAD → Revit · 0 exploded DWGs'
    },
    multiver: {
      arPrompt: '«انقل بيانات الغرف والبارامترات من جلسة Revit 2022 المفتوحة إلى جلسة Revit 2026 وقارن الفروقات»',
      enPrompt: '"Transfer room schedules & parameters live from Revit 2022 session directly into Revit 2026 session"',
      calls: [
        'bimtunnel_list_sessions()  // revit-2022 (:9091) + revit-2026 (:9092)',
        'bimtunnel_run_parallel(read="revit-2022", syncTo="revit-2026")'
      ],
      ok: 'OK 196ms · 148 elements synced across Revit 2022 → 2026 · visual color diff applied'
    },
    autopilot: {
      arPrompt: '«شغّل تدقيق DCMA-14 لـ SYNCHRO 4D وفعّل UI Autopilot لمعالجة التحذيرات تلقائياً أثناء التشغيل»',
      enPrompt: '"Run SYNCHRO 4D DCMA-14 audit + 5D EVA dashboard with Guarded UI Autopilot & Keep-Awake"',
      calls: [
        'bimtunnel_ui_autopilot(mode="guarded", resolveSafeWarnings=true)',
        'synchro_audit_schedule_dcma14(xerPath="Baseline_Rev04.xer")'
      ],
      ok: 'OK 240ms · 0 modal stalls · DCMA-14 92% · 5D EVA dashboard ready · HMAC audit logged'
    }
  };

  const SCREENSHOTS = [
    {
      id: 'installer',
      src: './assets/screenshots/installer.png',
      windowTitle: 'BIMTunnel Setup · v{{version}}',
      titleAr: 'واجهة التثبيت بضغطة واحدة وإعداد 8 عملاء MCP تلقائياً',
      titleEn: '1-Click Setup & Auto-Config for 8 External MCP Clients',
      captionAr: 'تكتشف برامج Revit و AutoCAD و Navisworks و Civil 3D و ASD و SYNCHRO 4D تلقائياً وتهيّئ Antigravity و Codex و Claude و Cursor و Hermes و OpenCode و DeepSeek بضغطة زر.',
      captionEn: 'Auto-detects installed BIM/CAD/4D hosts and automatically configures Antigravity, Codex, Claude Desktop, Claude Code, Cursor, Hermes, OpenCode, and DeepSeek.'
    },
    {
      id: 'revit-general',
      src: './assets/screenshots/revit-general.png',
      windowTitle: 'BIMTunnel · Host Settings & MCP Gateway (v{{version}})',
      titleAr: 'إعدادات الخادم المحلي وبوابة MCP والعارض 3D',
      titleEn: 'Local MCP Gateway, Live 3D Viewer & Host Controls',
      captionAr: 'عدّل البورت حيّاً واضغط ↻ Reload بدون إغلاق Revit مع البحث التلقائي عن أول بورت متاح وإعادة الربط الذكي عند فتح أي مشروع جديد، زائد نسخ رابط MCP والعارض 3D ومنع السكون والتحديثات الموثّقة.',
      captionEn: 'Change ports live via ↻ Reload without restarting Revit with automatic next-free-port discovery & smart rebinding on every new project, plus MCP URL copy, 3D Web Viewer, Keep-Awake & verified updates.'
    },
    {
      id: 'tools-profiles',
      src: './assets/screenshots/revit-tools-expanded.png',
      windowTitle: 'BIMTunnel · Revit Tools & Profiles (636 / 636)',
      titleAr: 'إدارة 636 أداة لـ Revit و 8 بروفايلات تخصصية',
      titleEn: '636 Revit Tools & 8 Role-Based Profiles',
      captionAr: 'فلترة فورية للأدوات حسب التخصص (إنشائي، معماري، MEP، QA/Codes، أو Compact LLM) لتقليل استهلاك التوكنز عند استخدام Antigravity أو Claude أو Cursor.',
      captionEn: 'Switch additive discipline profiles (Structural, Architecture, MEP, QA & Codes, Compact LLM) and opt-in script permissions to keep external AI agents fast and focused.'
    },
    {
      id: 'activity-undo',
      src: './assets/screenshots/revit-activity.png',
      windowTitle: 'BIMTunnel · Activity & Undo Timeline',
      titleAr: 'سجل النشاط الحي مع التمييز والتراجع التراكمي',
      titleEn: 'Live Activity Log, 3D Highlight & Cumulative Undo',
      captionAr: 'تتبّع كل عملية نفّذها عميل الذكاء الاصطناعي بزمن التنفيذ مع زر Highlight لتحديد العناصر في الموديل وزر Undo للتراجع الآمن.',
      captionEn: 'Inspect every tool call executed by your AI client with timestamps, 3D element highlighting, read-only badges, and cumulative rollback.'
    },
    {
      id: 'scripts-runner',
      src: './assets/screenshots/scripts-runner.png',
      windowTitle: 'BIMTunnel · Scripts & Skills Runner',
      titleAr: 'مشغّل سكربتات Python (.py) و C# (.cs)',
      titleEn: 'Python (.py) & C# (.cs) Script Runner',
      captionAr: 'اختبر السكربتات الهندسية مباشرة داخل الموديل المفتوح، وبمجرد نجاح التشغيل يتحرر زر Save as Skill لتحويلها لأداة دائمة.',
      captionEn: 'Execute AI-generated Python or C# scripts inside your live Revit/CAD session and unlock Save as Skill once verified.'
    },
    {
      id: 'saved-skills',
      src: './assets/screenshots/scripts-saved-skills.png',
      windowTitle: 'BIMTunnel · Saved Skills Library (MCP Tools)',
      titleAr: 'مكتبة المهارات المحفوظة (تُكشف تلقائياً كأدوات MCP)',
      titleEn: 'Saved Skills Library (Auto-Exposed as MCP Tools)',
      captionAr: 'كل مهارة محفوظة (مثل استخراج حديد التسليح BBS أو ترقيم الغرف) تعمل بضغطة زر وتنكشف تلقائياً كأداة MCP لعملاء الذكاء الاصطناعي الخارجيين.',
      captionEn: 'Baked C# and Python skills run in 1 click and are automatically exposed as live MCP tools to Antigravity, Claude, Codex, and Cursor.'
    },
    {
      id: 'ai-chat',
      src: './assets/screenshots/ai-chat.png',
      windowTitle: 'BIMTunnel · Optional Built-in AI Assistant',
      titleAr: 'ميزة إضافية: مساعد ذكاء اصطناعي مدمج (عربي RTL وإنجليزي)',
      titleEn: 'Optional Bonus: Built-in AI Assistant (EN & Arabic RTL)',
      captionAr: 'خيار إضافي لمن يريد التحدث مع المشروع مباشرة من داخل Revit أو AutoCAD دون فتح عميل MCP خارجي، مع جداول منسّقة وتراجع فوري.',
      captionEn: 'Optional built-in chat for quick direct conversations inside your host app without an external MCP client, supporting structured tables and Arabic RTL.'
    },
    {
      id: 'ai-settings',
      src: './assets/screenshots/ai-settings-custom.png',
      windowTitle: 'BIMTunnel · Optional AI Keys & Cloud CDE Connectors',
      titleAr: 'ميزة إضافية: مفاتيح المزوّدين وموصلات السحابة وتشفير DPAPI',
      titleEn: 'Optional Bonus: AI Keys, Cloud CDE & DPAPI Encryption',
      captionAr: 'إعداد مفاتيح OpenAI و Anthropic و Gemini و DeepSeek و Ollama المحلي و Custom API مع Autodesk ACC و Speckle و Bentley iTwin بتشفير محلي.',
      captionEn: 'Configure optional built-in AI providers (OpenAI, Claude, Gemini, DeepSeek, Ollama, Custom) plus ACC, Speckle & iTwin encrypted via Windows DPAPI.'
    }
  ];

  const ARCHITECTURE_PILLARS = [
    {
      badge: '01',
      tabAr: 'البورت الذكي وتعدد الجلسات',
      tabEn: 'Smart Ports & Sessions',
      points: [
        {
          tAr: 'تعديل البورت حيّاً بدون إغلاق البرنامج',
          tEn: 'Live Port Change Without Restarting',
          dAr: 'غيّر Gateway Base Port أو Application Port من إعدادات BIMTunnel واضغط ↻ Reload لإعادة الربط لحظياً دون إغلاق Revit أو AutoCAD أو Navisworks.',
          dEn: 'Change Gateway Base Port or Application Port inside BIMTunnel Settings and click ↻ Reload to rebind immediately without closing Revit, AutoCAD, or Navisworks.'
        },
        {
          tAr: 'بحث تلقائي عن أول بورت متاح وإعادة ربط ذكي',
          tEn: 'Auto Next-Free-Port & Smart Rebind',
          dAr: 'ضبط البورت على 0 يتخطى المنافذ المشغولة تلقائياً (حتى 100 منفذ)، وعند إغلاق مشروع وفتح جديد يعيد تسجيل الجلسة بنبضات كل ثانيتين ويربط عميل الذكاء الاصطناعي تلقائياً.',
          dEn: 'Setting port to 0 automatically skips occupied ports (up to 100). Closing a project and opening a new one refreshes 2s registry heartbeats and rebinds your AI client automatically.'
        },
        {
          tAr: 'تثبيت Hot-Load داخل Revit المفتوح',
          tEn: 'Side-by-Side & Revit Hot-Load Setup',
          dAr: 'يعمل المثبّت بدون إغلاق البرامج المفتوحة، وفي التثبيت الأول ينشط داخل جلسة Revit المفتوحة فوراً، مع تحديثات تلقائية موثّقة بـ SHA-256.',
          dEn: 'Installs cleanly while Autodesk apps stay open; first-time Revit installs hot-load live, paired with built-in SHA-256 verified auto-updates.'
        },
        {
          tAr: 'بث مزدوج stdio + Streamable HTTP',
          tEn: 'Dual stdio & Streamable HTTP Transport',
          dAr: 'يدعم البروتوكولين معاً ليعمل مع Antigravity و Claude و Codex و Cursor و OpenCode و DeepSeek و Hermes وأي عميل MCP قياسي.',
          dEn: 'Supports both --stdio and Streamable HTTP endpoints simultaneously across Antigravity, Claude, Codex, Cursor, OpenCode, DeepSeek, and Hermes.'
        }
      ],
      spotTag: 'HOSTCONNECTION.CS · LIVE ROUTER',
      spotTitleAr: 'كيف تعمل إدارة البورت الذكية في الخلفية؟',
      spotTitleEn: 'How Smart Auto-Port & Live Reload Work',
      code: [
        '<span class="hl">[Revit 2022]</span> Project_A closed -> <span class="hl">Project_B opened</span>',
        '<span class="hl">HostRegistry</span> scanning 127.0.0.1:9091..9190',
        '<span class="ok">✓</span> Port 9091 busy (Revit 2026) -> skipped automatically',
        '<span class="ok">✓</span> Bound 127.0.0.1:9092 · Heartbeat 2s active',
        '<span class="ok">✓</span> Gateway auto-routed · 0 manual config edits'
      ]
    },
    {
      badge: '02',
      tabAr: 'ربط البرامج، IFC و Multi-CAD',
      tabEn: 'Cross-App, IFC & Multi-CAD',
      points: [
        {
          tAr: 'إعادة بناء ملفات IFC لعناصر Revit أصلية (20 أداة)',
          tEn: 'IFC-to-Native Revit Rebuild (20 Tools)',
          dAr: 'تحليل قابلية إعادة البناء وتحويل الحوائط والأرضيات والأسقف والفتحات والعناصر الإنشائية والفاميليز من IFC لعناصر Revit حقيقية ومقارنة الأصل بالنتيجة.',
          dEn: 'Analyze rebuildability and reconstruct IFC walls, floors, roofs, openings, structural members, and family instances into native Revit elements with original-vs-rebuilt diffing.'
        },
        {
          tAr: 'تدفق حي AutoCAD ⇄ Revit و Navisworks → Revit',
          tEn: 'Bi-Directional CAD/Navisworks ⇄ Revit',
          dAr: 'سحب المحاور والقواعد وجداول BCRCHK بدون تفجير DWG نحو Revit، وقراءة تعارضات Navisworks لفتح الفتحات في Revit وتصفير التداخل ثلاثي الأبعاد.',
          dEn: 'Transfer grids, footings & BCRCHK tables without exploding DWGs into Revit, and pull active Navisworks clashes to cut verified void openings in live Revit.'
        },
        {
          tAr: 'دعم Multi-CAD إضافي + ETABS + Unreal Engine 5',
          tEn: 'Multi-CAD Hosts, CSI ETABS & Unreal Engine 5',
          dAr: 'اكتشاف وأتمتة BricsCAD و ZWCAD و GstarCAD و McNeel Rhino و SolidWorks و Tekla Structures، وربط ETABS/SAFE/SAP2000 وتصدير مشاهد UE5 Datasmith.',
          dEn: 'Discover & automate BricsCAD, ZWCAD, GstarCAD, Rhino, SolidWorks & Tekla, bridge CSI ETABS/SAFE/SAP2000, and generate Unreal Engine 5 Datasmith scene manifests.'
        },
        {
          tAr: 'بناء وتشغيل جرافات Dynamo حيّاً (11 أداة)',
          tEn: 'Live Dynamo Graph Builder & Runner (11 Tools)',
          dAr: 'إضافة نودات و Code Blocks و Python Nodes وربطها وتشغيلها حيّاً داخل Revit (بصلاحية Opt-In صريحة من الإعدادات).',
          dEn: 'Inspect active graphs, add nodes, Code Blocks & Python nodes, wire connections, and execute live inside Revit (opt-in permission controlled).'
        }
      ],
      spotTag: 'MULTI-HOST · IFC · WORKFLOW CHAIN',
      spotTitleAr: 'سلسلة عمل واحدة تعبر 3 برامج معاً',
      spotTitleEn: 'One Declarative Pipeline Across 3 Apps',
      code: [
        '<span class="hl">bimtunnel_workflow_chain_execute</span>(dryRun=false)',
        '  1. <span class="hl">ifc_analyze_rebuildability</span>("Tower_STR.ifc")',
        '  2. <span class="hl">ifc_rebuild_structural_members</span>(target="revit-2026")',
        '  3. <span class="hl">revit_workflow_fem_export_analytical_model</span>("ETABS")',
        '<span class="ok">✓</span> 412 native members rebuilt · ETABS .e2k ready'
      ]
    },
    {
      badge: '03',
      tabAr: 'منع التجمّد والأوتوبايلوت',
      tabEn: 'Anti-Freeze & Autopilot',
      points: [
        {
          tAr: 'أوتوبايلوت أخطاء Revit الآمن (RevitFailureAutopilot)',
          tEn: 'Job-Scoped RevitFailureAutopilot',
          dAr: 'يعمل فقط أثناء مهمة الذكاء الاصطناعي ولا يتدخل في عملك اليدوي؛ يحل تحذيرات Unjoin و Remove Constraints ويرفض تلقائياً Delete Elements أو Overwrite Central.',
          dEn: 'Active strictly during AI jobs (never alters manual modeling); resolves safe join/constraint errors while hard-refusing destructive Delete Elements or Overwrite Central.'
        },
        {
          tAr: 'حارس متغيرات AutoCAD التلقائي (CadSysVarGuard)',
          tEn: 'AutoCAD CadSysVarGuard Protection',
          dAr: 'يضبط FILEDIA و CMDDIA و ATTDIA و EXPERT و PEDITACCEPT تلقائياً لمنع نوافذ الحوار المجمّدة أثناء الأوامر ثم يعيد قيم المستخدم الأصلية بالضبط.',
          dEn: 'Temporarily suppresses blocking CAD dialogs (FILEDIA, CMDDIA, ATTDIA, EXPERT, PEDITACCEPT) during AI runs and restores exact user values automatically.'
        },
        {
          tAr: 'محرك UIA3 دافئ فائق السرعة (~40ms)',
          tEn: '40ms Warm UIA3 Modal Watchdog Daemon',
          dAr: 'خادم BoardDialogs دافئ يكتشف ويعالج النوافذ المنبثقة ولوحات SYNCHRO في ~40ms بدل ~1,800ms مع سجل تدقيق كامل لكل إجراء.',
          dEn: 'Persistent warm BoardDialogs daemon detects & handles blocking modals and SYNCHRO panes in ~40ms (vs ~1,800ms cold start) with full audit logging.'
        },
        {
          tAr: 'منع سكون Windows للمهام الطويلة بدون إشراف',
          tEn: 'Unattended Windows Keep-Awake Mode',
          dAr: 'يمنع سكون الجهاز أو قفل الشاشة أثناء مهام حصر الكميات أو فحص التعارضات أو التشغيل الليلي الطويل.',
          dEn: 'Prevents Windows sleep and display lock automatically while long clash-triage, QTO, or overnight AI automation runs execute.'
        }
      ],
      spotTag: 'BOARDDIALOGS · ANTI-FREEZE STACK',
      spotTitleAr: 'لماذا لا يتجمد BIMTunnel مثل الأدوات العادية؟',
      spotTitleEn: 'Why BIMTunnel Never Freezes Mid-Task',
      code: [
        '<span class="hl">[Revit Warning]</span> "Can\'t keep elements joined"',
        '<span class="ok">✓</span> RevitFailureAutopilot -> Unjoin Elements (Safe)',
        '<span class="hl">[AutoCAD]</span> CadSysVarGuard -> FILEDIA=0..restored=1',
        '<span class="ok">✓</span> Warm UIA3 Daemon round-trip: <span class="hl">38ms</span>',
        '<span class="ok">✓</span> 0 destructive actions · 0 frozen sessions'
      ]
    },
    {
      badge: '04',
      tabAr: 'السرعة، المتوازي والنماذج المحلية',
      tabEn: 'Speed, Batch & Local LLMs',
      points: [
        {
          tAr: 'التنفيذ المجمّع والمتوازي وسلاسل العمل (dryRun)',
          tEn: 'Batch, Parallel & Declarative Workflow Chains',
          dAr: 'شغّل عشرات الأدوات في استدعاء واحد (batch) أو بالتوازي عبر أكثر من جلسة (parallel)، مع سلاسل عمل {{step.field}} تبدأ بوضع معاينة آمن dryRun=true.',
          dEn: 'Execute dozens of actions in one batch or in parallel across multiple sessions, plus {{step.field}} multi-app chains defaulting safely to dryRun=true.'
        },
        {
          tAr: 'وضع Facade وإخفاء البرامج المغلقة',
          tEn: 'Facade Mode & Smart Schema Pruning',
          dAr: 'تقليص الـ Schema عبر وضع Facade و 8 بروفايلات تخصصية، مع إخفاء تلقائي للأدوات المكررة وأدوات البرامج غير المفتوحة حالياً لتسريع النماذج.',
          dEn: 'Keep startup schemas compact with Facade Mode, 8 discipline profiles, automatic duplicate demotion, and hiding schemas of closed desktop apps.'
        },
        {
          tAr: '7 حزم مهارات مزدوجة الطبقة لـ Ollama / Qwen / Gemma',
          tEn: '7 Pre-Seeded Frontier + Local-LLM Playbooks',
          dAr: 'كل حزمة مهارات تأتي بنسخة كاملة للنماذج الكبرى (SKILL.md) ونسخة خطية مضغوطة مخصّصة للنماذج المحلية الصغيرة (SKILL_LocalLLM.md).',
          dEn: '7 built-in workflow packs ship in two tiers: complete Frontier playbooks (SKILL.md) and compact decision trees tailored for Ollama, Qwen, and Gemma.'
        },
        {
          tAr: 'مخبّأ Roslyn بـ SHA-256 وتحويل السكربت لمهارة MCP',
          tEn: 'SHA-256 Cached Roslyn + Save-as-Skill',
          dAr: 'ترجمة سريعة ومخبأة لسكربتات C# في سياق قابل للتفريغ، وتحويل أي سكربت ناجح بضغطة زر إلى أداة MCP دائمة وزر في الواجهة.',
          dEn: 'Collectible SHA-256 disk-cached C# Roslyn compilation, plus 1-click Save-as-Skill publishing permanent buttons and dynamic MCP tools.'
        }
      ],
      spotTag: 'TUNNELROUTER.CS · TOKEN ENGINE',
      spotTitleAr: 'أداء حقيقي حتى على النماذج المحلية المجانية',
      spotTitleEn: 'Built to Fly on Frontier & Local Models Alike',
      code: [
        '<span class="hl">SchemaMode:</span> facade (<span class="ok">12 meta-tools</span> · on-demand search)',
        '<span class="hl">Closed Hosts:</span> 300+ unused schemas auto-hidden',
        '<span class="hl">Large Export:</span> >64 KB auto-paged via read_export_chunk',
        '<span class="ok">✓</span> Works smoothly on Antigravity, Claude &amp; local Ollama'
      ]
    },
    {
      badge: '05',
      tabAr: 'الأمان المؤسسي والفحص أوفلاين',
      tabEn: 'Security, Offline & 4D QA',
      points: [
        {
          tAr: 'وضع السرية (Secret Mode) وحماية المسارات PathPolicy',
          tEn: 'DPAPI Secret Mode & Centralized PathPolicy',
          dAr: 'إخفاء أسماء العملاء والمشاريع والإيميلات بأسماء مستعارة مشفرة بـ DPAPI قبل خروجها للسحابة، ومنع الوصول لمجلدات النظام و .ssh و Symlinks مع وضع Strict Allow-List.',
          dEn: 'Pseudonymize confidential project/client names & paths before cloud LLM egress via DPAPI, plus PathPolicy blocking Windows/.ssh/symlinks and optional Strict Allow-List.'
        },
        {
          tAr: 'فاحص حقن الأوامر (Prompt Injection) وتدقيق HMAC',
          tEn: 'Prompt Injection Scanner & HMAC-SHA256 Audit',
          dAr: 'يفحص نصوص CAD وبارامترات Revit وملاحظات Navisworks ضد اختطاف الأوامر وأحرف Unicode الخفية، مع سجل تدقيق مشفّر لا يقبل التلاعب.',
          dEn: 'Deterministic scanner detects instruction overrides, tool hijacks & invisible BiDi smuggling in CAD/Revit/Navisworks text, paired with tamper-evident HMAC-SHA256 logs.'
        },
        {
          tAr: 'فحص DWG/DXF و NWC/NWD و IFC بدون فتح البرامج',
          tEn: 'Pure-C# Offline DWG/DXF, NWC/NWD & IFC',
          dAr: 'تحليل ومراجعة مجلدات DWG وملفات Navisworks و IFC بالكامل بدون فتح البرامج الثقيلة، مع عارض 3D محلي محمي برمز مصادقة و CSP.',
          dEn: 'Audit DWG/DXF folders, binary NWC/NWD/NWF models, and IFC2X3–IFC4X3 files offline without launching apps, plus an authenticated loopback 3D Web Viewer.'
        },
        {
          tAr: 'جودة اللوحات + محاكاة Monte Carlo QSRA لـ SYNCHRO',
          tEn: 'Drawing Truth QA & SYNCHRO Monte Carlo QSRA',
          dAr: 'كشف الأبعاد المزيفة وغيوم المراجعة في AutoCAD، وفك تداخل التاجات في Revit، ومحاكاة What-If CPM و Monte Carlo QSRA وفحص Rain Calendar في SYNCHRO 4D.',
          dEn: 'AutoCAD fake-dimension & RevCloud QA, Revit automatic tag stagger, Civil 3D swept-path/earthwork, and SYNCHRO 4D What-If CPM, Monte Carlo QSRA & IFC4 4D links.'
        }
      ],
      spotTag: 'ZERO-TRUST · OFFLINE ENGINES',
      spotTitleAr: 'بيانات مشروعك لا تخرج مكشوفة أبداً',
      spotTitleEn: 'Your Project Data Never Leaves Exposed',
      code: [
        '<span class="hl">Secret Mode:</span> "King_Tower_Riyadh" -> <span class="ok">[PROJ_01]</span> (DPAPI)',
        '<span class="hl">Prompt Scan:</span> 0 injection · 0 hidden BiDi chars',
        '<span class="hl">Offline NWC:</span> 14,820 objects parsed (Navisworks closed)',
        '<span class="ok">✓</span> HMAC-SHA256 audit chain verified intact'
      ]
    }
  ];

  const state = {
    lang: document.documentElement.lang === 'ar' ? 'ar' : 'en',
    cmdKey: 'nw2revit',
    pillarIndex: 0,
    stageIndex: 0,
    chapterIndex: 0,
    lightboxIndex: 0,
    tools: null,
    toolsLoading: false,
    toolProduct: 'all',
    toolQuery: '',
    toolLimit: 12,
    release: {
      version: '1.0.0',
      publishedDate: '2026-12-17',
      fileName: 'BIMTunnel-Setup-1.0.0-win-x64.exe',
      downloadUrl: 'https://github.com/BIMTunnel/bimtunnel.github.io/releases/download/v1.0.0/BIMTunnel-Setup-1.0.0-win-x64.exe',
      releasesPageUrl: 'https://github.com/BIMTunnel/bimtunnel.github.io/releases',
      sizeBytes: 127911983,
      sha256: '8ab69152836196b038dfed79587cada5bd53391faeba702e469429b17b05eba6',
      totalDownloads: 0,
      minDisplayDownloads: 50
    }
  };

  function formatReleaseText(str) {
    if (typeof str !== 'string') return '';
    const ver = String(state.release.version || '1.0.0').replace(/^v/i, '');
    const file = state.release.fileName || `BIMTunnel-Setup-${ver}-win-x64.exe`;
    return str.replace(/\{\{version\}\}/g, ver).replace(/\{\{fileName\}\}/g, file);
  }

  function t(key, ...args) {
    const dict = TRANSLATIONS[state.lang] || TRANSLATIONS.en;
    const val = dict[key];
    const resolved = typeof val === 'function' ? val(...args) : (val ?? '');
    return typeof resolved === 'string' ? formatReleaseText(resolved) : resolved;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatBytes(bytes) {
    if (!bytes || isNaN(bytes)) return '122.0 MB';
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  function showToast(message) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = message;
    el.hidden = false;
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      el.hidden = true;
    }, 2600);
  }

  function applyLanguage(lang, updateUrl) {
    state.lang = lang === 'ar' ? 'ar' : 'en';
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
    document.title = t('pageTitle');

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', t('pageDesc'));

    try {
      localStorage.setItem('bimtunnel_lang', state.lang);
    } catch (e) {}

    if (updateUrl && window.history && window.history.replaceState) {
      const url = new URL(window.location.href);
      url.searchParams.set('lang', state.lang);
      window.history.replaceState({}, '', url.toString());
    }

    document.querySelectorAll('[data-lang-select]').forEach((btn) => {
      const active = btn.getAttribute('data-lang-select') === state.lang;
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      btn.classList.toggle('is-active', active);
    });

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (!key) return;
      if (key === 'dlBtnPrimary') {
        el.textContent = t('dlBtnPrimary', state.release.fileName);
        return;
      }
      const value = t(key);
      if (typeof value === 'string' && value.length > 0) {
        el.textContent = value;
      }
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      const value = t(key);
      if (value) el.setAttribute('aria-label', value);
    });

    const searchInput = document.getElementById('tool-search-input');
    if (searchInput) searchInput.placeholder = t('searchPlaceholder');

    renderCommandSimulator();
    renderArchitecturePillars();
    setStage(state.stageIndex);
    renderInterfaceShowcase();
    renderTools();
    if (!document.getElementById('lightbox').hidden) {
      updateLightboxContent();
    }
  }

  /* ---- Bilingual Interactive MCP Command Simulator ---- */
  function renderCommandSimulator() {
    const body = document.getElementById('cmd-terminal-body');
    if (!body) return;
    const demo = CMD_DEMOS[state.cmdKey] || CMD_DEMOS.nw2revit;
    const promptText = state.lang === 'ar' ? demo.arPrompt : demo.enPrompt;
    body.innerHTML = `
      <div class="cmd-line-prompt">${escapeHtml(promptText)}</div>
      ${demo.calls.map((c) => `<div class="cmd-line-code"><span class="cmd-badge-call">CALL</span>${escapeHtml(c)}</div>`).join('')}
      <div class="cmd-line-code"><span class="cmd-badge-ok">✓</span>${escapeHtml(demo.ok)}</div>
    `;
    document.querySelectorAll('.cmd-tab').forEach((tab) => {
      const active = tab.getAttribute('data-cmd') === state.cmdKey;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
    });
  }

  /* ---- Interactive 5-Pillar Architecture Deep-Dive ---- */
  function renderArchitecturePillars() {
    const tabsEl = document.getElementById('pillar-tabs');
    const stageEl = document.getElementById('pillar-stage');
    if (!tabsEl || !stageEl) return;
    const isAr = state.lang === 'ar';

    tabsEl.innerHTML = ARCHITECTURE_PILLARS.map((p, idx) => {
      const active = idx === state.pillarIndex;
      return `
        <button type="button" class="pillar-tab ${active ? 'is-active' : ''}" role="tab" aria-selected="${active ? 'true' : 'false'}" data-pillar-idx="${idx}">
          <span class="pillar-tab-badge">${p.badge}</span>
          <span>${escapeHtml(isAr ? p.tabAr : p.tabEn)}</span>
        </button>
      `;
    }).join('');

    const cur = ARCHITECTURE_PILLARS[state.pillarIndex] || ARCHITECTURE_PILLARS[0];
    stageEl.innerHTML = `
      <div class="pillar-points">
        ${cur.points.map((pt) => `
          <div class="pillar-point">
            <strong>${escapeHtml(isAr ? pt.tAr : pt.tEn)}</strong>
            <p>${escapeHtml(isAr ? pt.dAr : pt.dEn)}</p>
          </div>
        `).join('')}
      </div>
      <aside class="pillar-spotlight">
        <div>
          <span class="pillar-spot-tag">${escapeHtml(cur.spotTag)}</span>
          <h4>${escapeHtml(isAr ? cur.spotTitleAr : cur.spotTitleEn)}</h4>
        </div>
        <div class="pillar-code">${cur.code.join('<br>')}</div>
      </aside>
    `;
  }

  /* ---- Hero Interactive Stage ---- */
  function setStage(index) {
    state.stageIndex = index;
    const item = SCREENSHOTS[index] || SCREENSHOTS[0];
    const img = document.getElementById('hero-stage-img');
    const title = document.getElementById('hero-stage-title');
    if (img) {
      img.src = item.src;
      img.alt = state.lang === 'ar' ? item.titleAr : item.titleEn;
    }
    if (title) title.textContent = formatReleaseText(item.windowTitle);

    document.querySelectorAll('.stage-tab').forEach((tab) => {
      const active = Number(tab.getAttribute('data-stage-index')) === index;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
    });
  }

  /* ---- Chapter Split + 8-Capture Filmstrip ---- */
  function renderInterfaceShowcase() {
    const list = document.getElementById('chapter-list');
    const filmstrip = document.getElementById('filmstrip-bar');
    if (!list || !filmstrip) return;

    const chapters = SCREENSHOTS;
    const activeShot = SCREENSHOTS[state.chapterIndex] || SCREENSHOTS[0];
    const isAr = state.lang === 'ar';

    list.innerHTML = chapters
      .map((c, idx) => {
        const active = idx === state.chapterIndex;
        return `
          <button type="button" class="chapter-btn ${active ? 'is-active' : ''}" role="tab" aria-selected="${active ? 'true' : 'false'}" data-chapter-idx="${idx}">
            <div class="chapter-btn-top">
              <strong>${escapeHtml(isAr ? c.titleAr : c.titleEn)}</strong>
              <span class="chapter-num">0${idx + 1}</span>
            </div>
            <span class="chapter-summary">${escapeHtml(isAr ? c.captionAr : c.captionEn)}</span>
          </button>
        `;
      })
      .join('');

    filmstrip.innerHTML = SCREENSHOTS.map((s, idx) => {
      const active = idx === state.chapterIndex;
      const alt = isAr ? s.titleAr : s.titleEn;
      return `
        <button type="button" class="film-thumb ${active ? 'is-active' : ''}" data-film-idx="${idx}" aria-label="${escapeHtml(alt)}" title="${escapeHtml(alt)}">
          <img src="${s.src}" alt="" loading="lazy" width="160" height="120">
        </button>
      `;
    }).join('');

    const previewImg = document.getElementById('chapter-preview-img');
    if (previewImg) {
      previewImg.src = activeShot.src;
      previewImg.alt = isAr ? activeShot.titleAr : activeShot.titleEn;
    }
    const counter = document.getElementById('chapter-counter');
    if (counter) counter.textContent = `0${state.chapterIndex + 1} / 0${SCREENSHOTS.length}`;
    const winName = document.getElementById('chapter-window-name');
    if (winName) winName.textContent = formatReleaseText(activeShot.windowTitle);
    const pTitle = document.getElementById('chapter-preview-title');
    if (pTitle) pTitle.textContent = isAr ? activeShot.titleAr : activeShot.titleEn;
    const pDesc = document.getElementById('chapter-preview-desc');
    if (pDesc) pDesc.textContent = isAr ? activeShot.captionAr : activeShot.captionEn;
  }

  /* ---- Lightbox Modal ---- */
  let lastFocusedEl = null;

  function openLightbox(index) {
    state.lightboxIndex = (index + SCREENSHOTS.length) % SCREENSHOTS.length;
    lastFocusedEl = document.activeElement;
    updateLightboxContent();
    const modal = document.getElementById('lightbox');
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    document.getElementById('lightbox-close').focus();
  }

  function closeLightbox() {
    const modal = document.getElementById('lightbox');
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  function updateLightboxContent() {
    const s = SCREENSHOTS[state.lightboxIndex];
    if (!s) return;
    const title = state.lang === 'ar' ? s.titleAr : s.titleEn;
    const caption = state.lang === 'ar' ? s.captionAr : s.captionEn;
    document.getElementById('lightbox-title').textContent = title;
    document.getElementById('lightbox-caption').textContent = caption;
    const img = document.getElementById('lightbox-img');
    img.src = s.src;
    img.alt = title;
  }

  /* ---- Interactive 1,043 Tools Explorer ---- */
  async function loadToolsIndex() {
    if (state.tools || state.toolsLoading) return;
    state.toolsLoading = true;
    const status = document.getElementById('tools-result-status');
    if (status) status.textContent = t('toolsLoading');

    try {
      const res = await fetch('./data/tools-index.json', { cache: 'force-cache' });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      state.tools = await res.json();
    } catch (e) {
      state.tools = [];
    } finally {
      state.toolsLoading = false;
      renderTools();
    }
  }

  function renderTools() {
    const grid = document.getElementById('tools-grid');
    const status = document.getElementById('tools-result-status');
    const loadMoreBtn = document.getElementById('tools-load-more');
    if (!grid || !status || !loadMoreBtn) return;

    if (!state.tools) {
      status.textContent = t('toolsLoading');
      return;
    }

    const q = state.toolQuery.trim().toLowerCase();
    const matches = state.tools.filter((item) => {
      if (state.toolProduct !== 'all' && item.p !== state.toolProduct) return false;
      if (!q) return true;
      return item.n.toLowerCase().includes(q) || (item.d && item.d.toLowerCase().includes(q));
    });

    const visible = matches.slice(0, state.toolLimit);
    status.textContent = t('toolsStatus', visible.length, matches.length);

    if (matches.length === 0) {
      grid.innerHTML = `<div class="tools-empty">${escapeHtml(t('toolsEmpty'))}</div>`;
      loadMoreBtn.hidden = true;
      return;
    }

    grid.innerHTML = visible
      .map((item) => {
        const optBadge = item.e ? '' : `<span class="tool-optin-badge">${escapeHtml(t('toolsOptIn'))}</span>`;
        return `
          <div class="tool-item">
            <div class="tool-item-head">
              <span class="tool-prod-badge">${escapeHtml(item.p)}</span>
              ${optBadge}
            </div>
            <div class="tool-name">${escapeHtml(item.n)}</div>
            <p class="tool-desc">${escapeHtml(item.d || '')}</p>
          </div>
        `;
      })
      .join('');

    loadMoreBtn.hidden = visible.length >= matches.length;
  }

  /* ---- Release Metadata Sync ---- */
  function applyReleaseUI() {
    const r = state.release;
    const versionTag = r.version.startsWith('v') ? r.version : `v${r.version}`;
    const sizeText = formatBytes(r.sizeBytes);

    const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    const setHref = (id, v) => { const el = document.getElementById(id); if (el) el.href = v; };
    const setDl = (id, url, file) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.href = url;
      el.setAttribute('download', file);
    };

    setTxt('header-version-pill', versionTag);
    setTxt('hero-size-pill', `${versionTag} · ${sizeText}`);
    setTxt('dl-version', versionTag);
    setTxt('dl-size', sizeText);
    setTxt('dl-date', r.publishedDate);
    setTxt('dl-sha256', r.sha256);
    setDl('header-download-link', r.downloadUrl, r.fileName);
    setDl('hero-download-btn', r.downloadUrl, r.fileName);
    setDl('primary-download-link', r.downloadUrl, r.fileName);
    setTxt('primary-download-label', t('dlBtnPrimary', r.fileName));
    setHref('footer-github-link', r.releasesPageUrl);

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', t('pageDesc'));
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (!key || key === 'dlBtnPrimary') return;
      const value = t(key);
      if (typeof value === 'string' && value.length > 0) el.textContent = value;
    });
    setStage(state.stageIndex);
    renderInterfaceShowcase();

    const countPill = document.getElementById('dl-count-pill');
    const countNum = document.getElementById('dl-count-num');
    if (countPill && countNum) {
      const total = Number(r.totalDownloads || 0);
      const minDisplay = Number(r.minDisplayDownloads ?? 50);
      if (total >= minDisplay && total > 0) {
        countNum.textContent = new Intl.NumberFormat('en-US').format(total);
        countPill.hidden = false;
      } else {
        countPill.hidden = true;
      }
    }
  }

  async function syncReleaseMetadata() {
    try {
      const [cfgRes, latestRes, statsRes] = await Promise.all([
        fetch('./site-config.json').catch(() => null),
        fetch('./latest.json').catch(() => null),
        fetch('./stats.json').catch(() => null)
      ]);

      let cfg = null;
      if (cfgRes && cfgRes.ok) {
        cfg = await cfgRes.json();
        if (cfg.fallbackRelease) Object.assign(state.release, cfg.fallbackRelease);
        if (typeof cfg.minDisplayDownloads === 'number' && cfg.minDisplayDownloads >= 0) {
          state.release.minDisplayDownloads = cfg.minDisplayDownloads;
        }
      }

      if (latestRes && latestRes.ok) {
        const latest = await latestRes.json();
        if (latest.version) state.release.version = latest.version;
        if (latest.downloadUrl) {
          state.release.downloadUrl = latest.downloadUrl;
          const parts = latest.downloadUrl.split('/');
          if (parts.length) state.release.fileName = parts[parts.length - 1];
        }
        if (latest.sha256) state.release.sha256 = latest.sha256;
        if (latest.sizeBytes) state.release.sizeBytes = latest.sizeBytes;
        if (latest.publishedUtc) state.release.publishedDate = String(latest.publishedUtc).slice(0, 10);
      }

      if (statsRes && statsRes.ok) {
        const stats = await statsRes.json();
        if (stats && Number(stats.totalDownloads) > 0) {
          state.release.totalDownloads = Number(stats.totalDownloads);
        }
      }

      applyReleaseUI();

      const isHostedOnline = /^https?:/i.test(window.location.protocol) && !/^(localhost|127\.0\.0\.1)$/i.test(window.location.hostname);
      if (!isHostedOnline) {
        const previewDl = Number(new URLSearchParams(window.location.search).get('previewDownloads'));
        if (previewDl > 0) {
          state.release.totalDownloads = previewDl;
          applyReleaseUI();
        }
      }
      if (cfg && cfg.autoFetchLatestRelease && isHostedOnline && cfg.githubOwner && cfg.githubRepo) {
        const ghRes = await fetch(`https://api.github.com/repos/${cfg.githubOwner}/${cfg.githubRepo}/releases?per_page=100`, {
          headers: { Accept: 'application/vnd.github+json' }
        });
        if (ghRes.ok) {
          const releases = await ghRes.json();
          if (Array.isArray(releases) && releases.length > 0) {
            let liveTotal = 0;
            for (const item of releases) {
              for (const asset of (item.assets || [])) {
                if (/\.exe$/i.test(asset.name || '')) {
                  liveTotal += Number(asset.download_count || 0);
                }
              }
            }
            if (liveTotal > 0) {
              state.release.totalDownloads = Math.max(Number(state.release.totalDownloads || 0), liveTotal);
            }

            const rel = releases.find((r) => !r.draft && !r.prerelease) || releases[0];
            const exeAsset = (rel?.assets || []).find((a) => /\.exe$/i.test(a.name));
            if (exeAsset) {
              state.release.version = (rel.tag_name || state.release.version).replace(/^v/i, '');
              state.release.fileName = exeAsset.name;
              state.release.downloadUrl = exeAsset.browser_download_url;
              state.release.sizeBytes = exeAsset.size || state.release.sizeBytes;
              state.release.releasesPageUrl = rel.html_url || state.release.releasesPageUrl;
              if (rel.published_at) state.release.publishedDate = rel.published_at.slice(0, 10);
            }
            applyReleaseUI();
          }
        }
      }
    } catch (e) {
      applyReleaseUI();
    }
  }

  /* ---- Wire Events ---- */
  function init() {
    document.querySelectorAll('[data-lang-select]').forEach((btn) => {
      btn.addEventListener('click', () => applyLanguage(btn.getAttribute('data-lang-select'), true));
    });

    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobileDrawer = document.getElementById('mobile-drawer');
    if (mobileBtn && mobileDrawer) {
      mobileBtn.addEventListener('click', () => {
        const isOpen = !mobileDrawer.hidden;
        mobileDrawer.hidden = isOpen;
        mobileBtn.setAttribute('aria-expanded', String(!isOpen));
      });
      mobileDrawer.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
          mobileDrawer.hidden = true;
          mobileBtn.setAttribute('aria-expanded', 'false');
        });
      });
    }

    // MCP Command Simulator Tabs
    document.querySelectorAll('.cmd-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        state.cmdKey = tab.getAttribute('data-cmd') || 'revit';
        renderCommandSimulator();
      });
    });

    // Hero Stage Tabs & Zoom
    document.querySelectorAll('.stage-tab').forEach((tab) => {
      tab.addEventListener('click', () => setStage(Number(tab.getAttribute('data-stage-index'))));
    });
    document.getElementById('pillar-tabs')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-pillar-idx]');
      if (!btn) return;
      state.pillarIndex = Number(btn.getAttribute('data-pillar-idx'));
      renderArchitecturePillars();
    });
    const openHeroZoom = () => openLightbox(state.stageIndex);
    document.getElementById('hero-zoom-btn')?.addEventListener('click', openHeroZoom);
    document.getElementById('hero-image-trigger')?.addEventListener('click', openHeroZoom);

    // Chapter Split & Filmstrip
    document.getElementById('chapter-list')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-chapter-idx]');
      if (!btn) return;
      state.chapterIndex = Number(btn.getAttribute('data-chapter-idx'));
      renderInterfaceShowcase();
      // On narrow stacked layouts, ensure the preview image is in view if scrolled past
      const preview = document.querySelector('.chapter-preview-card');
      if (preview && window.innerWidth <= 860) {
        const rect = preview.getBoundingClientRect();
        if (rect.top < 72 || rect.bottom > window.innerHeight) {
          preview.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      }
    });
    document.getElementById('filmstrip-bar')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-film-idx]');
      if (!btn) return;
      state.chapterIndex = Number(btn.getAttribute('data-film-idx'));
      renderInterfaceShowcase();
    });
    const openChapterZoom = () => openLightbox(state.chapterIndex);
    document.getElementById('chapter-zoom-btn')?.addEventListener('click', openChapterZoom);
    document.getElementById('chapter-expand-btn')?.addEventListener('click', openChapterZoom);

    // Lightbox Controls
    document.getElementById('lightbox-close')?.addEventListener('click', closeLightbox);
    document.getElementById('lightbox-backdrop')?.addEventListener('click', closeLightbox);
    document.getElementById('lightbox-prev')?.addEventListener('click', () => {
      state.lightboxIndex = (state.lightboxIndex - 1 + SCREENSHOTS.length) % SCREENSHOTS.length;
      updateLightboxContent();
    });
    document.getElementById('lightbox-next')?.addEventListener('click', () => {
      state.lightboxIndex = (state.lightboxIndex + 1) % SCREENSHOTS.length;
      updateLightboxContent();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileDrawer && !mobileDrawer.hidden) {
        mobileDrawer.hidden = true;
        mobileBtn?.setAttribute('aria-expanded', 'false');
        mobileBtn?.focus();
        return;
      }
      const modal = document.getElementById('lightbox');
      if (!modal || modal.hidden) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') {
        state.lightboxIndex = (state.lightboxIndex - 1 + SCREENSHOTS.length) % SCREENSHOTS.length;
        updateLightboxContent();
      }
      if (e.key === 'ArrowRight') {
        state.lightboxIndex = (state.lightboxIndex + 1) % SCREENSHOTS.length;
        updateLightboxContent();
      }
    });

    // Tools Explorer Controls
    const searchInput = document.getElementById('tool-search-input');
    searchInput?.addEventListener('input', () => {
      state.toolQuery = searchInput.value;
      state.toolLimit = 12;
      renderTools();
    });

    document.querySelectorAll('[data-quick-term]').forEach((chip) => {
      chip.addEventListener('click', () => {
        const term = chip.getAttribute('data-quick-term') || '';
        if (searchInput) searchInput.value = term;
        state.toolQuery = term;
        state.toolLimit = 12;
        renderTools();
      });
    });

    document.querySelectorAll('[data-tool-product]').forEach((tab) => {
      tab.addEventListener('click', () => {
        state.toolProduct = tab.getAttribute('data-tool-product') || 'all';
        state.toolLimit = 12;
        document.querySelectorAll('[data-tool-product]').forEach((tEl) => {
          const active = tEl === tab;
          tEl.classList.toggle('is-active', active);
          tEl.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        renderTools();
      });
    });

    document.getElementById('tools-load-more')?.addEventListener('click', () => {
      state.toolLimit += 24;
      renderTools();
    });

    // Copy SHA-256 & PowerShell Verify Command
    document.getElementById('copy-sha-btn')?.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(state.release.sha256);
        showToast(t('copiedSha'));
      } catch (e) {}
    });

    document.getElementById('copy-ps-btn')?.addEventListener('click', async () => {
      const cmd = `(Get-FileHash .\\${state.release.fileName} -Algorithm SHA256).Hash.ToLower() -eq '${state.release.sha256}'`;
      try {
        await navigator.clipboard.writeText(cmd);
        showToast(t('copiedCmd'));
      } catch (e) {}
    });

    const copyEmailBtn = document.getElementById('copy-email-btn');
    copyEmailBtn?.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText('alyamer24@gmail.com');
      } catch (e) {}
      const label = copyEmailBtn.querySelector('span');
      copyEmailBtn.classList.add('is-copied');
      if (label) label.textContent = t('copiedEmailBtn');
      showToast(t('copiedEmailToast'));
      clearTimeout(copyEmailBtn._timer);
      copyEmailBtn._timer = setTimeout(() => {
        copyEmailBtn.classList.remove('is-copied');
        if (label) label.textContent = t('copyEmailBtn');
      }, 2200);
    });

    applyLanguage(state.lang, false);
    setStage(0);
    syncReleaseMetadata();

    // Header elevation on scroll + active section pill highlight (scroll-spy)
    const siteHeader = document.getElementById('site-header');
    const navLinks = Array.from(document.querySelectorAll('.primary-nav a[href^="#"]'));
    const navTargets = navLinks
      .map((link) => ({ link, el: document.querySelector(link.getAttribute('href')) }))
      .filter((item) => item.el);

    const setActiveNav = (activeLink) => {
      navLinks.forEach((link) => {
        const isCur = link === activeLink;
        link.classList.toggle('is-current', isCur);
        if (isCur) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    };

    const updateHeaderScroll = () => {
      siteHeader?.classList.toggle('is-scrolled', window.scrollY > 12);
      if (window.scrollY < 160) {
        setActiveNav(null);
        return;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 28 && navTargets.length > 0) {
        setActiveNav(navTargets[navTargets.length - 1].link);
        return;
      }
      const probeY = window.scrollY + 140;
      let current = null;
      for (const item of navTargets) {
        if (item.el.offsetTop <= probeY) current = item.link;
      }
      setActiveNav(current);
    };

    window.addEventListener('scroll', updateHeaderScroll, { passive: true });
    navLinks.forEach((link) => {
      link.addEventListener('click', () => setActiveNav(link));
    });
    updateHeaderScroll();

    const toolsSection = document.getElementById('tools');
    if (toolsSection && 'IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            loadToolsIndex();
            io.disconnect();
          }
        },
        { rootMargin: '240px' }
      );
      io.observe(toolsSection);
    } else {
      loadToolsIndex();
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
