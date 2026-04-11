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
            'nav-team': 'The Team',
            'nav-car': 'The Car',
            'nav-stem': 'About STEM Racing',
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
            'car-page-body-1': 'Our race car is the culmination of thousands of hours of simulation, testing, and iterative design. Every stage of development is guided by a relentless pursuit of performance, where data-driven decisions and engineering precision define our progress. From initial concept sketches to final manufacturing, each component is carefully analyzed, refined, and validated to ensure optimal functionality under competitive conditions.<br>A strong emphasis is placed on lightweight construction and structural efficiency. By utilizing advanced carbon fiber composites and modern manufacturing techniques, we achieve an exceptional balance between strength and weight. This allows us to reduce overall mass while maintaining the rigidity required for high-speed stability and precise handling. In parallel, our aerodynamic philosophy focuses on maximizing downforce while minimizing drag. Through detailed CFD simulations and wind tunnel-inspired optimization, elements such as the front wing, sidepods, and rear diffuser are continuously refined to enhance airflow management and track performance.',
            'car-page-body-2': 'The powertrain is engineered for immediate responsiveness, delivering instant torque to ensure rapid acceleration out of corners. Combined with a finely tuned suspension system, the car maintains maximum tire contact and lateral grip even under extreme loads. Our suspension geometry is specifically designed to provide stability in high-speed sections while remaining agile and predictable in tight corners. This balance between control and responsiveness is crucial in achieving consistent lap times.',
            'car-page-body-3': 'However, performance is not achieved through design alone. Extensive testing and data acquisition play a central role in our development process. By analyzing telemetry data and driver feedback, we continuously refine our setup, making incremental improvements that translate into measurable gains on track. Every adjustment, no matter how small, is evaluated with precision and purpose.<br>Ultimately, our car represents more than just engineering – it embodies our team\'s dedication, innovation, and competitive spirit. Precision is not simply an objective; it is the standard by which we operate. Every component, every system, and every decision serves one unified goal: achieving maximum performance on every track.',

            'insta-overline': 'Socials',
            'insta-headline': 'Our Instagram',
            'insta-body': 'We are currently building our race car. Follow us on Instagram to stay up to date with our progress, behind-the-scenes content, and team updates!',
            'cta-insta': 'Follow us',
            'insta-fallback-text': 'Couldn\'t load latest post.',
            'insta-hover-text': 'View Post',

            'sponsors-overline': 'Powered by Our Partners',

            'stem-overline': 'What is STEM Racing?',
            'stem-headline': 'More Than Just Speed',
            'stem-body': 'STEM Racing is a global competition that combines engineering, innovation, and strategic thinking, challenging teams to design, manufacture, and race a miniature Formula-style car within strict technical regulations that reflect real-world motorsport. Beyond the technical aspects, teams must also develop a business strategy, secure sponsorships, and build a strong brand identity, with success measured not only by performance on track but also by teamwork, communication, and the overall quality of the project.',
            // 'stem-body': 'STEM Racing is a global competition combining engineering rigor with business strategy. Teams are tasked with designing, manufacturing, and racing a miniature Formula car while securing sponsorships and building a brand.',
            'stem-list-1': '// Design',
            'stem-list-2': '// Testing',
            'stem-list-3': '// Branding',
            'stem-list-4': '// Sponsorship',
            'cta-learn': 'Learn More',

            'team-overline': 'The Team Behind the Machine',
            'team-headline': 'Our Team',
            'team-role-1': 'Team Management',
            'team-desc-1': 'Leads strategy and ensures deadlines are met.',
            'team-long-desc-1': 'Responsible for the overall vision and strategic direction of the team, the management oversees planning, time management, and cross-departmental coordination. It ensures that all deadlines are met and that every milestone is achieved with precision. In addition, it manages the team\'s external presence by maintaining social media channels, creating portfolios and official documents, and supporting the graphic design.',
            'team-role-2': 'Lead Engineer',
            'team-desc-2': 'Designs the car in CAD and optimizes performance through simulation.',
            'team-long-desc-2': 'Responsible for the overall design of the car, the constructor develops and refines the vehicle in CAD, ensuring optimal performance and structural integrity. Through advanced simulations, including virtual wind tunnel testing, aerodynamic behavior is analyzed and continuously improved. Close collaboration with the production is essential to ensure that all designs can be produced with high precision and meet the required quality standards.',
            'team-role-3': 'Head of Production',
            'team-desc-3': 'Builds, tests, and refines the car to ensure precise and reliable manufacturing.',
            'team-long-desc-3': 'Responsible for bringing the design to life, Lion manufactures the car using advanced manufacturing techniques such as 3D printing and conducts physical testing, including wind tunnel evaluations. They ensure precise material selection and high manufacturing accuracy while maintaining close collaboration with the construction to identify and resolve potential issues. By bridging the gap between concept and reality, they guarantee that the final vehicle is stable, reliable, and built to the highest standards.',
            'team-role-4': 'Graphic Designer',
            'team-desc-4': 'Creates the team\'s visual identity across all media and branding.',
            'team-long-desc-4': 'Responsible for shaping the visual identity of Primus Racing, the graphic design develops all visual elements that represent the team. This includes designing logos, creating content for social media, and producing layouts for portfolios and documents. They ensure a consistent and professional appearance across all platforms and materials, from the car livery to the team\'s digital presence, delivering a cohesive and premium brand experience.',
            'team-role-5': 'Sponsoring and Partnerships',
            'team-desc-5': 'Builds partnerships and manages sponsor relations.',
            'team-long-desc-5': 'Responsible for building and maintaining the network of partners that supports Primus Racing, the sponsorship team manages all sponsor relations and actively secures the resources needed for competitive success. This includes reaching out to potential partners through emails and calls, presenting the team professionally to the outside world, and maintaining strong, long-term relationships with existing sponsors. By combining communication, organization, and a clear understanding of the team’s vision, they ensure the foundation for sustainable growth and success.',

            'contact-overline': 'Curious?',
            'contact-headline': 'Contact Us',
            'contact-name': 'Name',
            'contact-email': 'Email',
            'contact-msg': 'Message',
            'contact-data-confirm': 'I confirm that my data will be saved. I can request deletion at any time.',
            'cta-send': 'Send Message',
            'contact-alt': 'or <a href="mailto:info@primusracing.de" style="color: var(--primus-orange);">send us an email</a>',

            'sponsor-headline': 'Our Partners',
            'sponsor-overline': 'Supported by',
            'sponsor-role-1': 'Technical Partner',
            'sponsor-desc-1': 'Martic Solutions is a tech company specializing in intelligent automation and digital process optimization with artificial intelligence. They help businesses streamline workflows, reduce manual effort, and improve operational efficiency through custom software solutions and automation tools tailored to each client\'s needs.<br><br>We are proud to have Martic Solutions as the very first partner of Primus Racing. They support us with the technical setup of our website and the configuration of our team email systems, ensuring a reliable and professional online presence from the very start.',
            'sponsor-role-2': 'Another Partner',
            'sponsor-desc-2': 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
            'sponsor-role-3': 'Another Partner',
            'sponsor-desc-3': 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
            'sponsor-form-headline': 'Support Us',
            'sponsor-form-overline': 'Want your name here?',
            'sponsor-form-alt': 'or <a href="mailto:sponsoring@primusracing.de" style="color: var(--primus-orange);">send us an email</a>',
            'stem-link': 'https://www.stemracing.com/secondary',

            'footer-text': 'STEM Racing Team from Hamburg.',
            'footer-copyright': '&copy; 2026 Primus Racing. All rights reserved.',
            'footer-imprint': 'Imprint',
            'footer-privacy': 'Privacy Policy',
        },
        'de': {
            'nav-team': 'Das Team',
            'nav-car': 'Das Auto',
            'nav-stem': 'Über STEM Racing',
            'nav-sponsors': 'Sponsoren',
            'nav-contact': 'Kontakt',

            'hero-eyebrow': 'STEM Racing Team – Hamburg',
            'hero-headline': 'Engineering Speed.<br>Designing the Future.',
            'hero-sub': 'Ein von Schülern geleitetes STEM-Racing-Team, das für Innovation, Präzision und Höchstleistung steht.',
            'cta-support': 'Unterstützen Sie uns',
            'cta-team': 'Entdecke das Team',

            'car-overline': 'Unser Auto',
            'car-headline': 'Präzision in jeder Komponente',
            'car-body': 'Unser Entwicklungsansatz ist auf kompromisslose Leistung ausgerichtet – erreicht durch präzise und durchdachte Ingenieursarbeit. Von fortschrittlicher Aerodynamik und intelligenter Gewichtsoptimierung bis hin zu hoch präziser Fertigung wird jedes Detail sorgfältig ausgearbeitet und jeder Millimeter auf maximale Effizienz optimiert.',
            'cta-car': 'Entdecke das Auto',
            'car-page-overline': 'Technische Details',
            'car-page-headline': 'Performance ohne Kompromisse',
            'car-page-body-1': 'Unser Rennwagen ist das Ergebnis tausender Stunden an Simulation, Testing und iterativer Entwicklungsarbeit. Jeder Schritt im Entwicklungsprozess wird von dem klaren Ziel geleitet, maximale Performance zu erreichen – basierend auf datengetriebenen Entscheidungen und höchster ingenieurtechnischer Präzision. Von den ersten Konzeptideen bis zur finalen Fertigung wird jedes Bauteil sorgfältig analysiert, optimiert und validiert, um unter Wettkampfbedingungen bestmöglich zu funktionieren.<br>Ein zentraler Fokus liegt auf Leichtbau und struktureller Effizienz. Durch den Einsatz moderner Fertigungsmethoden und hochentwickelter Carbonfaser-Verbundstoffe erreichen wir ein optimales Verhältnis von Stabilität und Gewicht. Dadurch können wir die Gesamtmasse reduzieren, ohne Kompromisse bei der Steifigkeit einzugehen, die für hohe Geschwindigkeiten und präzises Handling unerlässlich ist. Parallel dazu verfolgt unsere Aerodynamik das Ziel, maximalen Abtrieb bei minimalem Luftwiderstand zu erzeugen. Mithilfe detaillierter Simulationen und kontinuierlicher Optimierung werden Komponenten wie Frontflügel, Seitenkästen und Diffusor gezielt weiterentwickelt, um den Luftstrom effizient zu nutzen und die Performance auf der Strecke zu steigern.',
            'car-page-body-2': 'Der Antriebsstrang ist auf unmittelbare Reaktionsfähigkeit ausgelegt und liefert ein direktes Drehmoment für optimale Beschleunigung aus Kurven heraus. In Kombination mit einer präzise abgestimmten Fahrwerksgeometrie sorgt dies für maximalen Grip und Stabilität – selbst unter extremen Belastungen. Dabei ist das Fahrwerk so ausgelegt, dass es sowohl bei hohen Geschwindigkeiten Stabilität bietet als auch in engen Kurven agil und kontrollierbar bleibt. Diese Balance zwischen Kontrolle und Reaktionsfähigkeit ist entscheidend für konstante und schnelle Rundenzeiten.',
            'car-page-body-3': 'Doch Performance entsteht nicht allein im Designprozess. Umfangreiche Tests und präzise Datenauswertung sind ein essenzieller Bestandteil unserer Entwicklung. Durch die Analyse von Telemetriedaten und das Feedback unserer Fahrer optimieren wir unser Setup kontinuierlich. Jede noch so kleine Anpassung wird gezielt bewertet und trägt dazu bei, messbare Fortschritte auf der Strecke zu erzielen.<br>Letztlich steht unser Fahrzeug für weit mehr als reine Technik – es verkörpert den Anspruch, die Innovationskraft und den Teamgeist von Primus Racing. Präzision ist für uns kein Ziel, sondern der Maßstab, an dem wir uns messen. Jedes Bauteil, jedes System und jede Entscheidung dient einem klaren Zweck: maximale Performance auf jeder Strecke zu erreichen.',

            'insta-overline': 'Social Media',
            'insta-headline': 'Unser Instagram',
            'insta-body': 'Aktuell bauen wir noch an unserem Rennwagen. Folge uns auf Instagram, um bei unseren Fortschritten, Behind-the-Scenes und Team-Updates immer auf dem neuesten Stand zu bleiben!',
            'cta-insta': 'Folge uns',
            'insta-fallback-text': 'Der neueste Beitrag konnte nicht geladen werden.',
            'insta-hover-text': 'Beitrag ansehen',

            'sponsors-overline': 'Unterstützt von unseren Partnern',

            'stem-overline': 'Was ist STEM Racing?',
            'stem-headline': 'Mehr als nur Geschwindigkeit',
            'stem-body': 'STEM Racing ist ein internationaler Wettbewerb, der Ingenieurskunst, Innovation und strategisches Denken vereint und Teams dazu herausfordert, einen Miniatur-Formelwagen unter strengen technischen Vorgaben zu entwickeln, zu fertigen und auf der Rennstrecke einzusetzen, ähnlich wie im realen Motorsport. Neben der technischen Umsetzung müssen Teams auch eine Geschäftsstrategie entwickeln, Sponsoren gewinnen und eine starke Markenidentität aufbauen, wobei der Erfolg nicht nur durch die Leistung auf der Strecke, sondern auch durch Teamarbeit, Kommunikation und die Qualität des gesamten Projekts bestimmt wird.',
            // 'stem-body': 'STEM Racing ist ein globaler Wettbewerb, der technisches Know-how mit Geschäftsstrategie verbindet. Die Teams haben die Aufgabe, ein Miniatur-Formelauto zu entwerfen, zu fertigen und im Rennen zu fahren, während sie Sponsoren gewinnen und eine Marke aufbauen.',
            'stem-list-1': '// Konstruktion',
            'stem-list-2': '// Tests',
            'stem-list-3': '// Branding',
            'stem-list-4': '// Sponsoring',
            'cta-learn': 'Mehr Erfahren',

            'team-overline': 'Das Team hinter dem Auto',
            'team-headline': 'Unser Team',
            'team-role-1': 'Team Management',
            'team-desc-1': 'Verantwortlich für Strategie, Koordination und die Einhaltung von Fristen.',
            'team-long-desc-1': 'Das Teammanagement ist für die Gesamtvision und strategische Ausrichtung des Teams verantwortlich und übernimmt die Planung sowie die Koordination zwischen den einzelnen Bereichen. Es sorgt dafür, dass Zeitpläne eingehalten werden und alle Meilensteine präzise erreicht werden. Darüber hinaus betreut es den Außenauftritt des Teams, pflegt die Social-Media-Kanäle, erstellt Portfolios und Dokumente und unterstützt dabei teilweise das Grafikdesign.',
            'team-role-2': 'Konstrukteur',
            'team-desc-2': 'Designt das Fahrzeug im CAD und optimiert die Performance durch Simulationen.',
            'team-long-desc-2': 'Der Konstrukteur ist für das gesamte Design des Fahrzeugs verantwortlich und entwickelt sowie optimiert dieses im CAD, um maximale Performance und strukturelle Stabilität zu gewährleisten. Durch den Einsatz von Simulationen, wie virtuellen Windkanaltests, wird das aerodynamische Verhalten analysiert und kontinuierlich verbessert. Eine enge Zusammenarbeit mit der Produktion ist dabei essenziell, um sicherzustellen, dass alle Bauteile präzise gefertigt werden können und höchste Qualitätsstandards erfüllt werden.',
            'team-role-3': 'Produktionsleiter',
            'team-desc-3': 'Fertigt, testet und optimiert das Fahrzeug für präzise und zuverlässige Produktion.',
            'team-long-desc-3': 'Der Produktionsleiter ist dafür verantwortlich, das Design in die Realität umzusetzen. Er fertigt das Fahrzeug mithilfe moderner Verfahren wie dem 3D-Druck und führt Tests, unter anderem im Windkanal, durch. Dabei achtet er auf die Auswahl geeigneter Materialien sowie höchste Präzision in der Umsetzung. Durch die enge Zusammenarbeit mit der Konstruktion werden mögliche Designfehler erkannt und behoben, um ein stabiles und zuverlässiges Fahrzeug auf höchstem Qualitätsniveau zu gewährleisten.',
            'team-role-4': 'Grafikdesigner',
            'team-desc-4': 'Gestaltet die visuelle Identität des Teams über alle Medien hinweg.',
            'team-long-desc-4': 'Verantwortlich für die visuelle Identität von Primus Racing und entwickelt alle gestalterischen Elemente, die das Team repräsentieren. Dazu gehören die Erstellung von Logos, die Gestaltung von Social-Media-Inhalten sowie das Design von Portfolios und Dokumenten. Ziel ist ein einheitlicher und professioneller Auftritt über alle Plattformen hinweg – vom Fahrzeugdesign bis zur digitalen Präsenz – und somit ein stimmiges und hochwertiges Markenerlebnis.',
            'team-role-5': 'Sponsoring und Partnerschaften',
            'team-desc-5': 'Baut Partnerschaften auf und pflegt Sponsorbeziehungen.',
            'team-long-desc-5': 'Verantwortlich für den Aufbau und die Pflege eines starken Netzwerks aus Unterstützern für Primus Racing. Dazu gehört die aktive Ansprache potenzieller Sponsoren per E-Mail und Telefon sowie die professionelle Präsentation des Teams nach außen. Gleichzeitig werden bestehende Partnerschaften betreut und langfristig gepflegt, um die notwendigen Ressourcen für den sportlichen Erfolg sicherzustellen. Durch Kommunikation, Organisation und ein klares Auftreten schafft das Team die Grundlage für nachhaltiges Wachstum und Erfolg.',

            'contact-overline': 'Neugierig?',
            'contact-headline': 'Kontaktieren Sie uns',
            'contact-name': 'Name',
            'contact-email': 'E-Mail',
            'contact-msg': 'Nachricht',
            'contact-data-confirm': 'Ich bestätige, dass meine Daten gespeichert werden. Ich kann diese Einwilligung jederzeit widerrufen.',
            'cta-send': 'Nachricht Senden',
            'contact-alt': 'oder <a href="mailto:info@primusracing.de" style="color: var(--primus-orange);">schreiben Sie uns eine E-Mail</a>',

            'sponsor-headline': 'Unsere Partner',
            'sponsor-overline': 'Unterstützt durch',
            'sponsor-role-1': 'Technischer Partner',
            'sponsor-desc-1': 'Martic Solutions ist ein Technologieunternehmen, das sich auf intelligente Automatisierung und digitale Prozessoptimierung mit künstlicher Intelligenz spezialisiert hat. Durch maßgeschneiderte Softwarelösungen und Automatisierungstools helfen sie Unternehmen dabei, Arbeitsabläufe zu vereinfachen, manuelle Tätigkeiten zu reduzieren und die Effizienz in der täglichen Arbeit zu steigern.<br><br>Wir sind stolz darauf, Martic Solutions als den allerersten Partner von Primus Racing an unserer Seite zu haben. Sie haben uns beim technischen Aufbau unserer Website und der Einrichtung unserer Team-E-Mail-Systeme unterstützt und damit eine verlässliche und professionelle digitale Präsenz von Anfang an ermöglicht.',
            'sponsor-role-2': 'Ein weiterer Partner',
            'sponsor-desc-2': 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
            'sponsor-role-3': 'Ein weiterer Partner',
            'sponsor-desc-3': 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
            'sponsor-form-headline': 'Unterstützen Sie uns',
            'sponsor-form-overline': 'Hier könnte Ihr Name stehen',
            'sponsor-form-alt': 'oder <a href="mailto:sponsoring@primusracing.de" style="color: var(--primus-orange);">schreiben Sie uns eine E-Mail</a>',
            'stem-link': 'https://stemracing.de/wettbewerb/',

            'footer-text': 'STEM Racing Team aus Hamburg.',
            'footer-copyright': '&copy; 2026 Primus Racing. Alle Rechte vorbehalten.',
            'footer-imprint': 'Impressum',
            'footer-privacy': 'Datenschutzerklärung',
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

    // Update dynamically inserted ISO dates depending on locale
    document.querySelectorAll('[data-iso-date]').forEach(el => {
        if (!el.dataset.isoDate) return;
        try {
            const dateObj = new Date(el.dataset.isoDate);
            el.innerHTML = new Intl.DateTimeFormat(lang, {
                day: 'numeric',
                month: 'long',
                year: 'numeric'
            }).format(dateObj);
        } catch (e) { }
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

// 6. Form Submission Handling
// Webhook URLs - replace with your actual webhook URLs
const CONTACT_WEBHOOK_URL = 'https://n8n.marticsolutions.de/webhook/353f0ca7-b543-4437-8e56-88927b25c33f';
const SPONSOR_WEBHOOK_URL = 'https://n8n.marticsolutions.de/webhook/17686e31-9958-41d4-80f4-eab9a0d16bd3';

// Helper function to get translated button text
function getButtonText(key) {
    const lang = document.body.getAttribute('data-lang') || 'en';
    const buttonTranslations = {
        'en': {
            'form-sending': 'Sending...',
            'form-success': 'Message Sent!',
            'form-error': 'Error - Try Again'
        },
        'de': {
            'form-sending': 'Wird gesendet...',
            'form-success': 'Nachricht gesendet!',
            'form-error': 'Fehler - Erneut versuchen'
        }
    };
    return buttonTranslations[lang]?.[key] || buttonTranslations['en'][key];
}

// Function to handle form submission
async function handleFormSubmit(event) {
    event.preventDefault();

    const form = event.target;
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;

    // Determine which webhook to use based on the form's location
    let webhookUrl;
    if (window.location.pathname.includes('sponsors.html') || form.closest('main')) {
        webhookUrl = SPONSOR_WEBHOOK_URL;
    } else {
        webhookUrl = CONTACT_WEBHOOK_URL;
    }

    // Get form data - use input elements directly since they don't have name attributes
    const nameInput = form.querySelector('input[type="text"], input:not([type])');
    const emailInput = form.querySelector('input[type="email"]');
    const messageInput = form.querySelector('textarea');

    const data = {
        name: nameInput ? nameInput.value.trim() : '',
        email: emailInput ? emailInput.value.trim() : '',
        message: messageInput ? messageInput.value.trim() : '',
        timestamp: new Date().toISOString(),
        page: window.location.pathname,
        language: document.body.getAttribute('data-lang') || 'en'
    };

    try {
        // Disable button and show loading state
        submitBtn.disabled = true;
        submitBtn.textContent = getButtonText('form-sending');
        submitBtn.style.backgroundColor = '';
        submitBtn.style.boxShadow = '';

        // Send data to webhook as JSON
        const response = await fetch(webhookUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
            mode: 'cors'
        });

        if (response.ok) {
            // Success
            submitBtn.textContent = getButtonText('form-success');
            submitBtn.style.backgroundColor = '#4CAF50';
            submitBtn.style.boxShadow = '0 0 15px rgba(76, 175, 80, 0.5)';

            // Reset form
            form.reset();

            // Reset button after 3 seconds
            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.style.backgroundColor = '';
                submitBtn.style.boxShadow = '';
                submitBtn.disabled = false;
            }, 3000);
        } else {
            throw new Error('Server error');
        }
    } catch (error) {
        console.error('Form submission error:', error);
        submitBtn.textContent = getButtonText('form-error');
        submitBtn.style.backgroundColor = '#f44336';
        submitBtn.style.boxShadow = '0 0 15px rgba(244, 67, 54, 0.5)';

        // Reset button after 3 seconds
        setTimeout(() => {
            submitBtn.textContent = originalText;
            submitBtn.style.backgroundColor = '';
            submitBtn.style.boxShadow = '';
            submitBtn.disabled = false;
        }, 3000);
    }
}

// Attach form handlers to both forms
document.addEventListener('DOMContentLoaded', () => {
    // Contact form on index.html
    const contactForm = document.querySelector('#contact .contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', handleFormSubmit);
    }

    // Sponsor form on sponsors.html
    const sponsorForm = document.querySelector('main .contact-form, .section#contact .contact-form');
    if (sponsorForm && sponsorForm !== contactForm) {
        sponsorForm.addEventListener('submit', handleFormSubmit);
    }

    // Initialize Instagram Fetch on DOM Load
    fetchLatestInstagramPost();
});

// 7. Instagram Feed Dynamic Fetch
const INSTAGRAM_WEBHOOK_URL = 'https://n8n.marticsolutions.de/webhook/6da12e5b-f1e7-4f8d-b57f-596f820e930a';

async function fetchLatestInstagramPost() {
    const container = document.getElementById('instagram-feed-container');
    if (!container) return;

    try {
        const response = await fetch(INSTAGRAM_WEBHOOK_URL);

        if (!response.ok) throw new Error('Failed to fetch Instagram feed');

        const data = await response.json();

        const post = Array.isArray(data) ? data[0] : data;

        let dateString = '';
        if (post.date) {
            try {
                const dateObj = new Date(post.date);
                dateString = new Intl.DateTimeFormat(document.body.getAttribute('data-lang') || 'en', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric'
                }).format(dateObj);
            } catch (e) {
                dateString = '';
            }
        }

        container.innerHTML = `
            <a href="${post.link || 'https://instagram.com/primusracing.de'}" target="_blank" class="insta-card fade-in-up">
                <div class="insta-image-wrapper">
                    <img src="${'https://wsrv.nl/?url=' + encodeURIComponent(post.imageUrl)}" alt="Latest Instagram Post" class="insta-image" loading="lazy">
                    <div class="insta-overlay">
                        <svg width="40" height="40" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
                            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                        </svg>
                        <span style="margin-top: 12px; font-family: var(--font-display); font-size: 1.5rem; letter-spacing: 1px;" data-i18n="insta-hover-text">View Post</span>
                    </div>
                </div>
                ${post.date || post.creator ? `
                <div class="insta-details">
                    <span class="insta-creator">@${post.creator || 'primusracing.de'}</span>
                    <span class="insta-date" data-iso-date="${post.date || ''}">${dateString}</span>
                </div>
                ` : ''}
            </a>
        `;

        setTimeout(() => {
            const card = container.querySelector('.insta-card');
            if (card) card.classList.add('visible');
            setLanguage(document.body.getAttribute('data-lang') || 'en');
        }, 10);

    } catch (error) {
        console.error('Instagram Fetch error:', error);
        container.innerHTML = `
            <div style="flex: 1; width: 100%; min-height: 100%; padding: 40px; text-align: center; display: flex; flex-direction: column; justify-content: center; align-items: center;">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="var(--surface-mid)" xmlns="http://www.w3.org/2000/svg" style="margin-bottom: 16px;">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                </svg>
                <p style="color: var(--surface-mid); margin-bottom: 0;" data-i18n="insta-fallback-text"></p>
            </div>
        `;
        setLanguage(document.body.getAttribute('data-lang') || 'en');
    }
}
