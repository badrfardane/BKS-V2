/* ==========================================================================
   Données : paramètres du simulateur, réseau d'agences, contour du Royaume
   ========================================================================== */
window.Assafa = window.Assafa || {};
(function (A) {
  "use strict";

  /* Simulateur Mourabaha.
     ⚠ PARAMÈTRES MÉTIER À VALIDER PAR BANK ASSAFA AVANT MISE EN LIGNE.
     `margin` est une marge bénéficiaire annuelle DE RÉFÉRENCE, utilisée uniquement
     pour estimer les redevances : elle n'est JAMAIS affichée sur le site
     (banque participative : aucun taux n'est présenté au client). */
  A.SIM = {
    home: {
      price: { min: 200000, max: 6000000, step: 10000, value: 1200000 },
      down: { min: 0, maxRatio: 0.9, step: 5000, value: 120000 },
      years: { min: 5, max: 25, step: 1, value: 20 },
      margin: 0.055
    },
    auto: {
      price: { min: 60000, max: 1500000, step: 5000, value: 280000 },
      down: { min: 0, maxRatio: 0.8, step: 2000, value: 30000 },
      years: { min: 1, max: 5, step: 1, value: 5 },
      margin: 0.07
    }
  };
  A.SIM.debtLimit = 0.40;   /* seuil d'endettement indicatif */

  /* Réseau d'agences : liste officielle (40 agences).
     Coordonnées : export de la carte Google My Maps « Bank Assafa - Agences ».
     `approx: true` = agence absente de cette carte, position estimée d'après l'adresse. */
  const RAW = [
    ["casa-abdelmoumen", "Casablanca", "الدار البيضاء", "Abdelmoumen", "عبد المومن", "19, Boulevard Abdelmoumen", "05 29 05 20 80 / 81", 33.58216, -7.62376],
    ["casa-2-mars", "Casablanca", "الدار البيضاء", "2 Mars", "2 مارس", "Angle Avenue 2 Mars et rue Parthénon", "05 22 85 71 00 / 04", 33.57219, -7.61380],
    ["casa-ain-sebaa", "Casablanca", "الدار البيضاء", "Aïn Sebaâ Chefchaouni", "عين السبع الشفشاوني", "Résidence Aïn Sebaâ Garden, angle Bd Chefchaouni et avenue Tizi Ousli", "05 22 34 59 85 / 89", 33.60751, -7.53630],
    ["casa-bernoussi", "Casablanca", "الدار البيضاء", "Bernoussi, Bd Abi Der Ghafari", "البرنوصي، شارع أبي ذر الغفاري", "Angle Boulevard Abi Der Ghafari et rue n°2, Sidi Bernoussi", "05 29 05 33 81 / 85", 33.60723, -7.51656],
    ["casa-ghandi", "Casablanca", "الدار البيضاء", "Ghandi", "غاندي", "194, Boulevard Ghandi", "05 29 05 32 76 / 80", 33.57104, -7.64665],
    ["casa-lalla-yacout", "Casablanca", "الدار البيضاء", "Lalla Yacout", "للا ياقوت", "37, avenue Lalla Yacout", "05 29 05 50 73 / 77", 33.59063, -7.61266],
    ["casa-oulfa", "Casablanca", "الدار البيضاء", "Oulfa, Oum Rabia", "الألفة، أم الربيع", "Boulevard Oum Rabie", "05 29 05 50 82 / 86", 33.55590, -7.68401],
    ["casa-palmier", "Casablanca", "الدار البيضاء", "Palmier", "بالمي", "399, rue des Tuileries et Bd 9 Avril, quartier Palmier", "05 29 02 59 80 / 82", 33.58232, -7.63119],
    ["casa-sidi-maarouf", "Casablanca", "الدار البيضاء", "Sidi Maârouf", "سيدي معروف", "Avenue Abou Bakr El Kadiri, Sidi Maârouf", "05 29 32 45 93 / 97", 33.53098, -7.64847],
    ["casa-zerktouni", "Casablanca", "الدار البيضاء", "Zerktouni", "الزرقطوني", "219, Boulevard Zerktouni, Résidence El Berdai", "05 29 02 24 62 / 63", 33.58919, -7.63440],
    ["mohammedia", "Mohammedia", "المحمدية", "Hassan II", "الحسن الثاني", "Boulevard Hassan II, Immeuble Warda", "05 23 30 92 50 / 54", 33.69359, -7.39188],
    ["el-jadida", "El Jadida", "الجديدة", "Mohammed VI", "محمد السادس", "Avenue Mohammed VI", "05 29 05 35 16 / 20", 33.24729, -8.49735],
    ["safi", "Safi", "آسفي", "Plateau", "الهضبة", "Rez-de-chaussée de l'immeuble Ben Soulaymane, avenue Kennedy, quartier Plateau", "05 29 08 57 08 / 12", 32.2941, -9.2300, true],
    ["rabat-mohammed-v", "Rabat", "الرباط", "Mohammed V", "محمد الخامس", "6, rue de Jaddah, extension du Bd Mohammed V", "05 38 00 26 50", 34.02065, -6.83625],
    ["rabat-agdal", "Rabat", "الرباط", "Agdal", "أكدال", "N°12, angle avenue Fal Ould Oumeir et place Abou Bakr Seddiq", "05 38 01 18 20 / 24", 34.00185, -6.85043],
    ["rabat-ennakhil", "Rabat", "الرباط", "Ennakhil, Hay Riad", "النخيل، حي الرياض", "Avenue Ennakhil, Hay Riad", "05 38 01 30 08 / 15", 33.95994, -6.87296],
    ["rabat-hay-nahda", "Rabat", "الرباط", "Hay Nahda", "حي النهضة", "Angle avenue Reda Gdira et rue Bani Imrane, Hay Ennahda", "05 38 05 03 11 / 15", 33.97640, -6.81967],
    ["temara", "Témara", "تمارة", "Centre", "المركز", "Bd Mohammed V, lotissement Al Madouaz, lot n°4, Témara Centre", "05 38 01 01 14 / 18", 33.91988, -6.91727],
    ["sale-hay-karima", "Salé", "سلا", "Hay Karima", "حي كريمة", "212, avenue Assalam, Hay Karima", "05 38 01 22 91 / 95", 34.05464, -6.79380],
    ["sale-al-jadida", "Salé", "سلا", "Sala Al Jadida", "سلا الجديدة", "Rez-de-chaussée, 1170 avenue Atlas, Sala Al Jadida", "05 37 82 69 00", 34.0545, -6.7420, true],
    ["kenitra", "Kénitra", "القنيطرة", "Hassan II", "الحسن الثاني", "Résidence Hamza n°24, angle Bd Hassan II et rue Mohamed Abdou", "05 38 00 88 78 / 82", 34.25914, -6.58058],
    ["meknes-driss-ii", "Meknès", "مكناس", "Driss II", "إدريس الثاني", "Boulevard Driss II", "05 35 40 12 87 / 88", 33.89773, -5.54771],
    ["meknes-mohammed-vi", "Meknès", "مكناس", "Mohammed VI", "محمد السادس", "Lotissement Rizana n°11, avenue Mohammed VI, Résidence Al Abassiyine", "05 35 45 70 40", 33.86847, -5.57635],
    ["fes-allal-ben-abdellah", "Fès", "فاس", "Allal Ben Abdellah", "علال بن عبد الله", "Avenue Allal Ben Abdellah, Résidence Adraoui II", "05 35 72 44 00 / 04", 34.03386, -5.00510],
    ["fes-route-sefrou", "Fès", "فاس", "Route de Sefrou", "طريق صفرو", "N°43, avenue Moulay Rachid, lotissement Wafaa, route de Sefrou", "05 38 90 08 30 / 31", 34.01349, -4.98161],
    ["taza", "Taza", "تازة", "Moulay Youssef", "مولاي يوسف", "Résidence Ourida, avenue Moulay Youssef", "05 35 28 09 51 / 55 · 05 35 67 48 38", 34.21401, -4.01002],
    ["oujda", "Oujda", "وجدة", "Mohammed V", "محمد الخامس", "Immeuble Bon Accueil 3 et 4, angle Istiqlal et Ibn Rochd", "05 38 90 08 40 / 41 / 45", 34.68324, -1.91671],
    ["nador", "Nador", "الناظور", "Avenue des FAR", "شارع القوات المسلحة الملكية", "79, avenue des FAR", "05 38 90 36 84 / 88", 35.17386, -2.92399],
    ["berkane", "Berkane", "بركان", "Mohammed V", "محمد الخامس", "43, Boulevard Mohammed V, Hay El Hassani", "05 36 61 26 52 · 05 36 23 91 37 / 41", 34.92738, -2.33083],
    ["tanger-moulay-ismail", "Tanger", "طنجة", "Moulay Ismaïl", "مولاي إسماعيل", "N°43, Boulevard Moulay Ismaïl", "05 39 35 91 50 / 54", 35.76659, -5.80915],
    ["tanger-beni-makada", "Tanger", "طنجة", "Beni Makada", "بني مكادة", "6, avenue Aïcha Moussafer", "05 39 38 15 82 / 85", 35.73563, -5.80514],
    ["tetouan", "Tétouan", "تطوان", "Avenue des FAR", "شارع القوات المسلحة الملكية", "Angle avenue des FAR et rue Karma, immeuble Amina", "05 39 99 69 77 · 05 39 71 61 52 / 56", 35.58297, -5.35137],
    ["agadir-rue-marrakech", "Agadir", "أكادير", "Rue de Marrakech", "زنقة مراكش", "Rue de Marrakech, quartier industriel", "05 29 90 04 30 / 31 / 35", 30.41411, -9.58795],
    ["agadir-hassan-ii", "Agadir", "أكادير", "Hassan II", "الحسن الثاني", "Boulevard Hassan II", "05 29 90 24 90 / 94", 30.41644, -9.59529],
    ["inzegane", "Inzegane", "إنزكان", "Route nationale n°10", "الطريق الوطنية رقم 10", "Résidence Nakhil 2, route nationale n°10, Boulevard Mohammed V", "05 29 90 18 52 / 56", 30.36578, -9.54413],
    ["marrakech-jamaa-el-fna", "Marrakech", "مراكش", "Jamaâ El Fna", "جامع الفنا", "48, Bd Moulay Ismaïl, Arset Al Bilk, Médina (Jamaâ El Fna)", "05 24 36 82 20 / 24", 31.62442, -7.99005],
    ["marrakech-gueliz", "Marrakech", "مراكش", "Guéliz", "جليز", "172, avenue Abdelkrim El Khattabi, Guéliz", "05 29 80 99 62 / 66", 31.6362, -8.0163, true],
    ["beni-mellal", "Béni Mellal", "بني ملال", "Hassan II", "الحسن الثاني", "Résidence Boujaafar, avenue Hassan II, angle rue Taif, Hay Darkoum", "05 29 80 45 44 / 48", 32.33176, -6.36230],
    ["laayoune", "Laâyoune", "العيون", "Dchira", "الدشيرة", "Immeuble Assalam, n°82 avenue Chahid Bouchraya", "05 29 90 17 74 / 78", 27.15166, -13.20067],
    ["dakhla", "Dakhla", "الداخلة", "Al Massira II", "المسيرة 2", "Lot Al Massira II, n°1 avenue Ahmed Chakroune", "05 28 93 58 12 · 05 28 93 50 01 / 06", 23.69027, -15.93984]
  ];

  /* Premier numéro au format international pour les liens tel: */
  function telOf(phone) {
    const digits = phone.split(/[/·]/)[0].replace(/\D/g, "");
    return "+212" + digits.replace(/^0/, "");
  }

  A.AGENCIES = RAW.map(([id, city, cityAr, district, districtAr, address, phone, lat, lon, approx]) => ({
    id, city, cityAr, district, districtAr, address, phone, tel: telOf(phone), lat, lon, approx: !!approx
  }));

  /* Villes (ordre du réseau, du nord au sud pour la liste de formulaire : tri alphabétique) */
  A.CITIES = [...new Map(A.AGENCIES.map((a) => [a.city, { fr: a.city, ar: a.cityAr }])).values()]
    .sort((x, y) => x.fr.localeCompare(y.fr, "fr"));

  /* Contour simplifié du Royaume (lon, lat), sans frontière interne */
  A.MOROCCO = [
    [-5.92, 35.79], [-5.6, 35.84], [-5.35, 35.9], [-5.32, 35.62], [-5.0, 35.4], [-4.4, 35.2], [-3.9, 35.25], [-3.3, 35.2], [-2.92, 35.27],
    [-2.2, 35.09], [-1.79, 34.75], [-1.7, 34.35], [-1.82, 33.98], [-1.68, 33.3], [-1.38, 32.9], [-1.2, 32.4], [-1.25, 32.1],
    [-2.5, 32.05], [-3.1, 31.75], [-3.65, 31.4], [-3.65, 30.95], [-4.6, 30.6], [-5.4, 30.0], [-6.3, 29.6], [-7.4, 29.4],
    [-8.2, 29.0], [-8.67, 28.7], [-8.67, 27.67], [-8.67, 26.0], [-12.0, 26.0], [-12.0, 23.45], [-13.1, 22.9],
    [-13.0, 21.33], [-17.06, 21.33], [-16.92, 21.9], [-16.4, 22.4], [-16.0, 23.4], [-15.6, 24.0],
    [-14.9, 24.6], [-14.45, 25.5], [-14.5, 26.1], [-13.6, 26.8], [-13.2, 27.15], [-12.9, 27.95], [-11.6, 28.25],
    [-11.0, 28.75], [-10.2, 29.4], [-9.65, 30.1], [-9.6, 30.45], [-9.85, 30.63], [-9.75, 31.1], [-9.8, 31.5],
    [-9.25, 32.3], [-8.95, 32.75], [-8.5, 33.25], [-8.0, 33.45], [-7.6, 33.62], [-6.85, 34.04], [-6.6, 34.4],
    [-6.3, 34.85], [-6.15, 35.2], [-6.03, 35.47]
  ];
})(window.Assafa);
