// Carousel Management
let currentCarouselIndex = 0;
const carouselSlides = document.querySelectorAll('.carousel-slide');
const totalSlides = carouselSlides.length;

function initCarousel() {
    updateCarouselIndicators();
}

function updateCarouselIndicators() {
    const indicatorsContainer = document.getElementById('carouselIndicators');
    if (!indicatorsContainer) return;
    
    indicatorsContainer.innerHTML = '';
    for (let i = 0; i < totalSlides; i++) {
        const indicator = document.createElement('div');
        indicator.className = `indicator ${i === currentCarouselIndex ? 'active' : ''}`;
        indicator.onclick = () => goToSlide(i);
        indicatorsContainer.appendChild(indicator);
    }
}

function updateCarouselPosition() {
    const container = document.getElementById('carouselContainer');
    if (container) {
        container.style.transform = `translateX(-${currentCarouselIndex * 100}%)`;
    }
    updateCarouselIndicators();
}

function nextCarousel() {
    currentCarouselIndex = (currentCarouselIndex + 1) % totalSlides;
    updateCarouselPosition();
}

function prevCarousel() {
    currentCarouselIndex = (currentCarouselIndex - 1 + totalSlides) % totalSlides;
    updateCarouselPosition();
}

function goToSlide(index) {
    currentCarouselIndex = index;
    updateCarouselPosition();
}

// Practice Carousel Management
function nextPracticeCarousel(button) {
    const carousel = button.closest('.practice-carousel');
    const container = carousel.querySelector('.practice-carousel-container');
    const slides = carousel.querySelectorAll('.practice-carousel-slide');
    
    const currentTransform = container.style.transform.match(/translateX\((-?\d+)%\)/);
    let currentIndex = currentTransform ? Math.abs(parseInt(currentTransform[1])) / 100 : 0;
    
    currentIndex = (currentIndex + 1) % slides.length;
    container.style.transform = `translateX(-${currentIndex * 100}%)`;
}

function prevPracticeCarousel(button) {
    const carousel = button.closest('.practice-carousel');
    const container = carousel.querySelector('.practice-carousel-container');
    const slides = carousel.querySelectorAll('.practice-carousel-slide');
    
    const currentTransform = container.style.transform.match(/translateX\((-?\d+)%\)/);
    let currentIndex = currentTransform ? Math.abs(parseInt(currentTransform[1])) / 100 : 0;
    
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    container.style.transform = `translateX(-${currentIndex * 100}%)`;
}

// Initialize carousel on load
window.addEventListener('DOMContentLoaded', () => {
    initCarousel();
});

// Navbar scroll behavior
const navbar = document.getElementById('navbar');
const navbarToggle = document.getElementById('navbarToggle');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Quiz State Management
const quizState = {
    step: 'topic',
    data: {
        topic: '',
        subtopic: '',
        situation: '',
        urgency: '',
        preference: ''
    }
};

const quizSteps = {
    progressMap: {
        topic: 20,
        subtopic: 40,
        situation: 60,
        urgency: 80,
        preference: 95,
        result: 100
    },
    
    options: {
        topic: ['Civil y Comercial', 'Laboral', 'Familia', 'Otro tema'],
        subtopic: {
            'Civil y Comercial': ['Sucesiones', 'Accidentes', 'Contratos', 'Otro'],
            'Laboral': ['Despido', 'ART / Accidente', 'Indemnización', 'Otro'],
            'Familia': ['Divorcio', 'Alimentos', 'Visitas', 'Otro'],
            'Otro tema': ['Consulta General']
        },
        situation: [
            'Necesito asesoramiento inicial',
            'Quiero iniciar un reclamo formal',
            'Tengo un conflicto judicial en curso',
            'Urgencia inmediata'
        ],
        urgency: [
            { label: 'Baja', desc: 'Solo consulto' },
            { label: 'Media', desc: 'Esta semana' },
            { label: 'Alta', desc: 'Hoy mismo' }
        ],
        preference: [
            'Chatear por WhatsApp ahora',
            'Prefiero una llamada telefónica',
            'Asesoramiento por E-mail'
        ]
    }
};

function updateQuizProgress() {
    const progress = quizSteps.progressMap[quizState.step] || 100;
    const progressBar = document.getElementById('quizProgress');
    progressBar.style.width = progress + '%';
}

function renderQuizStep() {
    const content = document.getElementById('quizContent');
    content.innerHTML = '';

    switch (quizState.step) {
        case 'topic':
            renderTopicStep(content);
            break;
        case 'subtopic':
            renderSubtopicStep(content);
            break;
        case 'situation':
            renderSituationStep(content);
            break;
        case 'urgency':
            renderUrgencyStep(content);
            break;
        case 'preference':
            renderPreferenceStep(content);
            break;
        case 'result':
            renderResultStep(content);
            break;
    }

    updateQuizProgress();
}

function renderTopicStep(container) {
    const step = document.createElement('div');
    step.className = 'quiz-step active';
    step.innerHTML = `
        <div class="quiz-question">¿Sobre qué tema necesita ayuda?</div>
        <div class="quiz-subtitle">Seleccione la opción que mejor se adapte a su consulta.</div>
        <div class="quiz-options grid-2">
            ${quizSteps.options.topic.map(option => `
                <button class="quiz-option" onclick="selectTopic('${option}')">
                    <span>${option}</span>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="9 18 15 12 9 6"></polyline>
                    </svg>
                </button>
            `).join('')}
        </div>
    `;
    container.appendChild(step);
}

function renderSubtopicStep(container) {
    const options = quizSteps.options.subtopic[quizState.data.topic] || ['Consulta General'];
    const step = document.createElement('div');
    step.className = 'quiz-step active';
    step.innerHTML = `
        <button class="quiz-back" onclick="goBack()">← Volver</button>
        <div class="quiz-question">Específicamente...</div>
        <div class="quiz-options grid-2">
            ${options.map(option => `
                <button class="quiz-option" onclick="selectSubtopic('${option}')">
                    <span>${option}</span>
                </button>
            `).join('')}
        </div>
    `;
    container.appendChild(step);
}

function renderSituationStep(container) {
    const step = document.createElement('div');
    step.className = 'quiz-step active';
    step.innerHTML = `
        <div class="quiz-question">¿En qué situación se encuentra?</div>
        <div class="quiz-options">
            ${quizSteps.options.situation.map(option => `
                <button class="quiz-option" onclick="selectSituation('${option}')">
                    <div style="display: flex; align-items: center; gap: 1rem; width: 100%;">
                        <div style="width: 1rem; height: 1rem; border: 1px solid var(--color-gold); border-radius: 50%; flex-shrink: 0;"></div>
                        <span>${option}</span>
                    </div>
                </button>
            `).join('')}
        </div>
    `;
    container.appendChild(step);
}

function renderUrgencyStep(container) {
    const step = document.createElement('div');
    step.className = 'quiz-step active';
    step.innerHTML = `
        <div class="quiz-question">Nivel de Urgencia</div>
        <div class="quiz-options grid-3">
            ${quizSteps.options.urgency.map(option => `
                <button class="quiz-option" onclick="selectUrgency('${option.label}')" style="flex-direction: column; text-align: center; gap: 0.25rem;">
                    <div style="font-size: 1.125rem; font-weight: bold; color: var(--color-graphite);">${option.label}</div>
                    <div style="font-size: 0.75rem; color: rgba(28, 28, 28, 0.5);">${option.desc}</div>
                </button>
            `).join('')}
        </div>
    `;
    container.appendChild(step);
}

function renderPreferenceStep(container) {
    const step = document.createElement('div');
    step.className = 'quiz-step active';
    step.innerHTML = `
        <div class="quiz-question">¿Cómo prefiere contactarnos?</div>
        <div class="quiz-options">
            ${quizSteps.options.preference.map(option => `
                <button class="quiz-option" onclick="selectPreference('${option}')" style="justify-content: flex-start;">
                    <div style="width: 2.5rem; height: 2.5rem; background-color: rgba(28, 28, 28, 0.05); border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                    </div>
                    <span>${option}</span>
                </button>
            `).join('')}
        </div>
    `;
    container.appendChild(step);
}

function renderResultStep(container) {
    const message = buildWhatsAppMessage();
    const whatsappUrl = `https://wa.me/5491134252999?text=${encodeURIComponent(message)}`;
    
    const step = document.createElement('div');
    step.className = 'quiz-step active quiz-result';
    step.innerHTML = `
        <div class="quiz-result-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48" fill="currentColor">
                <path d="M4.9,43.3l2.7-9.8C5.9,30.6,5,27.3,5,24C5,13.5,13.5,5,24,5c5.1,0,9.8,2,13.4,5.6C41,14.2,43,18.9,43,24c0,10.5-8.5,19-19,19h0c-3.2,0-6.3-0.8-9.1-2.3L4.9,43.3z"></path>
                <path fill="#fff" d="M35.2,12.8c-3-3-6.9-4.6-11.2-4.6C15.3,8.2,8.2,15.3,8.2,24c0,3,0.8,5.9,2.4,8.4L11,33l-1.6,5.8l6-1.6l0.6,0.3c2.4,1.4,5.2,2.2,8,2.2h0c8.7,0,15.8-7.1,15.8-15.8C39.8,19.8,38.2,15.8,35.2,12.8z"></path>
            </svg>
        </div>
        <div>
            <div class="quiz-result-title">¡Todo listo!</div>
            <p class="quiz-result-desc">He preparado un resumen detallado de su consulta para que nuestro equipo pueda ayudarle de inmediato.</p>
        </div>
        <a href="${whatsappUrl}" target="_blank" class="quiz-result-btn">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 48 48" fill="currentColor" style="margin-right: 8px; vertical-align: middle;">
                <path d="M4.9,43.3l2.7-9.8C5.9,30.6,5,27.3,5,24C5,13.5,13.5,5,24,5c5.1,0,9.8,2,13.4,5.6C41,14.2,43,18.9,43,24c0,10.5-8.5,19-19,19h0c-3.2,0-6.3-0.8-9.1-2.3L4.9,43.3z"></path>
                <path fill="#40c351" d="M35.2,12.8c-3-3-6.9-4.6-11.2-4.6C15.3,8.2,8.2,15.3,8.2,24c0,3,0.8,5.9,2.4,8.4L11,33l-1.6,5.8l6-1.6l0.6,0.3c2.4,1.4,5.2,2.2,8,2.2h0c8.7,0,15.8-7.1,15.8-15.8C39.8,19.8,38.2,15.8,35.2,12.8z"></path>
            </svg>
            Enviar Consulta por WhatsApp
        </a>
        <button class="quiz-restart" onclick="resetQuiz()">Reiniciar Quiz</button>
    `;
    container.appendChild(step);
}

function buildWhatsAppMessage() {
    return `Hola, quisiera realizar una consulta con el Estudio Ponce de Leon - Garcia & Asociados. 
Mi tema es: *${quizState.data.topic}* (${quizState.data.subtopic}). 
Situación: ${quizState.data.situation}. 
Urgencia: ${quizState.data.urgency}. 
Preferencia: ${quizState.data.preference}.`;
}

function selectTopic(topic) {
    quizState.data.topic = topic;
    quizState.step = 'subtopic';
    renderQuizStep();
}

function selectSubtopic(subtopic) {
    quizState.data.subtopic = subtopic;
    quizState.step = 'situation';
    renderQuizStep();
}

function selectSituation(situation) {
    quizState.data.situation = situation;
    quizState.step = 'urgency';
    renderQuizStep();
}

function selectUrgency(urgency) {
    quizState.data.urgency = urgency;
    quizState.step = 'preference';
    renderQuizStep();
}

function selectPreference(preference) {
    quizState.data.preference = preference;
    quizState.step = 'result';
    renderQuizStep();
}

function goBack() {
    const stepOrder = ['topic', 'subtopic', 'situation', 'urgency', 'preference'];
    const currentIndex = stepOrder.indexOf(quizState.step);
    if (currentIndex > 0) {
        quizState.step = stepOrder[currentIndex - 1];
        renderQuizStep();
    }
}

function resetQuiz() {
    quizState.step = 'topic';
    quizState.data = {
        topic: '',
        subtopic: '',
        situation: '',
        urgency: '',
        preference: ''
    };
    renderQuizStep();
}

// Initialize Quiz
function initQuiz() {
    const quizContent = document.getElementById('quizContent');
    if (quizContent) {
        renderQuizStep();
    }
}

// Burger Menu Functions
function toggleMenu() {
    const burgerMenu = document.getElementById('burgerMenu');
    const navbarMenu = document.getElementById('navbarMenu');
    
    burgerMenu.classList.toggle('active');
    navbarMenu.classList.toggle('mobile-open');
}

function closeMenu() {
    const burgerMenu = document.getElementById('burgerMenu');
    const navbarMenu = document.getElementById('navbarMenu');
    
    burgerMenu.classList.remove('active');
    navbarMenu.classList.remove('mobile-open');
}

// Set current year in footer
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('year').textContent = new Date().getFullYear();
    initQuiz();
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Close mobile menu on scroll
window.addEventListener('scroll', () => {
    const burgerMenu = document.getElementById('burgerMenu');
    const navbarMenu = document.getElementById('navbarMenu');
    if (burgerMenu && burgerMenu.classList.contains('active')) {
        burgerMenu.classList.remove('active');
        navbarMenu.classList.remove('mobile-open');
    }
});
