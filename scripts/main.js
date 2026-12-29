(() => {
  'use strict';

  const WHATSAPP_NUMBER = '213550123456';

  const ALGERIA_WILAYAS = {
    '01 - Adrar': ['Adrar', 'Reggane', 'Aoulef', 'Timokten', 'Fenoughil', 'Zaouiet Kounta'],
    '02 - Chlef': ['Chlef', 'Ténès', 'Boukadir', 'Oued Fodda', 'Ouled Fares', 'El Karimia'],
    '03 - Laghouat': ['Laghouat', 'Aflou', 'Hassi R’Mel', 'Ksar El Hirane', 'Sidi Makhlouf'],
    '04 - Oum El Bouaghi': ['Oum El Bouaghi', 'Aïn Beïda', 'Aïn M’lila', 'Meskiana', 'Sigus'],
    '05 - Batna': ['Batna', 'Barika', 'Aïn Touta', 'Arris', 'Merouana', 'Tazoult', 'N’Gaous'],
    '06 - Béjaïa': ['Béjaïa', 'Akbou', 'El Kseur', 'Amizour', 'Sidi Aïch', 'Kherrata', 'Tichy'],
    '07 - Biskra': ['Biskra', 'Tolga', 'Sidi Okba', 'El Kantara', 'Zeribet El Oued'],
    '08 - Béchar': ['Béchar', 'Kenadsa', 'Abadla', 'Taghit', 'Beni Ounif'],
    '09 - Blida': ['Blida', 'Boufarik', 'Ouled Yaïch', 'El Affroun', 'Mouzaïa', 'Meftah', 'Bougara'],
    '10 - Bouira': ['Bouira', 'Lakhdaria', 'Sour El Ghozlane', 'Aïn Bessem', 'M’Chedallah'],
    '11 - Tamanrasset': ['Tamanrasset', 'In Salah', 'Abalessa', 'Tazrouk'],
    '12 - Tébessa': ['Tébessa', 'Bir El Ater', 'Chéria', 'El Aouinet', 'Ouenza'],
    '13 - Tlemcen': ['Tlemcen', 'Maghnia', 'Mansourah', 'Chetouane', 'Remchi', 'Ghazaouet', 'Sebdou'],
    '14 - Tiaret': ['Tiaret', 'Frenda', 'Sougueur', 'Ksar Chellala', 'Mahdia', 'Rahouia'],
    '15 - Tizi Ouzou': ['Tizi Ouzou', 'Azazga', 'Draâ Ben Khedda', 'Larbaâ Nath Irathen', 'Tigzirt', 'Boghni'],
    '16 - Alger': ['Aïn Benian', 'Chéraga', 'Alger Centre', 'Hydra', 'El Biar', 'Bab El Oued', 'Bab Ezzouar', 'Kouba', 'Bir Mourad Raïs', 'Birkhadem', 'Dély Ibrahim', 'Draria', 'Rouïba', 'Reghaïa', 'Staoueli', 'Zeralda', 'Ouled Fayet', 'El Harrach', 'Hussein Dey', 'Bordj El Kiffan', 'Dar El Beïda', 'Ben Aknoun', 'Beni Messous', 'Bouzareah'],
    '17 - Djelfa': ['Djelfa', 'Aïn Oussera', 'Messaad', 'Hassi Bahbah', 'Birine'],
    '18 - Jijel': ['Jijel', 'El Milia', 'Taher', 'Chekfa', 'Ziama Mansouriah', 'El Aouana'],
    '19 - Sétif': ['Sétif', 'El Eulma', 'Aïn Oulmene', 'Aïn Azel', 'Bougaâ', 'Aïn Arnat', 'Salah Bey'],
    '20 - Saïda': ['Saïda', 'Youb', 'Aïn El Hadjar', 'Sidi Boubekeur'],
    '21 - Skikda': ['Skikda', 'El Harrouch', 'Azzaba', 'Collo', 'Tamalous', 'Ben Azzouz'],
    '22 - Sidi Bel Abbès': ['Sidi Bel Abbès', 'Telagh', 'Sfisef', 'Ben Badis', 'Aïn El Berd'],
    '23 - Annaba': ['Annaba', 'El Bouni', 'El Hadjar', 'Sidi Amar', 'Berrahal', 'Seraïdi'],
    '24 - Guelma': ['Guelma', 'Oued Zenati', 'Bouchegouf', 'Héliopolis', 'Hammam Debagh'],
    '25 - Constantine': ['Constantine', 'El Khroub', 'Aïn Smara', 'Hamma Bouziane', 'Didouche Mourad', 'Zighoud Youcef'],
    '26 - Médéa': ['Médéa', 'Berrouaghia', 'Ksar El Boukhari', 'Tablat', 'Beni Slimane'],
    '27 - Mostaganem': ['Mostaganem', 'Aïn Tedeles', 'Sidi Ali', 'Hassi Mameche', 'Mazagran', 'Bouguirat'],
    '28 - M’Sila': ['M’Sila', 'Bousaâda', 'Sidi Aïssa', 'Magra', 'Aïn El Melh'],
    '29 - Mascara': ['Mascara', 'Sig', 'Tighennif', 'Mohammadia', 'Ghriss', 'Bou Hanifia'],
    '30 - Ouargla': ['Ouargla', 'Hassi Messaoud', 'Rouissat', 'Sidi Khouiled', 'N’Goussa'],
    '31 - Oran': ['Oran', 'Bir El Djir', 'Es Sénia', 'Arzew', 'Aïn El Turk', 'Gdyel', 'Hassi Bounif', 'Bethioua'],
    '32 - El Bayadh': ['El Bayadh', 'Bougtob', 'El Abiodh Sidi Cheikh', 'Brezina'],
    '33 - Illizi': ['Illizi', 'In Amenas', 'Debdeb', 'Bordj Omar Driss'],
    '34 - Bordj Bou Arréridj': ['Bordj Bou Arréridj', 'Ras El Oued', 'El Achir', 'Medjana', 'Mansoura'],
    '35 - Boumerdès': ['Boumerdès', 'Boudouaou', 'Bordj Menaïel', 'Dellys', 'Thénia', 'Corso', 'Khemis El Khechna'],
    '36 - El Tarf': ['El Tarf', 'El Kala', 'Ben M’Hidi', 'Dréan', 'Besbes', 'Bouteldja'],
    '37 - Tindouf': ['Tindouf', 'Oum El Assel'],
    '38 - Tissemsilt': ['Tissemsilt', 'Theniet El Had', 'Bordj Bou Naama', 'Khemisti', 'Lardjem'],
    '39 - El Oued': ['El Oued', 'Guemar', 'Robbah', 'Debila', 'Hassi Khalifa', 'Reguiba'],
    '40 - Khenchela': ['Khenchela', 'Kais', 'Chechar', 'El Hamma', 'Babar'],
    '41 - Souk Ahras': ['Souk Ahras', 'Sedrata', 'M’Daourouch', 'Taoura', 'Mechroha'],
    '42 - Tipaza': ['Tipaza', 'Koléa', 'Cherchell', 'Bou Ismaïl', 'Hadjout', 'Fouka', 'Douaouda', 'Aïn Tagourait'],
    '43 - Mila': ['Mila', 'Chelghoum Laïd', 'Ferdjioua', 'Tadjenanet', 'Grarem Gouga'],
    '44 - Aïn Defla': ['Aïn Defla', 'Khemis Miliana', 'Miliana', 'El Attaf', 'Rouina', 'El Abadia'],
    '45 - Naâma': ['Naâma', 'Mecheria', 'Aïn Sefra', 'Tiout', 'Moghrar'],
    '46 - Aïn Témouchent': ['Aïn Témouchent', 'Beni Saf', 'Hammam Bou Hadjar', 'El Malah', 'El Amria'],
    '47 - Ghardaïa': ['Ghardaïa', 'Metlili', 'Berriane', 'Guerrara', 'El Atteuf', 'Bounoura'],
    '48 - Relizane': ['Relizane', 'Oued Rhiou', 'Mazouna', 'Ammi Moussa', 'Yellel', 'Djidioua'],
    '49 - Timimoun': ['Timimoun', 'Charouine', 'Aougrout', 'Tinerkouk'],
    '50 - Bordj Badji Mokhtar': ['Bordj Badji Mokhtar', 'Timiaouine'],
    '51 - Ouled Djellal': ['Ouled Djellal', 'Sidi Khaled', 'Doucen'],
    '52 - Béni Abbès': ['Béni Abbès', 'Kerzaz', 'Igli', 'El Ouata'],
    '53 - In Salah': ['In Salah', 'In Ghar', 'Foggaret Ezzaouia'],
    '54 - In Guezzam': ['In Guezzam', 'Tin Zaouatine'],
    '55 - Touggourt': ['Touggourt', 'Témacine', 'Mégarine', 'Taibet', 'Nezla'],
    '56 - Djanet': ['Djanet', 'Bordj El Haouas'],
    '57 - El M’Ghair': ['El M’Ghair', 'Djamaa', 'Sidi Amrane', 'Oum Touyour'],
    '58 - El Meniaa': ['El Meniaa', 'Hassi Gara', 'Hassi El Fahl'],
  };

  const DEFAULT_SIZES = ['S', 'M', 'L', 'XL'];

  /* Authentic product inventory preserved verbatim from the original project */
  const PRODUCTS = [
    {
      id: 1,
      category: 'clothing',
      layout: 'featured-tall',
      image: 'https://i.pinimg.com/564x/62/5f/0e/625f0e138b881f38d6124033a2bf2167.jpg',
      price: '4 200 DA',
      colors: [
        { hex: '#F3F0E8', fr: 'Écru', en: 'Off-white' },
        { hex: '#2B3A4A', fr: 'Bleu marine', en: 'Navy' },
        { hex: '#C7B89E', fr: 'Sable', en: 'Sand' },
      ],
      fr: {
        name: 'Chemise en lin classique',
        categoryLabel: 'Vêtement',
        excerpt: 'Lin respirant à la coupe droite, pensée pour les journées lumineuses d’Alger.',
        description:
          'Une chemise en lin classique au tombé souple et à la coupe contemporaine. Légère et respirante, elle se porte facilement ouverte sur un t-shirt en coton ou boutonnée avec un pantalon chino.',
        material: 'Lin lavé naturel',
        fit: 'Coupe droite ajustée',
        sizes: 'S — M — L — XL',
        availability: 'En boutique à Aïn Benian',
      },
      en: {
        name: 'Classic Linen Shirt',
        categoryLabel: 'Clothing',
        excerpt: 'Breathable linen with a clean straight cut, suited for bright Algiers days.',
        description:
          'A classic linen shirt offering an effortless drape and a modern silhouette. Light and breathable, it layers naturally over a cotton tee or pairs cleanly with tailored chinos.',
        material: 'Natural washed linen',
        fit: 'Tailored straight fit',
        sizes: 'S — M — L — XL',
        availability: 'In store at Aïn Benian',
      },
    },
    {
      id: 3,
      category: 'clothing',
      layout: 'featured-tall',
      image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&fm=webp&w=900&q=85',
      price: '12 500 DA',
      colors: [
        { hex: '#1B1D21', fr: 'Noir', en: 'Black' },
        { hex: '#5A3A28', fr: 'Brun cuir', en: 'Brown' },
        { hex: '#495057', fr: 'Anthracite', en: 'Charcoal' },
      ],
      fr: {
        name: 'Veste en cuir',
        categoryLabel: 'Vêtement',
        excerpt: 'Design intemporel en cuir structuré, finitions nettes et allure affirmée.',
        description:
          'Pièce maîtresse de la sélection, cette veste en cuir associe une silhouette épurée à une tenue structurée. Pensée pour traverser les saisons et accompagner aussi bien une tenue sobre qu’un look de soirée.',
        material: 'Cuir sélectionné',
        fit: 'Coupe structurée',
        sizes: 'M — L — XL',
        availability: 'En boutique à Aïn Benian',
      },
      en: {
        name: 'Leather Jacket',
        categoryLabel: 'Clothing',
        excerpt: 'Timeless structured leather design with crisp detailing and quiet presence.',
        description:
          'The signature piece of the edit, pairing a restrained silhouette with structured leather. Designed to last across seasons, balancing everyday layering and evening wear.',
        material: 'Selected leather',
        fit: 'Structured cut',
        sizes: 'M — L — XL',
        availability: 'In store at Aïn Benian',
      },
    },
    {
      id: 2,
      category: 'clothing',
      layout: 'standard',
      image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&fm=webp&w=900&q=85',
      price: '4 800 DA',
      colors: [
        { hex: '#C6B398', fr: 'Beige', en: 'Beige' },
        { hex: '#28323E', fr: 'Marine', en: 'Navy' },
        { hex: '#3D483F', fr: 'Kaki', en: 'Olive' },
      ],
      fr: {
        name: 'Pantalon chino tailleur',
        categoryLabel: 'Vêtement',
        excerpt: 'Ligne nette et coton confortable pour passer du bureau au week-end.',
        description:
          'Un chino conçu pour offrir aisance et tenue tout au long de la journée. Sa coupe légèrement fuselée met en valeur aussi bien les chaussures en cuir formelles que des pièces plus décontractées.',
        material: 'Sergé de coton',
        fit: 'Coupe fuselée confortable',
        sizes: '38 — 40 — 42 — 44 — 46',
        availability: 'En boutique à Aïn Benian',
      },
      en: {
        name: 'Tailored Chino Trousers',
        categoryLabel: 'Clothing',
        excerpt: 'Clean lines and soft cotton twill made to move from weekday to weekend.',
        description:
          'A refined chino designed for all-day comfort and a sharp silhouette. Its subtle taper pairs naturally with formal leather shoes or relaxed knitwear.',
        material: 'Cotton twill',
        fit: 'Tapered comfort fit',
        sizes: '38 — 40 — 42 — 44 — 46',
        availability: 'In store at Aïn Benian',
      },
    },
    {
      id: 4,
      category: 'clothing',
      layout: 'standard',
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&fm=webp&w=900&q=85',
      price: '2 400 DA',
      colors: [
        { hex: '#F6F5F2', fr: 'Blanc', en: 'White' },
        { hex: '#1B1D21', fr: 'Noir', en: 'Black' },
        { hex: '#5D6C7C', fr: 'Gris ardoise', en: 'Slate' },
      ],
      fr: {
        name: 'T-shirt coton essentiel',
        categoryLabel: 'Vêtement',
        excerpt: 'Coton doux de belle tenue, col net et coupe équilibrée au quotidien.',
        description:
          'Un basique soigné, pensé comme fondation du vestiaire masculin. Son coton doux assure un confort immédiat et garde sa ligne lavage après lavage.',
        material: 'Coton doux',
        fit: 'Coupe régulière',
        sizes: 'S — M — L — XL',
        availability: 'En boutique à Aïn Benian',
      },
      en: {
        name: 'Essential Cotton Tee',
        categoryLabel: 'Clothing',
        excerpt: 'Soft cotton with clean neckline and balanced everyday proportions.',
        description:
          'A refined staple built as the foundation of a modern menswear wardrobe. Soft cotton delivers immediate comfort while keeping its shape wear after wear.',
        material: 'Soft cotton',
        fit: 'Regular fit',
        sizes: 'S — M — L — XL',
        availability: 'In store at Aïn Benian',
      },
    },
    {
      id: 6,
      category: 'accessories',
      layout: 'standard',
      image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&fm=webp&w=900&q=85',
      price: '9 500 DA',
      colors: [
        { hex: '#B9BDC2', fr: 'Acier', en: 'Silver' },
        { hex: '#23262B', fr: 'Noir mat', en: 'Matte black' },
        { hex: '#9E825A', fr: 'Doré brossé', en: 'Brushed gold' },
      ],
      fr: {
        name: 'Montre en acier classique',
        categoryLabel: 'Accessoire',
        excerpt: 'Cadran épuré et boîtier métallique sobre pour signer chaque silhouette.',
        description:
          'Une montre au dessin classique et mesuré. Son allure discrète complète aussi bien une chemise en lin qu’une veste habillée sans jamais surcharger le poignet.',
        material: 'Acier inoxydable',
        fit: 'Cadran classique',
        sizes: 'Taille unique',
        availability: 'En boutique à Aïn Benian',
      },
      en: {
        name: 'Classic Steel Watch',
        categoryLabel: 'Accessory',
        excerpt: 'Clean dial and understated steel case crafted to finish any outfit.',
        description:
          'A classic timepiece defined by quiet restraint. Its balanced proportions complement both relaxed linen shirts and tailored outerwear.',
        material: 'Stainless steel',
        fit: 'Classic dial proportion',
        sizes: 'One size',
        availability: 'In store at Aïn Benian',
      },
    },
    {
      id: 5,
      category: 'footwear',
      layout: 'featured-wide',
      image: 'https://images.unsplash.com/photo-1614252369475-531eba835eb1?auto=format&fit=crop&fm=webp&w=1100&q=85',
      price: '8 900 DA',
      colors: [
        { hex: '#221E1D', fr: 'Noir cuir', en: 'Black' },
        { hex: '#633C26', fr: 'Cognac', en: 'Cognac' },
      ],
      fr: {
        name: 'Chaussures en cuir formelles',
        categoryLabel: 'Chaussures',
        excerpt: 'Cuir patiné et ligne fine pour les grandes occasions comme le quotidien élégant.',
        description:
          'Des chaussures formelles en cuir conçues pour allier maintien, finesse et durabilité. Une pièce indispensable pour structurer un costume ou rehausser un pantalon chino.',
        material: 'Cuir lisse',
        fit: 'Chaussant standard',
        sizes: '40 — 41 — 42 — 43 — 44',
        availability: 'En boutique à Aïn Benian',
      },
      en: {
        name: 'Formal Leather Shoes',
        categoryLabel: 'Footwear',
        excerpt: 'Smooth leather and refined profile for occasions and sharp daily wear.',
        description:
          'Formal leather shoes engineered for structure, comfort, and lasting polish. An essential anchor for tailoring or elevated casual trousers.',
        material: 'Smooth leather',
        fit: 'Standard fit',
        sizes: '40 — 41 — 42 — 43 — 44',
        availability: 'In store at Aïn Benian',
      },
    },
  ];

  const TRANSLATIONS = {
    fr: {
      pageTitle: 'Authentic Store — Vestiaire masculin à Aïn Benian, Alger',
      skipLink: 'Aller au contenu principal',
      navCollections: 'Collections',
      navStory: 'La maison',
      navBoutique: 'Boutique',
      navContact: 'Contact',
      mobileAddress: 'Aïn Benian, Alger',
      heroCapLinen: 'Lin classique',
      heroCapWatch: 'Montre acier',
      heroCapJacket: 'Veste en cuir',
      heroCapChino: 'Chino tailleur',
      heroCapShoes: 'Cuir formel',
      heroTitle: 'L’allure juste,<br />pensée pour Alger',
      heroSubtitle:
        'Vestiaire masculin sélectionné à Aïn Benian : coupes précises, matières naturelles et essentiels durables.',
      heroCta: 'Explorer les collections',
      heroSecondary: 'Visiter la boutique',
      collectionsTitle: 'Pièces sélectionnées',
      collectionsLead:
        'Chaque pièce est choisie pour la tenue de sa matière, la justesse de sa coupe et sa facilité à se porter au quotidien comme en soirée.',
      filterAll: 'Tout',
      filterClothing: 'Vêtements',
      filterFootwear: 'Chaussures',
      filterAccessories: 'Accessoires',
      discover: 'Découvrir',
      orderNow: 'Commander',
      orderTitle: 'Finaliser votre commande',
      labelFullName: 'Nom complet',
      labelWilaya: 'Wilaya',
      selectWilaya: 'Choisir une wilaya',
      labelBaladya: 'Baladya (Commune)',
      selectWilayaFirst: 'Choisir la wilaya d’abord',
      selectBaladya: 'Choisir une commune',
      labelPhone: 'Numéro de téléphone',
      labelDelivery: 'Méthode de livraison',
      deliveryOffice: 'Bureau de livraison (مكتب التوصيل)',
      deliveryHome: 'À domicile (للمنزل)',
      labelAddress: 'Adresse exacte du domicile',
      confirmOrder: 'Confirmer la commande',
      orderSuccessTitle: 'Commande confirmée',
      closeBtn: 'Fermer',
      closeOrderLabel: 'Fermer la fenêtre de commande',
      sizeLabel: 'Taille',
      colorLabel: 'Couleur',
      storyTitle: 'Une garde-robe construite sur la durée',
      storyP1:
        'Installé à Aïn Benian, Authentic Store rassemble un vestiaire masculin sobre et exigeant. Nous privilégions les textiles respirants adaptés au climat méditerranéen — lin lavé, coton épais, cuir structuré — dans des silhouettes faciles à associer.',
      storyP2:
        'Pas d’accumulation ni de tendances éphémères : chaque sélection en boutique répond à une exigence simple de confort, de finition et d’allure naturelle.',
      pillar1Title: 'Matières choisies',
      pillar1Desc: 'Lin, coton structuré et cuir sélectionnés pièce par pièce.',
      pillar2Title: 'Conseil en boutique',
      pillar2Desc: 'Accueil et ajustement personnalisé à Aïn Benian.',
      pillar3Title: 'Sélection limitée',
      pillar3Desc: 'Des essentiels renouvelés avec mesure au fil des saisons.',
      boutiqueTitle: 'Nous rendre visite',
      boutiqueLead:
        'Retrouvez l’ensemble de la sélection en boutique au cœur d’Aïn Benian, à quelques minutes du littoral algérois.',
      mapSea: 'Mer Méditerranée',
      mapCoast: 'Route du littoral',
      mapCenter: 'Centre Aïn Benian',
      mapCheraga: 'Vers Chéraga',
      addressLabel: 'Adresse',
      addressValue: 'Aïn Benian, Alger, Algérie',
      phoneLabel: 'Téléphone',
      hoursLabel: 'Horaires d’ouverture',
      hoursWeek: 'Samedi – Jeudi : 09h30 – 20h30',
      hoursFri: 'Vendredi : 15h00 – 20h30',
      openMaps: 'Ouvrir dans Google Maps',
      contactTitle: 'Échanger avec la boutique',
      contactLead:
        'Pour vérifier la disponibilité d’une taille, connaître les arrivages ou demander conseil avant votre passage, contactez-nous directement sur WhatsApp ou Instagram.',
      waAction: 'Écrire sur WhatsApp',
      igAction: 'Voir les nouveautés',
      footerNote: 'Vestiaire masculin contemporain — Aïn Benian, Alger.',
      copyright: '© 2026 Authentic Store. Tous droits réservés.',
      footerPlace: 'Aïn Benian, Alger',
      specMaterial: 'Matière',
      specFit: 'Coupe',
      specSizes: 'Tailles',
      specAvailability: 'Disponibilité',
      modalWhatsapp: 'Demander sur WhatsApp',
      modalInstagram: 'Voir sur Instagram',
      closeLabel: 'Fermer les détails',
      menuOpenLabel: 'Ouvrir le menu',
      menuCloseLabel: 'Fermer le menu',
      themeToDark: 'Activer le mode sombre',
      themeToLight: 'Activer le mode clair',
      emptyFilter: 'Aucune pièce dans cette catégorie pour le moment.',
      waGreeting: (name) => `Bonjour Authentic Store, je souhaite des informations sur : ${name}.`,
    },
    en: {
      pageTitle: 'Authentic Store — Menswear in Aïn Benian, Algiers',
      skipLink: 'Skip to main content',
      navCollections: 'Collections',
      navStory: 'The house',
      navBoutique: 'Boutique',
      navContact: 'Contact',
      mobileAddress: 'Aïn Benian, Algiers',
      heroCapLinen: 'Classic linen',
      heroCapWatch: 'Steel watch',
      heroCapJacket: 'Leather jacket',
      heroCapChino: 'Tailored chino',
      heroCapShoes: 'Formal leather',
      heroTitle: 'Measured style,<br />curated for Algiers',
      heroSubtitle:
        'Selected menswear in Aïn Benian: clean cuts, natural fabrics, and lasting essentials.',
      heroCta: 'Explore collections',
      heroSecondary: 'Visit the boutique',
      collectionsTitle: 'Curated pieces',
      collectionsLead:
        'Each piece is selected for fabric character, balanced proportions, and effortless wear from day through evening.',
      filterAll: 'All',
      filterClothing: 'Clothing',
      filterFootwear: 'Footwear',
      filterAccessories: 'Accessories',
      discover: 'Discover',
      orderNow: 'Order now',
      orderTitle: 'Complete your order',
      labelFullName: 'Full name',
      labelWilaya: 'Wilaya',
      selectWilaya: 'Select a wilaya',
      labelBaladya: 'Baladya (Commune)',
      selectWilayaFirst: 'Select a wilaya first',
      selectBaladya: 'Select a commune',
      labelPhone: 'Phone number',
      labelDelivery: 'Delivery method',
      deliveryOffice: 'Delivery office (مكتب التوصيل)',
      deliveryHome: 'Home delivery (للمنزل)',
      labelAddress: 'Exact home address',
      confirmOrder: 'Confirm order',
      orderSuccessTitle: 'Order confirmed',
      closeBtn: 'Close',
      closeOrderLabel: 'Close order modal',
      sizeLabel: 'Size',
      colorLabel: 'Color',
      storyTitle: 'A wardrobe built to last',
      storyP1:
        'Located in Aïn Benian, Authentic Store brings together a restrained and discerning menswear edit. We favor breathable materials suited to the Mediterranean climate — washed linen, structured cotton, full-character leather — in easy-to-pair silhouettes.',
      storyP2:
        'No excess or fleeting trends: every piece in store meets a simple standard of comfort, finish, and natural presence.',
      pillar1Title: 'Selected fabrics',
      pillar1Desc: 'Linen, structured cotton, and leather chosen piece by piece.',
      pillar2Title: 'In-store guidance',
      pillar2Desc: 'Personal welcome and fit advice in Aïn Benian.',
      pillar3Title: 'Focused curation',
      pillar3Desc: 'Essentials renewed thoughtfully across seasons.',
      boutiqueTitle: 'Visit the boutique',
      boutiqueLead:
        'Explore the full selection in person in central Aïn Benian, moments from the Algiers coastline.',
      mapSea: 'Mediterranean Sea',
      mapCoast: 'Coastal road',
      mapCenter: 'Aïn Benian Center',
      mapCheraga: 'Toward Chéraga',
      addressLabel: 'Address',
      addressValue: 'Aïn Benian, Algiers, Algeria',
      phoneLabel: 'Phone',
      hoursLabel: 'Opening hours',
      hoursWeek: 'Saturday – Thursday: 09:30 – 20:30',
      hoursFri: 'Friday: 15:00 – 20:30',
      openMaps: 'Open in Google Maps',
      contactTitle: 'Speak with the boutique',
      contactLead:
        'To check size availability, ask about new arrivals, or request styling advice before visiting, reach us directly on WhatsApp or Instagram.',
      waAction: 'Message on WhatsApp',
      igAction: 'Browse new arrivals',
      footerNote: 'Contemporary menswear — Aïn Benian, Algiers.',
      copyright: '© 2026 Authentic Store. All rights reserved.',
      footerPlace: 'Aïn Benian, Algiers',
      specMaterial: 'Material',
      specFit: 'Fit',
      specSizes: 'Sizes',
      specAvailability: 'Availability',
      modalWhatsapp: 'Inquire on WhatsApp',
      modalInstagram: 'View on Instagram',
      closeLabel: 'Close details',
      menuOpenLabel: 'Open menu',
      menuCloseLabel: 'Close menu',
      themeToDark: 'Switch to dark mode',
      themeToLight: 'Switch to light mode',
      emptyFilter: 'No pieces in this category at the moment.',
      waGreeting: (name) => `Hello Authentic Store, I would like details about: ${name}.`,
    },
  };

  let currentLang = 'fr';
  let currentFilter = 'all';
  let activeProductId = null;
  let activeOrderProductId = null;
  let lastFocusedElement = null;

  /* Track selected size & color per product card */
  const productSelections = {};
  PRODUCTS.forEach((p) => {
    productSelections[p.id] = {
      size: 'M',
      colorIndex: 0,
    };
  });

  const header = document.getElementById('site-header');
  const grid = document.getElementById('products-grid');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const langButtons = document.querySelectorAll('.lang-btn');
  const themeToggle = document.getElementById('theme-toggle');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  const modal = document.getElementById('product-modal');
  const closeModalBtn = document.getElementById('close-modal-btn');
  const modalImg = document.getElementById('modal-product-image');
  const modalCat = document.getElementById('modal-product-category');
  const modalTitle = document.getElementById('modal-product-title');
  const modalPrice = document.getElementById('modal-product-price');
  const modalDesc = document.getElementById('modal-product-desc');
  const modalSpecs = document.getElementById('modal-product-specs');
  const modalWa = document.getElementById('modal-whatsapp-link');
  const modalOrderBtn = document.getElementById('modal-order-btn');

  /* Order modal elements */
  const orderModal = document.getElementById('order-modal');
  const closeOrderModalBtn = document.getElementById('close-order-modal-btn');
  const orderProductSummary = document.getElementById('order-product-summary');
  const orderForm = document.getElementById('order-form');
  const orderWilaya = document.getElementById('order-wilaya');
  const orderBaladya = document.getElementById('order-baladya');
  const homeAddressField = document.getElementById('home-address-field');
  const orderAddressInput = document.getElementById('order-address');
  const orderSuccess = document.getElementById('order-success');
  const orderSuccessDetails = document.getElementById('order-success-details');
  const orderDoneBtn = document.getElementById('order-done-btn');
  let wilayasLoaded = false;

  /* Dark / Light mode toggle */
  function syncThemeAria() {
    if (!themeToggle) return;
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const t = TRANSLATIONS[currentLang];
    themeToggle.setAttribute('aria-pressed', String(isDark));
    themeToggle.setAttribute('aria-label', isDark ? t.themeToLight : t.themeToDark);
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('authentic-theme', next);
      syncThemeAria();
    });
  }

  /* Header scroll rule */
  function handleHeaderScroll() {
    header.classList.toggle('is-scrolled', window.scrollY > 12);
  }
  window.addEventListener('scroll', handleHeaderScroll, { passive: true });
  handleHeaderScroll();

  /* Mobile menu drawer */
  function setMobileMenuOpen(isOpen) {
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute(
      'aria-label',
      isOpen ? TRANSLATIONS[currentLang].menuCloseLabel : TRANSLATIONS[currentLang].menuOpenLabel
    );
    mobileMenu.hidden = !isOpen;
  }

  menuToggle.addEventListener('click', () => {
    const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
    setMobileMenuOpen(!isExpanded);
  });

  mobileMenu.addEventListener('click', (e) => {
    if (e.target.closest('a')) setMobileMenuOpen(false);
  });

  /* Render curated product showcase */
  function renderProducts() {
    const t = TRANSLATIONS[currentLang];
    const items =
      currentFilter === 'all'
        ? PRODUCTS
        : PRODUCTS.filter((p) => p.category === currentFilter);

    if (items.length === 0) {
      grid.innerHTML = `<p class="section-lead">${t.emptyFilter}</p>`;
      return;
    }

    grid.innerHTML = items
      .map((product) => {
        const copy = product[currentLang];
        const sel = productSelections[product.id];
        const sizeButtons = DEFAULT_SIZES.map(
          (sz) => `
            <button
              type="button"
              class="size-btn ${sel.size === sz ? 'is-active' : ''}"
              data-select-size="${sz}"
              data-item-id="${product.id}"
              aria-pressed="${sel.size === sz}"
            >${sz}</button>
          `
        ).join('');

        const colorButtons = (product.colors || [])
          .map(
            (col, idx) => `
              <button
                type="button"
                class="color-btn ${sel.colorIndex === idx ? 'is-active' : ''}"
                style="--swatch:${col.hex};"
                data-select-color="${idx}"
                data-item-id="${product.id}"
                aria-label="${t.colorLabel}: ${col[currentLang]}"
                title="${col[currentLang]}"
                aria-pressed="${sel.colorIndex === idx}"
              ></button>
            `
          )
          .join('');

        return `
          <article class="product-card">
            <div class="product-media">
              <img
                src="${product.image}"
                alt="${copy.name}"
                loading="lazy"
                decoding="async"
                referrerpolicy="no-referrer"
                onerror="this.hidden=true; this.nextElementSibling.hidden=false;"
              />
              <div class="product-fallback" hidden>${copy.name}</div>
            </div>
            <div class="product-body">
              <div class="product-top-row">
                <h3 class="product-name">${copy.name}</h3>
                <span class="product-price">${product.price}</span>
              </div>
              <p class="product-excerpt">${copy.excerpt}</p>
              <div class="card-options">
                <div class="size-group" role="group" aria-label="${t.sizeLabel}">
                  ${sizeButtons}
                </div>
                <div class="color-group" role="group" aria-label="${t.colorLabel}">
                  ${colorButtons}
                </div>
              </div>
              <div class="product-actions">
                <div class="card-cta-row">
                  <button
                    type="button"
                    class="order-card-btn"
                    data-order-id="${product.id}"
                  >
                    ${t.orderNow}
                  </button>
                  <button
                    type="button"
                    class="discover-btn"
                    data-product-id="${product.id}"
                  >
                    ${t.discover}
                  </button>
                </div>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  /* Apply FR / EN translations */
  function applyLanguage(lang) {
    currentLang = lang;
    const t = TRANSLATIONS[lang];

    document.documentElement.lang = lang;
    document.title = t.pageTitle;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (typeof t[key] === 'string') {
        if (key === 'heroTitle') {
          el.innerHTML = t[key];
        } else {
          el.textContent = t[key];
        }
      }
    });

    /* Map labels */
    const setMapText = (id, text) => {
      const node = document.getElementById(id);
      if (node) node.textContent = text;
    };
    setMapText('map-sea-label', t.mapSea);
    setMapText('map-coast-label', t.mapCoast);
    setMapText('map-center-label', t.mapCenter);
    setMapText('map-cheraga-label', t.mapCheraga);

    closeModalBtn.setAttribute('aria-label', t.closeLabel);
    if (closeOrderModalBtn) closeOrderModalBtn.setAttribute('aria-label', t.closeOrderLabel);
    syncThemeAria();
    const isMenuExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-label', isMenuExpanded ? t.menuCloseLabel : t.menuOpenLabel);

    langButtons.forEach((btn) => {
      const isCurrent = btn.dataset.lang === lang;
      btn.classList.toggle('is-active', isCurrent);
      btn.setAttribute('aria-pressed', String(isCurrent));
    });

    /* Update collage trigger aria-labels */
    document.querySelectorAll('.collage-trigger').forEach((btn) => {
      const p = PRODUCTS.find((item) => item.id === Number(btn.dataset.productId));
      if (p) btn.setAttribute('aria-label', `${t.discover} ${p[lang].name}`);
    });

    renderProducts();

    if (activeProductId !== null && !modal.hidden) {
      populateModal(activeProductId);
    }
    if (activeOrderProductId !== null && !orderModal.hidden) {
      updateOrderSummaryLine(activeOrderProductId);
    }
  }

  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.lang;
      if (next && next !== currentLang) applyLanguage(next);
    });
  });

  /* Filter tabs */
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.filter;
      if (!next || next === currentFilter) return;
      currentFilter = next;
      filterButtons.forEach((b) => {
        const active = b.dataset.filter === next;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      renderProducts();
    });
  });

  /* Product detail modal (Discover) */
  function populateModal(productId) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;
    const copy = product[currentLang];
    const t = TRANSLATIONS[currentLang];

    modalImg.src = product.image;
    modalImg.alt = copy.name;
    modalCat.textContent = copy.categoryLabel;
    modalTitle.textContent = copy.name;
    modalPrice.textContent = product.price;
    modalDesc.textContent = copy.description;

    modalSpecs.innerHTML = `
      <div>
        <dt>${t.specMaterial}</dt>
        <dd>${copy.material}</dd>
      </div>
      <div>
        <dt>${t.specFit}</dt>
        <dd>${copy.fit}</dd>
      </div>
      <div>
        <dt>${t.specSizes}</dt>
        <dd>${copy.sizes}</dd>
      </div>
      <div>
        <dt>${t.specAvailability}</dt>
        <dd>${copy.availability}</dd>
      </div>
    `;

    const msg = encodeURIComponent(t.waGreeting(copy.name));
    modalWa.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`;
  }

  function openModal(productId, triggerEl) {
    activeProductId = productId;
    lastFocusedElement = triggerEl || document.activeElement;
    populateModal(productId);
    modal.hidden = false;
    document.body.classList.add('modal-open');
    closeModalBtn.focus();
  }

  function closeModal() {
    modal.hidden = true;
    activeProductId = null;
    document.body.classList.remove('modal-open');
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  }

  document.addEventListener('click', (e) => {
    const sizeBtn = e.target.closest('[data-select-size]');
    if (sizeBtn) {
      const id = Number(sizeBtn.dataset.itemId);
      const sz = sizeBtn.dataset.selectSize;
      if (productSelections[id]) {
        productSelections[id].size = sz;
        const group = sizeBtn.closest('.size-group');
        group.querySelectorAll('.size-btn').forEach((b) => {
          const active = b === sizeBtn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
      }
      return;
    }

    const colorBtn = e.target.closest('[data-select-color]');
    if (colorBtn) {
      const id = Number(colorBtn.dataset.itemId);
      const idx = Number(colorBtn.dataset.selectColor);
      if (productSelections[id]) {
        productSelections[id].colorIndex = idx;
        const group = colorBtn.closest('.color-group');
        group.querySelectorAll('.color-btn').forEach((b) => {
          const active = b === colorBtn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
      }
      return;
    }

    const orderTrigger = e.target.closest('[data-order-id]');
    if (orderTrigger) {
      const id = Number(orderTrigger.dataset.orderId);
      if (id) openOrderModal(id, orderTrigger);
      return;
    }

    const trigger = e.target.closest('[data-product-id]');
    if (!trigger) return;
    const id = Number(trigger.dataset.productId);
    if (id) openModal(id, trigger);
  });

  if (modalOrderBtn) {
    modalOrderBtn.addEventListener('click', () => {
      if (activeProductId === null) return;
      const pid = activeProductId;
      closeModal();
      openOrderModal(pid, modalOrderBtn);
    });
  }

  /* Order Modal Logic */
  function ensureWilayasLoaded() {
    if (wilayasLoaded || !orderWilaya) return;
    const frag = document.createDocumentFragment();
    Object.keys(ALGERIA_WILAYAS).forEach((w) => {
      const opt = document.createElement('option');
      opt.value = w;
      opt.textContent = w;
      frag.appendChild(opt);
    });
    orderWilaya.appendChild(frag);
    wilayasLoaded = true;
  }

  function syncDeliveryAddressField() {
    if (!orderForm || !homeAddressField || !orderAddressInput) return;
    const checked = orderForm.querySelector('input[name="deliveryMethod"]:checked');
    const isHome = checked && checked.value === 'home';
    homeAddressField.hidden = !isHome;
    orderAddressInput.required = Boolean(isHome);
    if (!isHome) orderAddressInput.value = '';
  }

  function updateOrderSummaryLine(productId) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product || !orderProductSummary) return;
    const sel = productSelections[product.id];
    const colorObj = (product.colors || [])[sel.colorIndex];
    const colorName = colorObj ? colorObj[currentLang] : '';
    const t = TRANSLATIONS[currentLang];
    orderProductSummary.textContent = `${product[currentLang].name} — ${product.price} · ${t.sizeLabel}: ${sel.size}${colorName ? ` · ${t.colorLabel}: ${colorName}` : ''}`;
  }

  function openOrderModal(productId, triggerEl) {
    ensureWilayasLoaded();
    activeOrderProductId = productId;
    lastFocusedElement = triggerEl || document.activeElement;
    updateOrderSummaryLine(productId);
    orderForm.reset();
    orderBaladya.innerHTML = `<option value="" disabled selected>${TRANSLATIONS[currentLang].selectWilayaFirst}</option>`;
    orderBaladya.disabled = true;
    syncDeliveryAddressField();
    orderForm.hidden = false;
    orderSuccess.hidden = true;
    orderModal.hidden = false;
    document.body.classList.add('modal-open');
    document.getElementById('order-fullname').focus();
  }

  function closeOrderModal() {
    orderModal.hidden = true;
    activeOrderProductId = null;
    document.body.classList.remove('modal-open');
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  }

  if (orderWilaya) {
    orderWilaya.addEventListener('change', () => {
      const t = TRANSLATIONS[currentLang];
      const communes = ALGERIA_WILAYAS[orderWilaya.value] || [];
      orderBaladya.innerHTML = `<option value="" disabled selected>${t.selectBaladya}</option>`;
      communes.forEach((c) => {
        const opt = document.createElement('option');
        opt.value = c;
        opt.textContent = c;
        orderBaladya.appendChild(opt);
      });
      orderBaladya.disabled = communes.length === 0;
    });
  }

  if (orderForm) {
    orderForm.querySelectorAll('input[name="deliveryMethod"]').forEach((radio) => {
      radio.addEventListener('change', syncDeliveryAddressField);
    });

    orderForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const product = PRODUCTS.find((p) => p.id === activeOrderProductId);
      if (!product) return;
      const sel = productSelections[product.id];
      const colorObj = (product.colors || [])[sel.colorIndex];
      const colorName = colorObj ? colorObj[currentLang] : '';
      const t = TRANSLATIONS[currentLang];

      const data = new FormData(orderForm);
      const fullName = String(data.get('fullName') || '').trim();
      const wilaya = String(data.get('wilaya') || '').trim();
      const baladya = String(data.get('baladya') || '').trim();
      const phone = String(data.get('phone') || '').trim();
      const method = String(data.get('deliveryMethod') || 'office');
      const address = String(data.get('homeAddress') || '').trim();

      const methodLabel = method === 'home' ? t.deliveryHome : t.deliveryOffice;
      const addressLine = address ? `${address}, ${baladya}, ${wilaya}` : `${baladya}, ${wilaya}`;

      const escapeHtml = (str) =>
        str.replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

      const safeName = escapeHtml(fullName);
      const safePhone = escapeHtml(phone);
      const safeAddressLine = escapeHtml(addressLine);

      orderSuccessDetails.innerHTML =
        currentLang === 'fr'
          ? `Merci <strong>${safeName}</strong>. Votre commande pour <strong>${product.fr.name}</strong> (${product.price}, ${t.sizeLabel} ${sel.size}${colorName ? `, ${colorName}` : ''}) a bien été enregistrée.<br />Livraison : ${methodLabel}<br />Adresse : ${safeAddressLine}<br />Nous vous contacterons au <strong>${safePhone}</strong>.`
          : `Thank you <strong>${safeName}</strong>. Your order for <strong>${product.en.name}</strong> (${product.price}, ${t.sizeLabel} ${sel.size}${colorName ? `, ${colorName}` : ''}) has been received.<br />Delivery: ${methodLabel}<br />Location: ${safeAddressLine}<br />We will contact you at <strong>${safePhone}</strong>.`;

      orderForm.hidden = true;
      orderSuccess.hidden = false;
      orderDoneBtn.focus();
    });
  }

  if (closeOrderModalBtn) closeOrderModalBtn.addEventListener('click', closeOrderModal);
  if (orderDoneBtn) orderDoneBtn.addEventListener('click', closeOrderModal);
  if (orderModal) {
    orderModal.addEventListener('click', (e) => {
      if (e.target === orderModal) closeOrderModal();
    });
  }

  closeModalBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!orderModal.hidden) closeOrderModal();
      else if (!modal.hidden) closeModal();
    }
  });

  /* Subtle hero collage pointer depth (desktop + reduced-motion safe) */
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!prefersReducedMotion && window.matchMedia('(pointer: fine)').matches) {
    const hero = document.querySelector('.hero');
    const items = document.querySelectorAll('.collage-item[data-depth]');
    if (hero && items.length) {
      hero.addEventListener('pointermove', (e) => {
        if (window.innerWidth <= 820) return;
        const rect = hero.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        items.forEach((el) => {
          const trigger = el.querySelector('.collage-trigger');
          if (!trigger) return;
          const d = Number(el.dataset.depth) || 0;
          trigger.style.transform = `translate3d(${(x * d * 420).toFixed(1)}px, ${(y * d * 280).toFixed(1)}px, 0)`;
        });
      });

      hero.addEventListener('pointerleave', () => {
        items.forEach((el) => {
          const trigger = el.querySelector('.collage-trigger');
          if (trigger) trigger.style.transform = 'translate3d(0, 0, 0)';
        });
      });
    }
  }

  /* Interactive Aïn Benian store map controls */
  const mapSvg = document.getElementById('store-map-svg');
  let mapScale = 1;

  document.getElementById('map-zoom-in').addEventListener('click', () => {
    mapScale = Math.min(2, +(mapScale + 0.25).toFixed(2));
    mapSvg.style.transform = `scale(${mapScale})`;
  });
  document.getElementById('map-zoom-out').addEventListener('click', () => {
    mapScale = Math.max(1, +(mapScale - 0.25).toFixed(2));
    mapSvg.style.transform = `scale(${mapScale})`;
  });
  document.getElementById('map-reset').addEventListener('click', () => {
    mapScale = 1;
    mapSvg.style.transform = 'scale(1)';
  });

  /* Initial render */
  applyLanguage('fr');
})();
