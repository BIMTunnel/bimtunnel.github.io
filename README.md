<div align="center">

<img src="./assets/logo-infinity.png" alt="BIMTunnel Logo" width="92" />

# BIMTunnel MCP Suite

**Connect Autodesk Revit, Navisworks, AutoCAD, Civil 3D, Structural Detailing (ASD) & Bentley SYNCHRO 4D Pro to AI**  
*1,043 MCP Engineering Tools · Custom Python/C# Skills · Built-in Multi-Provider AI Chat · Live 3D Web Viewer*

[![Website](https://img.shields.io/badge/Official_Website-bimtunnel.github.io-00C2B8?style=for-the-badge)](https://bimtunnel.github.io/)
[![Latest Release](https://img.shields.io/github/v/release/BIMTunnel/bimtunnel.github.io?style=for-the-badge&color=0EA5E9)](https://github.com/BIMTunnel/bimtunnel.github.io/releases/latest)
[![Downloads](https://img.shields.io/github/downloads/BIMTunnel/bimtunnel.github.io/total?style=for-the-badge&color=10B981)](https://github.com/BIMTunnel/bimtunnel.github.io/releases)
[![Tools](https://img.shields.io/badge/MCP_Tools-1%2C043-6366F1?style=for-the-badge)](https://bimtunnel.github.io/#tools)
[![Platform](https://img.shields.io/badge/Platform-Windows_x64-1E293B?style=for-the-badge)](https://github.com/BIMTunnel/bimtunnel.github.io/releases/latest)
[![Built with C# / .NET](https://img.shields.io/badge/Built_with-C%23_%2F_.NET-512BD4?style=for-the-badge&logo=dotnet&logoColor=white)](https://bimtunnel.github.io/)
[![Help Guide](https://img.shields.io/badge/Help_%26_Guide-Illustrated-F59E0B?style=for-the-badge)](https://bimtunnel.github.io/help.html)

**[Official Website](https://bimtunnel.github.io/)** · **[Download Latest Installer](https://github.com/BIMTunnel/bimtunnel.github.io/releases/latest)** · **[Illustrated Help Guide](https://bimtunnel.github.io/help.html)** · **[YouTube Walkthrough](https://youtu.be/uEEbEghok1k)** · **[Report an Issue](https://github.com/BIMTunnel/bimtunnel.github.io/issues)** · **[العربية](#نظرة-سريعة-بالعربية)**

</div>

---

## Overview

**BIMTunnel MCP Suite** unifies live **Autodesk Revit**, **Navisworks**, **AutoCAD**, **Civil 3D / Plant 3D / Map 3D**, **Autodesk Structural Detailing (ASD)**, and **Bentley SYNCHRO 4D Pro** sessions — together with **OpenBIM IFC**, **Multi-CAD**, **CSI ETABS / SAFE / SAP2000**, and **Cloud CDE** connectors — behind a single, fast **Model Context Protocol (MCP)** Gateway.

Instead of being limited to a single fragile plugin script that stalls on the first modal dialog, BIMTunnel connects seamlessly with **Antigravity**, **Claude Desktop**, **Claude Code**, **Cursor**, **Codex**, **OpenCode**, **Windsurf**, and any standard MCP client (or its optional built-in AI Chat) with enterprise-grade local security.

<div align="center">
  <img src="./assets/screenshots/installer.png" alt="BIMTunnel Setup 1-Click Installer" width="840" />
</div>

<details>
<summary><b>View More Interface Screenshots (Settings, 1,043 Tool Catalog, Built-in AI Chat, Python/C# Skills Runner)</b></summary>
<br />

| General Settings & Profiles | 1,043 MCP Tools & Search |
| :---: | :---: |
| <img src="./assets/screenshots/revit-general.png" alt="BIMTunnel General Settings" width="420" /> | <img src="./assets/screenshots/revit-tools-expanded.png" alt="BIMTunnel Tools Catalog" width="420" /> |

| Built-in Multi-Provider AI Chat | Python / C# Skills Runner |
| :---: | :---: |
| <img src="./assets/screenshots/ai-chat.png" alt="BIMTunnel AI Chat" width="420" /> | <img src="./assets/screenshots/scripts-runner.png" alt="BIMTunnel Scripts and Skills Runner" width="420" /> |

</details>

---

## Supported Platforms & Tool Catalog (`1,043` Tools)

| Platform | Supported Versions & Runtimes | Registered Tools |
| :--- | :--- | :---: |
| **Autodesk Revit** | `2020–2024` (`.NET 4.8`), `2025` (`.NET 8`), `2026` (`.NET 8`, `2026.5+` `.NET 10`), `2027` (`.NET 10`) | **636** |
| **AutoCAD · Civil 3D · Plant 3D · Map 3D · ASD** | AutoCAD/C3D `2020–2027` + Structural Detailing `2014–2015` | **217** |
| **Autodesk Navisworks Manage / Simulate** | `2020–2027` (`.NET 4.8`; Clash Detective requires Manage) | **132** |
| **Bentley SYNCHRO 4D Pro** | `2023 (6.5.2+)` – `2026+` & legacy `SYNCHRO Pro` *(zero DLLs written inside Bentley's install folder)* | **30** |
| **BIMTunnel Gateway, Multi-CAD, IFC & Security** | Unified Gateway, Batch/Parallel, Offline `.nwc`/`.ifc`, ACC, Speckle, Power BI, UIA3 | **28** |
| **Total Registered MCP Tools** | **1,007 enabled by default** + **36 opt-in** *(Dynamo / Code Exec / Advanced)* | **1,043** |

---

## Key Highlights

- **Zero-Restart Live Port & Session Switching**: Change ports live in Settings and click **Reload** without closing Revit/AutoCAD/Navisworks. Automatically skips occupied ports across side-by-side versions (`2020–2027`).
- **Cross-Application BIM Workflows**:
  - **Navisworks -> Revit**: Read active clashes and element IDs, cluster by root cause, place verified void openings in live Revit, and confirm zero residual 3D overlap.
  - **AutoCAD -> Revit**: Extract grids, structural geometry, and `BCRCHK` rebar tables without exploding DWGs.
  - **OpenBIM & Multi-CAD**: 20-tool IFC-to-native-Revit rebuild, offline `.dwg`/`.dxf`/`.nwc`/`.ifc` inspection, and connectors for `BricsCAD`, `ZWCAD`, `GstarCAD`, `Rhino`, `SolidWorks`, `Tekla`, `ETABS/SAFE/SAP2000`, and `Unreal Engine 5`.
- **Triple Anti-Freeze Protection & Safe UI Autopilot**: Non-destructive `RevitFailureAutopilot`, AutoCAD `CadSysVarGuard` (suppresses modal prompts and restores system variables), plus a warm UIA3 automation helper with `40ms` round-trip and sleep prevention.
- **8 Role-Based Profiles & Facade Mode**: Filter tools by discipline (`Full`, `Compact Core`, `Architecture`, `Structural`, `MEP`, `CAD & Civil 3D`, `QA/QC & Delivery`, `4D/5D SYNCHRO`) or enable Facade Discovery for lightweight/local LLMs (`Ollama`, `Qwen`).
- **Custom Python / C# Skills & Live Undo HUD**: Run `.py` or `.cs` automation on your open model and click **Save as Skill** to turn it into a permanent Ribbon button + MCP tool, backed by a floating **Activity HUD** with 1-click **Highlight** and **Undo**.
- **Enterprise Security & Offline-Ready Help**: Localhost-only loopback (`127.0.0.1`), `PathPolicy` traversal guard, DPAPI **Secret Mode** pseudonymization, prompt-injection scanner, `HMAC-SHA256` audit log, `SHA-256` verified updates, and built-in offline illustrated Help Center fallback.

---

## Quick Start (3 Steps)

1. **Download & Run Installer**: Grab the latest `BIMTunnel-Setup-*-win-x64.exe` from the **[Official Website](https://bimtunnel.github.io/)** or **[GitHub Releases](https://github.com/BIMTunnel/bimtunnel.github.io/releases/latest)** *(Windows x64)*.
2. **Select Hosts & MCP Clients**: Pick your installed BIM/CAD apps and AI clients (supports 1-click auto-configuration for `Antigravity`, `Claude Desktop`, `Claude Code`, `Cursor`, `Codex`, `OpenCode`, `Windsurf`, and `VS Code`), then click **Install**.
3. **Open Your BIM/CAD App & Connect**: Look for the **BIMTunnel** ribbon tab (`Start | Stop | Scripts | Chat | Settings | Help | Info`) and prompt your AI assistant!

Need walkthroughs or troubleshooting? Visit the **[Illustrated Bilingual Help Guide](https://bimtunnel.github.io/help.html)**.

---

<div dir="rtl" align="right">

## نظرة سريعة بالعربية

منصة **BIMTunnel MCP Suite** تربط برامج الـ **BIM** و الـ **CAD** والجدولة الزمنية مباشرةً بالذكاء الاصطناعي عبر بروتوكول **MCP** من خلال **1,043 أداة هندسية متخصصة**، مع مساعد شات مدمج اختياري ونظام مهارات (**Python / C#**) بضغطة زر.

- **البرامج المدعومة**: **Autodesk Revit** (`2020–2027`)، **AutoCAD & Civil 3D & Plant & Map & ASD**، **Navisworks Manage / Simulate** (`2020–2027`)، و **Bentley SYNCHRO 4D Pro** بدون كتابة أي ملفات داخل مجلد تثبيت Bentley.
- **التحميل المباشر والموقع الرسمي**: افتح [**الموقع الرسمي BIMTunnel**](https://bimtunnel.github.io/) أو صفحة [**الإصدارات والتحميل**](https://github.com/BIMTunnel/bimtunnel.github.io/releases/latest) لتنزيل أحدث نسخة (`Windows x64`) والتحقق من بصمة `SHA-256`.
- **الشرح والدليل المصوّر**: تصفح [**دليل الاستخدام والشرح الكامل**](https://bimtunnel.github.io/help.html) باللغتين العربية والإنجليزية، أو شاهد [**فيديو الشرح الكامل على يوتيوب**](https://youtu.be/uEEbEghok1k).
- **المميزات الرئيسية**: ربط حي بدون إعادة تشغيل البرامج، نقل البيانات بين `AutoCAD` و `Navisworks` و `Revit`، إعادة بناء `IFC` لعناصر Revit أصلية، أوتوبايلوت ذكي لمنع تجمّد البرامج، بروفايلات تخصصية ووضع `Facade` لتخفيف حمل الأدوات، وحماية خصوصية المشاريع عبر `Secret Mode (DPAPI)` وشريط التراجع الحي (`Activity HUD`).

</div>

---

## Author & Support

Developed by **Ali Amer** — Structural BIM Engineer

- **Website**: [bimtunnel.github.io](https://bimtunnel.github.io/)
- **LinkedIn**: [linkedin.com/in/aly-amer](https://www.linkedin.com/in/aly-amer/)
- **Email**: [alyamer24@gmail.com](mailto:alyamer24@gmail.com)
- **WhatsApp**: [+201024461970](https://wa.me/201024461970)
- **Bug Reports & Feature Requests**: [GitHub Issues](https://github.com/BIMTunnel/bimtunnel.github.io/issues)

---

## License & Repository Notice

This public repository hosts the official BIMTunnel website, interactive tool catalog, bilingual Help Center, update feed (`latest.json`), and SHA-256 verified Windows installer releases. The software source code is **not** published. **BIMTunnel MCP Suite** is proprietary software — see the **[LICENSE](./LICENSE)** file for full terms. Copyright © 2026 **Ali Amer (BIMTunnel)**. All rights reserved.
