// 1. Language Detection & Setup
const userLang = navigator.language || navigator.userLanguage || 'en';
const isGermanRegion = userLang.toLowerCase().startsWith('de');

let currentLang = isGermanRegion ? 'de' : 'en';

try {
    if (localStorage.getItem('primusLang')) {
        currentLang = localStorage.getItem('primusLang');
    }
} catch (e) {
    console.warn("localStorage not available, likely due to file:// protocol.");
}

// Language Toggles
const toggles = document.querySelectorAll('.language-toggle span');

setLanguage(currentLang);

toggles.forEach(toggle => {
    toggle.addEventListener('click', (e) => {
        const lang = e.target.dataset.lang;
        if (lang) {
            setLanguage(lang);
            try {
                localStorage.setItem('primusLang', lang);
            } catch (err) { }
        }
    });
});

function setLanguage(lang) {
    document.body.setAttribute('data-lang', lang);

    // Update toggle UI
    toggles.forEach(t => {
        if (t.dataset.lang === lang) t.classList.add('active');
        else t.classList.remove('active');
    });

    // Basic dictionary replacement for demo purposes
    const translations = {
        'en': {
            'nav-team': 'Team',
            'nav-car': 'Car',
            'nav-stem': 'STEM Racing',
            'nav-sponsors': 'Sponsors',
            'nav-contact': 'Contact',

            'hero-eyebrow': 'STEM Racing Team – Hamburg',
            'hero-headline': 'Engineering Speed.<br>Designing the Future.',
            'hero-sub': 'A student-led STEM racing team pushing innovation, precision, and performance.',
            'cta-support': 'Support Us',
            'cta-team': 'Meet the Team',

            'car-overline': 'Our Car',
            'car-headline': 'Precision in Every Component',
            'car-body': 'Our design philosophy centers on uncompromising performance through meticulous engineering. From advanced aerodynamics and weight reduction to precision manufacturing, every millimeter is optimized.',
            'cta-car': 'Explore the Car',
            'car-page-overline': 'Engineering Detail',
            'car-page-headline': 'Uncompromising Performance',
            'car-page-body-1': 'Our car is the result of thousands of hours of simulation and iterative design. We focus on lightweight structures, carbon fiber composites, and active aerodynamics to ensure we are competitive on every track. Lorem ipsum dolor sit amet consectetur adipisicing elit. Nam, ducimus repellat pariatur voluptatibus dignissimos perferendis atque voluptatum explicabo, distinctio assumenda modi? Tempore neque exercitationem similique rem beatae ducimus accusantium perferendis earum magnam. Expedita doloremque, perferendis dolore asperiores voluptates, quam ut vitae molestias impedit facilis, quos cumque eaque animi natus. Fugit.',
            'car-page-body-2': 'The powertrain is optimized for instant torque delivery, while the suspension geometry is tuned for maximum lateral grip in tight corners. Every component, from the front wing to the rear diffuser, serves a singular purpose: speed.',
            'car-page-body-3': 'Through testing and data acquisition, we continuously refine our setup. Precision isn\'t just a goal; it\'s our standard. Lorem ipsum dolor, sit amet consectetur adipisicing elit. Error vel eum nulla sequi. Ea perferendis eos accusamus nam, perspiciatis corrupti ullam, repellat ab ratione dolore suscipit repudiandae voluptates illo laboriosam esse magni, quas impedit assumenda obcaecati velit est non. Quidem vel pariatur, quas laudantium, recusandae ab dolores assumenda tempora quasi ipsam, labore eius eaque culpa quae asperiores similique nulla nesciunt. Laudantium corporis modi quia cupiditate labore sed libero nemo quidem est accusamus totam, soluta cum saepe reprehenderit aut molestiae architecto rerum perspiciatis sequi. Earum aut asperiores accusamus numquam rerum! Ipsa sint similique minima ea dolor quaerat libero dignissimos quo corporis odit, porro minus aspernatur sunt! Earum consequuntur suscipit sed autem nihil expedita nostrum perferendis illum, beatae sit rem? Voluptatem, quasi?',

            'sponsors-overline': 'Powered by Our Partners',

            'stem-overline': 'What is STEM Racing?',
            'stem-headline': 'More Than Just Speed',
            'stem-body': 'STEM Racing is a global competition combining engineering rigor with business strategy. Teams are tasked with designing, manufacturing, and racing a miniature Formula car while securing sponsorships and building a brand.',
            'stem-list-1': '// Design',
            'stem-list-2': '// Testing',
            'stem-list-3': '// Branding',
            'stem-list-4': '// Sponsorship',
            'cta-learn': 'Learn More',

            'team-overline': 'The Team Behind the Machine',
            'team-headline': 'Our Team',
            'team-role-1': 'Team Director',
            'team-desc-1': 'Leads strategy.',
            'team-long-desc-1': 'Responsible for the overall vision and strategic direction of the team. Manages cross-departmental communication and ensures all milestones are met with precision and excellence.',
            'team-role-2': 'Lead Engineer',
            'team-desc-2': 'Aerodynamics expert.',
            'team-long-desc-2': 'Oversees the technical development of the racing platform. Specializes in advanced CFD simulations and structural integrity to maximize track performance.',
            'team-role-3': 'Head of Production',
            'team-desc-3': 'Manufacturing and Logistics.',
            'team-long-desc-3': 'Bridging the gap between design and reality. Coordinates the manufacturing pipeline and supply chain management to ensure every part is built to exact specifications.',
            'team-role-4': 'Head of Design',
            'team-desc-4': 'Visual identity.',
            'team-long-desc-4': 'Crafts the visual language of Primus Racing. From the livery of the car to the digital presence, ensuring a cohesive and premium brand experience.',
            'team-role-5': 'Sponsoring and Partnerships',
            'team-desc-5': 'Ready to connect.',
            'team-long-desc-5': 'Builds and maintains the network of partners that powers our innovation. Manages sponsor relations and secures the resources necessary for competitive success.',

            'contact-overline': 'Curious?',
            'contact-headline': 'Contact Us',
            'contact-name': 'Name',
            'contact-email': 'Email',
            'contact-msg': 'Message',
            'cta-send': 'Send Message',
            'contact-alt': 'or <a href="mailto:info@primusracing.de" style="color: var(--primus-orange);">send us an email</a>',

            'sponsor-headline': 'Our Partners',
            'sponsor-role-1': 'Titanium Partner',
            'sponsor-desc-1': 'A cornerstone of our engineering success. Providing critical resources and guidance for our chassis development and high-precision manufacturing.',
            'sponsor-role-2': 'Technical Partner',
            'sponsor-desc-2': 'Supplying advanced sensor technology and data analysis tools that allow us to push the boundaries of our car\'s performance on the track.',
            'sponsor-role-3': 'Logistics Partner',
            'sponsor-desc-3': 'Ensuring our team and equipment reach every competition safely and on time, managing complex international supply chains with ease.',
            'sponsor-form-headline': 'Support Us',
            'sponsor-form-overline': 'Want your name here?',
            'sponsor-form-alt': 'or <a href="mailto:sponsoring@primusracing.de" style="color: var(--primus-orange);">send us an email</a>',
            'stem-link': 'https://www.stemracing.com/secondary'
        },
        'de': {
            'nav-team': 'Team',
            'nav-car': 'Auto',
            'nav-stem': 'MINT Racing',
            'nav-sponsors': 'Sponsoren',
            'nav-contact': 'Kontakt',

            'hero-eyebrow': 'MINT Racing Team – Hamburg',
            'hero-headline': 'Kalkulierte Geschwindigkeit.<br>Design für die Zukunft.',
            'hero-sub': 'Ein von Schülern geleitetes MINT-Racing-Team, das Innovation, Präzision und Leistung vorantreibt.',
            'cta-support': 'Unterstützen Sie uns',
            'cta-team': 'Triff das Team',

            'car-overline': 'Unser Auto',
            'car-headline': 'Präzision in jedem Bauteil',
            'car-body': 'Unsere Designphilosophie konzentriert sich auf kompromisslose Leistung durch akribisches Engineering. Von fortschrittlicher Aerodynamik über Gewichtsreduzierung bis hin zu präziser Fertigung ist jeder Millimeter optimiert.',
            'cta-car': 'Entdecke das Auto',
            'car-page-overline': 'Technische Details',
            'car-page-headline': 'Kompromisslose Leistung',
            'car-page-body-1': 'Unser Auto ist das Ergebnis von tausenden Stunden Simulation und iterativem Design. Wir konzentrieren uns auf Leichtbau, Kohlefaserverbundwerkstoffe und aktive Aerodynamik, um auf jeder Strecke wettbewerbsfähig zu sein.',
            'car-page-body-2': 'Der Antriebsstrang ist auf sofortige Drehmomentabgabe optimiert, während die Aufhängungsgeometrie für maximale Seitenführung in engen Kurven abgestimmt ist. Jede Komponente dient einem einzigen Zweck: Geschwindigkeit.',
            'car-page-body-3': 'Durch Tests und Datenerfassung verfeinern wir unser Setup kontinuierlich. Präzision ist nicht nur ein Ziel; es ist unser Standard.',

            'sponsors-overline': 'Unterstützt von unseren Partnern',

            'stem-overline': 'Was ist MINT Racing?',
            'stem-headline': 'Mehr als nur Geschwindigkeit',
            'stem-body': 'MINT Racing ist ein globaler Wettbewerb, der technisches Know-how mit Geschäftsstrategie verbindet. Die Teams haben die Aufgabe, ein Miniatur-Formelauto zu entwerfen, zu fertigen und im Rennen zu fahren, während sie Sponsoren gewinnen und eine Marke aufbauen.',
            'stem-list-1': '// Konstruktion',
            'stem-list-2': '// Tests',
            'stem-list-3': '// Branding',
            'stem-list-4': '// Sponsoring',
            'cta-learn': 'Mehr Erfahren',

            'team-overline': 'Das Team hinter der Maschine',
            'team-headline': 'Unser Team',
            'team-role-1': 'Teamdirektor',
            'team-desc-1': 'Leitet die Strategie.',
            'team-long-desc-1': 'Verantwortlich für die Gesamtvision und die strategische Ausrichtung des Teams. Er verwaltet die abteilungsübergreifende Kommunikation und stellt sicher, dass alle Meilensteine mit Präzision erreicht werden.',
            'team-role-2': 'Leitende Ingenieurin',
            'team-desc-2': 'Expertin für Aerodynamik.',
            'team-long-desc-2': 'Überwacht die technische Entwicklung der Rennplattform. Spezialisiert auf fortgeschrittene CFD-Simulationen und strukturelle Integrität zur Maximierung der Rennleistung.',
            'team-role-3': 'Produktionsleiter',
            'team-desc-3': 'Fertigung und Logistik.',
            'team-long-desc-3': 'Schließt die Lücke zwischen Design und Realität. Koordiniert die Fertigungspipeline und das Lieferkettenmanagement, um sicherzustellen, dass jedes Teil nach exakten Spezifikationen gebaut wird.',
            'team-role-4': 'Chefdesigner',
            'team-desc-4': 'Visuelle Identität.',
            'team-long-desc-4': 'Gestaltet die visuelle Sprache von Primus Racing. Vom Design des Autos bis zur digitalen Präsenz wird ein kohärentes und erstklassiges Markenerlebnis sichergestellt.',
            'team-role-5': 'Sponsoring und Partnerschaften',
            'team-desc-5': 'Bereit für Kontakt.',
            'team-long-desc-5': 'Aufbau und Pflege des Netzwerks von Partnern, die unsere Innovation vorantreiben. Verwaltet die Sponsorenbeziehungen und sichert die für den Wettbewerbserfolg notwendigen Ressourcen.',

            'contact-overline': 'Neugierig?',
            'contact-headline': 'Kontaktieren Sie uns',
            'contact-name': 'Name',
            'contact-email': 'E-Mail',
            'contact-msg': 'Nachricht',
            'cta-send': 'Nachricht Senden',
            'contact-alt': 'oder <a href="mailto:info@primusracing.de" style="color: var(--primus-orange);">schreiben Sie uns eine E-Mail</a>',

            'sponsor-headline': 'Unsere Partner',
            'sponsor-role-1': 'Titan-Partner',
            'sponsor-desc-1': 'Ein Eckpfeiler unseres technischen Erfolgs. Bereitstellung kritischer Ressourcen und Anleitung für unsere Fahrwerksentwicklung und Hochpräzisionsfertigung.',
            'sponsor-role-2': 'Technischer Partner',
            'sponsor-desc-2': 'Lieferung fortschrittlicher Sensortechnologie und Datenanalysetools, die es uns ermöglichen, die Grenzen der Leistung unseres Autos auf der Strecke zu verschieben.',
            'sponsor-role-3': 'Logistik-Partner',
            'sponsor-desc-3': 'Sicherstellen, dass unser Team und unsere Ausrüstung jeden Wettbewerb sicher und pünktlich erreichen, wobei komplexe internationale Lieferketten mit Leichtigkeit verwaltet werden.',
            'sponsor-form-headline': 'Unterstützen Sie uns',
            'sponsor-form-overline': 'Hier könnte Ihr Name stehen',
            'sponsor-form-alt': 'oder <a href="mailto:sponsoring@primusracing.de" style="color: var(--primus-orange);">schreiben Sie uns eine E-Mail</a>',
            'stem-link': 'https://stemracing.de/wettbewerb/'
        }
    };

    const dict = translations[lang];
    if (!dict) return;

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.dataset.i18n;
        if (dict[key]) {
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                el.placeholder = dict[key];
            } else {
                el.innerHTML = dict[key];
            }
        }
    });

    document.querySelectorAll('[data-i18n-href]').forEach(el => {
        const key = el.dataset.i18nHref;
        if (dict[key]) {
            el.href = dict[key];
        }
    });
}

// 2. Scroll State for Header Blur
const header = document.querySelector('.site-header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// 3. Scroll Reveal Animations (fade-in-up)
// Wrapped in a slight delay so the browser finishes layout computation.
// If attached instantly, the browser may think all elements are at position 0.
setTimeout(() => {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            } else if (entry.boundingClientRect.top > 0) {
                entry.target.classList.remove('visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in-up').forEach(el => {
        observer.observe(el);
    });
}, 150);

// 4. Subtle Parallax for specific elements
let ticking = false;
window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            const scrolled = window.scrollY;
            document.querySelectorAll('.parallax').forEach(el => {
                const speed = parseFloat(el.dataset.speed) || 0.1;
                el.style.transform = `translateY(${scrolled * speed}px)`;
            });
            ticking = false;
        });
        ticking = true;
    }
});
// 5. Mobile Navigation Toggle
const navToggle = document.getElementById('nav-toggle');
const navOverlay = document.querySelector('.nav-overlay');
const navLinksMobile = document.querySelectorAll('.nav-links-mobile a');

if (navToggle) {
    navToggle.addEventListener('click', () => {
        document.body.classList.toggle('nav-open');
    });
}

if (navOverlay) {
    navOverlay.addEventListener('click', () => {
        document.body.classList.remove('nav-open');
    });
}

// Close menu when a link is clicked
navLinksMobile.forEach(link => {
    link.addEventListener('click', () => {
        document.body.classList.remove('nav-open');
    });
});
