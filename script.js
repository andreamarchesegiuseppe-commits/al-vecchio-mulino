const header = document.querySelector('.site-header');
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');

window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 40);
});

toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
  header.classList.toggle('menu-open', open);
  document.body.classList.toggle('nav-open', open);
  document.body.style.overflow = open ? 'hidden' : '';
});

nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    header.classList.remove('menu-open');
    document.body.classList.remove('nav-open');
    toggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));


const menuViewer = document.getElementById('menuViewer');
const menuOpenButtons = document.querySelectorAll('[data-open-menu]');
const menuCloseButton = document.querySelector('[data-close-menu]');

function openPhotographicMenu() {
  menuViewer.classList.add('open');
  menuViewer.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closePhotographicMenu() {
  menuViewer.classList.remove('open');
  menuViewer.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

menuOpenButtons.forEach(button => button.addEventListener('click', openPhotographicMenu));
menuCloseButton.addEventListener('click', closePhotographicMenu);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuViewer.classList.contains('open')) closePhotographicMenu();
});


document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    nav.classList.remove('open');
    header.classList.remove('menu-open');
    document.body.classList.remove('nav-open');
    toggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }
});


const translations = {"it": {"nav.restaurant": "Il ristorante", "nav.seasons": "Estate e inverno", "nav.gallery": "Gallery", "nav.contacts": "Contatti", "nav.book": "Prenota", "hero.kicker": "Ristorante · Beaulard", "hero.title": "La montagna<br>si mette a tavola.", "hero.copy": "Cucina tipica piemontese, natura e accoglienza nel cuore dell'Alta Val di Susa.", "hero.call": "Chiama per prenotare", "hero.whatsapp": "Scrivi su WhatsApp", "hero.menu": "Scopri il menu", "story.kicker": "Il Vecchio Mulino", "story.title": "Tradizione piemontese in un luogo autentico.", "story.p1": "Nel cuore di Beaulard, Vëilh Mourin è un ristorante di montagna dove fermarsi, respirare e riscoprire i sapori del territorio.", "story.p2": "Legno, pietra, una sala calda e un grande spazio all'aperto: il posto giusto per un pranzo in famiglia, una cena tra amici o una pausa dopo una giornata sui sentieri o sulla neve.", "story.where": "Scopri dove siamo", "menu.kicker": "Cucina tipica di montagna", "menu.title": "Il nostro menu.", "menu.intro": "Specialità piemontesi, selvaggina e sapori del territorio. Piatti e prezzi corrispondono al menu 2026.", "menu.photo": "Menu fotografico", "menu.download": "Scarica il PDF", "menu.starters": "Antipasti", "menu.first": "Primi", "menu.mains": "Secondi", "menu.steaks": "Le bistecche", "menu.drinks": "Bevande", "menu.wine": "Vino della casa", "season.summer": "Estate", "season.summerTitle": "Pranzi all'aperto, verde e aria di montagna.", "season.summerCopy": "Terrazza, prato e spazi per vivere Beaulard con calma. Ideale per famiglie, escursionisti e gruppi di amici.", "season.winter": "Inverno", "season.winterTitle": "Fuori la neve, dentro il calore della tavola.", "season.winterCopy": "Piatti sostanziosi, atmosfera accogliente e il piacere di fermarsi dopo una giornata sugli sci o tra i boschi.", "gallery.kicker": "Il luogo", "gallery.title": "Un angolo di montagna<br>da vivere tutto l'anno.", "contact.kicker": "Prenotazioni solo telefoniche", "contact.title": "Ti aspettiamo<br>a Beaulard.", "contact.hours": "Pranzo 11:00–15:00 · Cena 18:00–22:00", "contact.whatsapp": "Messaggio WhatsApp", "contact.maps": "Apri su Google Maps", "contact.instagram": "Seguici su Instagram", "mobile.call": "Chiama"}, "fr": {"nav.restaurant": "Le restaurant", "nav.seasons": "Été et hiver", "nav.gallery": "Galerie", "nav.contacts": "Contacts", "nav.book": "Réserver", "hero.kicker": "Restaurant · Beaulard", "hero.title": "La montagne<br>se met à table.", "hero.copy": "Cuisine piémontaise traditionnelle, nature et accueil au cœur de la Haute Vallée de Suse.", "hero.call": "Appeler pour réserver", "hero.whatsapp": "Écrire sur WhatsApp", "hero.menu": "Découvrir le menu", "story.kicker": "Le Vieux Moulin", "story.title": "La tradition piémontaise dans un lieu authentique.", "story.p1": "Au cœur de Beaulard, Vëilh Mourin est un restaurant de montagne où l'on vient faire une pause, respirer et redécouvrir les saveurs du territoire.", "story.p2": "Bois, pierre, salle chaleureuse et grand espace extérieur : l'endroit idéal pour un déjeuner en famille, un dîner entre amis ou une pause après une journée sur les sentiers ou dans la neige.", "story.where": "Voir où nous sommes", "menu.kicker": "Cuisine typique de montagne", "menu.title": "Notre menu.", "menu.intro": "Spécialités piémontaises, gibier et saveurs du territoire. Les plats et les prix correspondent au menu 2026.", "menu.photo": "Menu en images", "menu.download": "Télécharger le PDF", "menu.starters": "Entrées", "menu.first": "Premiers plats", "menu.mains": "Plats principaux", "menu.steaks": "Les steaks", "menu.drinks": "Boissons", "menu.wine": "Vin de la maison", "season.summer": "Été", "season.summerTitle": "Déjeuners en plein air, verdure et air de montagne.", "season.summerCopy": "Terrasse, pelouse et espaces pour profiter de Beaulard en toute tranquillité. Idéal pour les familles, randonneurs et groupes d'amis.", "season.winter": "Hiver", "season.winterTitle": "La neige dehors, la chaleur de la table dedans.", "season.winterCopy": "Des plats généreux, une atmosphère accueillante et le plaisir de faire une pause après une journée de ski ou en forêt.", "gallery.kicker": "Le lieu", "gallery.title": "Un coin de montagne<br>à vivre toute l'année.", "contact.kicker": "Réservations uniquement par téléphone", "contact.title": "Nous vous attendons<br>à Beaulard.", "contact.hours": "Déjeuner 11h00–15h00 · Dîner 18h00–22h00", "contact.whatsapp": "Message WhatsApp", "contact.maps": "Ouvrir dans Google Maps", "contact.instagram": "Suivez-nous sur Instagram", "mobile.call": "Appeler"}, "en": {"nav.restaurant": "The restaurant", "nav.seasons": "Summer and winter", "nav.gallery": "Gallery", "nav.contacts": "Contact", "nav.book": "Book", "hero.kicker": "Restaurant · Beaulard", "hero.title": "The mountains<br>come to the table.", "hero.copy": "Traditional Piedmontese cuisine, nature and warm hospitality in the heart of the Upper Susa Valley.", "hero.call": "Call to book", "hero.whatsapp": "Message us on WhatsApp", "hero.menu": "Discover the menu", "story.kicker": "The Old Mill", "story.title": "Piedmontese tradition in an authentic setting.", "story.p1": "In the heart of Beaulard, Vëilh Mourin is a mountain restaurant where you can pause, breathe and rediscover the flavours of the region.", "story.p2": "Wood, stone, a warm dining room and a large outdoor area: the perfect place for a family lunch, dinner with friends or a break after a day on the trails or in the snow.", "story.where": "Find us", "menu.kicker": "Traditional mountain cuisine", "menu.title": "Our menu.", "menu.intro": "Piedmontese specialities, game and local flavours. Dishes and prices match the 2026 menu.", "menu.photo": "Photo menu", "menu.download": "Download PDF", "menu.starters": "Starters", "menu.first": "First courses", "menu.mains": "Main courses", "menu.steaks": "Steaks", "menu.drinks": "Drinks", "menu.wine": "House wine", "season.summer": "Summer", "season.summerTitle": "Outdoor lunches, greenery and mountain air.", "season.summerCopy": "A terrace, lawn and open spaces to enjoy Beaulard at a slower pace. Ideal for families, hikers and groups of friends.", "season.winter": "Winter", "season.winterTitle": "Snow outside, the warmth of the table inside.", "season.winterCopy": "Hearty dishes, a welcoming atmosphere and the pleasure of stopping after a day of skiing or walking through the woods.", "gallery.kicker": "The place", "gallery.title": "A mountain retreat<br>to enjoy all year round.", "contact.kicker": "Bookings by phone only", "contact.title": "We look forward to seeing you<br>in Beaulard.", "contact.hours": "Lunch 11:00–15:00 · Dinner 18:00–22:00", "contact.whatsapp": "WhatsApp message", "contact.maps": "Open in Google Maps", "contact.instagram": "Follow us on Instagram", "mobile.call": "Call"}};

function setLanguage(lang){
 const d=translations[lang]||translations.it;
 document.documentElement.lang=lang;
 document.documentElement.dataset.currentLang=lang;
 document.querySelectorAll('[data-i18n]').forEach(el=>{const key=el.dataset.i18n;if(d[key])el.innerHTML=d[key];});
 document.querySelectorAll('[data-lang]').forEach(btn=>btn.classList.toggle('active',btn.dataset.lang===lang));
 localStorage.setItem('siteLanguage',lang);
}
document.querySelectorAll('[data-lang]').forEach(btn=>btn.addEventListener('click',()=>setLanguage(btn.dataset.lang)));
setLanguage(localStorage.getItem('siteLanguage')||'it');
