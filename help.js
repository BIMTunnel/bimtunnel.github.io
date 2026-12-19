(function () {
  'use strict';

  const HELP_I18N = {
    en: {
      pageTitle: 'BIMTunnel Help Center — Illustrated Guide & Video Walkthrough',
      navHome: 'Home',
      navGuide: 'Illustrated Guide',
      navRibbon: 'Ribbon Buttons',
      navSettings: 'Settings & Ports',
      navSkills: 'Scripts & Skills',
      navVideo: 'YouTube Video',
      navFaq: 'FAQ',
      navDownloadCta: 'Download',
      heroEyebrow: 'BIMTunnel MCP Suite v{{version}} · Official Documentation',
      heroTitle: 'Learn Every Button & Workflow in Minutes',
      heroSubtitle: 'Choose your preferred learning path: follow the illustrated step-by-step guide with real screenshots, or watch the matching visual walkthrough on YouTube.',
      c1Pill: '8 Illustrated Chapters',
      c1Title: 'Complete Illustrated Step-by-Step Guide',
      c1Desc: 'Every installation toggle, every Ribbon button (Start, Stop, Scripts, Chat, Settings, Help, Info), Smart Auto-Port, Role Profiles, Undo HUD, and Save-as-Skill explained with real v{{version}} captures.',
      c1Btn: 'Start Reading Guide',
      c2Pill: 'HD 1080p · Matching Chapters',
      c2Title: 'Video Walkthrough on YouTube',
      c2Desc: 'Watch the exact same step-by-step flow in motion — covering installation, every button, smart port reloading, and live AI workflows chapter by chapter.',
      c2BtnWatch: 'Watch on YouTube',
      c2BtnSection: 'Go to Video Section',
      tocTitle: 'Guide Contents',
      toc1: '1-Click Setup & Clients',
      toc2: 'Every Ribbon Button',
      toc3: 'General & Smart Ports',
      toc4: 'Tools & 8 Role Profiles',
      toc5: 'Activity Log & Undo',
      toc6: 'Scripts & Save as Skill',
      toc7: 'Built-in Chat & Cloud',
      toc8: 'Video Walkthrough',
      toc9: 'Quick FAQ',
      zoomBtn: 'Zoom',
      ch1Pill: 'CHAPTER 01 · INSTALLATION',
      ch1Title: '1-Click Installer & Automatic AI Client Configuration',
      ch1Lead: '{{fileName}} installs side-by-side without requiring you to close Revit, AutoCAD, or Navisworks (first-time Revit installs hot-load live).',
      ch1s1t: '1. Select Your Engineering Hosts',
      ch1s1d: 'Toggle any combination of Revit (2020–2027), AutoCAD (2020–2027), Navisworks (2020–2027), Civil 3D / Plant / Map (2020–2027), Structural Detailing (2014–2015), and Bentley SYNCHRO 4D Pro (6.5.2–6.5.10).',
      ch1s2t: '2. Automatic MCP Client Setup (8 Clients)',
      ch1s2d: 'Checked clients (Antigravity, Codex, Claude Desktop, Claude Code, Cursor, Hermes, OpenCode, DeepSeek) are configured automatically to point to BIMTunnel.Gateway.exe --stdio.',
      ch1s3t: '3. Preferred Base Port (Default 9090)',
      ch1s3d: 'Keep 9090 or choose any port (e.g. 8080). Each open host automatically claims the next free port (9091, 9092...) and skips occupied ports with zero conflicts.',
      ch1s4t: '4. Install or Clean Byte-for-Byte Uninstall',
      ch1s4d: 'Click Install → to deploy cleanly. Anytime later, clicking Uninstall restores your original client configuration files byte-for-byte.',
      ch2Pill: 'CHAPTER 02 · DESKTOP RIBBON',
      ch2Title: 'Every Button on the BIMTunnel Ribbon Explained',
      ch2Lead: 'After installation, a clean BIMTunnel tab appears inside Revit, AutoCAD, Civil 3D, ASD, and Navisworks with identical, intuitive controls (SYNCHRO 4D Pro connects natively through Gateway with zero Bentley DLLs).',
      rbStartTitle: 'Start — Connect Local Server',
      rbStartDesc: 'Starts the isolated loopback host server on 127.0.0.1 using the next available port and registers the open session with BIMTunnel Gateway automatically.',
      rbStopTitle: 'Stop — Pause Host Session',
      rbStopDesc: 'Cleanly stops listening on this application window while keeping all other open Revit, CAD, or Navisworks sessions connected and unaffected.',
      rbScriptsTitle: 'Scripts — Python/C# & Saved Skills',
      rbScriptsDesc: 'Opens the Scripts & Skills Runner to execute verified .py or .cs scripts inside your open model and bake them into permanent 1-click buttons + live MCP tools.',
      rbChatTitle: 'Chat — Optional Built-in AI Assistant',
      rbChatDesc: 'Opens the optional built-in bilingual (EN + Arabic RTL) AI chat window inside your host app for direct conversations without leaving Revit or AutoCAD.',
      rbSettingsTitle: 'Settings — Ports, Profiles & Activity',
      rbSettingsDesc: 'Opens the 3-tab Settings center (General, Tools & Profiles, Activity & Undo) to reload ports live, switch discipline profiles, toggle Autopilot, or check for updates.',
      rbHelpTitle: 'Help — Illustrated Guide & Video',
      rbHelpDesc: 'Opens this official BIMTunnel Help Center directly in your browser so you can inspect any button, workflow, or the YouTube walkthrough anytime.',
      rbInfoTitle: 'Info — Version, Author & Update Status',
      rbInfoDesc: 'Displays your installed BIMTunnel version, supported hosts, pending update status, and direct contact links to the creator.',
      ch3Pill: 'CHAPTER 03 · GENERAL SETTINGS',
      ch3Title: 'General Settings & Smart Auto-Port — Every Control Explained',
      ch3Lead: 'Every single button, port field, and toggle inside Settings → General explained clearly so you know exactly what each option does — all applied live without restarting Revit, AutoCAD, or Navisworks.',
      ch3s1t: 'Status Bar, Start/Stop & ↻ Reload Button',
      ch3s1d: 'Shows whether this window is live (green dot + active Port number) or Offline. Use Start/Stop to toggle this session, or click ↻ Reload after changing a port/setting to reconnect the host & HTTP gateway live without closing your app.',
      ch3s2t: 'Copy MCP URL & Open 3D Viewer',
      ch3s2d: 'Copy MCP URL copies http://127.0.0.1:9090/mcp (Streamable HTTP) in 1 click for custom MCP clients. Open 3D Viewer launches the local authenticated browser 3D preview (/viewer) showing published elements.',
      ch3s3t: 'Gateway Base Port (9090) vs Application Port (0 — Smart Auto-Port)',
      ch3s3d: 'Gateway Base Port is the shared entry port AI clients talk to. Leaving Application Port at 0 enables Smart Auto-Port: each Revit/CAD/Navisworks window automatically claims the next free port (9091, 9092... up to 100 ports) and automatically rebinds whenever you close a project and open a new one.',
      ch3s4t: 'Save Settings Button',
      ch3s4d: 'Saves your port and toggle choices immediately. If you changed a port number, click ↻ Reload right after saving so it takes effect live with zero restart.',
      ch3SubBadge: 'TOGGLES & UPDATES',
      ch3SubToggles: 'Every Checkbox & Row in General Settings',
      gRow1t: 'Automatic startup',
      gRow1d: 'Connects the local loopback server quietly the moment you launch Revit, AutoCAD, or Navisworks — so your AI client finds your model immediately without clicking Start manually.',
      gRow2t: 'Live activity HUD',
      gRow2d: 'Shows a sleek non-blocking floating notification in the corner whenever an AI agent runs a tool, with instant 1-click Highlight (select elements in 3D) and Undo right on the toast.',
      gRow3t: 'Large-dataset file channel',
      gRow3d: 'When a query returns huge data (thousands of elements or large QTO/BOQ schedules), instead of overflowing the AI context window, BIMTunnel writes it to a local temp file so the AI reads it cleanly in chunks.',
      gRow4t: 'UI Automation & Autopilot',
      gRow4d: 'Active ONLY during AI tasks (never touches your manual modeling). Automatically resolves safe Revit warnings (Unjoin / Remove Constraints), hard-blocks destructive Delete Elements, suppresses AutoCAD dialogs (CadSysVarGuard), and automates SYNCHRO panes.',
      gRow5t: 'Unattended keep-awake',
      gRow5d: 'Temporarily prevents Windows sleep or screen lock while long automated AI jobs (clash resolution, rebar detailing, bulk schedules) are running so nothing stalls overnight.',
      gRow6t: 'Software updates',
      gRow6d: 'Checks bimtunnel.github.io/latest.json for newer releases, downloads the official installer, verifies its SHA-256 fingerprint before running, and updates cleanly side-by-side.',
      ch4Pill: 'CHAPTER 04 · TOOLS & PROFILES',
      ch4Title: 'Tools, Role Profiles & Security Permissions — Complete Guide',
      ch4Lead: 'Understand why role profiles make AI dramatically faster, what every opt-in permission checkbox controls, and how to enable or disable individual tool categories.',
      ch4WhyTitle: 'Why do Role Profiles exist?',
      ch4WhyDesc: 'BIMTunnel ships 636 tools for Revit alone (1,043 across all 6 apps). Sending all 636 schemas at once consumes prompt tokens and can slow down smaller or local models (Ollama/Qwen). Picking a discipline profile keeps your AI fast and focused — and the AI can still discover any hidden tool on demand via bimtunnel_search_tools!',
      ch4s1t: 'Pick an Active Profile in 1 Click',
      ch4s1d: 'Click Full Catalog, Compact LLM, Architecture, Structural, MEP, CAD & Civil, or QA & Codes to filter the active toolset instantly without losing search access to the rest of the catalog.',
      ch4s2t: 'Search & Bulk Buttons (All / None / Expand / Collapse)',
      ch4s2d: 'Type any keyword in "Search tools..." (e.g. rebar, clash, boq, ifc). Use All/None to toggle all visible items, Expand/Collapse to inspect categories, and watch the live counter (e.g. 636 / 636 selected).',
      ch4s3t: 'Toggle Entire Categories or Single Tools',
      ch4s3d: 'Check or uncheck a category header (such as Activity 3/3 or Annotations 7/7) or expand it to toggle individual tools, then click Save settings to apply.',
      ch4SubBadge: 'OPT-IN SAFETY',
      ch4SubPerms: 'What the 5 Script Permission Checkboxes Do (All OFF by Default)',
      pPerm1t: 'Dynamo',
      pPerm1d: 'Allows AI clients to inspect open Dynamo graphs, add nodes, Code Blocks & Python nodes, wire connections, and run live Dynamo graphs inside Revit.',
      pPerm2t: 'Python',
      pPerm2d: 'Allows external AI agents to execute dynamic Python (.py) scripts and bake/run Python Skills against your live model over MCP.',
      pPerm3t: 'C# execution',
      pPerm3d: 'Allows external AI agents to compile & run C# (.cs) Roslyn snippets directly inside your live host session for custom API automation.',
      pPerm4t: 'Auto-approve destructive',
      pPerm4d: 'Advanced high-trust mode: skips extra confirmation prompts before destructive batch tools (like bulk delete or deep purge). Leave OFF for normal everyday modeling.',
      pPerm5t: 'UI Autopilot',
      pPerm5d: 'Quick mirror of the General Autopilot switch: lets BIMTunnel safely resolve non-destructive Revit warnings and handle allowed modal dialogs during unattended AI runs.',
      pProfTitle: 'Which Role Profile Should I Pick?',
      pProfDesc: 'Use Full Catalog with Antigravity/Claude/Codex; Compact LLM with Ollama/Qwen/small models; Architecture, Structural, MEP, CAD & Civil, or QA & Codes when focusing on a specific engineering discipline.',
      ch5Pill: 'CHAPTER 05 · ACTIVITY & UNDO',
      ch5Title: 'Live Activity Log, 3D Highlight & Cumulative Rollback',
      ch5Lead: 'Full visibility and instant safety over every single change executed by an AI client.',
      ch5s1t: 'Chronological Execution Timeline',
      ch5s1d: 'Every tool call appears with timestamp, status badge (OK / Read-Only), duration in milliseconds, and exact count of affected elements.',
      ch5s2t: '1-Click 3D Highlight',
      ch5s2d: 'Click Highlight on any step to immediately select and focus the modified elements right inside your live Revit or CAD viewport.',
      ch5s3t: 'Cumulative "Undo to here"',
      ch5s3d: 'Need to revert an entire multi-step AI sequence? Click Undo to here to safely roll back every transaction back to that exact checkpoint.',
      ch6Pill: 'CHAPTER 06 · SCRIPTS & SKILLS',
      ch6Title: 'Python (.py), C# (.cs) Runner & Save as Skill — Step-by-Step',
      ch6Lead: 'Run custom Python or native C# code directly inside your open BIM/CAD model — no Visual Studio build or app restart needed — then turn any working script into a permanent 1-click button and live MCP tool.',
      pyCardTitle: 'Python (.py) Engine',
      pyCardDesc: 'Ideal for quick automation and pyRevit / RevitPythonShell users. The active document (doc) and application (app) are injected automatically into scope — write your logic and assign result = ... to return structured output.',
      csCardTitle: 'C# (.cs) Roslyn Engine',
      csCardDesc: 'Full native Revit/CAD API speed with strict type safety. Compiled in memory via SHA-256 disk-cached Roslyn inside a collectible AssemblyLoadContext (so memory never bloats), running TunnelScript.Run(app, doc) or clean top-level statements.',
      ch6Tab1Badge: 'RUN SCRIPT',
      ch6SubRun: 'Every Button in "Run Script"',
      scBtn1t: 'Language Mode & Sample Template',
      scBtn1d: 'Switch between Python and C#, or click Sample Template to insert a ready-to-run starter snippet showing the exact expected structure.',
      scBtn2t: 'Copy AI Prompt (Zero-Guesswork Coding!)',
      scBtn2d: 'Copies a pre-engineered prompt you can paste directly into ChatGPT, Claude, Gemini, or Antigravity so the AI generates 100%-compatible BIMTunnel Python or C# code on the first try.',
      scBtn3t: 'Browse, Load & Run in Revit ▶',
      scBtn3d: 'Load any existing .py or .cs file from disk (or paste code directly) and click Run in Revit ▶ to execute safely inside your active model and view results or exact error lines in the Execution Output box.',
      scBtn4t: 'Promote Verified Code to a Permanent Skill',
      scBtn4d: 'Save as Skill ★ stays locked as a safety gate until your script runs with zero errors. Once verified, fill in Skill Name, Tags, and Skill Description (which AI clients read to know when to call it) and click Save as Skill ★.',
      ch6Tab2Badge: 'SAVED SKILLS',
      ch6SubSaved: 'Every Control in "Saved Skills" & Pre-Seeded Playbooks',
      svBtn1t: 'Auto-Exposed as a Live MCP Tool',
      svBtn1d: 'Every saved skill (like Export Structural Rebar BBS or Tag Unnumbered Rooms) is automatically published as a live MCP tool to Antigravity, Claude, Codex, and Cursor — with run counters and zero manual registration.',
      svBtn2t: 'Run ▶ & Open in Runner',
      svBtn2d: 'Click Run ▶ anytime for instant 1-click execution on your active view/model, or click Open in Runner to inspect, customize, and re-save its source code.',
      svBtn3t: 'Team Sharing (Folder / Export / Import / Delete)',
      svBtn3d: 'Open the skill\'s folder under %LOCALAPPDATA%\\BIMTunnel\\data\\skills\\, click Export to share a verified skill with your BIM team, or click Import Skill... to add a colleague\'s skill in 1 click.',
      svBtn4t: '7 Pre-Seeded Dual-Tier Workflow Playbooks',
      svBtn4d: 'Out of the box, BIMTunnel also ships 7 dual-tier workflow playbooks (Frontier + Local-LLM for Ollama/Qwen) covering Revit BEP QA, 4D QTO, Navisworks Clash Triage, AutoCAD QA, Civil 3D Corridors, ASD Rebar/BBS, and SYNCHRO 4D/5D.',
      ch7Pill: 'CHAPTER 07 · OPTIONAL AI CHAT & CLOUD',
      ch7Title: 'Built-in AI Assistant, Cloud Connectors & DPAPI Security',
      ch7Lead: 'Optional built-in chat for quick direct conversations inside your host app, plus encrypted cloud CDE credentials.',
      ch7s1t: 'Multi-Provider Chat (EN & Arabic RTL)',
      ch7s1d: 'Chat directly with your model via OpenAI, Anthropic, Google Gemini, DeepSeek, local Ollama, or any OpenAI-compatible Custom Provider — with structured tables and instant Undo.',
      ch7s2t: 'Cloud CDE Connectors (ACC, Speckle, Power BI, iTwin)',
      ch7s2d: 'Configure Autodesk ACC, Speckle, Power BI Push Datasets, and Bentley iTwin tokens once in AI & Cloud Settings — encrypted locally using Windows DPAPI.',
      ch7s3t: 'Enterprise Zero-Trust Guardrails',
      ch7s3d: 'Secret Mode masks confidential project/client names before cloud egress, Prompt Injection Scanner audits untrusted CAD/Revit text, and PathPolicy blocks sensitive OS directories.',
      ch8Pill: 'VIDEO WALKTHROUGH · YOUTUBE',
      ch8Title: 'Visual Walkthrough Video (Same Steps in Motion)',
      ch8Lead: 'Watch the complete Full HD 1080p walkthrough following the exact same 8 chapters as the illustrated guide above.',
      vidComingTitle: 'Video walkthrough coming soon',
      vidComingDesc: 'A Full HD 1080p step-by-step video walkthrough matching all 8 chapters of this illustrated guide will be available here soon.',
      vidChaptersTitle: 'Video Chapters (Matching Guide)',
      vc1: 'Intro & BIMTunnel Architecture',
      vc2: '1-Click Setup & 8 AI Clients',
      vc3: 'All 7 Ribbon Buttons Explained',
      vc4: 'General Settings, Smart Auto-Port & ↻ Reload',
      vc5: 'Tools, 8 Role Profiles & Opt-In Safety',
      vc6: 'Activity Log, 3D Highlight & Cumulative Undo',
      vc7: 'Python/C# Scripts & Save as Skill Engine',
      vc8: 'Optional AI Chat, Cloud CDE & Cross-App Power',
      ch9Pill: 'CHAPTER 09 · TROUBLESHOOTING',
      ch9Title: 'Quick Answers & Troubleshooting',
      ch9Lead: 'Most setup or connection questions take under 30 seconds to resolve.',
      q1: 'My AI client does not see BIMTunnel tools after installation — what should I do?',
      a1: 'Restart your external AI client (Antigravity, Claude Desktop, Cursor, Codex, etc.) once after running BIMTunnel Setup so it loads the new MCP server entry, and confirm at least one BIM/CAD host is running (or invoke bimtunnel_list_sessions).',
      q2: 'What happens when I close a Revit or Navisworks project and open a new one, or open two versions at once?',
      a2: 'Nothing breaks! With Application Port set to 0 (default), BIMTunnel automatically skips busy ports, binds the first available loopback port, updates its 2-second heartbeat registry, and routes commands seamlessly through Gateway without editing any AI client config.',
      q3: 'Can I change the port while Revit or AutoCAD is running?',
      a3: 'Yes. Open BIMTunnel -> Settings -> General, enter your preferred Gateway Base Port or Application Port, save, and click ↻ Reload. The host server and HTTP gateway rebind live with zero restart.',
      q4: 'Why is there no BIMTunnel ribbon tab inside Bentley SYNCHRO 4D Pro?',
      a4: 'By design, BIMTunnel connects to SYNCHRO 4D Pro natively through BIMTunnel Gateway (UIA3/MFC + External Data + iTwin Cloud) without writing a single DLL into Bentley’s install directory — keeping Bentley completely clean while exposing all 30 SYNCHRO tools.',
      q5: 'Windows showed a blue "Windows protected your PC" (SmartScreen) screen when running the installer — is it safe?',
      a5: 'Yes. Because this free release is not yet signed with a commercial code-signing certificate, Windows SmartScreen displays an "Unknown publisher" warning until the file builds download reputation. Click More info -> Run anyway, and you can verify the exact SHA-256 checksum on the download page before running it.',
      q6: 'What if the AI says "there is no built-in tool for this request, but I can write a script for you"?',
      a6: 'Open BIMTunnel -> Settings -> Tools and enable the opt-in C# and Python execution tools (execute_csharp, execute_script, and Skills tools — disabled by default for security), and in Settings -> General enable UI Automation & Autopilot for dialog-driven tasks. Click Save settings and ↻ Reload so the AI can run custom scripts directly inside your model (and you can save any working script via Save as Skill for 1-click reuse).',
      q7: 'What if I use an AI tool or client that is not listed in the BIMTunnel installer?',
      a7Intro: 'Any AI tool that supports standard MCP (stdio) can still connect to BIMTunnel in seconds using either method:',
      a7Opt1: 'Manual setup: Copy the MCP JSON configuration below, replace username with your Windows username, and paste it into your AI tool’s MCP settings file.',
      a7Opt2: 'AI-assisted setup (easiest): Copy the snippet below, paste it directly into your AI assistant’s chat, and ask it to connect BIMTunnel as an MCP server — it will resolve your Windows username path and apply the right config format automatically.',
      copyConfig: 'Copy JSON',
      copiedConfig: 'Copied!',
      copyright: '© 2026 Ali Amer (BIMTunnel). All rights reserved.',
      footerLicense: 'License'
    },
    ar: {
      pageTitle: 'مركز مساعدة BIMTunnel — الدليل المصوّر وفيديو الشرح',
      navHome: 'الرئيسية',
      navGuide: 'الدليل المصوّر',
      navRibbon: 'أزرار الشريط',
      navSettings: 'الإعدادات والبورت',
      navSkills: 'السكربتات والمهارات',
      navVideo: 'فيديو يوتيوب',
      navFaq: 'الأسئلة الشائعة',
      navDownloadCta: 'تحميل',
      heroEyebrow: 'BIMTunnel MCP Suite v{{version}} · التوثيق الرسمي',
      heroTitle: 'تعلّم كل زر وخطوة في BIMTunnel خلال دقائق',
      heroSubtitle: 'اختر الطريقة الأنسب لك: تصفّح الدليل المصوّر خطوة بخطوة باللقطات الحقيقية من أول التسطيب حتى الاحتراف، أو شاهد نفس الشرح بالفيديو على يوتيوب.',
      c1Pill: '8 فصول مصوّرة',
      c1Title: 'الدليل المصوّر الكامل خطوة بخطوة',
      c1Desc: 'شرح كل خيار في نافذة التسطيب، وكل زر في شريط BIMTunnel (Start و Stop و Scripts و Chat و Settings و Help و Info)، والبورت الذكي، والبروفايلات، وسجل التراجع، وتحويل السكربتات لمهارات.',
      c1Btn: 'ابدأ تصفّح الدليل',
      c2Pill: 'Full HD 1080p · نفس فصول الدليل',
      c2Title: 'فيديو الشرح الكامل على يوتيوب',
      c2Desc: 'شاهد نفس الخطوات والأزرار بالفيديو المتحرك فائق الوضوح مع فهرس فصول مطابق تماماً لفصول الدليل المصوّر.',
      c2BtnWatch: 'مشاهدة على يوتيوب',
      c2BtnSection: 'الانتقال لقسم الفيديو',
      tocTitle: 'محتويات الدليل',
      toc1: 'التثبيت وإعداد العملاء',
      toc2: 'شرح كل زر في الشريط',
      toc3: 'الإعدادات والبورت الذكي',
      toc4: 'الأدوات والبروفايلات',
      toc5: 'سجل النشاط والتراجع',
      toc6: 'السكربتات والمهارات',
      toc7: 'الشات المدمج والسحابة',
      toc8: 'فيديو الشرح',
      toc9: 'أسئلة سريعة',
      zoomBtn: 'تكبير',
      ch1Pill: 'الفصل 01 · التثبيت',
      ch1Title: 'واجهة التثبيت بضغطة واحدة وإعداد 8 عملاء ذكاء اصطناعي تلقائياً',
      ch1Lead: 'مثبّت {{fileName}} يعمل بسلاسة حتى أثناء فتح Revit أو AutoCAD أو Navisworks (وفي التثبيت الأول ينشط داخل جلسة Revit المفتوحة فوراً عبر Hot-Load).',
      ch1s1t: '1. اختيار البرامج الهندسية المدعومة',
      ch1s1d: 'فعّل أي برنامج لديك من Revit (2020–2027) و AutoCAD (2020–2027) و Navisworks (2020–2027) و Civil 3D / Plant / Map (2020–2027) و Structural Detailing (2014–2015) و Bentley SYNCHRO 4D Pro (6.5.2–6.5.10).',
      ch1s2t: '2. إعداد تلقائي لـ 8 عملاء MCP',
      ch1s2d: 'العملاء المحددون (Antigravity و Codex و Claude Desktop و Claude Code و Cursor و Hermes و OpenCode و DeepSeek) يتم ربطهم تلقائياً بـ BIMTunnel.Gateway.exe --stdio بدون أي تعديل يدوي.',
      ch1s3t: '3. المنفذ الأساسي (الافتراضي 9090)',
      ch1s3d: 'اتركه 9090 أو اختر أي بورت تريده (مثل 8080). كل برنامج مفتوح يحجز تلقائياً أول بورت متاح (9091، 9092...) ويتخطى المنافذ المشغولة بدون أي تعارض.',
      ch1s4t: '4. التثبيت أو الإزالة النظيفة تماماً',
      ch1s4d: 'اضغط Install → للتثبيت الفوري، وفي أي وقت لاحق يعيد زر Uninstall ملفات إعدادات عملائك الأصلية كما كانت بالضبط.',
      ch2Pill: 'الفصل 02 · شريط الأدوات (Ribbon)',
      ch2Title: 'شرح كل زر داخل شريط BIMTunnel',
      ch2Lead: 'بعد التثبيت يظهر تبويب BIMTunnel بنفس الأزرار الواضحة داخل Revit و AutoCAD و Civil 3D و ASD و Navisworks (بينما يرتبط SYNCHRO 4D Pro مباشرة عبر البوابة بدون كتابة أي DLL داخل مجلد Bentley).',
      rbStartTitle: 'Start — تشغيل الخادم المحلي',
      rbStartDesc: 'يشغّل خادم الجلسة المحلي المعزول على 127.0.0.1 على أول بورت متاح ويسجّل الجلسة تلقائياً في بوابة BIMTunnel.',
      rbStopTitle: 'Stop — إيقاف الجلسة الحالية',
      rbStopDesc: 'يوقف الاستماع في نافذة البرنامج الحالية فقط بهدوء مع إبقاء بقية جلسات Revit أو CAD أو Navisworks المفتوحة متصلة دون تأثر.',
      rbScriptsTitle: 'Scripts — مشغّل Python/C# والمهارات',
      rbScriptsDesc: 'يفتح نافذة تشغيل سكربتات Python (.py) و C# (.cs) داخل الموديل المفتوح وتحويل السكربتات الناجحة إلى أزرار دائمة وأدوات MCP حية.',
      rbChatTitle: 'Chat — مساعد الذكاء الاصطناعي المدمج (اختياري)',
      rbChatDesc: 'يفتح نافذة الشات المدمجة (تدعم العربية RTL والإنجليزية) للتحدث المباشر مع مشروعك من داخل البرنامج بدون مغادرته.',
      rbSettingsTitle: 'Settings — الإعدادات والبورت والبروفايلات',
      rbSettingsDesc: 'يفتح لوحة الإعدادات ذات التبويبات الثلاثة (General و Tools و Activity) لتغيير البورت حيّاً واختيار البروفايل وتفعيل Autopilot وفحص التحديثات.',
      rbHelpTitle: 'Help — الدليل المصوّر وفيديو الشرح',
      rbHelpDesc: 'يفتح مركز المساعدة الرسمي هذا مباشرة في متصفحك للرجوع لشرح أي زر أو مشاهدة فيديو الشرح على يوتيوب في أي لحظة.',
      rbInfoTitle: 'Info — معلومات الإصدار والمطوّر',
      rbInfoDesc: 'يعرض رقم الإصدار المثبّت والبرامج المدعومة وحالة التحديثات وروابط التواصل المباشر مع المطوّر.',
      ch3Pill: 'الفصل 03 · الإعدادات العامة والبورت الذكي',
      ch3Title: 'الإعدادات العامة والبورت الذكي — شرح كل زر وخيار بالتفصيل',
      ch3Lead: 'شرح واضح لكل زر ومربع بورت وخانة اختيار داخل Settings → General حتى تفهم وظيفة كل خيار بدقة — وكلها تُطبّق حيّاً بدون إغلاق Revit أو AutoCAD أو Navisworks.',
      ch3s1t: 'شريط حالة الخادم، Start/Stop، وزر ↻ Reload',
      ch3s1d: 'يوضح هل الجلسة متصلة الآن (نقطة خضراء + رقم البورت النشط مثل Port 9091) أم متوقفة (Offline). استخدم Start/Stop لتشغيل أو إيقاف هذه النافذة فقط، واضغط ↻ Reload بعد تعديل البورت أو الإعدادات لإعادة الربط وتحديث البوابة حيّاً بدون إغلاق البرنامج.',
      ch3s2t: 'نسخ رابط MCP وفتح العارض ثلاثي الأبعاد (3D Viewer)',
      ch3s2d: 'زر Copy MCP URL ينسخ رابط الاتصال المحلي http://127.0.0.1:9090/mcp بضغطة واحدة لربطه بأي عميل MCP مخصص. وزر Open 3D Viewer يفتح العارض ثلاثي الأبعاد المحلي المحمي في المتصفح (/viewer) لمعاينة عناصر الموديل المنشورة.',
      ch3s3t: 'الفرق بين Gateway base port (9090) و Application port (0 — البورت الذكي)',
      ch3s3d: 'Gateway base port هو المنفذ الموحّد الذي تتصل به كل عملاء الذكاء الاصطناعي. أما ترك Application port على 0 فيفعّل البورت الذكي: كل نسخة Revit أو CAD أو Navisworks تحجز تلقائياً أول بورت فارغ (9091، 9092... حتى 100 منفذ)، وعند إغلاق مشروع وفتح مشروع جديد تعيد ربط نفسها تلقائياً بدون تعارض وبدون تعديل إعدادات عميل الذكاء الاصطناعي.',
      ch3s4t: 'زر حفظ الإعدادات (Save settings)',
      ch3s4d: 'يحفظ تعديلات البورت والخيارات فوراً. وإذا قمت بتغيير رقم بورت اضغط ↻ Reload بعدها مباشرة ليُطبّق التعديل حيّاً بدون ريستارت.',
      ch3SubBadge: 'الخيارات والتبديلات',
      ch3SubToggles: 'شرح كل خانة اختيار (Checkbox) في الإعدادات العامة',
      gRow1t: 'التشغيل التلقائي مع البرنامج (Automatic startup)',
      gRow1d: 'يربط الخادم المحلي تلقائياً وبهدوء فور فتح Revit أو AutoCAD أو Navisworks حتى يجد عميل الذكاء الاصطناعي مشروعك جاهزاً مباشرة دون الضغط على Start في كل مرة.',
      gRow2t: 'شريط النشاط العائم الحي (Live activity HUD)',
      gRow2d: 'يُظهر إشعاراً عائماً أنيقاً في زاوية الشاشة كلما نفّذ الذكاء الاصطناعي أداة داخل الموديل، ويحتوي مباشرة على زر Highlight لتحديد العناصر في الـ 3D وزر Undo للتراجع الفوري.',
      gRow3t: 'قناة الملفات للبيانات الضخمة (Large-dataset file channel > 64 KB)',
      gRow3d: 'عند الاستعلام عن جداول ضخمة (آلاف العناصر أو حصر كميات كبير)، بدل إغراق نافذة المحادثة واستهلاك التوكنز، يفرّغ BIMTunnel البيانات في ملف محلي ويسمح للذكاء الاصطناعي بقراءتها على دفعات منظمة.',
      gRow4t: 'الأوتوبايلوت ومعالجة النوافذ (UI Automation & Autopilot)',
      gRow4d: 'يعمل فقط أثناء تنفيذ أوامر الذكاء الاصطناعي (لا يتدخل في شغلك اليدوي إطلاقاً!)؛ يعالج تحذيرات Revit الآمنة تلقائياً (Unjoin / Remove Constraints)، ويرفض تماماً أي حذف تدميري (Delete Elements)، ويمنع نوافذ حوار AutoCAD المجمّدة (CadSysVarGuard)، ويتحكم بلوحات SYNCHRO.',
      gRow5t: 'منع سكون الجهاز أثناء المهام الطويلة (Unattended keep-awake)',
      gRow5d: 'يمنع جهاز Windows من الدخول في وضع السكون أو قفل الشاشة أثناء تشغيل المهام التلقائية الطويلة (مثل حل التعارضات أو التسليح أو الجداول الضخمة).',
      gRow6t: 'التحديثات الموثّقة (Software updates · Check for Updates)',
      gRow6d: 'يفحص توفر إصدارات جديدة من bimtunnel.github.io/latest.json، ويحمّل المثبّت الرسمي ويتحقق من بصمة SHA-256 قبل التثبيت الآمن.',
      ch4Pill: 'الفصل 04 · الأدوات والبروفايلات',
      ch4Title: 'الأدوات، البروفايلات التخصصية، وصلاحيات الأمان — الدليل الكامل',
      ch4Lead: 'افهم فائدة البروفايلات التخصصية وكيف تسرّع الذكاء الاصطناعي، وما وظيفة كل خانة من خانات صلاحيات الأكواد الخمس، وكيف تتحكم في كل مجموعة أدوات بدقة.',
      ch4WhyTitle: 'لماذا توجد «البروفايلات التخصصية» (Role Profiles)؟',
      ch4WhyDesc: 'يحتوي BIMTunnel على 636 أداة داخل Revit وحده (و 1,043 أداة عبر البرامج الستة). إرسال كل هذه الأدوات دفعة واحدة يستهلك توكنز كثيرة وقد يبطئ النماذج الصغيرة أو المحلية (مثل Ollama و Qwen). اختيار بروفايل تخصصك يركّز الأدوات الظاهرة على مجالك فقط — ومع ذلك يظل الذكاء الاصطناعي قادراً على البحث عن أي أداة مخفية واستدعائها وقت الحاجة عبر bimtunnel_search_tools!',
      ch4s1t: 'اختيار البروفايل النشط بضغطة واحدة',
      ch4s1d: 'بدّل فوراً بين Full Catalog (كل الأدوات) و Compact LLM (للنماذج المحلية وتوفير التوكنز) و Architecture و Structural و MEP و CAD & Civil و QA & Codes حسب طبيعة عملك الحالي.',
      ch4s2t: 'البحث وأزرار التحكم الجماعي (All / None / Expand / Collapse)',
      ch4s2d: 'اكتب أي كلمة في "Search tools..." (مثل rebar أو clash أو boq أو ifc). استخدم All لتحديد الكل، None لإلغاء الكل، Expand/Collapse لفتح وطي الفئات، وتابع العداد الحي (مثل 636 / 636 selected).',
      ch4s3t: 'تفعيل أو تعطيل فئة كاملة أو أداة منفردة',
      ch4s3d: 'يمكنك تفعيل أو إلغاء فئة كاملة (مثل Activity 3/3 أو Annotations 7/7) أو فتحها لتحديد أدوات معينة داخلها، ثم اضغط Save settings للتطبيق.',
      ch4SubBadge: 'صلاحيات الأمان',
      ch4SubPerms: 'شرح خانات صلاحيات السكربتات الخمس (جميعها معطّلة افتراضياً للأمان)',
      pPerm1t: 'صلاحية Dynamo',
      pPerm1d: 'تسمح لعميل الذكاء الاصطناعي بقراءة جرافات Dynamo المفتوحة وإضافة النودات و Code Blocks و Python Nodes وربطها وتشغيلها حيّاً داخل Revit.',
      pPerm2t: 'صلاحية Python',
      pPerm2d: 'تسمح لعميل الذكاء الاصطناعي الخارجي بكتابة وتشغيل سكربتات Python (.py) ديناميكية وبناء/تشغيل مهارات بايثون عبر MCP.',
      pPerm3t: 'صلاحية تشغيل سي شارب (C# execution)',
      pPerm3d: 'تسمح لعميل الذكاء الاصطناعي بترجمة وتشغيل أكواد C# (.cs) عبر Roslyn مباشرة داخل جلستك الحية لأتمتة Revit API بسرعة أصلية.',
      pPerm4t: 'الموافقة التلقائية على العمليات التدميرية (Auto-approve destructive)',
      pPerm4d: 'وضع متقدم يتجاوز رسائل التأكيد الإضافية قبل عمليات الحذف الجماعي أو التنظيف العميق (Deep Purge). يُنصح بتركه مغلقاً (OFF) في العمل اليومي.',
      pPerm5t: 'مفتاح UI Autopilot',
      pPerm5d: 'نفس مفتاح الإعدادات العامة لتمكين معالجة تحذيرات Revit غير التدميرية والتحكم الآمن بالنوافذ المنبثقة أثناء المهام الطويلة.',
      pProfTitle: 'أي بروفايل أختار؟',
      pProfDesc: 'اختر Full Catalog مع النماذج القوية (Antigravity / Claude / Codex)، و Compact LLM مع النماذج المحلية (Ollama / Qwen)، أو اختر تخصصك المباشر (Structural / Architecture / MEP / CAD & Civil / QA & Codes) لتقليل التوكنز وتسريع الاستجابة.',
      ch5Pill: 'الفصل 05 · سجل النشاط والتراجع الحي',
      ch5Title: 'سجل النشاط، التمييز ثلاثي الأبعاد Highlight، والتراجع التراكمي',
      ch5Lead: 'شفافية كاملة وأمان فوري على كل عملية ينفّذها عميل الذكاء الاصطناعي داخل موديلك.',
      ch5s1t: 'سجل زمني تفصيلي لكل أمر',
      ch5s1d: 'يظهر كل استدعاء أداة بتوقيته وزمن تنفيذه بالمللي-ثانية وشارة حالته (OK / Read-Only) وعدد العناصر المتأثرة.',
      ch5s2t: 'تمييز العناصر في الموديل بضغطة (Highlight)',
      ch5s2d: 'اضغط Highlight بجانب أي خطوة لتحديد العناصر التي تم إنشاؤها أو تعديلها فوراً داخل نافذة Revit أو CAD.',
      ch5s3t: 'التراجع التراكمي الآمن (Undo to here)',
      ch5s3d: 'تريد إلغاء سلسلة تعديلات كاملة؟ اضغط Undo to here للتراجع الآمن عن كل الخطوات حتى تلك النقطة المحددة.',
      ch6Pill: 'الفصل 06 · السكربتات (Python و C#) والمهارات',
      ch6Title: 'مشغّل سكربتات Python (.py) و C# (.cs) وتحويلها لمهارات MCP — بالتفصيل',
      ch6Lead: 'شغّل أكواد بايثون أو سي شارب مباشرة داخل موديلك المفتوح بدون Visual Studio وبدون إغلاق Revit أو AutoCAD، ثم حوّل أي سكربت ناجح إلى زر دائم وأداة MCP حية في ثوانٍ.',
      pyCardTitle: 'محرّك بايثون (Python · .py)',
      pyCardDesc: 'مثالي للأتمتة السريعة ولمستخدمي pyRevit و RevitPythonShell. المتغيران doc (المشروع المفتوح) و app (التطبيق) جاهزان تلقائياً داخل الكود — فقط اكتب منطقك وضع النتيجة في result = ... لتظهر فوراً.',
      csCardTitle: 'محرّك سي شارب (C# · .cs)',
      csCardDesc: 'سرعة Revit/CAD API الأصلية الكاملة مع فحص صارم للأخطاء. يُترجم في الذاكرة عبر مخبّأ Roslyn SHA-256 داخل سياق قابل للتفريغ (فلا يثقل ذاكرة البرنامج أبداً)، وينفّذ TunnelScript.Run(app, doc) أو أوامر مباشرة.',
      ch6Tab1Badge: 'تبويب التشغيل',
      ch6SubRun: 'شرح كل زر وحقل في تبويب التشغيل (Run Script)',
      scBtn1t: 'اختيار اللغة ونموذج جاهز (Sample Template)',
      scBtn1d: 'اختر Python (.py) أو C# (.cs)، واضغط Sample Template لإدراج كود تجريبي جاهز يوضح الصيغة الصحيحة فوراً بدون تخمين.',
      scBtn2t: 'زر نسخ برومبت الذكاء الاصطناعي (Copy AI Prompt)',
      scBtn2d: 'ميزة ذكية جداً: ينسخ لك أمراً هندسياً جاهزاً تلصقه في ChatGPT أو Claude أو Gemini أو Antigravity ليولّد لك كود Python أو C# متوافق 100% مع BIMTunnel من أول مرة!',
      scBtn3t: 'الاستيراد والتشغيل الحي (Browse · Load · Run in Revit ▶)',
      scBtn3d: 'استورد أي ملف .py أو .cs من جهازك (أو ألصق الكود مباشرة في المحرر) واضغط Run in Revit ▶ لتنفيذه حيّاً على الموديل ومشاهدة المخرجات أو رقم سطر الخطأ في صندوق EXECUTION OUTPUT.',
      scBtn4t: 'حفظ الكود الناجح كمهارة دائمة (Save as Skill ★)',
      scBtn4d: 'يبقى زر Save as Skill ★ مغلقاً كضمان أمان حتى يعمل السكربت بنجاح بدون أخطاء. بعد النجاح اكتب اسم المهارة (Skill Name) والوسوم (Tags) والوصف (الذي يقرأه الذكاء الاصطناعي ليفهم متى يستدعيها) ثم اضغط Save as Skill ★.',
      ch6Tab2Badge: 'المهارات المحفوظة',
      ch6SubSaved: 'شرح كل زر في مكتبة المهارات المحفوظة (Saved Skills) والحزم الجاهزة',
      svBtn1t: 'انكشاف تلقائي كأداة MCP حية',
      svBtn1d: 'كل مهارة تحفظها (مثل Export Structural Rebar BBS أو Tag Unnumbered Rooms) تُنشر تلقائياً كأداة MCP حية باسم revit_skill_<name> وتظهر فوراً لـ Antigravity و Claude و Codex و Cursor بدون أي إعداد إضافي.',
      svBtn2t: 'التشغيل الفوري والتعديل (Run ▶ · Open in Runner)',
      svBtn2d: 'اضغط Run ▶ في أي وقت لتنفيذ المهارة بضغطة زر على الموديل المفتوح، أو اضغط Open in Runner لفتح كودها وتعديله أو تطويره.',
      svBtn3t: 'مشاركة المهارات مع فريقك (Folder · Export · Import Skill)',
      svBtn3d: 'زر Folder يفتح مجلد المهارة داخل %LOCALAPPDATA%\\BIMTunnel\\data\\skills\\، وزر Export يصدّرها لمشاركتها مع مهندسي فريقك، وزر Import Skill... يستورد مهارة جاهزة أرسلها لك زميلك بضغطة واحدة.',
      svBtn4t: '7 حزم مهارات جاهزة مزدوجة الطبقة (SKILL.md)',
      svBtn4d: 'يأتي مع البرنامج أيضاً 7 حزم عمل جاهزة بنسخة للنماذج الكبرى ونسخة خفيفة للنماذج المحلية (Ollama / Qwen) تغطي Revit BEP QA و 4D QTO وتعارضات Navisworks وجودة AutoCAD و Civil 3D وتسليح ASD و SYNCHRO 4D/5D.',
      ch7Pill: 'الفصل 07 · الشات المدمج والأمان',
      ch7Title: 'مساعد الذكاء الاصطناعي المدمج، وصلات السحابة، وتشفير DPAPI',
      ch7Lead: 'خيار إضافي للمحادثة الفورية من داخل برنامجك، وإدارة آمنة لمفاتيح المزوّدين والسحابة الهندسية.',
      ch7s1t: 'شات متعدد المزوّدين بالعربية RTL والإنجليزية',
      ch7s1d: 'تحدث مع موديلك عبر OpenAI أو Anthropic أو Gemini أو DeepSeek أو Ollama المحلي أو أي Custom API، مع جداول منسّقة وتراجع فوري.',
      ch7s2t: 'موصلات السحابة الهندسية (ACC و Speckle و Power BI و iTwin)',
      ch7s2d: 'أدخل مفاتيح Autodesk ACC و Speckle و Power BI و Bentley iTwin مرة واحدة ليتم تشفيرها محلياً باستخدام Windows DPAPI.',
      ch7s3t: 'طبقات الأمان المؤسسي',
      ch7s3d: 'وضع Secret Mode يخفي أسماء المشاريع والعملاء قبل خروجها للسحابة، وفاحص Prompt Injection يفحص نصوص CAD/Revit، وسياسة PathPolicy تحجب مجلدات النظام الحساسة.',
      ch8Pill: 'فيديو الشرح · يوتيوب',
      ch8Title: 'فيديو الشرح الكامل بالصورة (نفس فصول الدليل)',
      ch8Lead: 'شاهد الشرح الكامل بدقة Full HD 1080p بنفس ترتيب الفصول الثمانية الموجودة في الدليل المصوّر أعلاه.',
      vidComingTitle: 'فيديو الشرح قادم قريباً',
      vidComingDesc: 'سيتوفر قريباً فيديو شرح مرئي كامل بدقة Full HD 1080p يغطي جميع فصول هذا الدليل المصوّر خطوة بخطوة.',
      vidChaptersTitle: 'فصول الفيديو (مطابقة للدليل)',
      vc1: 'المقدمة وهيكلة BIMTunnel MCP Suite',
      vc2: 'التسطيب بضغطة واحدة وإعداد 8 عملاء AI',
      vc3: 'شرح أزرار الشريط السبعة (Start حتى Info)',
      vc4: 'الإعدادات العامة، البورت الذكي، و ↻ Reload',
      vc5: 'الأدوات، البروفايلات الثمانية، وصلاحيات Opt-In',
      vc6: 'سجل النشاط، التمييز 3D Highlight، والتراجع Undo',
      vc7: 'مشغّل سكربتات Python/C# وميزة Save as Skill',
      vc8: 'الشات المدمج، السحابة الهندسية، وربط البرامج معاً',
      ch9Pill: 'الفصل 09 · أسئلة وحلول سريعة',
      ch9Title: 'إجابات سريعة لأكثر الأسئلة شيوعاً',
      ch9Lead: 'حلول فورية لأغلب أسئلة التثبيت والاتصال في أقل من 30 ثانية.',
      q1: 'عميل الذكاء الاصطناعي لا يرى أدوات BIMTunnel بعد التثبيت — ما الحل؟',
      a1: 'أعد تشغيل عميل الذكاء الاصطناعي الخارجي (مثل Antigravity أو Claude Desktop أو Cursor أو Codex) مرة واحدة بعد التثبيت ليقرأ إعدادات MCP الجديدة، وتأكد من فتح أحد برامج الـ BIM/CAD أو استدعاء bimtunnel_list_sessions.',
      q2: 'ماذا يحدث عندما أغلق مشروع Revit أو Navisworks وأفتح مشروعاً جديداً أو نسختين معاً؟',
      a2: 'لا شيء يتعطل! عند ترك Application Port على 0 (الافتراضي)، يتخطى BIMTunnel المنافذ المشغولة تلقائياً ويحجز أول بورت متاح ويحدّث سجل النبضات كل ثانيتين ويعيد ربط البوابة تلقائياً بدون تعديل إعدادات عميل الذكاء الاصطناعي.',
      q3: 'هل أستطيع تغيير البورت أثناء تشغيل Revit أو AutoCAD بدون إغلاقهما؟',
      a3: 'نعم، افتح BIMTunnel -> Settings -> General، عدّل Gateway Base Port أو Application Port واحفظ ثم اضغط ↻ Reload ليُعاد الربط حيّاً فوراً بدون ريستارت.',
      q4: 'لماذا لا يوجد تبويب BIMTunnel داخل واجهة Bentley SYNCHRO 4D Pro؟',
      a4: 'هذا مقصود للحفاظ على نظافة مجلد Bentley؛ حيث يتصل BIMTunnel بـ SYNCHRO 4D Pro مباشرة عبر البوابة (UIA3/MFC + External Data + iTwin Cloud) بدون كتابة أي ملف DLL داخل مجلد Bentley مع إتاحة كل أدواته الثلاثين.',
      q5: 'ظهرت لي الشاشة الزرقاء "Windows protected your PC" (SmartScreen) عند تشغيل المثبّت — هل الملف آمن؟',
      a5: 'نعم، الملف آمن تماماً. لأن هذا الإصدار المجاني غير موقّع بعد بشهادة توقيع تجارية، يعرض Windows SmartScreen تحذير "Unknown publisher" تلقائياً لأي برنامج جديد حتى يبني سمعة تحميلات. اضغط More info ثم Run anyway، ويمكنك التحقق من بصمة SHA-256 المنشورة في صفحة التحميل قبل التشغيل.',
      q6: 'ماذا أفعل إذا قال لي الذكاء الاصطناعي "لا توجد أداة جاهزة لطلبك، لكن يمكنني كتابة سكربت لك"؟',
      a6: 'افتح BIMTunnel -> Settings -> Tools وفعّل صلاحية أدوات تشغيل C# و Python الاختيارية (execute_csharp و execute_script وأدوات المهارات — معطلة افتراضياً للأمان)، ومن Settings -> General فعّل UI Automation & Autopilot للمهام التي تتطلب التحكم في النوافذ. بعد ذلك اضغط Save settings ثم ↻ Reload ليتمكن الذكاء الاصطناعي من تنفيذ السكربتات مباشرة داخل مشروعك (ويمكنك حفظ أي سكربت ناجح عبر Save as Skill لاستخدامه بضغطة زر لاحقاً).',
      q7: 'ماذا أفعل إذا كنت أستخدم أداة أو برنامج ذكاء اصطناعي غير موجود في قائمة المثبّت؟',
      a7Intro: 'أي أداة ذكاء اصطناعي تدعم بروتوكول MCP القياسي (stdio) يمكن ربطها بـ BIMTunnel في ثوانٍ بإحدى طريقتين:',
      a7Opt1: 'الربط اليدوي: انسخ كود الإعداد التالي، واستبدل username باسم مستخدم ويندوز الخاص بك، ثم ضعه داخل ملف إعدادات MCP في البرنامج الذي تستخدمه.',
      a7Opt2: 'الربط عبر الذكاء الاصطناعي نفسه (الأسهل): انسخ الكود كما هو وأعطه لبرنامج الذكاء الاصطناعي في المحادثة واطلب منه ربط أداة BIMTunnel، وسيتعرّف تلقائياً على مسار جهازك ويضيف الإعداد بالصيغة المناسبة للبرنامج.',
      copyConfig: 'نسخ الكود',
      copiedConfig: 'تم النسخ!',
      copyright: '© 2026 علي عامر (BIMTunnel). جميع الحقوق محفوظة.',
      footerLicense: 'الترخيص'
    }
  };

  const GALLERY_SHOTS = [
    { src: './assets/screenshots/installer.png', titleEn: 'BIMTunnel Setup · v{{version}}', titleAr: 'واجهة التثبيت بضغطة واحدة · v{{version}}' },
    { src: './assets/screenshots/revit-general.png', titleEn: 'General Settings · Smart Port & ↻ Reload', titleAr: 'الإعدادات العامة · البورت الذكي و ↻ Reload' },
    { src: './assets/screenshots/revit-tools-expanded.png', titleEn: 'Tools & 8 Role-Based Profiles', titleAr: 'الأدوات والبروفايلات التخصصية الثمانية' },
    { src: './assets/screenshots/revit-activity.png', titleEn: 'Live Activity Log, 3D Highlight & Undo', titleAr: 'سجل النشاط الحي والتمييز والتراجع التراكمي' },
    { src: './assets/screenshots/scripts-runner.png', titleEn: 'Python (.py) & C# (.cs) Script Runner', titleAr: 'مشغّل سكربتات Python و C#' },
    { src: './assets/screenshots/scripts-saved-skills.png', titleEn: 'Saved Skills Library (Live MCP Tools)', titleAr: 'مكتبة المهارات المحفوظة كأدوات MCP' },
    { src: './assets/screenshots/ai-chat.png', titleEn: 'Optional Built-in AI Chat (EN & Arabic RTL)', titleAr: 'الشات المدمج الاختياري (إنجليزي وعربي RTL)' },
    { src: './assets/screenshots/ai-settings-custom.png', titleEn: 'AI Keys, Cloud CDE & Windows DPAPI', titleAr: 'مفاتيح المزوّدين والسحابة وتشفير DPAPI' }
  ];

  const state = {
    lang: document.documentElement.lang === 'ar' ? 'ar' : 'en',
    lightboxIndex: 0,
    video: { youtubeUrl: 'https://youtu.be/uEEbEghok1k', youtubeEmbedId: 'uEEbEghok1k', status: 'published' },
    release: {
      version: '1.0.0',
      fileName: 'BIMTunnel-Setup-1.0.0-win-x64.exe',
      downloadUrl: 'https://github.com/BIMTunnel/bimtunnel.github.io/releases/download/v1.0.0/BIMTunnel-Setup-1.0.0-win-x64.exe'
    }
  };

  function formatReleaseText(str) {
    if (typeof str !== 'string') return '';
    const ver = String(state.release.version || '1.0.0').replace(/^v/i, '');
    const file = state.release.fileName || `BIMTunnel-Setup-${ver}-win-x64.exe`;
    return str.replace(/\{\{version\}\}/g, ver).replace(/\{\{fileName\}\}/g, file);
  }

  function t(key) {
    return formatReleaseText((HELP_I18N[state.lang] || HELP_I18N.en)[key] || '');
  }

  function applyLang(lang, updateUrl) {
    state.lang = lang === 'ar' ? 'ar' : 'en';
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
    document.title = t('pageTitle');
    try { localStorage.setItem('bimtunnel_lang', state.lang); } catch (e) {}
    if (updateUrl && window.history && window.history.replaceState) {
      const url = new URL(window.location.href);
      url.searchParams.set('lang', state.lang);
      window.history.replaceState({}, '', url.toString());
    }
    document.querySelectorAll('[data-lang-select]').forEach((btn) => {
      const active = btn.getAttribute('data-lang-select') === state.lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const val = t(key);
      if (val) el.textContent = val;
    });
    renderVideoSlot();
    if (!document.getElementById('lightbox').hidden) updateLightbox();
  }

  function renderVideoSlot() {
    const frame = document.getElementById('video-player-frame');
    const heroBtn = document.getElementById('hero-youtube-btn');
    if (!frame) return;

    const embedId = (state.video.youtubeEmbedId || '').trim();
    const ytUrl = (state.video.youtubeUrl || '').trim();

    if (heroBtn) {
      if (ytUrl) {
        heroBtn.href = ytUrl;
        heroBtn.target = '_blank';
        heroBtn.rel = 'noopener noreferrer';
        heroBtn.querySelector('span').textContent = t('c2BtnWatch');
      } else {
        heroBtn.href = '#video-walkthrough';
        heroBtn.removeAttribute('target');
        heroBtn.removeAttribute('rel');
        heroBtn.querySelector('span').textContent = t('c2BtnSection');
      }
    }

    if (embedId) {
      frame.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(embedId)}?rel=0" title="BIMTunnel Walkthrough Video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
    } else {
      frame.innerHTML = `
        <span class="video-placeholder-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
        </span>
        <h3>${t('vidComingTitle')}</h3>
        <p>${t('vidComingDesc')}</p>
        ${ytUrl ? `<a href="${ytUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">${t('c2BtnWatch')}</a>` : ''}
      `;
    }
  }

  function updateLightbox() {
    const item = GALLERY_SHOTS[state.lightboxIndex] || GALLERY_SHOTS[0];
    const title = formatReleaseText(state.lang === 'ar' ? item.titleAr : item.titleEn);
    document.getElementById('lightbox-title').textContent = title;
    document.getElementById('lightbox-caption').textContent = `${state.lightboxIndex + 1} / ${GALLERY_SHOTS.length}`;
    const img = document.getElementById('lightbox-img');
    img.src = item.src;
    img.alt = title;
  }

  function applyReleaseUI() {
    const ver = String(state.release.version || '1.0.0').replace(/^v/i, '');
    const versionTag = `v${ver}`;
    const fileName = state.release.fileName || `BIMTunnel-Setup-${ver}-win-x64.exe`;

    const pill = document.getElementById('header-version-pill');
    if (pill) pill.textContent = versionTag;
    const figTitle = document.getElementById('setup-figure-title');
    if (figTitle) figTitle.textContent = `BIMTunnel Setup · ${versionTag}`;

    const dl = document.getElementById('header-download-link');
    if (dl && state.release.downloadUrl) {
      dl.href = state.release.downloadUrl;
      dl.setAttribute('download', fileName);
    }

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        `Complete illustrated step-by-step guide and Full HD video walkthrough for BIMTunnel MCP Suite ${versionTag} covering 1-click setup, every Ribbon button, Smart Auto-Port, Role Profiles, Undo HUD, and Save-as-Skill.`
      );
    }

    document.querySelectorAll('[data-copy-target]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const targetEl = document.getElementById(btn.getAttribute('data-copy-target'));
        if (!targetEl) return;
        const text = targetEl.textContent || '';
        try {
          await navigator.clipboard.writeText(text);
        } catch (e) {
          const ta = document.createElement('textarea');
          ta.value = text;
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
        }
        const label = btn.querySelector('span');
        if (label) {
          label.textContent = t('copiedConfig');
          setTimeout(() => { label.textContent = t('copyConfig'); }, 1800);
        }
      });
    });

    applyLang(state.lang, false);
  }

  function openLightbox(idx) {
    state.lightboxIndex = (idx + GALLERY_SHOTS.length) % GALLERY_SHOTS.length;
    updateLightbox();
    document.getElementById('lightbox').hidden = false;
    document.body.style.overflow = 'hidden';
    document.getElementById('lightbox-close').focus();
  }

  function closeLightbox() {
    document.getElementById('lightbox').hidden = true;
    document.body.style.overflow = '';
  }

  async function loadConfig() {
    try {
      const [cfgRes, latestRes] = await Promise.all([
        fetch('./site-config.json', { cache: 'no-store' }).catch(() => null),
        fetch('./latest.json', { cache: 'no-store' }).catch(() => null)
      ]);

      let cfg = null;
      if (cfgRes && cfgRes.ok) {
        cfg = await cfgRes.json();
        if (cfg.helpVideo) {
          state.video = cfg.helpVideo;
          renderVideoSlot();
        }
        if (cfg.fallbackRelease) {
          if (cfg.fallbackRelease.version) state.release.version = String(cfg.fallbackRelease.version).replace(/^v/i, '');
          if (cfg.fallbackRelease.fileName) state.release.fileName = cfg.fallbackRelease.fileName;
          if (cfg.fallbackRelease.downloadUrl) state.release.downloadUrl = cfg.fallbackRelease.downloadUrl;
        }
      }

      if (latestRes && latestRes.ok) {
        const latest = await latestRes.json();
        if (latest.version) state.release.version = String(latest.version).replace(/^v/i, '');
        if (latest.downloadUrl) {
          state.release.downloadUrl = latest.downloadUrl;
          const parts = String(latest.downloadUrl).split('/');
          if (parts.length && parts[parts.length - 1]) state.release.fileName = parts[parts.length - 1];
        }
      }

      applyReleaseUI();

      const isHostedOnline = /^https?:/i.test(window.location.protocol) && !/^(localhost|127\.0\.0\.1)$/i.test(window.location.hostname);
      if (cfg && cfg.autoFetchLatestRelease && isHostedOnline && cfg.githubOwner && cfg.githubRepo) {
        const ghRes = await fetch(`https://api.github.com/repos/${cfg.githubOwner}/${cfg.githubRepo}/releases?per_page=20`, {
          headers: { Accept: 'application/vnd.github+json' }
        });
        if (ghRes.ok) {
          const releases = await ghRes.json();
          if (Array.isArray(releases) && releases.length > 0) {
            const rel = releases.find((r) => !r.draft && !r.prerelease) || releases[0];
            const exeAsset = (rel?.assets || []).find((a) => /\.exe$/i.test(a.name));
            if (exeAsset) {
              state.release.version = String(rel.tag_name || state.release.version).replace(/^v/i, '');
              state.release.fileName = exeAsset.name;
              state.release.downloadUrl = exeAsset.browser_download_url;
              applyReleaseUI();
            }
          }
        }
      }
    } catch (e) {}
  }

  function init() {
    document.querySelectorAll('[data-lang-select]').forEach((btn) => {
      btn.addEventListener('click', () => applyLang(btn.getAttribute('data-lang-select'), true));
    });

    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobileDrawer = document.getElementById('mobile-drawer');
    if (mobileBtn && mobileDrawer) {
      mobileBtn.addEventListener('click', () => {
        const open = mobileDrawer.hidden;
        mobileDrawer.hidden = !open;
        mobileBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      mobileDrawer.querySelectorAll('a').forEach((a) => {
        a.addEventListener('click', () => {
          mobileDrawer.hidden = true;
          mobileBtn.setAttribute('aria-expanded', 'false');
        });
      });
    }

    document.querySelectorAll('[data-shot-idx]').forEach((el) => {
      el.addEventListener('click', () => openLightbox(Number(el.getAttribute('data-shot-idx'))));
    });
    document.getElementById('lightbox-close')?.addEventListener('click', closeLightbox);
    document.getElementById('lightbox-backdrop')?.addEventListener('click', closeLightbox);
    document.getElementById('lightbox-prev')?.addEventListener('click', () => {
      state.lightboxIndex = (state.lightboxIndex - 1 + GALLERY_SHOTS.length) % GALLERY_SHOTS.length;
      updateLightbox();
    });
    document.getElementById('lightbox-next')?.addEventListener('click', () => {
      state.lightboxIndex = (state.lightboxIndex + 1) % GALLERY_SHOTS.length;
      updateLightbox();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !document.getElementById('lightbox').hidden) closeLightbox();
      if (e.key === 'ArrowLeft' && !document.getElementById('lightbox').hidden) {
        state.lightboxIndex = (state.lightboxIndex - 1 + GALLERY_SHOTS.length) % GALLERY_SHOTS.length;
        updateLightbox();
      }
      if (e.key === 'ArrowRight' && !document.getElementById('lightbox').hidden) {
        state.lightboxIndex = (state.lightboxIndex + 1) % GALLERY_SHOTS.length;
        updateLightbox();
      }
    });

    // Scroll-spy for TOC & Header
    const header = document.getElementById('site-header');
    const tocLinks = Array.from(document.querySelectorAll('.help-toc-list a[href^="#"]'));
    const tocTargets = tocLinks
      .map((link) => ({ link, el: document.querySelector(link.getAttribute('href')) }))
      .filter((x) => x.el);

    const updateScroll = () => {
      header?.classList.toggle('is-scrolled', window.scrollY > 12);
      const probeY = window.scrollY + 150;
      let cur = tocTargets[0]?.link || null;
      for (const item of tocTargets) {
        if (item.el.offsetTop <= probeY) cur = item.link;
      }
      tocLinks.forEach((a) => a.classList.toggle('is-current', a === cur));
    };
    window.addEventListener('scroll', updateScroll, { passive: true });
    updateScroll();

    document.querySelectorAll('[data-copy-target]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const targetEl = document.getElementById(btn.getAttribute('data-copy-target'));
        if (!targetEl) return;
        const text = targetEl.textContent || '';
        try {
          await navigator.clipboard.writeText(text);
        } catch (e) {
          const ta = document.createElement('textarea');
          ta.value = text;
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
        }
        const label = btn.querySelector('span');
        if (label) {
          label.textContent = t('copiedConfig');
          setTimeout(() => { label.textContent = t('copyConfig'); }, 1800);
        }
      });
    });

    applyLang(state.lang, false);
    loadConfig();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
