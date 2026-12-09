const projects = [
    {
        id: 'ejemplo-1',
        title: 'Ejemplo 1',
        year: 2026,
        sfx: 'KA-CHING!',
        summary: 'Landing page de una tienda con carrito animado.',
        description: 'Una tienda en línea pensada primero para móvil, con carrito animado, filtros rápidos y un checkout de tres pasos sin distracciones.',
        tags: ['HTML', 'CSS', 'JS'],
        color: '#e3262e',
        text: '#fff8e7',
        accent: '#ffd91a',
        demo: 'https://example.com',
        repo: 'https://github.com/'
    },
    {
        id: 'ejemplo-2',
        title: 'Ejemplo 2',
        year: 2026,
        sfx: 'ZAP!',
        summary: 'Dashboard con métricas en tiempo real.',
        description: 'Un panel de métricas con gráficas claras, modo oscuro y componentes reutilizables construidos sobre Bootstrap.',
        tags: ['Bootstrap', 'JS', 'API'],
        color: '#1f5f93',
        text: '#fff8e7',
        accent: '#ffd91a',
        demo: 'https://example.com',
        repo: 'https://github.com/'
    },
    {
        id: 'ejemplo-3',
        title: 'Ejemplo 3',
        year: 2026,
        sfx: 'BOOM!!',
        summary: 'Portafolio interactivo con animaciones.',
        description: 'Un sitio de portafolio con microinteracciones y transiciones entre páginas que cuentan una historia mientras se navega.',
        tags: ['React', 'Anime.js', 'UI'],
        color: '#ffd91a',
        text: '#141414',
        accent: '#e3262e',
        demo: 'https://example.com',
        repo: 'https://github.com/'
    }
];

const skills = [
    { name: 'HTML & CSS', level: 92 },
    { name: 'JavaScript', level: 85 },
    { name: 'Bootstrap & UI', level: 90 },
    { name: 'Git & GitHub', level: 80 }
];

const tools = [
    { name: 'HTML5', icon: 'devicon-html5-plain colored' },
    { name: 'CSS3', icon: 'devicon-css3-plain colored' },
    { name: 'JavaScript', icon: 'devicon-javascript-plain colored' },
    { name: 'Bootstrap', icon: 'devicon-bootstrap-plain colored' },
    { name: 'React', icon: 'devicon-react-original colored' },
    { name: 'Node.js', icon: 'devicon-nodejs-plain colored' },
    { name: 'Git', icon: 'devicon-git-plain colored' },
    { name: 'GitHub', icon: 'devicon-github-original' },
    { name: 'Figma', icon: 'devicon-figma-plain colored' },
    { name: 'VS Code', icon: 'devicon-vscode-plain colored' }
];

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const motion = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const PageWipe = (() => {
    const wipe = $('[data-page-wipe]');
    const delays = [80, 40, 0, 40, 80];
    let running = false;

    wipe.innerHTML = delays.map((delay, row) => `
        <div class="page-wipe__row" style="--row:${row};--delay:${delay}ms">
            <div class="page-wipe__half page-wipe__half--start">
                <div class="page-wipe__title"><span data-wipe-title></span></div>
            </div>
            <div class="page-wipe__half page-wipe__half--end">
                <div class="page-wipe__title"><span data-wipe-title></span></div>
            </div>
        </div>`).join('');

    const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
    const frame = () => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));

    async function run({ title = '', color = '#111', text = '#fff', accent = '#ffd91a', onCovered } = {}) {
        if (running) return;

        if (!motion) {
            if (onCovered) await onCovered();
            return;
        }

        running = true;
        $$('[data-wipe-title]', wipe).forEach(span => { span.textContent = title; });
        wipe.style.setProperty('--wipe-bg', color);
        wipe.style.setProperty('--wipe-color', text);
        wipe.style.setProperty('--wipe-accent', accent);

        document.documentElement.classList.add('is-page-transitioning');
        wipe.classList.remove('is-opening', 'is-covered', 'is-covering');
        await frame();

        wipe.classList.add('is-covering');
        await wait(760);

        wipe.classList.replace('is-covering', 'is-covered');
        if (onCovered) await onCovered();
        await frame();

        wipe.classList.replace('is-covered', 'is-opening');
        await wait(760);

        wipe.classList.remove('is-opening');
        document.documentElement.classList.remove('is-page-transitioning');
        running = false;
    }

    return { run, get busy() { return running; } };
})();

function buildBurst() {
    const total = 28;
    const points = [];

    for (let i = 0; i < total * 2; i++) {
        const angle = (Math.PI * i) / total;
        const radius = i % 2 ? 62 : 92 + (i % 4 === 0 ? 6 : 0);
        points.push(`${(Math.cos(angle) * radius).toFixed(1)},${(Math.sin(angle) * radius).toFixed(1)}`);
    }

    $('[data-burst]').setAttribute('points', points.join(' '));
}

function renderProjects() {
    $('[data-projects]').innerHTML = projects.map((project, index) => `
        <div class="col-md-6 col-lg-4" data-reveal data-delay="${index * 140}">
            <article class="mission-card" style="--accent:${project.accent}">
                <a class="mission-link" href="#${project.id}" data-go="${project.id}">
                    <div class="card-head"><span>Issue #0${index + 1}</span><span>${project.year}</span></div>
                    <div class="card-media halftone" style="background:${project.color}">
                        <span class="sfx">${project.sfx}</span>
                    </div>
                    <h3 class="mission-title">${project.title}</h3>
                    <p>${project.summary}</p>
                </a>
                <ul class="tags">${project.tags.map(tag => `<li>${tag}</li>`).join('')}</ul>
                <div class="card-foot">
                    <a class="more" href="#${project.id}" data-go="${project.id}">Ver misión</a>
                    <a class="btn btn-comic btn-yellow btn-sm" href="${project.demo}" target="_blank" rel="noopener">Ver demo</a>
                </div>
            </article>
        </div>`).join('');
}

function renderStats() {
    $('[data-powers]').innerHTML = skills.map(skill => `
        <div class="power">
            <div class="power-label"><span>${skill.name}</span><b>${skill.level}%</b></div>
            <div class="bar"><span data-bar="${skill.level}"></span></div>
        </div>`).join('');

    $('[data-belt]').innerHTML = tools.map(tool => `
        <li><i class="${tool.icon}"></i><span>${tool.name}</span></li>`).join('');
}

function animateIn(element) {
    const delay = Number(element.dataset.delay) || 0;

    if (element.dataset.reveal === 'pop') {
        anime({ targets: element, scale: [.6, 1], rotate: [-4, 0], opacity: [0, 1], duration: 900, delay, easing: 'easeOutElastic(1, .7)' });
        return;
    }

    anime({ targets: element, translateY: [40, 0], opacity: [0, 1], duration: 700, delay, easing: 'easeOutCubic' });
}

function fillBar(element) {
    anime({ targets: element, width: `${element.dataset.bar}%`, duration: 1200, easing: 'easeOutExpo' });
}

function countUp(element) {
    const counter = { value: 0 };
    anime({
        targets: counter,
        value: Number(element.dataset.count),
        round: 1,
        duration: 1400,
        easing: 'easeOutExpo',
        update: () => { element.textContent = counter.value; }
    });
}

function drawLine(element) {
    anime({ targets: element, strokeDashoffset: [anime.setDashoffset, 0], duration: 1500, easing: 'easeInOutSine' });
}

function finish(element) {
    if (element.dataset.bar) element.style.width = `${element.dataset.bar}%`;
    if (element.dataset.count) element.textContent = element.dataset.count;
}

function observe(root = document) {
    const selector = '[data-reveal],[data-bar],[data-count],[data-draw]';
    const observer = new IntersectionObserver(entries => {
        entries.forEach(({ target, isIntersecting }) => {
            if (!isIntersecting) return;
            observer.unobserve(target);
            if ('reveal' in target.dataset) animateIn(target);
            if ('bar' in target.dataset) fillBar(target);
            if ('count' in target.dataset) countUp(target);
            if ('draw' in target.dataset) drawLine(target);
        });
    }, { threshold: .3 });

    $$(selector, root).forEach(target => {
        if (!motion) {
            finish(target);
            return;
        }
        if ('reveal' in target.dataset) target.style.opacity = 0;
        if ('draw' in target.dataset) target.style.strokeDashoffset = anime.setDashoffset(target);
        observer.observe(target);
    });
}

function intro() {
    if (!motion) return;

    anime.timeline({ easing: 'easeOutExpo' })
        .add({ targets: '.hero-title .line', translateY: [60, 0], opacity: [0, 1], duration: 900, delay: anime.stagger(150) })
        .add({ targets: '.burst-ring', scale: [0, 1], rotate: [-25, 0], opacity: [0, 1], duration: 1000, easing: 'easeOutElastic(1, .6)' }, '-=700')
        .add({ targets: '.hero-hero', translateX: [120, 0], opacity: [0, 1], duration: 900 }, '-=800')
        .add({ targets: ['.tag-sticker', '.hero-lead', '.name-card'], translateY: [30, 0], opacity: [0, 1], delay: anime.stagger(120) }, '-=700');

    anime({ targets: '.burst', scale: [1, 1.05], rotate: [0, 4], direction: 'alternate', loop: true, duration: 1400, easing: 'easeInOutSine' });
}

const views = { home: $('[data-view="home"]'), project: $('[data-view="project"]') };
let current = 'home';

function paintProject(project) {
    const index = projects.indexOf(project);
    const next = projects[(index + 1) % projects.length];
    const view = views.project;

    view.style.setProperty('--p-bg', project.color);
    view.style.setProperty('--p-text', project.text);
    view.style.setProperty('--p-accent', project.accent);

    view.innerHTML = `
        <div class="container-xl project-grid">
            <div class="project-copy">
                <span class="tag-sticker">Issue #0${index + 1}</span>
                <h2 class="project-name">${project.title}</h2>
                <p>${project.description}</p>
                <ul class="tags">${project.tags.map(tag => `<li>${tag}</li>`).join('')}</ul>
                <div class="d-flex flex-wrap gap-3">
                    <a class="btn btn-comic btn-yellow btn-lg" href="${project.demo}" target="_blank" rel="noopener">Ver demo</a>
                    <a class="btn btn-comic btn-paper btn-lg" href="${project.repo}" target="_blank" rel="noopener">Ver código</a>
                </div>
            </div>
            <div class="project-visual halftone" style="--accent:${project.accent}">
                <span class="sfx">${project.sfx}</span>
            </div>
        </div>
        <nav class="project-nav">
            <a href="#missions" data-go="home" data-anchor="missions">← All missions</a>
            <a href="#${next.id}" data-go="${next.id}">${next.title} →</a>
        </nav>`;
}

function show(id, anchor) {
    const project = projects.find(item => item.id === id);

    views.home.hidden = Boolean(project);
    views.project.hidden = !project;
    current = project ? id : 'home';

    if (project) paintProject(project);

    const target = anchor && $(`#${anchor}`);
    if (target) target.scrollIntoView({ behavior: 'instant' });
    else window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
}

function closeMenu() {
    const menu = $('#menu');
    if (menu.classList.contains('show')) bootstrap.Collapse.getOrCreateInstance(menu).hide();
}

async function go(id, { anchor = '', push = true } = {}) {
    if (PageWipe.busy) return;

    const project = projects.find(item => item.id === id);
    const target = project ? id : 'home';

    if (target === 'home' && current === 'home') {
        const section = anchor && $(`#${anchor}`);
        if (section) section.scrollIntoView({ behavior: 'smooth' });
        if (push) history.pushState({}, '', anchor ? `#${anchor}` : location.pathname);
        return;
    }

    if (target === current) return;

    const look = project
        ? { title: project.title, color: project.color, text: project.text, accent: project.accent }
        : { title: 'Selected missions', color: '#14405f', text: '#fff8e7', accent: '#ffd91a' };

    await PageWipe.run({
        ...look,
        onCovered() {
            show(target, anchor);
            if (push) history.pushState({}, '', project ? `#${id}` : anchor ? `#${anchor}` : location.pathname);
        }
    });
}

document.addEventListener('click', event => {
    const link = event.target.closest('[data-go]');
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    closeMenu();
    go(link.dataset.go, { anchor: link.dataset.anchor });
});

window.addEventListener('popstate', () => {
    const hash = location.hash.slice(1);
    const isProject = projects.some(item => item.id === hash);
    go(isProject ? hash : 'home', { anchor: isProject ? '' : hash, push: false });
});

const form = $('[data-form]');
const submit = $('button[type="submit"]', form);

form.addEventListener('submit', event => {
    event.preventDefault();
    form.classList.add('was-validated');
    if (!form.checkValidity()) return;

    submit.textContent = 'Signal sent!';
    if (motion) anime({ targets: submit, scale: [.9, 1], duration: 700, easing: 'easeOutElastic(1, .6)' });

    setTimeout(() => {
        form.reset();
        form.classList.remove('was-validated');
        submit.textContent = 'Send signal';
    }, 2500);
});

buildBurst();
renderProjects();
renderStats();

const initial = location.hash.slice(1);
if (projects.some(item => item.id === initial)) show(initial);

observe();
intro();