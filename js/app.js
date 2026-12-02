// DOM Elements
const header = document.querySelector('header');
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');
const newsContainer = document.getElementById('news-container');

// Mobile Menu Toggle
mobileMenuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    mobileMenuBtn.classList.toggle('active');
});

// Close mobile menu on link click
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        mobileMenuBtn.classList.remove('active');
    });
});

// Sticky Header
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Scroll Reveal Animation (Intersection Observer)
const revealElements = document.querySelectorAll('.reveal-left, .reveal-right, .reveal-bottom, .fade-in-up');

const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
        }
    });
};

const observer = new IntersectionObserver(revealCallback, {
    threshold: 0.15,
    rootMargin: "0px"
});

revealElements.forEach(element => {
    observer.observe(element);
});

// Load News from JSON
async function loadNews() {
    try {
        const response = await fetch('data/news.json');
        if (!response.ok) throw new Error('Network response was not ok');
        const news = await response.json();
        renderNews(news);
    } catch (error) {
        console.error('Error loading news:', error);
        // Respaldo para abrir el sitio sin servidor local
        renderNews(fallbackNews);
    }
}

// Mismos datos que data/news.json, por si falla el fetch
const fallbackNews = [
    {
        "id": 1,
        "title": "Amazon lanza Ergo, una IA abierta que programa y automatiza tareas",
        "date": "2026-12-02",
        "summary": "Amazon presentó Ergo, un modelo de pesos abiertos enfocado en ingeniería de software y flujos de trabajo con agentes. En sus pruebas creó un ajedrez completo a partir de una instrucción de 31 palabras, procesó 62 facturas y clasificó 60 correos de soporte. Está disponible en Amazon Bedrock y SageMaker, y puede ejecutarse en infraestructura propia.",
        "links": "https://www.infobae.com/tecno/2026/12/02/ergo-la-nueva-ia-de-amazon-que-programa-software-y-ordena-correos-sin-intervencion-humana/"
    },
    {
        "id": 2,
        "title": "Nvidia y SpaceX diseñan servidores de IA para centros de datos en órbita",
        "date": "2026-12-01",
        "summary": "En su conferencia GTC, Nvidia presentó Kyber Galaxy, un servidor con 72 GPU Rubin y 36 CPU Vera pensado para operar en satélites. Ofrece la misma capacidad de cálculo que su versión terrestre en un tercio del tamaño, con tolerancia a la radiación y refrigeración líquida. La compañía no fijó fecha de lanzamiento ni precio.",
        "links": "https://www.infobae.com/tecno/2026/12/01/nvidia-diseno-con-spacex-un-servidor-de-inteligencia-artificial-para-centros-de-datos-en-orbita/"
    },
    {
        "id": 3,
        "title": "México y OpenAI abren la conversación sobre IA en la salud",
        "date": "2026-11-12",
        "summary": "La presidenta Claudia Sheinbaum recibió en Palacio Nacional a Greg Brockman, cofundador y presidente de OpenAI, para conversar sobre el uso de la inteligencia artificial en el sector salud. No se anunciaron acuerdos, inversiones ni fechas; el encuentro ocurre mientras México discute su primera regulación general de IA.",
        "links": "https://www.infobae.com/mexico/2026/11/12/sheinbaum-recibe-a-greg-brockman-cofundador-de-openai-dialogan-sobre-inteligencia-artificial-y-salud/"
    }
];

// Enlace 'Leer más': usa la fuente original cuando la noticia trae URL
function buildNewsLink(item) {
    const url = typeof item.links === 'string' && /^https?:\/\//i.test(item.links) ? item.links : 'proximamente.html';
    const external = /^https?:\/\//i.test(url);
    return `<a href="${url}" class="news-link"${external ? ' target="_blank" rel="noopener noreferrer"' : ''}>Leer más <i class="fas fa-arrow-right"></i></a>`;
}

function renderNews(items) {
    newsContainer.innerHTML = '';
    items.forEach(item => {
        const newsCard = document.createElement('div');
        newsCard.classList.add('news-card', 'reveal-bottom');
        newsCard.innerHTML = `
                <img src="assets/img/nota${item.id}.jpe" alt="${item.title}" class="news-img" width="1408" height="768" loading="lazy" decoding="async" onerror="this.src='assets/img/hero-bg.jpg'">
                <div class="news-content">
                    <span class="news-date">${formatDate(item.date)}</span>
                    <h3>${item.title}</h3>
                    <p>${item.summary}</p>
                    ${buildNewsLink(item)}
                </div>
            `;
        newsContainer.appendChild(newsCard);
        observer.observe(newsCard);
    });
}

function formatDate(dateString) {
    // Se arma en horario local: con new Date('AAAA-MM-DD') la fecha se corre un día
    const parts = String(dateString).split('-').map(Number);
    const date = new Date(parts[0], parts[1] - 1, parts[2]);
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('es-MX', options);
}

// Custom Cursor Effect (Optional Premium touch)
const cursor = document.querySelector('.cursor-glow');
if (cursor) {
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadNews();
});

document.getElementById('btnEnviar').addEventListener('click', function() {
    // 1. Ofuscación de tu correo (los bots no pueden leerlo fácilmente)
    const usuario = "desisem.mx";
    const dominio = "gmail.com";
    const correoCompleto = usuario + "@" + dominio;

    // 2. Captura de los datos del formulario
    const nombre = document.getElementById('nombre').value;
    const asunto = document.getElementById('asunto').value;
    const mensaje = document.getElementById('mensaje').value;

    // Validar que los campos no estén vacíos
    if (!nombre || !asunto || !mensaje) {
        alert("Por favor, llena todos los campos.");
        return;
    }

    // 3. Estructurar el cuerpo del correo de forma más limpia
    const cuerpoEmail = `Nombre: ${nombre}\n\nMensaje:\n${mensaje}`;

    // 4. Crear el enlace mailto con codificación URL correcta para saltos de línea y espacios
    const mailtoUrl = `mailto:${correoCompleto}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpoEmail)}`;

    // 5. Abrir el manejador de correos del usuario
    window.location.href = mailtoUrl;
});
