(function () {
  var translations = {
    es: {
      'meta.title': 'Jorge Del Río · Chef de Partie · Cuarto Frío · Pescados · Nikkei',
      'meta.description': 'Portafolio profesional de Jorge Del Río, Chef de Partie especializado en Cuarto Frío, pescados y fusión Nikkei.',
      'nav.perfil': 'Perfil',
      'nav.especialidades': 'Especialidades',
      'nav.galeria': 'Galería',
      'nav.contacto': 'Contacto',
      'menu.open': 'Abrir menú',
      'menu.close': 'Cerrar menú',
      'hero.eyebrow': 'Chef de Partie · Cuarto Frío · Pescados · Nikkei',
      'hero.tagline': 'Precisión, frescura y técnica en cada plato.',
      'perfil.label': '01 — Perfil',
      'perfil.quote': '“En cada plato viaja Latinoamérica: el ají que arde, la lima que despierta y el mar del Pacífico servido con memoria y con las manos.”',
      'perfil.body1': 'Chef de Partie con más de <strong>10 años</strong> en gastronomía de alta exigencia. Mi trayectoria une una sólida formación académica en el IAG de Buenos Aires con años de inmersión culinaria por Latinoamérica —Perú, Colombia, Ecuador y Bolivia—.',
      'perfil.body2': 'Especialista en <strong>cocina fría (Cuarto Frío)</strong>, trabajo fino con pescados frescos y creaciones peruano-Nikkei. Combino dominio técnico, cumplimiento estricto de HACCP y temple para los servicios de alto ritmo.',
      'especialidades.label': '02 — Especialidades',
      'skill.1': 'Cocina Fría & Cuarto Frío',
      'skill.2': 'Pescados, Ceviches & Tiraditos',
      'skill.3': 'Fusión Nikkei & emplatado de precisión',
      'skill.4': 'Normas HACCP · cadena de frío',
      'skill.5': 'Gestión de inventarios & mermas',
      'skill.6': 'Liderazgo de equipo bajo presión',
      'galeria.label': '03 — Galería',
      'galeria.title': 'Selección de autor',
      'galeria.sub': 'Pescados Capitales · Santiago',
      'dish.1.tag': 'Cuarto Frío',
      'dish.1.name': 'Tiradito chicharrón de ostión',
      'dish.2.tag': 'Cuarto Frío · Nikkei',
      'dish.2.name': 'Tiradito de salmón Nikkei',
      'dish.3.tag': 'Plato de autor',
      'dish.3.name': 'Soberbia — pescado sobre risotto',
      'dish.4.tag': 'Cuarto Frío · Perú',
      'dish.4.name': 'Causa de camarón y langostino',
      'dish.5.tag': 'Cuarto Frío · Perú',
      'dish.5.name': 'Cebiche peruano',
      'dish.6.tag': 'Nikkei',
      'dish.6.name': 'Makis de autor',
      'dish.7.tag': 'Nikkei',
      'dish.7.name': 'Maki crocante',
      'trayectoria.label': '04 — Trayectoria',
      'exp.1.period': 'Sept 2024 — Presente',
      'exp.1.role': 'Chef de Partie · Cocina Fría & Pescados',
      'exp.1.place': 'Pescados Capitales · Santiago',
      'exp.1.notes': 'Cuarto Frío: corte fino de precisión, marinados y emplatado de alta gama —ceviches, tiraditos, tartares—. Liderazgo de la partida fría en servicios de alto volumen y control de la cadena de frío bajo HACCP.',
      'exp.2.period': 'Jun 2023 — Abr 2024',
      'exp.2.role': 'Chef de Cocina Fría (Cuarto Frío)',
      'exp.2.place': 'AliService · Santiago',
      'exp.2.notes': 'Creación y estandarización de recetas, fichas técnicas, gestión de abastecimiento y producción de precisión a gran escala.',
      'exp.3.period': '2016 — 2022',
      'exp.3.role': 'Investigación culinaria itinerante & eventos',
      'exp.3.place': 'Perú · Ecuador · Colombia · Bolivia',
      'exp.3.notes': 'Estudio de gastronomías locales y técnicas tradicionales de corte, marinado y conservación de pescados. Catering y banquetes de gran formato.',
      'contacto.label': 'Trabajemos juntos',
      'contacto.heading': 'Hablemos de<br><span class="italic">cocina.</span>',
      'contacto.loc': 'Santiago, Chile · con movilidad',
      'lightbox.close': 'Cerrar',
      'lightbox.prev': 'Anterior',
      'lightbox.next': 'Siguiente'
    },
    en: {
      'meta.title': 'Jorge Del Río · Chef de Partie · Cold Kitchen · Fish · Nikkei',
      'meta.description': 'Professional portfolio of Jorge Del Río, Chef de Partie specialized in cold kitchen, fish and Nikkei fusion.',
      'nav.perfil': 'Profile',
      'nav.especialidades': 'Specialties',
      'nav.galeria': 'Gallery',
      'nav.contacto': 'Contact',
      'menu.open': 'Open menu',
      'menu.close': 'Close menu',
      'hero.eyebrow': 'Chef de Partie · Cold Kitchen · Fish · Nikkei',
      'hero.tagline': 'Precision, freshness and technique in every dish.',
      'perfil.label': '01 — Profile',
      'perfil.quote': '“Every dish carries Latin America with it: the chili that burns, the lime that awakens, and the Pacific Ocean served with memory and with hands.”',
      'perfil.body1': 'Chef de Partie with over <strong>10 years</strong> in high-demand gastronomy. My path combines solid academic training at IAG in Buenos Aires with years of culinary immersion across Latin America —Peru, Colombia, Ecuador and Bolivia—.',
      'perfil.body2': 'Specialist in <strong>cold kitchen (Cuarto Frío)</strong>, fine work with fresh fish and Peruvian-Nikkei creations. I combine technical mastery, strict HACCP compliance and composure for high-tempo services.',
      'especialidades.label': '02 — Specialties',
      'skill.1': 'Cold Kitchen & Cuarto Frío',
      'skill.2': 'Fish, Ceviches & Tiraditos',
      'skill.3': 'Nikkei Fusion & precision plating',
      'skill.4': 'HACCP standards · cold chain',
      'skill.5': 'Inventory & waste management',
      'skill.6': 'Team leadership under pressure',
      'galeria.label': '03 — Gallery',
      'galeria.title': 'Signature selection',
      'galeria.sub': 'Pescados Capitales · Santiago',
      'dish.1.tag': 'Cold Kitchen',
      'dish.1.name': 'Crispy scallop tiradito',
      'dish.2.tag': 'Cold Kitchen · Nikkei',
      'dish.2.name': 'Nikkei salmon tiradito',
      'dish.3.tag': 'Signature dish',
      'dish.3.name': 'Soberbia — fish over risotto',
      'dish.4.tag': 'Cold Kitchen · Peru',
      'dish.4.name': 'Shrimp and prawn causa',
      'dish.5.tag': 'Cold Kitchen · Peru',
      'dish.5.name': 'Peruvian ceviche',
      'dish.6.tag': 'Nikkei',
      'dish.6.name': 'Signature makis',
      'dish.7.tag': 'Nikkei',
      'dish.7.name': 'Crispy maki',
      'trayectoria.label': '04 — Experience',
      'exp.1.period': 'Sept 2024 — Present',
      'exp.1.role': 'Chef de Partie · Cold Kitchen & Fish',
      'exp.1.place': 'Pescados Capitales · Santiago',
      'exp.1.notes': 'Cuarto Frío: precision fine cutting, marinades and high-end plating —ceviches, tiraditos, tartares—. Leading the cold station in high-volume services and cold-chain control under HACCP.',
      'exp.2.period': 'Jun 2023 — Apr 2024',
      'exp.2.role': 'Cold Kitchen Chef (Cuarto Frío)',
      'exp.2.place': 'AliService · Santiago',
      'exp.2.notes': 'Recipe creation and standardization, technical spec sheets, supply management and large-scale precision production.',
      'exp.3.period': '2016 — 2022',
      'exp.3.role': 'Itinerant culinary research & events',
      'exp.3.place': 'Peru · Ecuador · Colombia · Bolivia',
      'exp.3.notes': 'Study of local cuisines and traditional techniques for cutting, marinating and preserving fish. Large-format catering and banquets.',
      'contacto.label': "Let's work together",
      'contacto.heading': 'Let’s talk<br><span class="italic">cooking.</span>',
      'contacto.loc': 'Santiago, Chile · open to relocation',
      'lightbox.close': 'Close',
      'lightbox.prev': 'Previous',
      'lightbox.next': 'Next'
    },
    fr: {
      'meta.title': 'Jorge Del Río · Chef de Partie · Cuisine Froide · Poissons · Nikkei',
      'meta.description': 'Portfolio professionnel de Jorge Del Río, Chef de Partie spécialisé en cuisine froide, poissons et fusion Nikkei.',
      'nav.perfil': 'Profil',
      'nav.especialidades': 'Spécialités',
      'nav.galeria': 'Galerie',
      'nav.contacto': 'Contact',
      'menu.open': 'Ouvrir le menu',
      'menu.close': 'Fermer le menu',
      'hero.eyebrow': 'Chef de Partie · Cuisine Froide · Poissons · Nikkei',
      'hero.tagline': 'Précision, fraîcheur et technique dans chaque assiette.',
      'perfil.label': '01 — Profil',
      'perfil.quote': '«Dans chaque plat voyage l’Amérique latine : le piment qui brûle, le citron vert qui réveille et l’océan Pacifique servi avec mémoire et avec les mains.»',
      'perfil.body1': 'Chef de Partie avec plus de <strong>10 ans</strong> d’expérience en gastronomie exigeante. Mon parcours allie une solide formation académique à l’IAG de Buenos Aires à des années d’immersion culinaire à travers l’Amérique latine —Pérou, Colombie, Équateur et Bolivie—.',
      'perfil.body2': 'Spécialiste de la <strong>cuisine froide (Cuarto Frío)</strong>, du travail minutieux des poissons frais et des créations péruano-Nikkei. J’allie maîtrise technique, respect strict des normes HACCP et sang-froid pour les services à haut rythme.',
      'especialidades.label': '02 — Spécialités',
      'skill.1': 'Cuisine froide & Cuarto Frío',
      'skill.2': 'Poissons, ceviches & tiraditos',
      'skill.3': 'Fusion Nikkei & dressage de précision',
      'skill.4': 'Normes HACCP · chaîne du froid',
      'skill.5': 'Gestion des stocks & pertes',
      'skill.6': "Encadrement d'équipe sous pression",
      'galeria.label': '03 — Galerie',
      'galeria.title': 'Sélection signature',
      'galeria.sub': 'Pescados Capitales · Santiago',
      'dish.1.tag': 'Cuisine froide',
      'dish.1.name': 'Tiradito croustillant à la coquille Saint-Jacques',
      'dish.2.tag': 'Cuisine froide · Nikkei',
      'dish.2.name': 'Tiradito de saumon Nikkei',
      'dish.3.tag': 'Plat signature',
      'dish.3.name': 'Soberbia — poisson sur risotto',
      'dish.4.tag': 'Cuisine froide · Pérou',
      'dish.4.name': 'Causa aux crevettes et gambas',
      'dish.5.tag': 'Cuisine froide · Pérou',
      'dish.5.name': 'Ceviche péruvien',
      'dish.6.tag': 'Nikkei',
      'dish.6.name': 'Makis signature',
      'dish.7.tag': 'Nikkei',
      'dish.7.name': 'Maki croustillant',
      'trayectoria.label': '04 — Parcours',
      'exp.1.period': 'Sept 2024 — Présent',
      'exp.1.role': 'Chef de Partie · Cuisine froide & poissons',
      'exp.1.place': 'Pescados Capitales · Santiago',
      'exp.1.notes': 'Cuarto Frío : découpe fine de précision, marinades et dressage haut de gamme —ceviches, tiraditos, tartares—. Direction de la partie froide lors de services à haut volume et contrôle de la chaîne du froid selon HACCP.',
      'exp.2.period': 'Juin 2023 — Avr 2024',
      'exp.2.role': 'Chef de cuisine froide (Cuarto Frío)',
      'exp.2.place': 'AliService · Santiago',
      'exp.2.notes': 'Création et standardisation de recettes, fiches techniques, gestion des approvisionnements et production de précision à grande échelle.',
      'exp.3.period': '2016 — 2022',
      'exp.3.role': 'Recherche culinaire itinérante & événements',
      'exp.3.place': 'Pérou · Équateur · Colombie · Bolivie',
      'exp.3.notes': 'Étude des gastronomies locales et des techniques traditionnelles de découpe, marinade et conservation des poissons. Traiteur et banquets de grande envergure.',
      'contacto.label': 'Travaillons ensemble',
      'contacto.heading': 'Parlons<br><span class="italic">cuisine.</span>',
      'contacto.loc': 'Santiago, Chili · mobilité géographique',
      'lightbox.close': 'Fermer',
      'lightbox.prev': 'Précédent',
      'lightbox.next': 'Suivant'
    }
  };

  var STORAGE_KEY = 'jdr-lang';
  var DEFAULT_LANG = 'es';

  function t(lang, key) {
    var dict = translations[lang] || translations[DEFAULT_LANG];
    return dict[key] !== undefined ? dict[key] : translations[DEFAULT_LANG][key];
  }

  function applyLanguage(lang) {
    if (!translations[lang]) lang = DEFAULT_LANG;

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      el.textContent = t(lang, el.getAttribute('data-i18n'));
    });

    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      el.innerHTML = t(lang, el.getAttribute('data-i18n-html'));
    });

    document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
      var parts = el.getAttribute('data-i18n-attr').split(':');
      var attr = parts[0], key = parts[1];
      el.setAttribute(attr, t(lang, key));
    });

    document.documentElement.lang = lang;

    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
      btn.setAttribute('aria-pressed', btn.getAttribute('data-lang') === lang ? 'true' : 'false');
    });

    localStorage.setItem(STORAGE_KEY, lang);

    document.dispatchEvent(new CustomEvent('jdr:languagechange', { detail: { lang: lang } }));
  }

  document.addEventListener('DOMContentLoaded', function () {
    var saved = localStorage.getItem(STORAGE_KEY);
    var initial = translations[saved] ? saved : DEFAULT_LANG;
    applyLanguage(initial);

    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyLanguage(btn.getAttribute('data-lang'));
      });
    });
  });

  window.jdrI18n = { translate: t, applyLanguage: applyLanguage };
})();
