// === ГЛОБАЛЬНЫЕ ПЕРЕМЕННЫЕ ===
let currentLang = localStorage.getItem('lang') || 'ru';
let heroTypeWriterExecuted = false;
let docTypeWriterExecuted = false;

// === 1. ИНИЦИАЛИЗАЦИЯ ПРИ ЗАГРУЗКЕ ===
window.onload = function () {
    // Тема
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.body.setAttribute('data-theme', savedTheme);
    const themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) {
        themeBtn.innerHTML = (savedTheme === 'light') ? '<i class="fa-solid fa-moon"></i>' : '<i class="fa-solid fa-sun"></i>';
    }

    // Язык
    const langSelect = document.getElementById('langSelect');
    if (langSelect) langSelect.value = currentLang;
    changeLang(currentLang, false);

    // Анимации
    typeHeroTerminal(currentLang);
    reveal();
};

// === 2. АНИМАЦИЯ ПОЯВЛЕНИЯ ПРИ СКРОЛЛЕ ===
function reveal() {
    const reveals = document.querySelectorAll(".reveal");
    for (let i = 0; i < reveals.length; i++) {
        const windowHeight = window.innerHeight;
        const elementTop = reveals[i].getBoundingClientRect().top;
        const elementVisible = 100;
        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add("active");
        }
    }
}

window.addEventListener("scroll", reveal);

// === 3. УПРАВЛЕНИЕ ТЕМОЙ ===
function toggleTheme() {
    const body = document.body;
    const themeToggleBtn = document.getElementById('theme-toggle');
    const currentTheme = body.getAttribute('data-theme');
    const newTheme = (currentTheme === 'light') ? 'dark' : 'light';

    body.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);

    if (themeToggleBtn) {
        themeToggleBtn.innerHTML = (newTheme === 'light') ? '<i class="fa-solid fa-moon"></i>' : '<i class="fa-solid fa-sun"></i>';
    }
}

// === 4. МУЛЬТИЯЗЫЧНОСТЬ ===
const translationsText = {
    ru: {
        navSpec: "Специальности",
        navDoc: "Документы",
        navContact: "Контакты",
        btnContact: "Связаться",
        heroTitle1: "Инженерное",
        heroTitle2: "образование",
        heroDesc: "Приемная кампания INTC. Построй карьеру в технологиях. Строгие стандарты, чистый код, востребованные навыки.",
        btnPath: "Выбрать профиль",
        btnDoc: "Документы",
        specTitle1: "Выбор",
        specTitle2: "профиля",
        spec1Title: "Вычислительная техника и информационные сети",
        spec1Q1: "4S06120103 — Техник по администрированию базы данных",
        spec2Title: "Системы информационной безопасности",
        spec2Q1: "4S06120202 — Техник информационной безопастности",
        spec3Title: "Программное обеспечение (по видам)",
        spec3Q1: "3W06130102 — «Web-дизайнер»",
        spec3Q2: "4S06130103 — «Разработчик программного обеспечения»",
        spec3Q3: "4S06130105 — «Техник информационных систем»",
        spec4Title: "Автоматизация и управление технологическими процессами",
        spec4Q1: "4S07140102 — Техник-электромеханик",
        docTitle1: "Пакет",
        docTitle2: "документов",
        contactTitle1: "Приемная",
        contactTitle2: "комиссия",
        contactWa: "Написать в WhatsApp",
        btn2gis: "Открыть в 2GIS",
        footerText: "Идет набор",
        kickerGrants: "Гранты 2026",
        kickerTech: "ENGINEERING_IT",
        feat1Title: "Без ЕНТ",
        feat1Desc: "Зачисление по среднему баллу аттестата и профильному собеседованию.",
        feat2Title: "Гос. диплом",
        feat2Desc: "Официальный документ, подтверждающий квалификацию специалиста.",
        feat3Title: "Практика в IT",
        feat3Desc: "Дуальное обучение и стажировки у партнеров колледжа с первого курса."
    },
    kz: {
        navSpec: "Мамандықтар",
        navDoc: "Құжаттар",
        navContact: "Байланыс",
        btnContact: "Байланысу",
        heroTitle1: "Инженерлік",
        heroTitle2: "білім",
        heroDesc: "Қабылдау науқаны ашық. Сұранысқа ие it-мамандық алып, әзірлеуші немесе инженер ретінде мансабыңды баста.",
        btnPath: "Бағытты таңдау",
        btnDoc: "Құжаттар",
        specTitle1: "Бейнені",
        specTitle2: "таңдау",
        spec1Title: "Есептеу техникасы және ақпараттық желілер",
        spec1Q1: "4S06120103 — Деректер қорын әкімшілендіру технигі",
        spec2Title: "Ақпараттық қауіпсіздік жүйелері",
        spec2Q1: "4S06120202 — Ақпараттық қауіпсіздік технигі",
        spec3Title: "Бағдарламалық қамтамасыз ету (түрлері бойынша)",
        spec3Q1: "3W06130102 — «Web-дизайнер»",
        spec3Q2: "4S06130103 — «Бағдарламалық қамтамасыз етуді әзірлеуші»",
        spec3Q3: "4S06130105 — «Ақпараттық жүйелер технигі»",
        spec4Title: "Технологиялық процестерді автоматтандыру және басқару",
        spec4Q1: "4S07140102 — Электромеханик-техник",
        docTitle1: "Құжаттар",
        docTitle2: "пакеті",
        contactTitle1: "Қабылдау",
        contactTitle2: "комиссиясы",
        contactWa: "WhatsApp-та жазу",
        btn2gis: "2GIS-те ашу",
        footerText: "Қабылдау жүріп жатыр",
        kickerGrants: "Гранттар 2026",
        kickerTech: "ENGINEERING_IT",
        feat1Title: "ҰБТ-сыз",
        feat1Desc: "Аттестаттың орташа балы және профильдік әңгімелесу бойынша қабылдау.",
        feat2Title: "Мемл. диплом",
        feat2Desc: "Маманның біліктілігін растайтын ресми құжат.",
        feat3Title: "IT-тәжірибе",
        feat3Desc: "Бірінші курстан бастап дуальді оқыту және колледж серіктестерінде тағылымдама."
    }
};

function changeLang(lang, runTypewriter = true) {
    currentLang = lang;
    localStorage.setItem('lang', lang);

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translationsText[lang] && translationsText[lang][key]) {
            el.innerHTML = translationsText[lang][key];
        }
    });

    if (runTypewriter) {
        updateTerminalStatic('doc-typewriter-target', docsData[lang], '[$ID] >', true);
        updateTerminalStatic('hero-typewriter', heroTerminalData[lang], '', false);
    }
}

function updateTerminalStatic(targetId, data, promptTpl, isDocs) {
    const target = document.getElementById(targetId);
    if (!target) return;
    target.innerHTML = '';

    data.forEach(line => {
        const lineElem = document.createElement('div');
        lineElem.className = isDocs ? 'term-line' : 'ht-line';
        lineElem.style.opacity = 1;

        if (isDocs) {
            lineElem.innerHTML = `<span class="term-prompt">${promptTpl.replace('$ID', line.id)}</span>
                                      <div><span class="term-content">${line.text}</span>
                                      ${line.sub ? `<span class="term-sub">${line.sub}</span>` : ''}</div>`;
        } else {
            if (line.prompt) lineElem.innerHTML = `<span class="ht-prompt">${line.prompt} </span><span class="ht-content">${line.text}</span>`;
            else if (line.comment) lineElem.innerHTML = `<span class="ht-comment">${line.text}</span>`;
            else lineElem.innerHTML = `<span class="${line.class || ''}">${line.text}</span>`;
        }
        target.appendChild(lineElem);
    });
}

// === 5. ЛОГИКА ТЕРМИНАЛОВ (ПЕЧАТЬ) ===
function typeText(element, text, speed) {
    return new Promise(resolve => {
        let i = 0;

        function type() {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(type, speed);
            } else resolve();
        }

        type();
    });
}

const heroTerminalData = {
    ru: [
        {prompt: "user@intc ~ %", text: "./init_career.sh"},
        {comment: true, text: "# Инициализация процесса поступления..."},
        {class: "ht-success", text: "> System check: OK"},
        {class: "ht-success", text: "> Dependencies loaded: Python, Django, SQL"},
        {comment: true, text: "# Поиск грантов..."},
        {html: true, text: "> Found: <span class='ht-highlight'>Available</span>"}
    ],
    kz: [
        {prompt: "user@intc ~ %", text: "./init_career.sh"},
        {comment: true, text: "# Оқуға түсу процесін іске қосу..."},
        {class: "ht-success", text: "> System check: OK"},
        {class: "ht-success", text: "> Dependencies loaded: Python, Django, SQL"},
        {comment: true, text: "# Гранттарды іздеу..."},
        {html: true, text: "> Found: <span class='ht-highlight'>Available</span>"}
    ]
};

const docsData = {
    ru: [
        {id: "01", text: "Заявление о приеме", sub: "(заполняется в приемной комиссии)"},
        {id: "02", text: "Подлинник документа об образовании", sub: "(Аттестат / Диплом)"},
        {id: "03", text: "Фотографии 3х4 см", sub: "(4 штуки)"},
        {
            id: "04",
            text: "Медицинская справка формы № 075-У",
            sub: "(для лиц с инвалидностью — форма 031-У + флюорография)"
        },
        {id: "05", text: "Документ, удостоверяющий личность"}
    ],
    kz: [
        {id: "01", text: "Құжаттарды қабылдау туралы өтініш", sub: "(қабылдау комиссиясында толтырылады)"},
        {id: "02", text: "Білімі туралы құжаттың түпнұсқасы", sub: "(Аттестат / Диплом)"},
        {id: "03", text: "3х4 см өлшемді фотосурет", sub: "(4 дана)"},
        {
            id: "04",
            text: "№ 075-У нысанды медициналық анықтама",
            sub: "(мүгедектігі бар тұлғалар үшін — 031-У + флюорография)"
        },
        {id: "05", text: "Жеке басты куәландыратын құжат"}
    ]
};

async function typeHeroTerminal(lang) {
    if (heroTypeWriterExecuted) return;
    heroTypeWriterExecuted = true;
    const target = document.getElementById('hero-typewriter');
    if (!target) return;

    const lines = heroTerminalData[lang];
    for (const line of lines) {
        const lineElem = document.createElement('div');
        lineElem.className = 'ht-line';
        lineElem.style.opacity = 1;

        if (line.prompt) {
            lineElem.innerHTML = `<span class="ht-prompt">${line.prompt} </span><span class="ht-content"></span>`;
            target.appendChild(lineElem);
            await typeText(lineElem.querySelector('.ht-content'), line.text, 40);
        } else if (line.html) {
            lineElem.innerHTML = line.text;
            target.appendChild(lineElem);
            await new Promise(r => setTimeout(r, 400));
        } else {
            if (line.class) lineElem.classList.add(line.class);
            if (line.comment) lineElem.classList.add('ht-comment');
            target.appendChild(lineElem);
            await typeText(lineElem, line.text, 25);
        }
        await new Promise(r => setTimeout(r, 200));
    }
    target.innerHTML += `<div><span class="ht-prompt">user@intc ~ %</span><span class="ht-caret"></span></div>`;
}

async function typeDocWriter(lang) {
    if (docTypeWriterExecuted) return;
    docTypeWriterExecuted = true;
    const target = document.getElementById('doc-typewriter-target');
    if (!target) return;

    const lines = docsData[lang];
    for (const line of lines) {
        const lineElem = document.createElement('div');
        lineElem.className = 'term-line';
        lineElem.style.opacity = 1;
        lineElem.innerHTML = `<span class="term-prompt">[${line.id}] ></span><div class="t-wrap"></div>`;
        target.appendChild(lineElem);

        const wrap = lineElem.querySelector('.t-wrap');
        const mainText = document.createElement('span');
        mainText.className = 'term-content';
        wrap.appendChild(mainText);
        await typeText(mainText, line.text, 20);

        if (line.sub) {
            const sub = document.createElement('span');
            sub.className = 'term-sub';
            wrap.appendChild(sub);
            await typeText(sub, line.sub, 10);
        }
        await new Promise(r => setTimeout(r, 100));
    }
    target.innerHTML += `<div><span class="term-prompt">~ $</span><span class="ht-caret"></span></div>`;
}

// Наблюдатель для запуска анимации документов
const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) typeDocWriter(currentLang);
    });
}, {threshold: 0.5});

const termContainer = document.getElementById('terminal-container');
if (termContainer) obs.observe(termContainer);