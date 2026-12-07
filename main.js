/* Fire Triangle — v8 interactions */
(() => {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /* =========================================================
     Language
     ========================================================= */
  const copy = {
    en: {
      'meta.title': 'Fire Triangle — Fire Protection & Alarm Systems, Egypt',
      'meta.description': 'Fire Triangle designs, supplies, installs and maintains fire protection and alarm systems across Egypt. Founded in Alexandria in 2013.',
      'a11y.skip': 'Skip to content',
      'brand.sub': 'For Engineering',
      'nav.about': 'About',
      'nav.services': 'Services',
      'nav.events': 'Events',
      'nav.method': 'How we work',
      'nav.why': 'Why us',
      'nav.contact': 'Contact',
      'nav.partners': 'Partners',

      'hero.badge': 'Fire safety & suppression solutions',
      'hero.title': 'We stop fire<br>before it <span class="accent">starts</span>',
      'hero.lede': 'We design, install and maintain fire prevention and suppression systems — so your building, and everyone inside it, stays safe.',
      'hero.cta1': 'Explore our services',
      'hero.cta2': 'Talk to us',
      'hero.meta': 'Founded 2013 · Alexandria &amp; Cairo',

      'panel.live': 'Live system',
      'panel.caption': 'Detection · alarm · suppression · safe',
      'stage.detect': 'Detect',
      'stage.alarm': 'Alarm',
      'stage.suppress': 'Suppress',
      'stage.safe': 'Safe',

      'about.eyebrow': 'About us',
      'about.title': 'We protect <span class="accent">people</span><br>before property',
      'about.body': 'Fire Triangle provides fire prevention and suppression services — from risk assessment and system design to installation and planned maintenance. We build every facility a safety system that fits how it operates, and keep it ready at all times.',
      'about.card1.num': '01',
      'about.card1.title': 'Vision',
      'about.card1.body': 'Facilities safe from fire — and no incidents.',
      'about.card2.num': '02',
      'about.card2.title': 'Mission',
      'about.card2.body': 'Reliable safety solutions, with support that continues after handover.',
      'about.card3.num': '03',
      'about.card3.title': 'Values',
      'about.card3.body': 'Integrity, precision and full compliance with code.',

      'services.eyebrow': '01 — Services',
      'services.title': 'One integrated system<br>from prevention to suppression',
      'services.note': 'Hover any service to see the details.',
      'service1.num': '01',
      'service1.short': 'Detection',
      'service1.title': 'Alarm & detection',
      'service1.desc': 'Smoke and heat detectors, control panels and sounders that alert early and pinpoint the risk.',
      'service2.num': '02',
      'service2.short': 'Networks',
      'service2.title': 'Firefighting networks',
      'service2.desc': 'Design and installation of sprinkler, hose reel and pump room networks to suit each facility.',
      'service3.num': '03',
      'service3.short': 'Extinguishers',
      'service3.title': 'Fire extinguishers',
      'service3.desc': 'Supply, inspection and refilling of all extinguisher types, with a scheduled maintenance plan.',
      'service4.num': '04',
      'service4.short': 'Suppression',
      'service4.title': 'Special suppression',
      'service4.desc': 'Gas and foam systems for sensitive rooms, server rooms and special storage.',
      'service5.num': '05',
      'service5.short': 'Egress',
      'service5.title': 'Emergency egress',
      'service5.desc': 'Illuminated exit signage, emergency lighting and clear evacuation routes.',
      'service6.num': '06',
      'service6.short': 'Training',
      'service6.title': 'Consulting & training',
      'service6.desc': 'Risk assessment, evacuation plans and hands-on training for first-response teams.',

      'events.eyebrow': '04 — Events',
      'events.title': 'Where we show up<br>and meet the industry',
      'events.note': 'Exhibitions, conferences and safety events Fire Triangle has taken part in.',
      'event1.year': '2024',
      'event1.meta': 'Cairo · Egypt Energy',
      'event1.title': 'Egypt Energy — Firex 2024',
      'event1.desc': 'Our team on the stand at Egypt Energy, presenting pumps, valves and suppression systems.',
      'event2.year': '2023',
      'event2.meta': 'Cairo · Egypt Energy',
      'event2.title': 'Egypt Energy — Firex 2023',
      'event2.desc': 'A showcase of our systems and the brands we represent, in the heart of the exhibition.',
      'event3.year': '2021',
      'event3.meta': 'Cairo · Egypt Energy',
      'event3.title': 'Egypt Energy — Firex 2021',
      'event3.desc': 'A look back at our stand and the firefighting equipment we presented.',
      'common.readMore': 'Read more',
      'common.quote': 'Request a quote',

      'method.eyebrow': '02 — How we work',
      'method.title': 'Four clear stages',
      'step1.num': '1',
      'step1.title': 'Survey',
      'step1.desc': 'Site visit, risk assessment and review of the drawings.',
      'step2.num': '2',
      'step2.title': 'Design',
      'step2.desc': 'Drawings and specifications that meet Civil Defence requirements.',
      'step3.num': '3',
      'step3.title': 'Install',
      'step3.desc': 'Equipment installation, testing and handover — ready to operate.',
      'step4.num': '4',
      'step4.title': 'Maintain',
      'step4.desc': 'Planned inspection, repair and upgrades for lasting readiness.',

      'why.eyebrow': '03 — Why us',
      'why.title': 'Why Fire Triangle',
      'perk1.num': '01',
      'perk1.title': 'Specialist team',
      'perk1.desc': 'Engineers and technicians trained in fire prevention and suppression.',
      'perk2.num': '02',
      'perk2.title': 'Tailored solutions',
      'perk2.desc': 'Every facility has its own risks, so we design to fit — not to a template.',
      'perk3.num': '03',
      'perk3.title': 'Code compliance',
      'perk3.desc': 'Our work meets Civil Defence requirements and adopted standards.',
      'perk4.num': '04',
      'perk4.title': 'Reliable equipment',
      'perk4.desc': 'Certified equipment from trusted, tested manufacturers.',
      'perk5.num': '05',
      'perk5.title': 'Continuous maintenance',
      'perk5.desc': 'Planned inspection programmes keep the system ready at any moment.',
      'perk6.num': '06',
      'perk6.title': 'Hands-on training',
      'perk6.desc': 'We train your team in first response and safe evacuation.',

      'contact.eyebrow': '05 — Contact',
      'contact.title': 'Safety starts<br>with a <span class="accent">conversation</span>',
      'contact.note': 'Tell us about your building, your system or your next project. Our team will come back with a clear next step.',
      'contact.phone': 'Phone',
      'contact.mobile': 'Mobile / WhatsApp',
      'contact.email': 'Email',
      'contact.office': 'Head office',
      'contact.officeValue': '737 El-Gaish St., Mandara,<br>Alexandria, Egypt',
      'contact.branch': 'Branch',
      'contact.branchValue': '49 El-Sheikh Ali Abd El-Razik St.,<br>Heliopolis, Cairo',

      'partners.eyebrow': 'Partners & clients',
      'partners.title': 'Trusted by leading organizations.',
      'partners.note': 'Selected clients, engineering consultants and manufacturers we work with.',
      'partners.clients': 'Clients',
      'partners.consultants': "Consultants' approvals",
      'partners.brands': 'Brands we represent',

      'footer.ctaEyebrow': 'Start a project',
      'footer.ctaTitle': "Let's make it safe.",
      'footer.about': 'Fire protection and alarm systems — designed, supplied, installed and maintained.',
      'footer.company': 'Company',
      'footer.solutions': 'Solutions',
      'footer.contact': 'Contact',
      'footer.address': '737 El-Gaish St., Mandara, Alexandria<br>49 El-Sheikh Ali Abd El-Razik St., Heliopolis, Cairo',
      'footer.rights': '© 2026 Fire Triangle for Engineering. All rights reserved.',
      'footer.location': 'Alexandria · Cairo, Egypt',
      'footer.top': 'Back to top',
      'footer.madeBy': 'Made with love',
      'footer.wordmark': 'FIRE TRIANGLE'
    },

    ar: {
      'meta.title': 'فاير تراينجل — أنظمة الوقاية من الحريق والإنذار، مصر',
      'meta.description': 'فاير تراينجل تصمم وتورد وتركب وتصون أنظمة الوقاية من الحريق والإنذار في مصر. تأسست في الإسكندرية عام ٢٠١٣.',
      'a11y.skip': 'تخطَّ إلى المحتوى',
      'brand.sub': 'للهندسة',
      'nav.about': 'من نحن',
      'nav.services': 'خدماتنا',
      'nav.events': 'فعالياتنا',
      'nav.method': 'كيف نعمل',
      'nav.why': 'مميزاتنا',
      'nav.contact': 'تواصل معنا',
      'nav.partners': 'شركاؤنا',

      'hero.badge': 'حلول السلامة ومكافحة الحريق',
      'hero.title': 'نُوقف الحريق<br>قبل أن <span class="accent">يبدأ</span>',
      'hero.lede': 'نصمم وننفذ ونصون منظومات الوقاية والإطفاء، لتبقى منشأتك وأرواح من فيها في أمان.',
      'hero.cta1': 'استكشف خدماتنا',
      'hero.cta2': 'تواصل معنا',
      'hero.meta': 'تأسست ٢٠١٣ · الإسكندرية والقاهرة',

      'panel.live': 'محاكاة حية',
      'panel.caption': 'كشف · إنذار · إطفاء · أمان',
      'stage.detect': 'كشف',
      'stage.alarm': 'إنذار',
      'stage.suppress': 'إطفاء',
      'stage.safe': 'أمان',

      'about.eyebrow': 'من نحن',
      'about.title': 'نحمي <span class="accent">الناس</span><br>قبل الممتلكات',
      'about.body': 'فاير تراينجل شركة تقدم خدمات الوقاية من الحريق ومكافحته، من دراسة المخاطر وتصميم الأنظمة إلى التركيب والصيانة الدورية. نبني لكل منشأة منظومة سلامة تناسب نشاطها، وتبقى جاهزة في أي وقت.',
      'about.card1.num': '٠١',
      'about.card1.title': 'رؤيتنا',
      'about.card1.body': 'منشآت آمنة بلا حوادث حريق.',
      'about.card2.num': '٠٢',
      'about.card2.title': 'رسالتنا',
      'about.card2.body': 'حلول سلامة موثوقة ودعم مستمر.',
      'about.card3.num': '٠٣',
      'about.card3.title': 'قيمنا',
      'about.card3.body': 'الأمانة والدقة والالتزام بالاشتراطات.',

      'services.eyebrow': '٠١ — خدماتنا',
      'services.title': 'منظومة متكاملة<br>من الوقاية إلى الإطفاء',
      'services.note': 'مرّر المؤشر على أي خدمة لعرض تفاصيلها.',
      'service1.num': '٠١',
      'service1.short': 'كشف',
      'service1.title': 'أنظمة الإنذار والكشف',
      'service1.desc': 'كواشف دخان وحرارة ولوحات تحكم ومنبّهات، تنبّه مبكرًا وتحدد موقع الخطر بدقة.',
      'service2.num': '٠٢',
      'service2.short': 'شبكات',
      'service2.title': 'شبكات الإطفاء',
      'service2.desc': 'تصميم وتركيب شبكات الرشاشات والخراطيم وغرف المضخات بما يناسب طبيعة المنشأة.',
      'service3.num': '٠٣',
      'service3.short': 'طفايات',
      'service3.title': 'طفايات الحريق',
      'service3.desc': 'توريد وفحص وإعادة تعبئة الطفايات بأنواعها، مع جدول صيانة دوري.',
      'service4.num': '٠٤',
      'service4.short': 'إطفاء خاص',
      'service4.title': 'الإطفاء الخاص',
      'service4.desc': 'أنظمة الغاز والرغوة للغرف الحساسة وغرف الخوادم والمخازن الخاصة.',
      'service5.num': '٠٥',
      'service5.short': 'مخارج',
      'service5.title': 'مخارج الطوارئ',
      'service5.desc': 'لوحات إرشاد مضيئة وإنارة طوارئ ومسارات إخلاء واضحة.',
      'service6.num': '٠٦',
      'service6.short': 'تدريب',
      'service6.title': 'الاستشارات والتدريب',
      'service6.desc': 'دراسة المخاطر وخطط الإخلاء وتدريب الفرق على الإطفاء الأولي.',

      'events.eyebrow': '٠٤ — فعالياتنا',
      'events.title': 'حيث نشارك<br>ونلتقي بالقطاع',
      'events.note': 'معارض ومؤتمرات وفعاليات سلامة شاركت فيها الشركة.',
      'event1.year': '٢٠٢٤',
      'event1.meta': 'القاهرة · إيجيبت إنرجي',
      'event1.title': 'إيجيبت إنرجي — فايركس ٢٠٢٤',
      'event1.desc': 'فريقنا في جناح فاير تراينجل بمعرض إيجيبت إنرجي، نعرض المضخات والصمامات وأنظمة الإطفاء.',
      'event2.year': '٢٠٢٣',
      'event2.meta': 'القاهرة · إيجيبت إنرجي',
      'event2.title': 'إيجيبت إنرجي — فايركس ٢٠٢٣',
      'event2.desc': 'عرض لأنظمتنا والعلامات التجارية التي نمثلها، في قلب المعرض.',
      'event3.year': '٢٠٢١',
      'event3.meta': 'القاهرة · إيجيبت إنرجي',
      'event3.title': 'إيجيبت إنرجي — فايركس ٢٠٢١',
      'event3.desc': 'نظرة على جناحنا ومعدات مكافحة الحريق التي عرضناها.',
      'common.readMore': 'اقرأ المزيد',
      'common.quote': 'اطلب عرض سعر',

      'method.eyebrow': '٠٢ — كيف نعمل',
      'method.title': 'أربع مراحل واضحة',
      'step1.num': '١',
      'step1.title': 'المعاينة',
      'step1.desc': 'زيارة الموقع وتقييم المخاطر ومراجعة المخططات.',
      'step2.num': '٢',
      'step2.title': 'التصميم',
      'step2.desc': 'إعداد المخططات والمواصفات بما يوافق اشتراطات الدفاع المدني.',
      'step3.num': '٣',
      'step3.title': 'التنفيذ',
      'step3.desc': 'تركيب المعدات واختبارها وتسليم المنشأة جاهزة.',
      'step4.num': '٤',
      'step4.title': 'الصيانة',
      'step4.desc': 'فحص دوري وإصلاح وتحديث لضمان الجاهزية الدائمة.',

      'why.eyebrow': '٠٣ — مميزاتنا',
      'why.title': 'لماذا فاير تراينجل',
      'perk1.num': '٠١',
      'perk1.title': 'فريق متخصص',
      'perk1.desc': 'مهندسون وفنيون مدرّبون على أنظمة الوقاية والإطفاء.',
      'perk2.num': '٠٢',
      'perk2.title': 'حلول مفصّلة',
      'perk2.desc': 'كل منشأة لها مخاطرها، ولذلك نصمم الحل على مقاسها.',
      'perk3.num': '٠٣',
      'perk3.title': 'التزام بالاشتراطات',
      'perk3.desc': 'أعمالنا تتوافق مع متطلبات الدفاع المدني والمعايير المعتمدة.',
      'perk4.num': '٠٤',
      'perk4.title': 'معدات موثوقة',
      'perk4.desc': 'نعتمد معدات من مصادر معتمدة ومجرّبة.',
      'perk5.num': '٠٥',
      'perk5.title': 'صيانة مستمرة',
      'perk5.desc': 'برامج فحص دورية تبقي المنظومة جاهزة في أي لحظة.',
      'perk6.num': '٠٦',
      'perk6.title': 'تدريب عملي',
      'perk6.desc': 'نُدرّب العاملين على الاستجابة الأولى والإخلاء الآمن.',

      'contact.eyebrow': '٠٥ — تواصل معنا',
      'contact.title': 'السلامة تبدأ<br>بـ<span class="accent">محادثة</span>',
      'contact.note': 'أخبرنا عن منشأتك أو النظام الذي تحتاجه أو مشروعك القادم. سيعود إليك فريقنا بخطوة تالية واضحة.',
      'contact.phone': 'الهاتف',
      'contact.mobile': 'محمول / واتساب',
      'contact.email': 'البريد',
      'contact.office': 'المقر الرئيسي',
      'contact.officeValue': '٧٣٧ شارع الجيش، المندرة،<br>الإسكندرية، مصر',
      'contact.branch': 'الفرع',
      'contact.branchValue': '٤٩ شارع الشيخ علي عبد الرازق،<br>مصر الجديدة، القاهرة',

      'partners.eyebrow': 'شركاؤنا وعملاؤنا',
      'partners.title': 'ثقة كبرى المؤسسات.',
      'partners.note': 'عملاء ومكاتب استشارية ومصنّعون مختارون نعمل معهم.',
      'partners.clients': 'العملاء',
      'partners.consultants': 'اعتمادات الاستشاريين',
      'partners.brands': 'علامات تجارية نمثلها',

      'footer.ctaEyebrow': 'ابدأ مشروعًا',
      'footer.ctaTitle': 'لنجعله أكثر أمانًا.',
      'footer.about': 'أنظمة الوقاية من الحريق والإنذار — تصميم وتوريد وتركيب وصيانة.',
      'footer.company': 'الشركة',
      'footer.solutions': 'الحلول',
      'footer.contact': 'تواصل',
      'footer.address': '٧٣٧ شارع الجيش، المندرة، الإسكندرية<br>٤٩ شارع الشيخ علي عبد الرازق، مصر الجديدة، القاهرة',
      'footer.rights': '© ٢٠٢٦ فاير تراينجل للهندسة. جميع الحقوق محفوظة.',
      'footer.location': 'الإسكندرية · القاهرة، مصر',
      'footer.top': 'أعلى الصفحة',
      'footer.madeBy': 'صُنع بحب',
      'footer.wordmark': 'فاير تراينجل'
    }
  };

  const langToggle = $('#langToggle');
  const langLabel = $('#langLabel');
  let lang = new URLSearchParams(location.search).get('lang') === 'ar' ? 'ar' : 'en';

  function applyLang(next) {
    lang = next;
    const dict = copy[lang];

    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

    $$('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] != null) el.innerHTML = dict[key];
    });
    $$('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key] != null) el.innerHTML = dict[key];
    });

    document.title = dict['meta.title'];
    const desc = $('meta[name="description"]');
    if (desc) desc.setAttribute('content', dict['meta.description']);

    $$('.stage-num').forEach((el, i) => {
      el.textContent = lang === 'ar' ? '١٢٣٤'[i] : String(i + 1);
    });

    langLabel.textContent = lang === 'en' ? 'العربية' : 'English';
    langToggle.setAttribute('aria-label', lang === 'en' ? 'Switch to Arabic' : 'Switch to English');
    langToggle.setAttribute('title', lang === 'en' ? 'Switch to Arabic' : 'Switch to English');

    /* On small screens every service body is visible: keep the semantics honest. */
    const small = window.matchMedia('(max-width: 900px)').matches;
    $$('.service').forEach((el) => {
      el.setAttribute('aria-expanded', small ? 'true' : String(el.classList.contains('is-active')));
    });
  }

  langToggle.addEventListener('click', () => applyLang(lang === 'en' ? 'ar' : 'en'));

  /* =========================================================
     Header / mobile menu
     ========================================================= */
  const header = $('#siteHeader');
  const burger = $('#burger');
  const mobileMenu = $('#mobileMenu');

  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 12);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  function setMenu(open) {
    burger.classList.toggle('is-open', open);
    mobileMenu.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    mobileMenu.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
  }

  burger.addEventListener('click', () => setMenu(!mobileMenu.classList.contains('is-open')));
  $$('#mobileMenu a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setMenu(false);
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 1080) setMenu(false);
  });

  /* =========================================================
     Hero atmosphere
     ========================================================= */
  const hero = $('.hero');
  const panel = $('#panel');

  const embers = $('#embers');
  for (let i = 0; i < 22; i++) {
    const s = document.createElement('span');
    s.className = 'ember';
    s.style.setProperty('--x', `${(i * 37) % 100}%`);
    s.style.setProperty('--s', `${3 + ((i * 5) % 5)}px`);
    s.style.setProperty('--d', `${4 + ((i * 7) % 5)}s`);
    s.style.setProperty('--l', `${((i * 13) % 7) * 0.6}s`);
    embers.appendChild(s);
  }

  const finePointer = window.matchMedia('(pointer: fine)');
  hero.addEventListener('pointermove', (e) => {
    const r = hero.getBoundingClientRect();
    const mx = (e.clientX - r.left) / r.width;
    const my = (e.clientY - r.top) / r.height;
    hero.style.setProperty('--mx', `${(mx * 100).toFixed(1)}%`);
    hero.style.setProperty('--my', `${(my * 100).toFixed(1)}%`);
    if (finePointer.matches) {
      panel.style.setProperty('--ry', `${((mx - 0.5) * -14).toFixed(2)}deg`);
      panel.style.setProperty('--rx', `${((my - 0.5) * 10).toFixed(2)}deg`);
    }
  });
  hero.addEventListener('pointerleave', () => {
    panel.style.setProperty('--ry', '0deg');
    panel.style.setProperty('--rx', '0deg');
  });

  /* =========================================================
     Fire panel scene
     ========================================================= */
  const drops = $('#drops');
  const smoke = $('#smoke');
  const stageEls = $$('.stage');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const durations = [1600, 2300, 2100, 3600, 1900];
  let sceneState = 0;
  let sceneTimer = null;

  [14.6, 55, 80].forEach((head, hi) => {
    for (let k = 0; k < 7; k++) {
      const d = document.createElement('span');
      d.className = 'drop';
      d.style.setProperty('--x', `${(head + (k - 3) * 1.1).toFixed(2)}%`);
      d.style.setProperty('--h', `${(3.6 + (k % 3) * 1.4).toFixed(2)}%`);
      d.style.setProperty('--delay', `${(k * 0.11 + hi * 0.05).toFixed(2)}s`);
      drops.appendChild(d);
    }
  });

  for (let i = 0; i < 5; i++) {
    const p = document.createElement('span');
    p.className = 'puff';
    p.style.setProperty('--x', `${58 + i * 2.6}%`);
    p.style.setProperty('--delay', `${(i * 0.4).toFixed(2)}s`);
    smoke.appendChild(p);
  }

  function renderScene(state) {
    panel.dataset.state = String(state);
    const current = [-1, 0, 1, 2, 3][state];
    stageEls.forEach((el, i) => {
      el.classList.toggle('is-done', i <= current);
      el.classList.toggle('is-current', i === current);
    });
  }

  function scheduleScene() {
    clearTimeout(sceneTimer);
    if (reduced || document.hidden) return;
    sceneTimer = setTimeout(() => {
      sceneState = (sceneState + 1) % 5;
      renderScene(sceneState);
      scheduleScene();
    }, durations[sceneState]);
  }

  if (reduced) {
    sceneState = 4;
    renderScene(4);
  } else {
    renderScene(0);
    scheduleScene();
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) clearTimeout(sceneTimer);
      else scheduleScene();
    });
  }

  /* =========================================================
     Services accordion
     ========================================================= */
  const services = $$('.service');
  const desktop = window.matchMedia('(min-width: 901px)');

  function activateService(index) {
    services.forEach((el, i) => {
      const active = i === index;
      el.classList.toggle('is-active', active);
      el.setAttribute('aria-expanded', String(desktop.matches ? active : true));
    });
  }

  services.forEach((el, i) => {
    el.addEventListener('mouseenter', () => {
      if (desktop.matches) activateService(i);
    });
    el.addEventListener('focus', () => activateService(i));
    el.addEventListener('click', () => activateService(i));
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activateService(i);
      }
    });
  });

  activateService(0);

  /* =========================================================
     Logo marquees
     ========================================================= */
  $$('[data-marquee-track]').forEach((track) => {
    Array.from(track.children).forEach((node) => {
      const clone = node.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      track.appendChild(clone);
    });
  });

  /* =========================================================
     "How we work" — sequential lighting
     ========================================================= */
  const methodGrid = $('#methodGrid');
  const methodSteps = methodGrid ? $$('.step', methodGrid) : [];

  if (methodGrid) {
    if (reduced || !('IntersectionObserver' in window)) {
      methodGrid.classList.add('is-lit');
      methodSteps.forEach((step) => step.classList.add('is-lit'));
    } else {
      const methodIO = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          methodGrid.classList.add('is-lit');
          methodSteps.forEach((step, i) => {
            window.setTimeout(() => step.classList.add('is-lit'), 180 + i * 340);
          });
          methodIO.disconnect();
        });
      }, { threshold: 0.28 });
      methodIO.observe(methodGrid);
    }
  }

  /* =========================================================
     Reveal on scroll
     ========================================================= */
  const revealEls = $$('.reveal');
  if (reduced || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach((el) => io.observe(el));
  }

  /* =========================================================
     Init
     ========================================================= */
  applyLang(lang);

  window.addEventListener('resize', () => {
    const small = window.matchMedia('(max-width: 900px)').matches;
    services.forEach((el) => el.setAttribute('aria-expanded', String(small ? true : el.classList.contains('is-active'))));
  });
})();
