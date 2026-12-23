/* ============================================================
   Lero inc. — main.js
   ============================================================ */

/* ── Translations ────────────────────────────────────────────── */
const translations = {
    de: {
        'nav.about':    'Über uns',
        'nav.services': 'Leistungen',
        'nav.cases':    'Fallstudien',
        'nav.contact':  'Kontakt',
        'nav.cta':      'Projekt besprechen',

        'hero.tag':   'KI-Plattform der nächsten Generation',
        'hero.title': 'KI-Agenten<br>für Ihr<br>Unternehmen',
        'hero.sub':   'Lero inc. automatisiert Routineaufgaben und skaliert Prozesse mit intelligenten KI-Agenten, die rund um die Uhr arbeiten.',
        'hero.cta1':  'Projekt starten',
        'hero.cta2':  'Fallstudien ansehen',
        'hero.scroll':'Nach unten scrollen',

        'about.label':  'Über das Unternehmen',
        'about.title':  'Wir entwickeln Intelligenz<br>für Ihr Unternehmen',
        'about.m.title':'Mission',
        'about.m.text': 'KI-Technologien für Unternehmen jeder Größe zugänglich und verständlich zu machen. Automatisierung ist ein Wachstumsinstrument, kein Ersatz für Menschen.',
        'about.a.title':'Ansatz',
        'about.a.text': 'Wir beginnen mit einem gründlichen Prozessaudit, identifizieren Engpässe und implementieren gezielte Lösungen. Keine Vorlagen – nur maßgeschneiderte Agenten für Ihre Aufgabe.',
        'about.t.title':'Team',
        'about.t.text': 'ML-Ingenieure, Business-Analysten und Produktdesigner. Wir sprechen die Sprache des Kunden – und die Sprache der Daten.',

        'services.label': 'Unsere Leistungen',
        'services.title': 'Vollständiger KI-Agenten-<br>Implementierungszyklus',
        's1.title': 'KI-Agenten Entwicklung',
        's1.text':  'Wir konzipieren und trainieren Agenten für Ihr Geschäftsfeld. Von einfachen Chatbots bis zu komplexen Multi-Agenten-Entscheidungssystemen.',
        's2.title': 'Prozessintegration',
        's2.text':  'Wir integrieren Agenten in bestehende Infrastruktur: CRM, ERP, Messenger, interne Systeme – ohne Betriebsunterbrechung.',
        's3.title': 'Support-Automatisierung',
        's3.text':  'KI-Agenten bearbeiten eingehende Anfragen 24/7, klassifizieren Anliegen und lösen Standardaufgaben ohne Operatorbeteiligung.',
        's4.title': 'Analytik & Reporting',
        's4.text':  'Echtzeit-Dashboards, automatische Berichte und prädiktive Analytik – der Agent handelt nicht nur, sondern erklärt auch seine Entscheidungen.',

        'cases.label': 'Fallstudien',
        'cases.title': 'Echte Ergebnisse<br>echter Unternehmen',
        'c1.tag':    'Einzelhandel',
        'c1.result': '↑32% Bearbeitungsgeschwindigkeit',
        'c1.name':   'RetailPro GmbH',
        'c1.text':   'Eine große Handelskette war in Stoßzeiten überlastet. Wir implementierten einen KI-Agenten für die Auftragsverarbeitung – automatische Zuweisung, Bestätigung und Statusverfolgung.',
        'c1.m1': '<span class="metric-val">−33%</span> Auftragsbearbeitungszeit',
        'c1.m2': '<span class="metric-val">−47%</span> Bedienerfehler',
        'c1.m3': '<span class="metric-val">340%</span> ROI in 6 Monaten',
        'c2.tag':    'Fintech',
        'c2.result': '↓60% manueller Aufwand',
        'c2.name':   'FinanzFlow AG',
        'c2.text':   'Eine Finanzplattform benötigte bis zu 3 Stunden für die Kundenverifizierung. Der KI-Agent automatisierte KYC: Dokumentenprüfung, Scoring und Zulassungsentscheidungen.',
        'c2.m1': '<span class="metric-val">11 Min.</span> statt 3 Std. für KYC',
        'c2.m2': '<span class="metric-val">99,2%</span> Verifizierungsgenauigkeit',
        'c2.m3': '<span class="metric-val">14.000+</span> Kunden verarbeitet',
        'c3.tag':    'HR',
        'c3.result': '3× schnellere Einstellung',
        'c3.name':   'TalentBridge GmbH',
        'c3.text':   'Eine HR-Plattform brauchte Geschwindigkeit ohne Qualitätsverlust. Der KI-Recruiter analysiert automatisch Lebensläufe, führt Vorscreening durch und plant Interviews.',
        'c3.m1': '<span class="metric-val">15 Tage</span> statt 45 bis Abschluss',
        'c3.m2': '<span class="metric-val">1.200</span> Bewerbungen pro Tag',
        'c3.m3': '<span class="metric-val">+28%</span> Retention der Eingestellten',

        'solutions.label': 'Lösung',
        'solutions.title': 'Ihr Einstieg in die<br>KI-Automatisierung',
        'sol.tier':  'Start',
        'sol.price': 'ab 100 €',
        'sol.desc':  'Ein KI-Agent für eine spezifische Aufgabe. Ideal für den ersten Einstieg in die Automatisierung Ihres Unternehmens.',
        'sol.f1':   'Entwicklung eines Agenten',
        'sol.f2':   'Integration in ein System',
        'sol.f3':   '2 Monate Support',
        'sol.f4':   'Effektivitätsbericht',
        'sol.cta':  'Jetzt starten',

        'contact.label': 'Kontakt',
        'contact.title': 'Bereit, Ihr Unternehmen<br>zu automatisieren?',
        'contact.sub':   'Hinterlassen Sie eine Anfrage – wir melden uns innerhalb von 2 Stunden und besprechen Ihre Aufgabe kostenlos.',
        'contact.loc':   'Oldenburg, Deutschland',

        'form.name.label':    'Name',
        'form.name.ph':       'Max Mustermann',
        'form.email.label':   'E-Mail',
        'form.email.ph':      'hallo@firma.de',
        'form.company.label': 'Unternehmen',
        'form.company.ph':    'Name Ihres Unternehmens',
        'form.msg.label':     'Nachricht',
        'form.msg.ph':        'Beschreiben Sie Ihr Anliegen...',
        'form.submit':        'Anfrage senden',
        'form.sending':       'Wird gesendet…',
        'form.success':       'Anfrage gesendet! Wir melden uns innerhalb von 2 Stunden.',
        'form.err.required':  'Pflichtfeld',
        'form.err.email':     'Gültige E-Mail-Adresse eingeben',

        'footer.desc':       'Wir entwickeln und implementieren KI-Agenten, die für Sie arbeiten – schnell, präzise, fehlerfrei.',
        'footer.col1.title': 'Unternehmen',
        'footer.about':      'Über uns',
        'footer.cases':      'Fallstudien',
        'footer.contact.link': 'Kontakt',
        'footer.col2.title': 'Leistungen',
        'footer.services':   'Was wir tun',
        'footer.solutions':  'Lösung',
        'footer.cta.link':   'Projekt besprechen',
        'footer.copy':       '© 2025 Lero inc. Alle Rechte vorbehalten.',
        'footer.privacy':    'Datenschutzerklärung',
    },
    en: {
        'nav.about':    'About',
        'nav.services': 'Services',
        'nav.cases':    'Case Studies',
        'nav.contact':  'Contact',
        'nav.cta':      'Discuss Project',

        'hero.tag':   'Next-Generation AI Platform',
        'hero.title': 'AI Agents<br>for Your<br>Business',
        'hero.sub':   'Lero inc. automates routine tasks and scales processes with intelligent AI agents that work around the clock.',
        'hero.cta1':  'Start Project',
        'hero.cta2':  'View Case Studies',
        'hero.scroll':'Scroll down',

        'about.label':  'About the Company',
        'about.title':  'We Build Intelligence<br>for Your Business',
        'about.m.title':'Mission',
        'about.m.text': 'To make AI technologies accessible and understandable for businesses of any size. Automation is a growth tool, not a replacement for people.',
        'about.a.title':'Approach',
        'about.a.text': 'We start with a thorough process audit, identify bottlenecks, and implement targeted solutions. No templates – only custom agents for your specific task.',
        'about.t.title':'Team',
        'about.t.text': 'ML engineers, business analysts, and product designers. We speak the client\'s language – and the language of data.',

        'services.label': 'What We Do',
        'services.title': 'Full Cycle AI Agent<br>Implementation',
        's1.title': 'AI Agent Development',
        's1.text':  'We design and train agents for your business domain. From simple chatbots to complex multi-agent decision-making systems.',
        's2.title': 'Process Integration',
        's2.text':  'We integrate agents into existing infrastructure: CRM, ERP, messengers, internal systems – without stopping operations.',
        's3.title': 'Support Automation',
        's3.text':  'AI agents handle incoming requests 24/7, classify inquiries, and resolve standard tasks without operator involvement.',
        's4.title': 'Analytics & Reporting',
        's4.text':  'Real-time dashboards, automated reports and predictive analytics – the agent not only acts but explains its decisions.',

        'cases.label': 'Case Studies',
        'cases.title': 'Real Results<br>from Real Companies',
        'c1.tag':    'Retail',
        'c1.result': '↑32% processing speed',
        'c1.name':   'RetailPro GmbH',
        'c1.text':   'A large retail chain was overwhelmed during peak periods. We implemented an AI agent for order processing – automatic assignment, confirmation, and status tracking.',
        'c1.m1': '<span class="metric-val">−33%</span> order processing time',
        'c1.m2': '<span class="metric-val">−47%</span> operator errors',
        'c1.m3': '<span class="metric-val">340%</span> ROI in 6 months',
        'c2.tag':    'Fintech',
        'c2.result': '↓60% manual work',
        'c2.name':   'FinanzFlow AG',
        'c2.text':   'A financial platform spent up to 3 hours verifying each client. The AI agent automated KYC procedures: document verification, scoring, and admission decisions.',
        'c2.m1': '<span class="metric-val">11 min</span> instead of 3 hrs for KYC',
        'c2.m2': '<span class="metric-val">99.2%</span> verification accuracy',
        'c2.m3': '<span class="metric-val">14,000+</span> clients processed',
        'c3.tag':    'HR',
        'c3.result': '3× faster hiring',
        'c3.name':   'TalentBridge GmbH',
        'c3.text':   'An HR platform needed speed without losing quality. The AI recruiter automatically analyses CVs, conducts screening, and schedules interviews.',
        'c3.m1': '<span class="metric-val">15 days</span> instead of 45 to close',
        'c3.m2': '<span class="metric-val">1,200</span> applications per day',
        'c3.m3': '<span class="metric-val">+28%</span> retention of hires',

        'solutions.label': 'Solution',
        'solutions.title': 'Your Entry into<br>AI Automation',
        'sol.tier':  'Start',
        'sol.price': 'from €100',
        'sol.desc':  'One AI agent for a specific task. Ideal for your first step into business automation.',
        'sol.f1':   'Development of one agent',
        'sol.f2':   'Integration with one system',
        'sol.f3':   '2 months of support',
        'sol.f4':   'Effectiveness report',
        'sol.cta':  'Get Started',

        'contact.label': 'Contact',
        'contact.title': 'Ready to Automate<br>Your Business?',
        'contact.sub':   'Leave a request – we will contact you within 2 hours and discuss your task for free.',
        'contact.loc':   'Oldenburg, Germany',

        'form.name.label':    'Name',
        'form.name.ph':       'John Smith',
        'form.email.label':   'Email',
        'form.email.ph':      'hello@company.com',
        'form.company.label': 'Company',
        'form.company.ph':    'Your company name',
        'form.msg.label':     'Message',
        'form.msg.ph':        'Tell us about your task…',
        'form.submit':        'Send Request',
        'form.sending':       'Sending…',
        'form.success':       'Request sent! We\'ll contact you within 2 hours.',
        'form.err.required':  'Required field',
        'form.err.email':     'Enter a valid email address',

        'footer.desc':       'We develop and implement AI agents that work for you – fast, precise, error-free.',
        'footer.col1.title': 'Company',
        'footer.about':      'About Us',
        'footer.cases':      'Case Studies',
        'footer.contact.link': 'Contact',
        'footer.col2.title': 'Services',
        'footer.services':   'What We Do',
        'footer.solutions':  'Solution',
        'footer.cta.link':   'Discuss Project',
        'footer.copy':       '© 2025 Lero inc. All rights reserved.',
        'footer.privacy':    'Privacy Policy',
    }
};

/* ── Language switching ──────────────────────────────────────── */
let currentLang = localStorage.getItem('lang') || 'de';

function setLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    document.title = lang === 'de'
        ? 'Lero inc. — KI-Agenten für Ihr Unternehmen'
        : 'Lero inc. — AI Agents for Your Business';

    const t = translations[lang];

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const v = t[el.dataset.i18n];
        if (v !== undefined) el.textContent = v;
    });

    document.querySelectorAll('[data-i18n-html]').forEach(el => {
        const v = t[el.dataset.i18nHtml];
        if (v !== undefined) el.innerHTML = v;
    });

    document.querySelectorAll('[data-i18n-ph]').forEach(el => {
        const v = t[el.dataset.i18nPh];
        if (v !== undefined) el.placeholder = v;
    });

    document.querySelectorAll('.lang-btn').forEach(btn =>
        btn.classList.toggle('active', btn.dataset.lang === lang)
    );

    localStorage.setItem('lang', lang);
}

(function initLangSwitch() {
    document.querySelectorAll('.lang-btn').forEach(btn =>
        btn.addEventListener('click', () => setLanguage(btn.dataset.lang))
    );
    setLanguage(currentLang);
})();

/* ── Three.js Particle Sphere ────────────────────────────────── */
(function initSphere() {
    if (typeof THREE === 'undefined') return;

    const canvas = document.getElementById('hero-canvas');
    if (!canvas) return;

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);

    const scene  = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(58, 1, 0.1, 100);
    camera.position.z = 3.6;

    /* outer shell */
    const shellCount = 3000;
    const shellGeo   = new THREE.BufferGeometry();
    const shellPos   = new Float32Array(shellCount * 3);
    const shellCol   = new Float32Array(shellCount * 3);

    const cBlue  = new THREE.Color('#2563EB');
    const cLight = new THREE.Color('#60A5FA');
    const cPale  = new THREE.Color('#BFDBFE');

    for (let i = 0; i < shellCount; i++) {
        const phi   = Math.acos(1 - 2 * (i + 0.5) / shellCount);
        const theta = Math.PI * (1 + Math.sqrt(5)) * i;
        const r     = 1 + (Math.random() - 0.5) * 0.1;

        shellPos[i * 3]     = r * Math.sin(phi) * Math.cos(theta);
        shellPos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
        shellPos[i * 3 + 2] = r * Math.cos(phi);

        const t = Math.random();
        const c = t < 0.5
            ? cBlue.clone().lerp(cLight, t * 2)
            : cLight.clone().lerp(cPale, (t - 0.5) * 2);
        shellCol[i * 3]     = c.r;
        shellCol[i * 3 + 1] = c.g;
        shellCol[i * 3 + 2] = c.b;
    }

    shellGeo.setAttribute('position', new THREE.BufferAttribute(shellPos, 3));
    shellGeo.setAttribute('color',    new THREE.BufferAttribute(shellCol, 3));

    const shell = new THREE.Points(shellGeo, new THREE.PointsMaterial({
        size: 0.018, vertexColors: true, transparent: true, opacity: 0.88, sizeAttenuation: true,
    }));
    scene.add(shell);

    /* inner core */
    const coreCount = 900;
    const coreGeo   = new THREE.BufferGeometry();
    const corePos   = new Float32Array(coreCount * 3);

    for (let i = 0; i < coreCount; i++) {
        const phi   = Math.acos(1 - 2 * (i + 0.5) / coreCount);
        const theta = Math.PI * (1 + Math.sqrt(5)) * i;
        const r     = 0.42 + Math.random() * 0.32;
        corePos[i * 3]     = r * Math.sin(phi) * Math.cos(theta);
        corePos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
        corePos[i * 3 + 2] = r * Math.cos(phi);
    }

    coreGeo.setAttribute('position', new THREE.BufferAttribute(corePos, 3));
    const core = new THREE.Points(coreGeo, new THREE.PointsMaterial({
        size: 0.026, color: 0x93C5FD, transparent: true, opacity: 0.45, sizeAttenuation: true,
    }));
    scene.add(core);

    function resize() {
        const w = canvas.parentElement.clientWidth;
        const h = canvas.parentElement.clientHeight;
        renderer.setSize(w, h);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
    }
    resize();
    window.addEventListener('resize', resize, { passive: true });

    let mx = 0, my = 0, tx = 0, ty = 0;
    document.addEventListener('mousemove', e => {
        mx = (e.clientX / window.innerWidth  - 0.5) * 0.55;
        my = (e.clientY / window.innerHeight - 0.5) * 0.55;
    }, { passive: true });

    let t = 0;
    (function animate() {
        requestAnimationFrame(animate);
        t += 0.003;
        tx += (mx - tx) * 0.04;
        ty += (my - ty) * 0.04;
        shell.rotation.y = t * 0.22 + tx;
        shell.rotation.x = t * 0.09 + ty;
        core.rotation.y  = -t * 0.38 + tx * 0.6;
        core.rotation.x  =  t * 0.18 + ty * 0.6;
        renderer.render(scene, camera);
    })();
})();

/* ── Header scroll ───────────────────────────────────────────── */
(function initHeader() {
    const header = document.getElementById('header');
    if (!header) return;
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 48);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
})();

/* ── Fade-up on scroll ───────────────────────────────────────── */
(function initFadeUp() {
    const io = new IntersectionObserver(
        entries => entries.forEach(e => {
            if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
        }),
        { threshold: 0.12 }
    );
    document.querySelectorAll('.fade-up').forEach(el => io.observe(el));
})();

/* ── Smooth nav scroll ───────────────────────────────────────── */
(function initSmoothNav() {
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', e => {
            const id     = link.getAttribute('href').slice(1);
            const target = id ? document.getElementById(id) : null;
            if (!target) return;
            e.preventDefault();
            window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 72, behavior: 'smooth' });
        });
    });
})();

/* ── Contact form ────────────────────────────────────────────── */
(function initForm() {
    const form    = document.getElementById('contact-form');
    const success = document.getElementById('form-success');
    if (!form || !success) return;

    function validate(field) {
        const group = field.closest('.form-group');
        const err   = group.querySelector('.form-error');
        const t     = translations[currentLang];
        let msg = '';

        if (field.required && !field.value.trim()) {
            msg = t['form.err.required'];
        } else if (field.type === 'email' && field.value.trim()) {
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)) msg = t['form.err.email'];
        }

        field.classList.toggle('is-error', !!msg);
        if (err) err.textContent = msg;
        return !msg;
    }

    form.querySelectorAll('input, textarea').forEach(f => {
        f.addEventListener('blur',  () => validate(f));
        f.addEventListener('input', () => { if (f.classList.contains('is-error')) validate(f); });
    });

    form.addEventListener('submit', e => {
        e.preventDefault();
        let ok = true;
        form.querySelectorAll('[required]').forEach(f => { if (!validate(f)) ok = false; });
        if (!ok) return;

        const btn  = form.querySelector('.form-submit');
        const text = btn.querySelector('.btn-text');
        btn.disabled      = true;
        text.textContent  = translations[currentLang]['form.sending'];

        setTimeout(() => {
            form.style.display = 'none';
            success.classList.add('visible');
        }, 1100);
    });
})();
