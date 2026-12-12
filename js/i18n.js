/**
 * OMAR YASSER — PORTFOLIO i18n (Internationalization) SYSTEM
 * Arabic-first with English toggle
 * Handles: translations, RTL/LTR, localStorage, meta tags, aria-labels
 */

const i18n = (() => {
  'use strict';

  // ─── Translation Data ───────────────────────────────────────────────
  const translations = {

    // ── META & SEO ──
    'meta.title': {
      ar: 'Omar Yasser | Automation Developer',
      en: 'Omar Yasser | Automation Developer'
    },
    'meta.description': {
      ar: 'بورتفوليو Omar Yasser، مطوّر أتمتة متخصص في بناء حلول عملية لـ Web Scraping و Browser Automation ومعالجة البيانات باستخدام Python.',
      en: 'Portfolio of Omar Yasser, Automation Developer. Building practical automation, web scraping, browser automation, and data-processing solutions that reduce repetitive manual work.'
    },
    'meta.og.title': {
      ar: 'Omar Yasser | Automation Developer',
      en: 'Omar Yasser | Automation Developer'
    },
    'meta.og.description': {
      ar: 'حلول عملية للأتمتة باستخدام Python: من Web Scraping و Browser Automation إلى معالجة البيانات وتحويل المهام اليدوية إلى workflows أكثر كفاءة.',
      en: 'Practical Python automation, web scraping, browser automation, and data-processing solutions that turn repetitive manual tasks into efficient workflows.'
    },

    // ── HEADER / NAV ──
    'nav.home': { ar: 'الرئيسية', en: 'Home' },
    'nav.about': { ar: 'عنّي', en: 'About' },
    'nav.skills': { ar: 'المهارات', en: 'Skills' },
    'nav.projects': { ar: 'المشاريع', en: 'Projects' },
    'nav.experience': { ar: 'الخبرات', en: 'Experience' },
    'nav.services': { ar: 'الخدمات', en: 'Services' },
    'nav.contact': { ar: 'تواصل معي', en: 'Contact' },
    'header.logo.badge': { ar: 'Automation Dev', en: 'Automation Dev' },

    // ── HERO ──
    'hero.status': {
      ar: 'متاح لمشاريع Automation & Scraping',
      en: 'Available for Automation & Scraping Projects'
    },
    'hero.greeting': {
      ar: 'أنا <span class="text-gradient">Omar Yasser</span>',
      en: 'Hi, I\'m <span class="text-gradient">Omar Yasser</span>'
    },
    'hero.role': { ar: 'Automation Developer', en: 'Automation Developer' },
    'hero.description': {
      ar: 'أطوّر حلولًا عملية للأتمتة، و Web Scraping، و Browser Automation، ومعالجة البيانات باستخدام Python — لتحويل المهام المتكررة إلى workflows أكثر كفاءة وتنظيمًا.',
      en: 'Building practical automation, web scraping, browser automation, and data-processing solutions with Python that turn repetitive manual tasks into efficient, organized workflows.'
    },
    'hero.btn.projects': { ar: 'عرض المشاريع', en: 'View Projects' },
    'hero.btn.contact': { ar: 'تواصل معي', en: 'Contact Me' },

    // Hero terminal (keep code LTR always, but translate footer labels)
    'hero.terminal.status.label': { ar: 'الحالة:', en: 'Status:' },
    'hero.terminal.status.value': { ar: 'Online & Operational', en: 'Online & Operational' },
    'hero.terminal.tasks.label': { ar: 'المهام:', en: 'Tasks:' },
    'hero.terminal.tasks.value': { ar: 'Automated', en: 'Automated' },

    // ── ABOUT ──
    'about.subtitle': { ar: 'الخلفية والرؤية', en: 'Background & Philosophy' },
    'about.title': { ar: 'عنّي', en: 'About Me' },
    'about.status.badge': { ar: 'Automation Focused', en: 'Automation Focused' },
    'about.profile.name': { ar: 'Omar Yasser', en: 'Omar Yasser' },
    'about.profile.tagline': { ar: 'Automation Developer', en: 'Automation Developer' },
    'about.stat.focus.title': { ar: 'التركيز', en: 'Focus' },
    'about.stat.focus.value': { ar: 'Automation & Scraping', en: 'Automation & Scraping' },
    'about.stat.approach.title': { ar: 'المنهجية', en: 'Approach' },
    'about.stat.approach.value': { ar: 'حل المشكلات بشكل عملي', en: 'Practical Problem Solving' },
    'about.quote': {
      ar: 'التكنولوجيا تكون أكثر فائدة عندما تزيل العمل المتكرر وتجعل العمليات أسرع وأكثر تنظيمًا وسهولة في الإدارة.',
      en: 'Technology is most useful when it removes repetitive work and makes processes faster, more organized, and easier to manage.'
    },
    'about.body.p1': {
      ar: 'أنا مطوّر Python متخصص في الأتمتة، و Web Scraping، و Browser Automation، ومعالجة البيانات. أبني أدوات وسكربتات عملية مصممة للقضاء على الاختناقات اليدوية في العمليات التجارية اليومية.',
      en: 'I am a Python developer focused on automation, web scraping, browser automation, and data processing. I build practical tools and scripts designed to eliminate manual bottlenecks in everyday business operations and online workflows.'
    },
    'about.body.p2': {
      ar: 'بدلاً من التعامل مع البرمجة كتمرين نظري، عملي مبني على حل المشكلات بشكل عملي — من استخراج بيانات نظيفة من الويب، وأتمتة مهام المتصفح، وتنظيم مجلدات الملفات، إلى تحويل البيانات الخام لوثائق جاهزة للاستخدام.',
      en: 'Rather than treating programming as an abstract exercise, my work is driven by hands-on problem solving—extracting clean datasets from the web, automating browser tasks, organizing chaotic file directories, and turning raw data into ready-to-use business documents.'
    },
    'about.areas.title': { ar: 'مجالات التركيز الأساسية', en: 'Core Focus Areas' },
    'about.area.1': { ar: 'أتمتة Workflows للمستقلين', en: 'Freelancer Workflow Automation' },
    'about.area.2': { ar: 'استخراج بيانات المتاجر الإلكترونية', en: 'E-commerce Data Extraction' },
    'about.area.3': { ar: 'إنشاء كتالوجات PDF تلقائيًا', en: 'Automated PDF Catalog Generation' },
    'about.area.4': { ar: 'Browser Automation & Playwright', en: 'Browser Automation & Playwright' },
    'about.area.5': { ar: 'أدوات إدارة الملفات والمجلدات', en: 'File & Folder Management Tools' },
    'about.area.6': { ar: 'Workflows للمستندات والبيانات', en: 'Document & Data Workflows' },
    'about.tools.label': { ar: 'الأدوات الأساسية:', en: 'Primary Stack:' },

    // ── SKILLS ──
    'skills.subtitle': { ar: 'القدرات التقنية', en: 'Technical Capabilities' },
    'skills.title': { ar: 'المهارات والأدوات', en: 'Skills & Toolkit' },
    'skills.lead': {
      ar: 'تصنيفات منظمة تعكس الخبرة العملية في الأتمتة، و Scraping، ومعالجة البيانات.',
      en: 'Organized categories reflecting hands-on implementation across automation, scraping, and data processing.'
    },
    'skills.cat1.title': { ar: 'Web Automation', en: 'Web Automation' },
    'skills.cat1.s1': { ar: 'Playwright', en: 'Playwright' },
    'skills.cat1.s2': { ar: 'Browser Automation', en: 'Browser Automation' },
    'skills.cat1.s3': { ar: 'Form Submission', en: 'Form Submission' },
    'skills.cat2.title': { ar: 'Web Scraping', en: 'Web Scraping' },
    'skills.cat2.s1': { ar: 'Requests', en: 'Requests' },
    'skills.cat2.s2': { ar: 'Playwright', en: 'Playwright' },
    'skills.cat2.s3': { ar: 'Data Extraction', en: 'Data Extraction' },
    'skills.cat3.title': { ar: 'Data Processing', en: 'Data Processing' },
    'skills.cat3.s1': { ar: 'Pandas', en: 'Pandas' },
    'skills.cat3.s2': { ar: 'CSV', en: 'CSV' },
    'skills.cat3.s3': { ar: 'Data Cleaning', en: 'Data Cleaning' },
    'skills.cat4.title': { ar: 'التقارير والمستندات', en: 'Reports & Documents' },
    'skills.cat4.s1': { ar: 'ReportLab', en: 'ReportLab' },
    'skills.cat4.s2': { ar: 'PDF Generation', en: 'PDF Generation' },
    'skills.cat4.s3': { ar: 'Automated Reports', en: 'Automated Reports' },

    // ── PROJECTS ──
    'projects.subtitle': { ar: 'دراسات حالة واقعية', en: 'Real-World Case Studies' },
    'projects.title': { ar: 'المشاريع ودراسات الحالة', en: 'Projects & Case Studies' },
    'projects.lead': {
      ar: 'أدوات أتمتة، و Web Scrapers، و Data Pipelines مبنية لحل مشاكل عملية.',
      en: 'Proven automation tools, web scrapers, and data pipelines built to solve practical business problems.'
    },
    'projects.loading': { ar: 'جارٍ تحميل المشاريع...', en: 'Loading projects...' },
    'projects.badge.casestudy': { ar: 'دراسة حالة', en: 'Case Study' },

    // FPM Project
    'projects.fpm.title': { ar: 'Freelancer Projects Manager — FPM', en: 'Freelancer Projects Manager — FPM' },
    'projects.fpm.type': { ar: 'أداة أتمتة سطح المكتب وإدارة Workflows', en: 'Desktop Automation & Workflow Tool' },
    'projects.fpm.problem.label': { ar: 'المشكلة', en: 'Problem' },
    'projects.fpm.problem.text': {
      ar: 'يخسر المستقلون وقتًا كبيرًا في إنشاء مجلدات العملاء يدويًا، وإدارة المراجعات والإصدارات بشكل عشوائي، وتجهيز حزم التسليم لكل مشروع بشكل متكرر.',
      en: 'Freelancers lose significant billable time manually creating client directories, mismanaging revisions and version confusion, and manually compiling delivery packages for every project.'
    },
    'projects.fpm.solution.label': { ar: 'الحل', en: 'Solution' },
    'projects.fpm.solution.text': {
      ar: 'تطبيق Python مستقل لسطح المكتب يقوم تلقائيًا بإنشاء هيكل مجلدات موحد للعملاء، وتتبع المراجعات والإصدارات، وتجميع ملفات العميل المكتملة في حزمة ZIP نظيفة بنقرة واحدة.',
      en: 'A standalone Python desktop application that automatically scaffolds standardized client folder hierarchies, tracks version revisions, and packages completed client files into a clean ZIP bundle with one click.'
    },
    'projects.fpm.result.label': { ar: 'النتيجة والأثر', en: 'Result & Impact' },
    'projects.fpm.result.text': {
      ar: 'تم إلغاء إعداد المجلدات اليدوي بالكامل، وإزالة مخاطر تسليم إصدارات خاطئة، وتقليل وقت تجهيز المشروع من 15 دقيقة إلى نقرة واحدة.',
      en: 'Eliminated manual folder setup entirely, removed risk of delivering wrong file versions, and cut project packaging time from 15 minutes down to a single click.'
    },
    'projects.fpm.features.title': { ar: 'القدرات الأساسية:', en: 'Core Capabilities:' },
    'projects.fpm.feature.1': {
      ar: 'إنشاء تلقائي لهيكل المجلدات والمسارات',
      en: 'Automated project folder & directory structure creation'
    },
    'projects.fpm.feature.2': {
      ar: 'إدارة منظمة للإصدارات وتتبع المراجعات',
      en: 'Systematic version management & revision tracking'
    },
    'projects.fpm.feature.3': {
      ar: 'إنشاء حزمة ZIP تلقائية بنقرة واحدة لتسليم العميل',
      en: 'One-click automated ZIP package generation for client delivery'
    },
    'projects.fpm.feature.4': {
      ar: 'تكامل مع قائمة السياق في Windows للوصول الفوري',
      en: 'Windows context-menu integration for instant access'
    },
    'projects.btn.github': { ar: 'عرض على GitHub', en: 'View on GitHub' },

    // PDF Catalog Project
    'projects.pdf.title': { ar: 'Automated Product PDF Catalog', en: 'Automated Product PDF Catalog' },
    'projects.pdf.type': { ar: 'خط إنتاج Scraping ومستندات متكامل', en: 'End-to-End Scraping & Document Pipeline' },
    'projects.pdf.problem.label': { ar: 'المشكلة', en: 'Problem' },
    'projects.pdf.problem.text': {
      ar: 'جمع معلومات المنتجات والأسعار والصور يدويًا من المتاجر الإلكترونية لتنسيق كتالوجات PDF عملية متكررة جدًا، وعرضة لأخطاء النسخ واللصق، وتستغرق ساعات من العمل اليدوي لكل كتالوج.',
      en: 'Manually collecting product information, prices, and images from e-commerce stores to format print/PDF catalogs is highly repetitive, prone to copy-paste errors, and takes hours of manual work per catalog.'
    },
    'projects.pdf.solution.label': { ar: 'الحل', en: 'Solution' },
    'projects.pdf.solution.text': {
      ar: 'نظام أتمتة متكامل بـ Python يقوم بسحب بيانات المنتجات الحية عبر Playwright و Requests، وتنظيم السجلات والتحقق منها باستخدام Pandas، وإنشاء كتالوجات PDF جاهزة للنشر عبر ReportLab مع دعم كامل لـ RTL العربي.',
      en: 'An automated Python workflow that scrapes live product data and assets via Playwright & Requests, structures and validates records with Pandas, and generates publication-ready PDF catalogs via ReportLab with Arabic RTL support.'
    },
    'projects.pdf.result.label': { ar: 'النتيجة والأثر', en: 'Result & Impact' },
    'projects.pdf.result.text': {
      ar: 'تقليل وقت إنشاء الكتالوج من أكثر من 4 ساعات من التجميع اليدوي إلى أقل من دقيقتين من التنفيذ التلقائي، مع دقة بيانات 100% وتصميم احترافي موحد.',
      en: 'Reduced catalog generation time from 4+ hours of manual assembly down to under 2 minutes of automated execution, with 100% data accuracy and consistent professional layout.'
    },
    'projects.pdf.features.title': { ar: 'القدرات الأساسية:', en: 'Core Capabilities:' },
    'projects.pdf.feature.1': {
      ar: 'تصميم شبكي تلقائي مع بطاقات منتجات ديناميكية',
      en: 'Automated grid layout with dynamic product cards'
    },
    'projects.pdf.feature.2': {
      ar: 'تحميل الصور ديناميكيًا وتضمينها بأبعاد متناسقة',
      en: 'Dynamic image downloading and proportional embedding'
    },
    'projects.pdf.feature.3': {
      ar: 'معالجة كاملة للنص العربي ودعم RTL',
      en: 'Full Arabic text reshaping & right-to-left (RTL) support'
    },
    'projects.pdf.feature.4': {
      ar: 'تنسيق العملات ديناميكيًا وترقيم صفحات الكتالوج',
      en: 'Dynamic currency formatting and catalog pagination'
    },

    // Pipeline diagram
    'projects.pdf.pipe.1': { ar: 'الموقع', en: 'Website' },
    'projects.pdf.pipe.2': { ar: 'Scraping', en: 'Scraping' },
    'projects.pdf.pipe.3': { ar: 'Pandas Clean', en: 'Pandas Clean' },
    'projects.pdf.pipe.4': { ar: 'PDF Catalog', en: 'PDF Catalog' },

    // ── EXPERIENCE ──
    'exp.subtitle': { ar: 'المسار العملي', en: 'Practical Journey' },
    'exp.title': { ar: 'الخبرة العملية في التطوير', en: 'Hands-on Development Experience' },
    'exp.lead': {
      ar: 'نظرة شفافة على مجالات تركيزي التقني، وبناء المشاريع المستقلة، والتعلّم المستمر.',
      en: 'A transparent look at my technical focus areas, independent project building, and continuous learning.'
    },

    // Timeline 1
    'exp.t1.title': { ar: 'تطوير أتمتة بـ Python', en: 'Python Automation Development' },
    'exp.t1.badge': { ar: 'تطوير عملي', en: 'Hands-on Development' },
    'exp.t1.type': { ar: 'مشاريع عملية', en: 'Practical Projects' },
    'exp.t1.desc': {
      ar: 'التركيز على بناء أدوات Python عملية تبسط سير العمل، وتنظم بيئات العمل المحلية، وتلغي المهام التشغيلية المتكررة.',
      en: 'Focus on engineering practical Python tools that simplify workflows, organize local environments, and eliminate repetitive operational tasks.'
    },
    'exp.t1.b1': {
      ar: 'بناء أدوات أتمتة مخصصة للمستقلين و Workflows المحلية',
      en: 'Building custom automation tools for freelancer and local workflows'
    },
    'exp.t1.b2': {
      ar: 'أتمتة إدارة الملفات والمجلدات والإصدارات',
      en: 'Automating file, directory, and version management pipelines'
    },
    'exp.t1.b3': {
      ar: 'تطوير حزم أدوات مساعدة قابلة لإعادة الاستخدام بـ Python',
      en: 'Developing modular, reusable utility packages in Python'
    },
    'exp.t1.b4': {
      ar: 'تحزيم تطبيقات قابلة للتنفيذ باستخدام PyInstaller',
      en: 'Packaging standalone executable applications using PyInstaller'
    },

    // Timeline 2
    'exp.t2.title': { ar: 'Web Scraping واستخراج البيانات', en: 'Web Scraping & Data Extraction' },
    'exp.t2.badge': { ar: 'مشاريع عملية', en: 'Hands-on Projects' },
    'exp.t2.type': { ar: 'Data Workflows', en: 'Data Workflows' },
    'exp.t2.desc': {
      ar: 'جمع وتنظيم المعلومات المبعثرة على الويب وتحويلها إلى مجموعات بيانات موثوقة للتحليل العملي وتجميع المستندات.',
      en: 'Collecting and structuring scattered web information into reliable datasets for practical analysis and document compilation.'
    },
    'exp.t2.b1': {
      ar: 'تطوير scrapers متعددة الصفحات والتصنيفات لمتاجر E-commerce',
      en: 'Developing multi-page and multi-category e-commerce scrapers'
    },
    'exp.t2.b2': {
      ar: 'استخراج بيانات JSON-LD المدمجة والبيانات المهيكلة',
      en: 'Extracting embedded JSON-LD and structured data payloads'
    },
    'exp.t2.b3': {
      ar: 'التعامل مع الترقيم والحماية ضد Scraping وتحديد معدل الطلبات',
      en: 'Handling pagination, anti-scraping hurdles, and request rate-limiting'
    },
    'exp.t2.b4': {
      ar: 'معالجة وتنظيف وتصدير بيانات المنتجات إلى ملفات CSV منظمة',
      en: 'Processing, cleaning, and exporting product data into structured CSV files'
    },

    // Timeline 3
    'exp.t3.title': { ar: 'Browser Automation', en: 'Browser Automation' },
    'exp.t3.badge': { ar: 'مشاريع مستقلة', en: 'Independent Projects' },
    'exp.t3.type': { ar: 'تعلّم وتطوير مستمر', en: 'Ongoing Learning & Development' },
    'exp.t3.desc': {
      ar: 'استخدام Playwright للتنقل برمجيًا في المواقع الحديثة، والتفاعل مع العناصر الديناميكية، وأتمتة مهام المتصفح.',
      en: 'Leveraging Playwright to programmatically navigate modern websites, interact with dynamic elements, and automate browser tasks.'
    },
    'exp.t3.b1': {
      ar: 'أتمتة التنقل بالمواقع، وإرسال النماذج، وخطوات المصادقة',
      en: 'Automating web navigation, form submissions, and authentication steps'
    },
    'exp.t3.b2': {
      ar: 'التعامل مع عناصر الويب المعقدة، والقوائم الديناميكية، ورفع الملفات',
      en: 'Handling complex web elements, dynamic dropdowns, and file uploads'
    },
    'exp.t3.b3': {
      ar: 'تنسيق مهام كشف وتحميل PDF تلقائيًا بشكل مجمّع',
      en: 'Orchestrating automated PDF detection and batch download tasks'
    },
    'exp.t3.b4': {
      ar: 'تصميم browser workflows مرنة مع استراتيجيات انتظار صريحة',
      en: 'Designing resilient browser workflows with explicit waiting strategies'
    },

    // ── SERVICES ──
    'services.subtitle': { ar: 'كيف أقدر أساعدك', en: 'What I Can Help With' },
    'services.title': { ar: 'الخدمات', en: 'Practical Services' },
    'services.lead': {
      ar: 'حلول واقعية تركّز على المشكلة لمساعدة الشركات على توفير الوقت وتقليل العمل اليدوي.',
      en: 'Realistic, problem-focused solutions to help businesses save time and reduce manual workload.'
    },

    // Service 1: Web Scraping
    'services.s1.title': { ar: 'Web Scraping', en: 'Web Scraping' },
    'services.s1.summary': {
      ar: 'استخراج بيانات منظمة من المواقع وتحويل البيانات المبعثرة إلى مجموعات بيانات جاهزة للاستخدام.',
      en: 'Extract structured information from websites and turn scattered web data into organized, ready-to-use datasets.'
    },
    'services.s1.l1': { ar: 'استخراج بيانات المنتجات والكتالوجات', en: 'Product & catalog data extraction' },
    'services.s1.l2': { ar: 'بيانات مراقبة الأسعار والمخزون', en: 'Pricing and inventory monitoring data' },
    'services.s1.l3': { ar: 'استخراج محتوى المواقع والمقالات', en: 'Website content and article extraction' },
    'services.s1.l4': { ar: 'زحف متعدد الصفحات والتصنيفات', en: 'Multi-page & multi-category crawling' },

    // Service 2: Web Automation
    'services.s2.title': { ar: 'Web Automation', en: 'Web Automation' },
    'services.s2.summary': {
      ar: 'أتمتة المهام المتكررة في المتصفح باستخدام Python و Playwright لتوفير ساعات من العمل اليدوي.',
      en: 'Automate repetitive browser-based tasks using Python and Playwright to save hours of manual clicking and entry.'
    },
    'services.s2.l1': { ar: 'التفاعلات والتنقل الروتيني بالمواقع', en: 'Routine website interactions & navigation' },
    'services.s2.l2': { ar: 'ملء النماذج والإرسال المجمّع', en: 'Form filling & batch submissions' },
    'services.s2.l3': { ar: 'رفع وتحميل الملفات تلقائيًا', en: 'Automated file uploads and downloads' },
    'services.s2.l4': { ar: 'أتمتة مسارات العمل متعددة الخطوات', en: 'Automated multi-step portal workflows' },

    // Service 3: Business Process Automation
    'services.s3.title': { ar: 'Business Process Automation', en: 'Business Process Automation' },
    'services.s3.summary': {
      ar: 'بناء أدوات Python خفيفة لتقليل العمل اليدوي المتكرر في العمليات اليومية وسير عمل الملفات.',
      en: 'Build lightweight Python tools that reduce repetitive manual work in day-to-day operations and file workflows.'
    },
    'services.s3.l1': { ar: 'أدوات تنظيم الملفات والمجلدات المحلية', en: 'Local file & folder organization tools' },
    'services.s3.l2': { ar: 'تجميع المشاريع وأرشفتها تلقائيًا', en: 'Automated project packaging & archiving' },
    'services.s3.l3': { ar: 'سكربتات صيانة مجدولة تعمل في الخلفية', en: 'Scheduled background maintenance scripts' },
    'services.s3.l4': { ar: 'إلغاء المهام المتكررة على سطح المكتب', en: 'Repetitive desktop task elimination' },

    // Service 4: Data Processing & Reports
    'services.s4.title': { ar: 'Data Processing & Reports', en: 'Data Processing & Reports' },
    'services.s4.summary': {
      ar: 'تحويل البيانات الخام المستخرجة إلى جداول بيانات نظيفة ومستندات أعمال منسقة ومؤتمتة.',
      en: 'Transform raw collected data into clean spreadsheets and well-formatted, automated business documents.'
    },
    'services.s4.l1': { ar: 'تنظيف بيانات CSV و Excel باستخدام Pandas', en: 'CSV & Excel data cleaning with Pandas' },
    'services.s4.l2': { ar: 'هيكلة البيانات وإزالة التكرارات', en: 'Data structuring and deduplication' },
    'services.s4.l3': { ar: 'إنشاء كتالوجات PDF تلقائيًا', en: 'Automated PDF catalog generation' },
    'services.s4.l4': { ar: 'عرض النصوص العربية وإنشاء التقارير', en: 'Arabic text rendering & report generation' },

    'services.cta': { ar: 'ناقش مشروعك', en: 'Discuss a Project' },

    // ── CAREER OBJECTIVE ──
    'objective.badge': { ar: 'الهدف المهني', en: 'Career Objective' },
    'objective.primary': {
      ar: '"هدفي هو التخصص في أتمتة الأعمال العملية، و Web Automation، والأدوات المبنية على البيانات التي تلغي العمل اليدوي المتكرر وتجعل العمليات التجارية أكثر كفاءة."',
      en: '"My goal is to specialize in practical business automation, web automation, and data-driven tools that eliminate repetitive manual work and make online business processes more efficient."'
    },
    'objective.supporting': {
      ar: 'أسعى لمواصلة تطوير أنظمة أتمتة أقوى مع بناء حلول تقدم قيمة قابلة للقياس للمتاجر الإلكترونية والمسوّقين والعمليات عبر الإنترنت.',
      en: 'I aim to continue developing stronger automation systems while building solutions that create measurable value for e-commerce businesses, marketers, and online operations.'
    },
    'objective.tag1': { ar: 'حل المشكلات بشكل عملي', en: 'Practical Problem Solving' },
    'objective.tag2': { ar: 'نمو مستمر للمهارات', en: 'Continuous Skill Growth' },
    'objective.tag3': { ar: 'قيمة أعمال قابلة للقياس', en: 'Measurable Business Value' },

    // ── CONTACT ──
    'contact.subtitle': { ar: 'تواصل معي', en: 'Get In Touch' },
    'contact.title': { ar: 'خلّينا نأتمت شغلك', en: 'Let\'s Automate Your Workflow' },
    'contact.lead': {
      ar: 'قولّي إيه اللي بتعمله يدويًا حاليًا، وهاشوف إذا كان ممكن أتمتته.',
      en: 'Tell me what you\'re currently doing manually, and I\'ll explore whether it can be automated.'
    },
    'contact.info.title': { ar: 'خلينا نتواصل', en: 'Let\'s Connect' },
    'contact.info.desc': {
      ar: 'أنا مستعد لمناقشة مشاريع الأتمتة، ومهام Web Scraping، أو فرص تطوير Python.',
      en: 'I\'m open to discussing automation projects, web scraping tasks, or Python development opportunities.'
    },
    'contact.channel.email': { ar: 'أرسل إيميل', en: 'Send an Email' },
    'contact.channel.response.label': { ar: 'وقت الاستجابة', en: 'Response Time' },
    'contact.channel.response.value': { ar: 'سريع ومباشر', en: 'Prompt & Direct' },
    'contact.social.title': { ar: 'الحسابات والمنصات', en: 'Social & Developer Profiles' },

    // Contact Form
    'form.name.label': { ar: 'اسمك', en: 'Your Name' },
    'form.name.placeholder': { ar: 'مثلاً: أحمد محمد', en: 'e.g. Alex Miller' },
    'form.email.label': { ar: 'بريدك الإلكتروني', en: 'Your Email' },
    'form.email.placeholder': { ar: 'e.g. ahmed@example.com', en: 'e.g. alex@example.com' },
    'form.subject.label': { ar: 'المشروع / الموضوع', en: 'Project / Topic' },
    'form.subject.placeholder': { ar: 'مثلاً: استفسار عن Web Scraping أو Python Automation', en: 'e.g. Web Scraping or Python Automation Inquiry' },
    'form.message.label': { ar: 'الرسالة', en: 'Message' },
    'form.message.placeholder': { ar: 'اوصف المهمة اللي عايز تأتمتها أو البيانات اللي محتاج تستخرجها...', en: 'Describe the task you want to automate or data you need extracted...' },
    'form.submit': { ar: 'إرسال الرسالة', en: 'Send Message' },
    'form.sending': { ar: 'جاري الإرسال...', en: 'Sending Message...' },
    'form.required': { ar: '*', en: '*' },

    // Form Validation Messages
    'form.error.name': { ar: 'من فضلك أدخل اسمك.', en: 'Please enter your name.' },
    'form.error.email.empty': { ar: 'من فضلك أدخل بريدك الإلكتروني.', en: 'Please enter your email address.' },
    'form.error.email.invalid': { ar: 'من فضلك أدخل بريد إلكتروني صحيح.', en: 'Please enter a valid email address.' },
    'form.error.message.empty': { ar: 'من فضلك أدخل رسالتك.', en: 'Please enter your message.' },
    'form.error.message.short': { ar: 'الرسالة يجب أن تكون 10 أحرف على الأقل.', en: 'Message must be at least 10 characters long.' },
    'form.success': { ar: 'شكرًا لك! تم إرسال رسالتك بنجاح.', en: 'Thank you! Your message has been sent successfully.' },
    'form.error.activation': {
      ar: 'تم إرسال إيميل تفعيل النموذج إلى omaryasser.dev12@gmail.com. يرجى التحقق من البريد الوارد/المزعج والضغط على "Activate Form".',
      en: 'Form activation email has been sent to omaryasser.dev12@gmail.com. Please check your inbox/spam and click "Activate Form".'
    },
    'form.error.file': {
      ar: 'إرسال النموذج يتطلب سيرفر ويب (مثلاً Live Server أو موقع مباشر) ولا يعمل عبر مسار <code>file:///</code> المحلي. يمكنك التواصل مباشرة عبر <a href="mailto:omaryasser.dev12@gmail.com" style="text-decoration:underline; font-weight:600; color:inherit;">omaryasser.dev12@gmail.com</a>.',
      en: 'Form submission requires a web server (e.g. Live Server or live website) and does not work via local <code>file:///</code> path. You can also contact directly at <a href="mailto:omaryasser.dev12@gmail.com" style="text-decoration:underline; font-weight:600; color:inherit;">omaryasser.dev12@gmail.com</a>.'
    },
    'form.error.generic': {
      ar: 'تعذر إرسال الرسالة حاليًا. يمكنك التواصل مباشرة عبر الإيميل <a href="mailto:omaryasser.dev12@gmail.com" style="text-decoration:underline; font-weight:600; color:inherit;">omaryasser.dev12@gmail.com</a>.',
      en: 'Unable to send message right now. You can reach out directly via email at <a href="mailto:omaryasser.dev12@gmail.com" style="text-decoration:underline; font-weight:600; color:inherit;">omaryasser.dev12@gmail.com</a>.'
    },

    // ── FOOTER ──
    'footer.role': { ar: 'Automation Developer', en: 'Automation Developer' },
    'footer.tagline': { ar: 'بناء حلول عملية من خلال الأتمتة والبرمجة.', en: 'Building practical solutions through automation and code.' },
    'footer.nav.heading': { ar: 'التنقل', en: 'Navigation' },
    'footer.social.heading': { ar: 'تواصل', en: 'Connect' },
    'footer.copyright': { ar: '© 2026 Omar Yasser. جميع الحقوق محفوظة.', en: '© 2026 Omar Yasser. All rights reserved.' },
    'footer.backtotop': { ar: 'العودة للأعلى', en: 'Back to top' },

    // ── LANGUAGE SWITCHER ──
    'lang.switch.label': { ar: 'English', en: 'العربية' },
  };


  // ─── State ────────────────────────────────────────────────────────
  const STORAGE_KEY = 'omar_portfolio_lang';
  let currentLang = localStorage.getItem(STORAGE_KEY) || 'ar';


  // ─── Core Translation Function ────────────────────────────────────
  function t(key) {
    const entry = translations[key];
    if (!entry) return key;
    return entry[currentLang] || entry['en'] || key;
  }


  // ─── Apply All Translations ─────────────────────────────────────
  function applyTranslations() {
    // Text content elements
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const val = t(key);
      if (val.includes('<')) {
        el.innerHTML = val;
      } else {
        el.textContent = val;
      }
    });

    // Placeholder attributes
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      el.placeholder = t(key);
    });

    // aria-label attributes
    document.querySelectorAll('[data-i18n-aria]').forEach(el => {
      const key = el.getAttribute('data-i18n-aria');
      el.setAttribute('aria-label', t(key));
    });

    // Title attribute
    document.querySelectorAll('[data-i18n-title]').forEach(el => {
      const key = el.getAttribute('data-i18n-title');
      el.title = t(key);
    });
  }


  // ─── Apply Direction & HTML Attributes ──────────────────────────
  function applyDirection() {
    const html = document.documentElement;
    if (currentLang === 'ar') {
      html.setAttribute('lang', 'ar');
      html.setAttribute('dir', 'rtl');
      document.body.classList.add('is-rtl');
      document.body.classList.remove('is-ltr');
    } else {
      html.setAttribute('lang', 'en');
      html.setAttribute('dir', 'ltr');
      document.body.classList.add('is-ltr');
      document.body.classList.remove('is-rtl');
    }
  }


  // ─── Apply Meta Tags ───────────────────────────────────────────
  function applyMeta() {
    document.title = t('meta.title');

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', t('meta.description'));

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', t('meta.og.title'));

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', t('meta.og.description'));
  }


  // ─── Set Language ───────────────────────────────────────────────
  function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem(STORAGE_KEY, lang);
    applyDirection();
    applyTranslations();
    applyMeta();
    window.dispatchEvent(new CustomEvent('portfolio:languagechange', { detail: { lang: currentLang } }));
  }


  // ─── Toggle Language ────────────────────────────────────────────
  function toggleLanguage() {
    setLanguage(currentLang === 'ar' ? 'en' : 'ar');
  }


  // ─── Initialize ─────────────────────────────────────────────────
  function init() {
    applyDirection();
    applyTranslations();
    applyMeta();

    // Bind language switcher button
    const langBtn = document.getElementById('lang-switch');
    if (langBtn) {
      langBtn.addEventListener('click', toggleLanguage);
    }
  }


  // ─── Public API ─────────────────────────────────────────────────
  return {
    init,
    t,
    setLanguage,
    toggleLanguage,
    getCurrentLang: () => currentLang,
    translations
  };
})();

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  i18n.init();
});
