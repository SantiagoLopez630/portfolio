const proyectos = [
    {
        id: 'raton-de-biblioteca',
        titulo: 'Ratón de Biblioteca · COUDEX',
        anio: 'Sep - Dec 2026',
        onomatopeya: 'KA-CHING!',
        resumen: 'Full Stack e-commerce platform for Colombian literature built with Java, Spring Boot, and PostgreSQL.',
        descripcion: 'Collaborative Full Stack e-commerce platform for selling literature, built with MVC architecture and RESTful APIs using Java, Spring Boot, JPA/Hibernate, PostgreSQL, and dynamic frontend components.',
        etiquetas: ['Java', 'Spring Boot', 'PostgreSQL', 'JavaScript'],
        color: '#e3262e',
        texto: '#fff8e7',
        acento: '#ffd91a',
        demo: 'https://github.com/Andresflorezdev/COUDEX_FRONT_GROUP_6',
        repositorio: 'https://github.com/Andresflorezdev/COUDEX_BACK-END_GROUP_6'
    },
    {
        id: 'ciclo-sostenible',
        titulo: 'Ciclo Sostenible',
        anio: 'Aug 2026',
        onomatopeya: 'ZAP!',
        resumen: 'Geolocated food redistribution platform connecting stores, consumers, and donation modules.',
        descripcion: 'Led Full Stack development for a geolocated food-rescue platform reducing food waste and integrating donations, backed by real-time RESTful services in Node.js, Kotlin, and MySQL.',
        etiquetas: ['Node.js', 'MySQL', 'Kotlin', 'REST API'],
        color: '#1f5f93',
        texto: '#fff8e7',
        acento: '#ffd91a',
        demo: 'https://github.com/SantiagoLopez630',
        repositorio: 'https://github.com/SantiagoLopez630'
    },
    {
        id: 'sena-soft-desarrollo-libre',
        titulo: 'SENA SOFT · Desarrollo Libre',
        anio: 'Nov 2024',
        onomatopeya: 'BOOM!!',
        resumen: 'Electric bicycle management platform with outstanding recognition in Open Development.',
        descripcion: 'Designed high-fidelity UI/UX prototypes in Figma and built responsive interfaces with React, Gatsby.js, and Tailwind CSS, earning outstanding recognition in the Open Development category.',
        etiquetas: ['React', 'Gatsby.js', 'Tailwind CSS', 'Figma'],
        color: '#ffd91a',
        texto: '#141414',
        acento: '#e3262e',
        demo: 'https://github.com/SantiagoLopez630/Desarrollo-Libre-FrontEnd',
        repositorio: 'https://github.com/SantiagoLopez630/Desarrollo-Libre-Backend'
    },
    {
        id: 'credencial-digital',
        titulo: 'Credencial Digital',
        anio: '2026',
        onomatopeya: 'ID-CARD!',
        resumen: 'Interactive digital credential web experience published on GitHub Pages.',
        descripcion: 'Interactive web credential designed with clean visual hierarchy, responsive layout, and custom styling deployed directly to GitHub Pages.',
        etiquetas: ['HTML5', 'CSS3', 'JavaScript', 'GitHub Pages'],
        color: '#14405f',
        texto: '#fff8e7',
        acento: '#ffd91a',
        demo: 'https://santiagolopez630.github.io/credencialDigital/',
        repositorio: 'https://github.com/SantiagoLopez630'
    },
    {
        id: 'hackathon-1-landing',
        titulo: 'Hackathon #1 Landing Page',
        anio: '2026',
        onomatopeya: 'SPRINT!',
        resumen: 'High-impact landing page developed and deployed for Hackathon #1.',
        descripcion: 'Responsive landing page built under time constraints during Hackathon #1, focusing on clear value proposition, layout structure, and live deployment on GitHub Pages.',
        etiquetas: ['HTML5', 'CSS3', 'JavaScript', 'UI'],
        color: '#e3262e',
        texto: '#fff8e7',
        acento: '#ffd91a',
        demo: 'https://santiagolopez630.github.io/hackathon-1-landingpage/',
        repositorio: 'https://github.com/SantiagoLopez630/hackathon-1-landingpage'
    },
    {
        id: 'planificador-tareas',
        titulo: 'Planificador de Tareas',
        anio: '2026',
        onomatopeya: 'TASK-UP!',
        resumen: 'Task planning web application for organizing daily priorities and workflows.',
        descripcion: 'Task planner repository focused on structured state handling, task organization, and practical productivity workflows.',
        etiquetas: ['JavaScript', 'HTML5', 'CSS3', 'Git'],
        color: '#1f5f93',
        texto: '#fff8e7',
        acento: '#ffd91a',
        demo: 'https://github.com/SantiagoLopez630/planificador-tareas',
        repositorio: 'https://github.com/SantiagoLopez630/planificador-tareas'
    }
];

const nivelesPoder = [
    { nombre: 'Backend & APIs (Java · Spring Boot · Node.js · NestJS · Python)', nivel: 90, rango: 'S' },
    { nombre: 'Frontend Force (React · Next.js · Angular · TypeScript · JS)', nivel: 88, rango: 'A+' },
    { nombre: 'Databases & Cloud (PostgreSQL · MySQL · MongoDB · Firebase)', nivel: 86, rango: 'A+' },
    { nombre: 'UI/UX & Agile (Figma · Adobe · Scrum · Jira · Confluence)', nivel: 92, rango: 'S' }
];

const cinturonHerramientas = [
    { nombre: 'JAVA', icono: 'devicon-java-plain colored' },
    { nombre: 'SPRING', icono: 'devicon-spring-original colored' },
    { nombre: 'NODE', icono: 'devicon-nodejs-plain colored' },
    { nombre: 'NESTJS', icono: 'devicon-nestjs-original colored' },
    { nombre: 'REACT', icono: 'devicon-react-original colored' },
    { nombre: 'NEXT.JS', icono: 'devicon-nextjs-plain' },
    { nombre: 'ANGULAR', icono: 'devicon-angularjs-plain colored' },
    { nombre: 'TS / JS', icono: 'devicon-typescript-plain colored' },
    { nombre: 'PYTHON', icono: 'devicon-python-plain colored' },
    { nombre: 'SQL / MONGO', icono: 'devicon-postgresql-plain colored' },
    { nombre: 'FIGMA / ADOBE', icono: 'devicon-figma-plain colored' },
    { nombre: 'GIT / SCRUM', icono: 'devicon-github-original' }
];

const titulosAcademicos = [
    {
        sigla: 'UNIMINUTO',
        institucion: 'UNIMINUTO Virtual · Bogotá D.C., Colombia',
        titulo: 'B.S. in Software Engineering (8th Semester)',
        periodo: 'In Progress',
        color: '#1f5f93',
        puntos: [
            'Studying software architecture, requirements engineering, database systems, and scalable software development.',
            'Building full-stack applications and applying engineering best practices.'
        ]
    },
    {
        sigla: 'GENERATION',
        institucion: 'Generation Colombia · Bogotá D.C., Colombia',
        titulo: 'Full Stack Java Web Developer Bootcamp',
        periodo: 'Sep 2026 - Dec 2026',
        color: '#e3262e',
        puntos: [
            'Intensive full-stack bootcamp focused on Java, Spring Boot, JPA/Hibernate, relational databases, and frontend development.',
            'Collaborated on team e-commerce delivery using Scrum and Git/GitHub.'
        ]
    },
    {
        sigla: 'SENA',
        institucion: 'Servicio Nacional de Aprendizaje (SENA) · Bogotá D.C.',
        titulo: 'Technologist in Software Analysis and Development',
        periodo: 'Jan 2023 - Apr 2025',
        color: '#14405f',
        puntos: [
            'Technical degree covering software analysis, system design, programming, testing, and deployment.',
            'Earned outstanding recognition at SENA SOFT 2024 in the Open Development category.'
        ]
    },
    {
        sigla: 'UNAL',
        institucion: 'Universidad Nacional de Colombia · Bogotá D.C.',
        titulo: 'UX/UI Experience and Interface Design',
        periodo: 'May 2023 - Sep 2023',
        color: '#1f5f93',
        puntos: [
            'Focused on user experience research, interface design principles, and interactive prototyping.'
        ]
    },
    {
        sigla: 'UNAB & CISCO',
        institucion: 'Universidad de Bucaramanga · Cisco Networking Academy',
        titulo: 'Web Application Development & Python Essentials',
        periodo: '2022 - Intermediate',
        color: '#14405f',
        puntos: [
            'Technical Degree in Web Application Development (Jun - Dec 2022) at Universidad de Bucaramanga.',
            'Programming Essentials in Python (Intermediate) and Platzi Web Development training.'
        ]
    }
];

const herramientasGrid = [
    { nombre: 'Java & Spring Boot', categoria: 'Backend, Microservices & REST APIs', icono: 'devicon-java-plain colored', fondo: '#14405f' },
    { nombre: 'Node.js & NestJS', categoria: 'Express.js, APIs & Real-Time Services', icono: 'devicon-nodejs-plain colored', fondo: '#1f5f93' },
    { nombre: 'React, Next.js & Angular', categoria: 'Modern Frontend & TypeScript / ES6+', icono: 'devicon-react-original colored', fondo: '#141414' },
    { nombre: 'Python & Kotlin', categoria: 'Scripting, Backend & Mobile', icono: 'devicon-python-plain colored', fondo: '#14405f' },
    { nombre: 'PostgreSQL, MySQL & MongoDB', categoria: 'SQL, NoSQL & Firebase', icono: 'devicon-postgresql-plain colored', fondo: '#e3262e' },
    { nombre: 'Figma & Adobe Suite', categoria: 'UI/UX Prototyping & Visual Design', icono: 'devicon-figma-plain colored', fondo: '#e3262e' },
    { nombre: 'Scrum, Jira & Confluence', categoria: 'Agile Ceremonies & Documentation', icono: 'devicon-confluence-original colored', fondo: '#1f5f93' },
    { nombre: 'Git & GitHub', categoria: 'Version Control & Collaboration', icono: 'devicon-github-original', fondo: '#ffd91a' },
    { nombre: 'Oracle Cloud (ERP)', categoria: 'Functional Implementation & Validation', icono: 'devicon-oracle-original colored', fondo: '#14405f' }
];

const categoriasExperiencia = [
    {
        id: 'experienciaLaboral',
        titulo: 'Work Experience',
        abierto: true,
        items: [
            {
                cargo: 'Controller / Project Management Support',
                empresa: 'Itis Support S.A.S',
                periodo: 'Oct 2024 - Sep 2025',
                ubicacion: 'Bogotá D.C., Colombia',
                descripcion: 'Led operational tracking and critical milestone control for tech projects (100% on-time delivery). Facilitated Scrum ceremonies (Dailies, planning, tracking), coordinated functional teams and Product Owners for Oracle Cloud ERP implementation, produced 15+ status reports and documentation in Confluence/Jira, and audited functional validation flows.'
            }
        ]
    },
    {
        id: 'proyectosDestacadosExp',
        titulo: 'Featured Full Stack & UI/UX Projects',
        abierto: true,
        items: [
            {
                cargo: 'Full Stack Developer',
                empresa: 'Ratón de Biblioteca · COUDEX',
                periodo: 'Sep 2026 - Dec 2026',
                ubicacion: 'Bogotá D.C., Colombia',
                descripcion: 'Built a collaborative e-commerce platform for literature using MVC architecture and RESTful APIs with Java, Spring Boot, and JavaScript, managing PostgreSQL persistence with JPA/Hibernate.'
            },
            {
                cargo: 'Full Stack Development Lead',
                empresa: 'Ciclo Sostenible',
                periodo: 'Aug 2026',
                ubicacion: 'Colombia',
                descripcion: 'Developed a geolocated food-rescue platform with a donation module, building real-time RESTful services in Node.js, Kotlin, and MySQL.'
            },
            {
                cargo: 'Frontend Developer & UI/UX Analyst',
                empresa: 'SENA SOFT 2024 · Open Development',
                periodo: 'Nov 2024',
                ubicacion: 'Cali, Colombia',
                descripcion: 'Designed high-fidelity interactive prototypes in Figma and built responsive components with Gatsby.js, React, and Tailwind CSS, earning outstanding recognition in the Open Development category.'
            }
        ]
    }
];

const $ = (selector, raiz = document) => raiz.querySelector(selector);
const $$ = (selector, raiz = document) => [...raiz.querySelectorAll(selector)];
const animacionActiva = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const TransicionPagina = (() => {
    const cortina = $('[data-cortina-pagina]');
    const retrasos = [80, 40, 0, 40, 80];
    let ejecutando = false;

    cortina.innerHTML = retrasos.map((retraso, fila) => `
        <div class="cortina-transicion__fila" style="--fila:${fila};--retraso:${retraso}ms">
            <div class="cortina-transicion__mitad cortina-transicion__mitad--inicio">
                <div class="cortina-transicion__titulo"><span data-titulo-cortina></span></div>
            </div>
            <div class="cortina-transicion__mitad cortina-transicion__mitad--fin">
                <div class="cortina-transicion__titulo"><span data-titulo-cortina></span></div>
            </div>
        </div>`).join('');

    const esperar = ms => new Promise(resolver => setTimeout(resolver, ms));
    const fotograma = () => new Promise(resolver => requestAnimationFrame(() => requestAnimationFrame(resolver)));

    async function ejecutar({ titulo = '', color = '#111', texto = '#fff', acento = '#ffd91a', alCubrir } = {}) {
        if (ejecutando) return;

        if (!animacionActiva) {
            if (alCubrir) await alCubrir();
            return;
        }

        ejecutando = true;
        $$('[data-titulo-cortina]', cortina).forEach(span => { span.textContent = titulo; });
        cortina.style.setProperty('--cortina-fondo', color);
        cortina.style.setProperty('--cortina-color', texto);
        cortina.style.setProperty('--cortina-acento', acento);

        document.documentElement.classList.add('esta-en-transicion');
        cortina.classList.remove('esta-abriendo', 'esta-cubierta', 'esta-cubriendo');
        await fotograma();

        cortina.classList.add('esta-cubriendo');
        await esperar(760);

        cortina.classList.replace('esta-cubriendo', 'esta-cubierta');
        if (alCubrir) await alCubrir();
        await fotograma();

        cortina.classList.replace('esta-cubierta', 'esta-abriendo');
        await esperar(760);

        cortina.classList.remove('esta-abriendo');
        document.documentElement.classList.remove('esta-en-transicion');
        ejecutando = false;
    }

    return { ejecutar, get ocupada() { return ejecutando; } };
})();

function construirEstallido() {
    const total = 28;
    const puntos = [];
    for (let i = 0; i < total * 2; i++) {
        const angulo = (Math.PI * i) / total;
        const radio = i % 2 ? 62 : 92 + (i % 4 === 0 ? 6 : 0);
        puntos.push(`${(Math.cos(angulo) * radio).toFixed(1)},${(Math.sin(angulo) * radio).toFixed(1)}`);
    }
    $('[data-estallido]').setAttribute('points', puntos.join(' '));
}

function renderizarEstadisticas() {
    $('[data-poderes]').innerHTML = nivelesPoder.map(item => `
        <div class="poder">
            <div class="etiqueta-poder">
                <span>${item.nombre}</span>
                <b class="rango-poder">${item.rango} · ${item.nivel}%</b>
            </div>
            <div class="barra-progreso">
                <span data-barra="${item.nivel}" style="width: ${item.nivel}%;"></span>
            </div>
        </div>`).join('');

    $('[data-cinturon]').innerHTML = cinturonHerramientas.map(tool => `
        <li><i class="${tool.icono}"></i><span>${tool.nombre}</span></li>`).join('');
}

function renderizarEducacion() {
    $('[data-educacion]').innerHTML = titulosAcademicos.map(item => `
        <article class="tarjeta-titulo" style="--color-inst:${item.color}">
            <div class="logo-institucion">${item.sigla}</div>
            <div class="panel cuerpo-titulo">
                <div class="cabecera-titulo">
                    <div>
                        <h3>${item.institucion}</h3>
                        <small>${item.titulo}</small>
                    </div>
                    <span class="insignia-fecha">${item.periodo}</span>
                </div>
                <div class="contenido-titulo">
                    <ul class="lista-rayos">
                        ${item.puntos.map(punto => `<li>${punto}</li>`).join('')}
                    </ul>
                </div>
            </div>
        </article>`).join('');

    $('[data-herramientas]').innerHTML = herramientasGrid.map(tool => `
        <div class="col-sm-6 col-lg-4">
            <article class="panel tarjeta-herramienta">
                <div class="tarjeta-herramienta__superior" style="--fondo-card:${tool.fondo}">
                    <i class="${tool.icono}"></i>
                </div>
                <div class="tarjeta-herramienta__inferior">
                    <h3>${tool.nombre}</h3>
                    <span>${tool.categoria}</span>
                </div>
            </article>
        </div>`).join('');
}

function renderizarExperiencia() {
    $('[data-experiencia]').innerHTML = categoriasExperiencia.map(cat => `
        <div class="accordion-item">
            <h2 class="accordion-header">
                <button class="accordion-button ${cat.abierto ? '' : 'collapsed'}" type="button" data-bs-toggle="collapse" data-bs-target="#${cat.id}">
                    ${cat.titulo}
                </button>
            </h2>
            <div id="${cat.id}" class="accordion-collapse collapse ${cat.abierto ? 'show' : ''}" data-bs-parent="#acordeonExperiencia">
                <div class="accordion-body p-4">
                    <div class="linea-tiempo-vertical">
                        ${cat.items.map(exp => `
                            <article class="item-experiencia">
                                <div class="item-experiencia__top">
                                    <div>
                                        <h4>${exp.cargo}</h4>
                                        <span class="item-experiencia__empresa">${exp.empresa}</span>
                                    </div>
                                    <div class="item-experiencia__meta">
                                        <div>${exp.periodo}</div>
                                        <div>${exp.ubicacion}</div>
                                    </div>
                                </div>
                                <p class="mt-2 mb-0">${exp.descripcion}</p>
                            </article>`).join('')}
                    </div>
                </div>
            </div>
        </div>`).join('');
}

function renderizarProyectos() {
    $('[data-proyectos]').innerHTML = proyectos.map((proyecto, indice) => `
        <div class="col-md-6 col-lg-4" data-revelar data-retraso="${indice * 120}">
            <article class="tarjeta-mision" style="--acento:${proyecto.acento}">
                <a class="enlace-mision" href="#${proyecto.id}" data-ir="${proyecto.id}">
                    <div class="cabecera-tarjeta"><span>Issue #0${indice + 1}</span><span>${proyecto.anio}</span></div>
                    <div class="multimedia-tarjeta semitono" style="background:${proyecto.color}">
                        <span class="onomatopeya">${proyecto.onomatopeya}</span>
                    </div>
                    <h3 class="titulo-mision">${proyecto.titulo}</h3>
                    <p>${proyecto.resumen}</p>
                </a>
                <ul class="etiquetas">${proyecto.etiquetas.map(etiqueta => `<li>${etiqueta}</li>`).join('')}</ul>
                <div class="pie-tarjeta">
                    <a class="ver-mas" href="#${proyecto.id}" data-ir="${proyecto.id}">Details</a>
                    <div class="d-flex gap-2">
                        <a class="btn btn-comic btn-papel btn-sm" href="${proyecto.demo}" target="_blank" rel="noopener">Demo/Front</a>
                        <a class="btn btn-comic btn-amarillo btn-sm" href="${proyecto.repositorio}" target="_blank" rel="noopener">Repo</a>
                    </div>
                </div>
            </article>
        </div>`).join('');
}

function animarEntrada(elemento) {
    if (elemento.dataset.animado === 'true') return;
    elemento.dataset.animado = 'true';
    const retraso = Number(elemento.dataset.retraso) || 0;

    if (elemento.dataset.revelar === 'pop') {
        anime({ targets: elemento, scale: [.6, 1], rotate: [-4, 0], opacity: [0, 1], duration: 900, delay: retraso, easing: 'easeOutElastic(1, .7)' });
        return;
    }

    anime({ targets: elemento, translateY: [40, 0], opacity: [0, 1], duration: 700, delay: retraso, easing: 'easeOutCubic' });
}

function llenarBarra(elemento) {
    const porcentaje = Number(elemento.dataset.barra) || 0;
    elemento.dataset.animado = 'true';
    elemento.style.width = `${porcentaje}%`;
}

function trazarLinea(elemento) {
    if (elemento.dataset.animado === 'true') return;
    elemento.dataset.animado = 'true';
    anime({ targets: elemento, strokeDashoffset: [anime.setDashoffset, 0], duration: 1500, easing: 'easeInOutSine' });
}

function finalizarInmediato(elemento) {
    elemento.dataset.animado = 'true';
    elemento.style.opacity = 1;
    if (elemento.dataset.barra) elemento.style.width = `${elemento.dataset.barra}%`;
}

function comprobarVisiblesEnScroll() {
    $$('[data-barra]').forEach(barra => {
        const porcentaje = Number(barra.dataset.barra) || 0;
        barra.style.width = `${porcentaje}%`;
    });

    $$('[data-revelar]:not([data-animado="true"]), [data-trazar]:not([data-animado="true"])').forEach(objetivo => {
        const rect = objetivo.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.95 && rect.bottom > 0) {
            if ('revelar' in objetivo.dataset) animarEntrada(objetivo);
            if ('trazar' in objetivo.dataset) trazarLinea(objetivo);
        }
    });
}

function observarElementos(raiz = document) {
    const selector = '[data-revelar],[data-barra],[data-trazar]';
    const observador = new IntersectionObserver(entradas => {
        entradas.forEach(({ target: objetivo, isIntersecting: visible }) => {
            if (!visible) return;
            observador.unobserve(objetivo);
            if ('revelar' in objetivo.dataset) animarEntrada(objetivo);
            if ('barra' in objetivo.dataset) llenarBarra(objetivo);
            if ('trazar' in objetivo.dataset) trazarLinea(objetivo);
        });
    }, { threshold: .08 });

    $$(selector, raiz).forEach(objetivo => {
        if (objetivo.dataset.animado === 'true') return;
        if (!animacionActiva) {
            finalizarInmediato(objetivo);
            return;
        }
        if ('barra' in objetivo.dataset) {
            llenarBarra(objetivo);
            return;
        }
        objetivo.style.opacity = 0;
        if ('trazar' in objetivo.dataset) objetivo.style.strokeDashoffset = anime.setDashoffset(objetivo);
        observador.observe(objetivo);
    });

    comprobarVisiblesEnScroll();
}

window.addEventListener('scroll', comprobarVisiblesEnScroll, { passive: true });

function animacionIntro() {
    if (!animacionActiva) return;

    anime.timeline({ easing: 'easeOutExpo' })
        .add({ targets: '.portada-titulo .linea', translateY: [60, 0], opacity: [0, 1], duration: 900, delay: anime.stagger(150) })
        .add({ targets: '.anillo-estallido', scale: [0, 1], rotate: [-25, 0], opacity: [0, 1], duration: 1000, easing: 'easeOutElastic(1, .6)' }, '-=700')
        .add({ targets: '.portada-heroe', translateX: [120, 0], opacity: [0, 1], duration: 900 }, '-=800')
        .add({ targets: ['.etiqueta-sticker', '.alias-desarrollador', '.portada-descripcion'], translateY: [30, 0], opacity: [0, 1], delay: anime.stagger(120) }, '-=700');

    anime({ targets: '.estallido', scale: [1, 1.05], rotate: [0, 4], direction: 'alternate', loop: true, duration: 1400, easing: 'easeInOutSine' });
}

const vistas = {
    inicio: $('[data-vista="inicio"]'),
    educacion: $('[data-vista="educacion"]'),
    experiencia: $('[data-vista="experiencia"]'),
    proyectos: $('[data-vista="proyectos"]'),
    contacto: $('[data-vista="contacto"]'),
    proyecto: $('[data-vista="proyecto"]')
};

const configuracionVistas = {
    inicio: { titulo: 'Home', color: '#e3262e', texto: '#fff8e7', acento: '#ffd91a' },
    educacion: { titulo: 'Education', color: '#1f5f93', texto: '#fff8e7', acento: '#ffd91a' },
    experiencia: { titulo: 'Experience', color: '#e3262e', texto: '#fff8e7', acento: '#ffd91a' },
    proyectos: { titulo: 'Projects', color: '#14405f', texto: '#fff8e7', acento: '#ffd91a' },
    contacto: { titulo: 'Contact Me', color: '#ffd91a', texto: '#141414', acento: '#e3262e' }
};

let vistaActual = 'inicio';

function pintarProyecto(proyecto) {
    const indice = proyectos.indexOf(proyecto);
    const siguiente = proyectos[(indice + 1) % proyectos.length];
    const vista = vistas.proyecto;

    vista.style.setProperty('--p-fondo', proyecto.color);
    vista.style.setProperty('--p-texto', proyecto.texto);
    vista.style.setProperty('--p-acento', proyecto.acento);

    vista.innerHTML = `
        <div class="container-xl proyecto-cuadricula">
            <div class="proyecto-detalle">
                <span class="etiqueta-sticker">Issue #0${indice + 1} · ${proyecto.anio}</span>
                <h2 class="proyecto-nombre">${proyecto.titulo}</h2>
                <p class="fs-5 fw-semibold">${proyecto.descripcion}</p>
                <ul class="etiquetas">${proyecto.etiquetas.map(etiqueta => `<li>${etiqueta}</li>`).join('')}</ul>
                <div class="d-flex flex-wrap gap-3 mt-4">
                    <a class="btn btn-comic btn-amarillo btn-lg" href="${proyecto.demo}" target="_blank" rel="noopener">Open Demo / Front</a>
                    <a class="btn btn-comic btn-papel btn-lg" href="${proyecto.repositorio}" target="_blank" rel="noopener">View Repository</a>
                    <a class="btn btn-comic btn-papel btn-lg" href="#proyectos" data-ir="proyectos">Back to Projects</a>
                </div>
            </div>
            <div class="proyecto-visual semitono" style="--acento:${proyecto.acento}">
                <span class="onomatopeya">${proyecto.onomatopeya}</span>
            </div>
        </div>
        <nav class="navegacion-proyecto">
            <a href="#proyectos" data-ir="proyectos">← All missions</a>
            <a href="#${siguiente.id}" data-ir="${siguiente.id}">${siguiente.titulo} →</a>
        </nav>`;
}

function actualizarNavegacionActiva(destino) {
    const claveNav = proyectos.some(p => p.id === destino) ? 'proyectos' : destino;
    $$('.barra-navegacion .nav-link').forEach(enlace => {
        enlace.classList.toggle('esta-activo', enlace.dataset.ir === claveNav);
    });
}

function mostrarVista(id) {
    const proyecto = proyectos.find(item => item.id === id);

    Object.entries(vistas).forEach(([clave, elemento]) => {
        elemento.hidden = proyecto ? clave !== 'proyecto' : clave !== id;
    });

    vistaActual = proyecto ? id : id;
    if (proyecto) pintarProyecto(proyecto);

    actualizarNavegacionActiva(id);
    window.scrollTo(0, 0);
    observarElementos(document);
}

function cerrarMenu() {
    const menu = $('#menuPrincipal');
    if (menu.classList.contains('show')) bootstrap.Collapse.getOrCreateInstance(menu).hide();
}

async function navegarA(id, { guardarHistorial = true } = {}) {
    if (TransicionPagina.ocupada) return;

    const proyecto = proyectos.find(item => item.id === id);
    const destino = proyecto ? id : (vistas[id] ? id : 'inicio');

    if (destino === vistaActual) {
        window.scrollTo(0, 0);
        return;
    }

    const apariencia = proyecto
        ? { titulo: proyecto.titulo, color: proyecto.color, texto: proyecto.texto, acento: proyecto.acento }
        : configuracionVistas[destino];

    await TransicionPagina.ejecutar({
        ...apariencia,
        alCubrir() {
            mostrarVista(destino);
            if (guardarHistorial) {
                history.pushState({}, '', destino === 'inicio' ? location.pathname : `#${destino}`);
            }
        }
    });
}

document.addEventListener('click', evento => {
    const enlace = evento.target.closest('[data-ir]');
    if (!enlace || evento.metaKey || evento.ctrlKey || evento.shiftKey || evento.altKey) return;

    evento.preventDefault();
    cerrarMenu();
    navegarA(enlace.dataset.ir);
});

window.addEventListener('popstate', () => {
    const hash = location.hash.slice(1) || 'inicio';
    navegarA(hash, { guardarHistorial: false });
});

const formulario = $('[data-formulario]');
const botonEnviar = $('button[type="submit"]', formulario);

formulario.addEventListener('submit', evento => {
    evento.preventDefault();
    formulario.classList.add('was-validated');
    if (!formulario.checkValidity()) return;

    botonEnviar.textContent = 'Signal sent!';
    if (animacionActiva) anime({ targets: botonEnviar, scale: [.9, 1], duration: 700, easing: 'easeOutElastic(1, .6)' });

    setTimeout(() => {
        formulario.reset();
        formulario.classList.remove('was-validated');
        botonEnviar.textContent = 'Send signal';
    }, 2500);
});

construirEstallido();
renderizarEstadisticas();
renderizarEducacion();
renderizarExperiencia();
renderizarProyectos();

const rutaInicial = location.hash.slice(1);
if (rutaInicial && (vistas[rutaInicial] || proyectos.some(p => p.id === rutaInicial))) {
    mostrarVista(rutaInicial);
}

observarElementos();
animacionIntro();