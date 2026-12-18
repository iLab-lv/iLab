import {
  localizedCategoryPath,
  localizedHomePath,
  localizedInfoPath,
  localizedServicePath,
} from '@/lib/routes/localizedPath';

export const BRANCH_FAQ_FALLBACKS = {
  domina: {
    lv: {
      title: 'Biežāk uzdotie jautājumi par iLab Domina Shopping',
      items: [
        {
          order: 10,
          q: 'Kur atrodas iLab servisa centrs T/C Domina Shopping?',
          aHtml:
            'iLab servisa centrs atrodas <strong>T/C Domina Shopping 2. stāvā, Ieriķu ielā 3, Rīgā (LV-1084)</strong>, ērti pieejams pa <strong>C ieeju</strong> (ar eskalatoru uz 2. stāvu) vai <strong>C1 ieeju</strong> no daudzstāvu stāvvietas. Maršrutu līdz tirdzniecības centram vari atvērt Google Maps vai Waze tieši šajā lapā.',
        },
        {
          order: 20,
          q: 'Vai T/C Domina Shopping pieejama bezmaksas stāvvieta?',
          aHtml:
            'Jā, apmeklētājiem pie <strong>T/C Domina Shopping</strong> ir pieejama plaša bezmaksas virszemes un daudzstāvu autostāvvieta. No daudzstāvu stāvvietas pa <strong>C1 ieeju</strong> nonāksi tieši 2. stāvā, kas ir īpaši ērti ar portatīvo datoru, MacBook vai Dyson putekļsūcēju.',
        },
        {
          order: 30,
          q: 'Vai iLab Domina Shopping var nākt bez iepriekšēja pieraksta?',
          aHtml:
            'Jā, vairumā gadījumu ierīci vari atnest <strong>bez iepriekšēja pieraksta</strong> katru dienu no 10:00 līdz 21:00. Ja nepieciešams steidzams remonts konkrētam modelim, iesakām iepriekš piezvanīt pa tālruni <a href="tel:+37123370088">+371 23370088</a> vai uzrakstīt WhatsApp, lai pārbaudītu detaļas pieejamību uz vietas.',
        },
        {
          order: 40,
          q: 'Kādas ierīces var nodot remontam Domina Shopping filiālē?',
          aHtml:
            'T/C Domina Shopping filiālē pieņemam visu veidu remontus: <strong>iPhone, Samsung, Xiaomi un citus viedtālruņus, MacBook un portatīvos datorus, iPad un planšetdatorus, Dyson ierīces (putekļsūcējus, Supersonic fēnus, Airwrap stailerus) un fotoaparātus</strong>.',
        },
        {
          order: 50,
          q: 'Cik ilgā laikā tiek veikts remonts Domina Shopping servisā?',
          aHtml:
            'Populārākos darbus, piemēram, iPhone ekrāna vai baterijas maiņu, bieži paveicam <strong>30–60 minūtēs</strong>, kamēr dodies iepirkties vai iedzer kafiju T/C Domina Shopping. Precīzu laiku un cenu vienmēr saskaņojam pirms darba uzsākšanas.',
        },
        {
          order: 60,
          q: 'Kāda garantija tiek nodrošināta Domina Shopping filiālē?',
          aHtml:
            'Veiktajam darbam un uzstādītajām detaļām nodrošinām <strong>garantiju līdz 1 gadam</strong>. Pirms remonta uzsākšanas precizējam remonta cenu, termiņu un garantijas nosacījumus.',
        },
      ],
    },
    ru: {
      title: 'Частые вопросы об iLab в T/C Domina Shopping',
      items: [
        {
          order: 10,
          q: 'Где находится сервисный центр iLab в T/C Domina Shopping?',
          aHtml:
            'Сервисный центр iLab расположен на <strong>2-м этаже T/C Domina Shopping по адресу Ieriķu iela 3, Рига (LV-1084)</strong>. Удобнее всего пройти через <strong>вход C</strong> (по эскалатору на 2-й этаж) или <strong>вход C1</strong> прямо с многоуровневой парковки.',
        },
        {
          order: 20,
          q: 'Есть ли в T/C Domina Shopping бесплатная парковка?',
          aHtml:
            'Да, для посетителей <strong>T/C Domina Shopping</strong> доступна просторная бесплатная наземная и многоуровневая парковка. С многоуровневой парковки через <strong>вход C1</strong> вы сразу попадаете на 2-й этаж, что особенно удобно с ноутбуком, MacBook или пылесосом Dyson.',
        },
        {
          order: 30,
          q: 'Можно ли прийти в iLab Domina Shopping без предварительной записи?',
          aHtml:
            'Да, в большинстве случаев устройство можно принести <strong>без предварительной записи</strong> каждый день с 10:00 до 21:00. Если ремонт срочный или нужна редкая деталь, лучше заранее позвонить по телефону <a href="tel:+37123370088">+371 23370088</a> или написать в WhatsApp, чтобы уточнить наличие детали.',
        },
        {
          order: 40,
          q: 'Какие устройства принимают в ремонт в филиале Domina Shopping?',
          aHtml:
            'В филиале T/C Domina Shopping принимаем все виды ремонта: <strong>iPhone, Samsung, Xiaomi и другие смартфоны, MacBook и ноутбуки, iPad и планшеты, технику Dyson (пылесосы, фены Supersonic, стайлеры Airwrap) и фотоаппараты</strong>.',
        },
        {
          order: 50,
          q: 'Сколько времени занимает ремонт в сервисе Domina Shopping?',
          aHtml:
            'Самые частые работы, например замену экрана или батареи iPhone, часто выполняем за <strong>30–60 минут</strong>, пока вы делаете покупки в T/C Domina Shopping. Точные сроки и стоимость всегда согласуем до начала работ.',
        },
        {
          order: 60,
          q: 'Какая гарантия предоставляется в филиале Domina Shopping?',
          aHtml:
            'На выполненные работы и установленные детали предоставляем <strong>гарантию до 1 года</strong>. Перед началом ремонта уточняем точную стоимость, сроки и условия гарантии.',
        },
      ],
    },
  },
  spice: {
    lv: {
      title: 'Biežāk uzdotie jautājumi par iLab Spice Life',
      items: [
        {
          order: 10,
          q: 'Kur atrodas iLab servisa centrs T/C Spice Life?',
          aHtml:
            'iLab servisa centrs atrodas <strong>T/C Spice Life (bij. Spice Home), Jaunmoku ielā 13, Rīgā (LV-1046), pie B ieejas</strong>. Ērti sasniedzams no Pārdaugavas, Imantas, Zolitūdes, Āgenskalna, Mārupes un Jūrmalas. Maršrutu vari atvērt Google Maps vai Waze tieši šajā lapā.',
        },
        {
          order: 20,
          q: 'Vai pie T/C Spice Life ir pieejama bezmaksas stāvvieta?',
          aHtml:
            'Jā, tieši pie <strong>T/C Spice Life B ieejas</strong> ir plaša bezmaksas virszemes autostāvvieta, kas ļauj ērti piebraukt ar auto arī tad, ja jāatved portatīvais dators, MacBook vai Dyson putekļsūcējs.',
        },
        {
          order: 30,
          q: 'Vai iLab Spice Life var nākt bez iepriekšēja pieraksta?',
          aHtml:
            'Jā, vairumā gadījumu ierīci vari atnest <strong>bez iepriekšēja pieraksta</strong> (P–S 10:00–21:00, Sv 10:00–20:00). Steidzamiem remontiem vai retākām detaļām iesakām iepriekš piezvanīt pa tālruni <a href="tel:+37120887787">+371 20887787</a> vai uzrakstīt WhatsApp, lai precizētu detaļas pieejamību.',
        },
        {
          order: 40,
          q: 'Kādas ierīces remontē T/C Spice Life filiālē?',
          aHtml:
            'T/C Spice Life filiālē pieņemam visu veidu remontus: <strong>iPhone, Samsung, Xiaomi un citus viedtālruņus, MacBook un portatīvos datorus, iPad un planšetdatorus, Dyson ierīces (putekļsūcējus, Supersonic fēnus, Airwrap stailerus) un fotoaparātus</strong>.',
        },
        {
          order: 50,
          q: 'Cik ātri tiek veikts remonts Spice Life servisā?',
          aHtml:
            'Populārākos darbus, piemēram, iPhone ekrāna vai baterijas maiņu, bieži paveicam <strong>30–60 minūtēs</strong>, kamēr apmeklē T/C Spice Life vai T/C Spice. Precīzu termiņu un cenu vienmēr saskaņojam pirms darba uzsākšanas.',
        },
        {
          order: 60,
          q: 'Kāda garantija tiek nodrošināta Spice Life filiālē?',
          aHtml:
            'Veiktajam darbam un uzstādītajām detaļām nodrošinām <strong>garantiju līdz 1 gadam</strong>. Pirms remonta uzsākšanas precizējam remonta cenu, termiņu un garantijas nosacījumus.',
        },
      ],
    },
    ru: {
      title: 'Частые вопросы об iLab в T/C Spice Life',
      items: [
        {
          order: 10,
          q: 'Где находится сервисный центр iLab в T/C Spice Life?',
          aHtml:
            'Сервисный центр iLab расположен в <strong>T/C Spice Life (ранее Spice Home) по адресу Jaunmoku iela 13, Рига (LV-1046), у входа B</strong>. Удобно для жителей Пардаугавы, Иманты, Золитуде, Агенскалнса, Марупе и Юрмалы. Маршрут можно открыть в Google Maps или Waze прямо на этой странице.',
        },
        {
          order: 20,
          q: 'Есть ли у T/C Spice Life бесплатная парковка?',
          aHtml:
            'Да, прямо у <strong>входа B торгового центра Spice Life</strong> доступна просторная бесплатная наземная парковка. Удобно привозить на машине не только телефон, но и ноутбук, MacBook или пылесос Dyson.',
        },
        {
          order: 30,
          q: 'Можно ли прийти в iLab Spice Life без предварительной записи?',
          aHtml:
            'Да, в большинстве случаев устройство можно принести <strong>без предварительной записи</strong> (Пн–Сб 10:00–21:00, Вс 10:00–20:00). Если ремонт срочный или нужна редкая деталь, лучше заранее позвонить по телефону <a href="tel:+37120887787">+371 20887787</a> или написать в WhatsApp, чтобы уточнить наличие детали.',
        },
        {
          order: 40,
          q: 'Какие устройства принимают в ремонт в филиале Spice Life?',
          aHtml:
            'В филиале T/C Spice Life принимаем все виды ремонта: <strong>iPhone, Samsung, Xiaomi и другие смартфоны, MacBook и ноутбуки, iPad и планшеты, технику Dyson (пылесосы, фены Supersonic, стайлеры Airwrap) и фотоаппараты</strong>.',
        },
        {
          order: 50,
          q: 'Сколько времени занимает ремонт в сервисе Spice Life?',
          aHtml:
            'Самые частые работы, например замену экрана или батареи iPhone, часто выполняем за <strong>30–60 минут</strong>, пока вы посещаете T/C Spice Life или T/C Spice. Точные сроки и стоимость всегда согласуем до начала работ.',
        },
        {
          order: 60,
          q: 'Какая гарантия предоставляется в филиале Spice Life?',
          aHtml:
            'На выполненные работы и установленные детали предоставляем <strong>гарантию до 1 года</strong>. Перед началом ремонта уточняем точную стоимость, сроки и условия гарантии.',
        },
      ],
    },
  },
};

function buildBranchServices(locale = 'lv') {
  const isRu = locale === 'ru';

  return [
    {
      title: isRu ? 'Ремонт iPhone' : 'iPhone remonts',
      description: isRu
        ? 'Экраны, батареи, задние крышки, камеры, разъёмы зарядки и ремонт после влаги.'
        : 'Ekrānu, bateriju, aizmugures vāciņu, kameru, uzlādes portu un ūdens bojājumu remonts.',
      href: localizedCategoryPath('iphone-remonts', locale),
      tag: isRu ? 'Часто 30–60 мин' : 'Bieži 30–60 min',
    },
    {
      title: isRu ? 'Замена экрана iPhone' : 'iPhone ekrāna maiņa',
      description: isRu
        ? 'Качественные OLED и оригинальные дисплеи с проверкой True Tone и Face ID.'
        : 'Kvalitatīvi OLED un oriģinālie displeji ar True Tone un Face ID pārbaudi.',
      href: localizedServicePath('iphone-remonts', 'ekrana-maina', locale),
      tag: isRu ? 'В день обращения' : 'Tajā pašā dienā',
    },
    {
      title: isRu ? 'Замена батареи iPhone' : 'iPhone baterijas maiņa',
      description: isRu
        ? 'Быстрая замена аккумулятора с диагностикой зарядки и проверкой ёмкости.'
        : 'Ātra akumulatora maiņa ar uzlādes diagnostiku un pilnu funkcionalitātes pārbaudi.',
      href: localizedServicePath('iphone-remonts', 'baterijas-maina', locale),
      tag: isRu ? 'Обычно ~30 мин' : 'Parasti ~30 min',
    },
    {
      title: isRu ? 'Ремонт телефонов и Samsung' : 'Telefonu un Samsung remonts',
      description: isRu
        ? 'Ремонт Samsung Galaxy, Xiaomi, Huawei, OnePlus и других Android-смартфонов.'
        : 'Samsung Galaxy, Xiaomi, Huawei, OnePlus un citu Android viedtālruņu remonts.',
      href: localizedCategoryPath('telefonu-remonts', locale),
      tag: 'Android',
    },
    {
      title: isRu ? 'Ремонт компьютеров и MacBook' : 'Datoru un MacBook remonts',
      description: isRu
        ? 'MacBook Air/Pro, Lenovo, HP, Asus, Dell: экраны, батареи, клавиатуры, чистка охлаждения.'
        : 'MacBook Air/Pro, Lenovo, HP, Asus, Dell: ekrāni, baterijas, tastatūras un dzesēšanas apkope.',
      href: localizedCategoryPath('datoru-remonts', locale),
      tag: 'MacBook · PC',
    },
    {
      title: isRu ? 'Ремонт планшетов и iPad' : 'Planšetdatoru un iPad remonts',
      description: isRu
        ? 'Замена стекла и дисплея, аккумуляторов и разъёмов зарядки iPad и Android-планшетов.'
        : 'iPad un Android planšetdatoru stiklu, ekrānu, bateriju un uzlādes ligzdu maiņa.',
      href: `${localizedCategoryPath('plansetdatoru-remonts', locale)}/ipad`,
      tag: 'iPad · Tablet',
    },
    {
      title: isRu ? 'Ремонт техники Dyson' : 'Dyson ierīču remonts',
      description: isRu
        ? 'Пылесосы V8–V15/Gen5, фены Supersonic и стайлеры Airwrap: диагностика, чистка, моторы и батареи.'
        : 'Putekļsūcēji V8–V15/Gen5, Supersonic fēni un Airwrap staileri: diagnostika, tīrīšana, motori un baterijas.',
      href: localizedCategoryPath('dyson-remonts', locale),
      tag: 'Dyson',
    },
    {
      title: isRu ? 'Ремонт фототехники' : 'Fotoaparātu un objektīvu remonts',
      description: isRu
        ? 'Диагностика камер, ремонт механики объективов, затворов, вспышек и чистка матрицы.'
        : 'Fotoaparātu diagnostika, objektīvu mehānikas, slēdžu, zibspuldžu remonts un matricas tīrīšana.',
      href: localizedCategoryPath('fotoaparatu-remonts', locale),
      tag: 'Photo',
    },
  ];
}

export const BRANCH_CONTENT = {
  domina: {
    id: 'domina',
    routeKey: 'domina-shopping',
    seoKey: 'branchDomina',
    faqScopeKey: 'domina-shopping',
    otherBranchId: 'spice',
    entrances: [
      {
        code: 'C',
        label: { lv: 'Ieeja C', ru: 'Вход C' },
        floor: { lv: '2. stāvs', ru: '2-й этаж' },
        note: {
          lv: 'Kājām vai ar sabiedrisko transportu. Ienāc pa C ieeju un brauc ar eskalatoru uz 2. stāvu.',
          ru: 'Пешком или от остановки. Войдите через вход C и поднимитесь по эскалатору на 2-й этаж.',
        },
      },
      {
        code: 'C1',
        label: { lv: 'Ieeja C1', ru: 'Вход C1' },
        floor: { lv: '2. stāvs', ru: '2-й этаж' },
        note: {
          lv: 'Ar auto no daudzstāvu stāvvietas. Tieša ieeja 2. stāvā blakus eskalatoram pie iLab.',
          ru: 'На авто с многоуровневой парковки. Прямой вход на 2-й этаж рядом с эскалатором у iLab.',
        },
      },
    ],
    walkthroughVideos: [
      {
        id: 'domina-entrance-c',
        src: '/videos/locations/ilab-domina-shopping-ka-noklut-ieeja-c.mp4',
        thumbnailUrl: '/images/locations/ilab-domina-shopping-remonta-serviss-riga.webp',
        duration: 'PT18S',
        uploadDate: '2026-12-18',
        badge: {
          lv: 'Ieeja C · Kājām / Transports',
          ru: 'Вход C · Пешком / Транспорт',
        },
        title: {
          lv: 'Kā nokļūt līdz iLab T/C Domina Shopping no C ieejas',
          ru: 'Как дойти до iLab в T/C Domina Shopping от входа C',
        },
        alt: {
          lv: 'Video maršruts no T/C Domina Shopping C ieejas ar eskalatoru uz 2. stāvu līdz iLab servisa centram',
          ru: 'Видео-маршрут от входа C торгового центра Domina Shopping по эскалатору на 2-й этаж до сервиса iLab',
        },
        description: {
          lv: 'Ienāc pa C ieeju no galvenā laukuma, brauc ar eskalatoru uz 2. stāvu un dodies pa labi gar C1 norādi līdz iLab.',
          ru: 'Войдите через вход C с главной площади, поднимитесь по эскалатору на 2-й этаж и поверните направо мимо указателя C1 к iLab.',
        },
      },
      {
        id: 'domina-entrance-c1',
        src: '/videos/locations/ilab-domina-shopping-ka-noklut-ieeja-c1-stavvieta.mp4',
        thumbnailUrl: '/images/locations/ilab-domina-shopping-remonta-serviss-riga.webp',
        duration: 'PT15S',
        uploadDate: '2026-12-18',
        badge: {
          lv: 'Ieeja C1 · Daudzstāvu stāvvieta',
          ru: 'Вход C1 · Многоуровневая парковка',
        },
        title: {
          lv: 'Kā nokļūt līdz iLab T/C Domina Shopping no C1 ieejas (ar auto)',
          ru: 'Как пройти до iLab в T/C Domina Shopping от входа C1 (на авто)',
        },
        alt: {
          lv: 'Video maršruts ar auto uz T/C Domina Shopping daudzstāvu stāvvietu un pa C1 ieeju 2. stāvā līdz iLab servisam',
          ru: 'Видео-маршрут на авто на многоуровневую парковку Domina Shopping и через вход C1 на 2-м этаже до сервиса iLab',
        },
        description: {
          lv: 'Ieved auto T/C Domina Shopping daudzstāvu stāvvietā, ieej pa C1 ieeju tieši 2. stāvā un pa taisno gar eskalatoru nonāksi pie iLab.',
          ru: 'Заезжайте на многоуровневую парковку T/C Domina Shopping, войдите через вход C1 прямо на 2-й этаж и пройдите прямо мимо эскалатора к iLab.',
        },
      },
    ],
    locales: {
      lv: {
        homeCrumb: 'Sākums',
        contactsCrumb: 'Kontakti',
        pageCrumb: 'T/C Domina Shopping',
        title: 'iLab T/C Domina Shopping',
        headingParts: ['iLab ', { accent: 'T/C Domina Shopping' }],
        lead: 'Telefonu, datoru, iPad, Dyson un fototehnikas remonts Ieriķu ielā 3 (2. stāvā). Ērti sasniedzams no Purvciema, Teikas, Čiekurkalna, Juglas un centra.',
        secondaryCta: 'Adrese un darba laiks',
        entranceSummary: 'Ieeja C vai C1 · 2. stāvs',
        heroFacts: [
          { label: 'Adrese', value: 'Ieriķu iela 3, 2. stāvs, Rīga, LV-1084' },
          { label: 'Darba laiks', value: 'Katru dienu 10:00–21:00' },
          { label: 'Pieraksts', value: 'Pieņemam arī bez pieraksta · bezmaksas stāvvieta' },
        ],
        panelTitle: 'Filiāle, darba laiks un saziņa',
        panelLead: 'Nodod ierīci diagnostikai T/C Domina Shopping. Populārākos remontus paveicam 30–60 minūtēs, kamēr iepērcies.',
        mapTitle: 'Atrašanās vieta Rīgas kartē',
        mapHint: 'Izvēlies filiāli kartē, lai pārietu starp T/C Domina Shopping un T/C Spice Life lapām.',
        accessTitle: 'Nokļūšana un stāvvieta',
        accessFacts: [
          {
            label: 'Adrese',
            value: 'Ieriķu iela 3, T/C Domina Shopping, 2. stāvs (ieeja C vai C1), Rīga, LV-1084',
          },
          {
            label: 'Autostāvvieta',
            value: 'Bezmaksas virszemes un daudzstāvu stāvvieta. No daudzstāvu stāvvietas tieša piekļuve pa C1 ieeju 2. stāvā.',
          },
          {
            label: 'Sabiedriskais transports',
            value: 'Ērta piekļuve no Ieriķu ielas, Brīvības ielas un Gustava Zemgala gatves pieturām',
          },
          {
            label: 'Tuvākie rajoni',
            value: 'Purvciems, Teika, Čiekurkalns, Jugla, Mežciems, Grīziņkalns, Centrs',
          },
        ],
        wayfindingTitle: 'Kā mūs atrast tirdzniecības centrā',
        wayfindingLead: 'Atrodamies T/C Domina Shopping 2. stāvā. Izvēlies ērtāko ieeju un noskaties īsos video maršrutus.',
        servicesTitle: 'Pakalpojumi Domina Shopping filiālē',
        servicesLead: 'Uz vietas pieņemam visus iLab remontus: no ātras iPhone ekrāna vai baterijas maiņas līdz MacBook, Dyson un fototehnikai.',
        pricesLinkLabel: 'Skatīt visu remonta cenrādi',
        reviewsTitle: 'Domina atsauksmes',
        reviewsSubtitle: 'Verificēti Google vērtējumi no klientiem, kuri apmeklējuši T/C Domina Shopping filiāli.',
        whyTitle: 'Ērts remonts Rīgas labajā krastā',
        benefits: [
          {
            title: 'Strādājam katru dienu 10:00–21:00',
            description: 'Arī vakaros pēc darba un brīvdienās, lai ierīci varētu nodot vai izņemt sev ērtā laikā bez steigas.',
          },
          {
            title: 'Ātrs remonts, kamēr iepērcies',
            description: 'Populārākās detaļas ir pieejamas uz vietas, tāpēc biežākos darbus paveicam 30–60 minūtēs.',
          },
          {
            title: 'Bezmaksas stāvvieta pie paša T/C',
            description: 'Ērti piebraukt ar auto no Purvciema, Teikas, Juglas vai centra, tostarp ar klēpjdatoru vai Dyson putekļsūcēju.',
          },
          {
            title: 'Skaidra cena pirms remonta',
            description: 'Pirms darba uzsākšanas pārbaudām ierīci un saskaņojam precīzas izmaksas un izpildes laiku.',
          },
          {
            title: 'Garantija līdz 1 gadam',
            description: 'Visiem veiktajiem darbiem un uzstādītajām detaļām nodrošinām rakstisku garantiju līdz 1 gadam.',
          },
        ],
        otherBranchTitle: 'Meklē servisu Pārdaugavā?',
        otherBranchCopy: 'Ja esi tuvāk Pārdaugavai, Imantai, Zolitūdei, Mārupei vai Jūrmalai, apmeklē mūsu filiāli T/C Spice Life (Jaunmoku iela 13, ieeja B).',
        otherBranchCta: 'Skatīt T/C Spice Life',
        allContactsCta: 'Visi kontakti un rekvizīti',
      },
      ru: {
        homeCrumb: 'Главная',
        contactsCrumb: 'Контакты',
        pageCrumb: 'T/C Domina Shopping',
        title: 'iLab в T/C Domina Shopping',
        headingParts: ['iLab в ', { accent: 'T/C Domina Shopping' }],
        lead: 'Ремонт телефонов, ноутбуков, iPad, техники Dyson и фотоаппаратов на Ieriķu iela 3 (2-й этаж). Удобно из Пурвциемса, Тейки, Чиекуркалнса, Юглы и центра.',
        secondaryCta: 'Адрес и время работы',
        entranceSummary: 'Вход C или C1 · 2-й этаж',
        heroFacts: [
          { label: 'Адрес', value: 'Ieriķu iela 3, 2-й этаж, Рига, LV-1084' },
          { label: 'Время работы', value: 'Каждый день 10:00–21:00' },
          { label: 'Визит', value: 'Принимаем без записи · бесплатная парковка' },
        ],
        panelTitle: 'Филиал, время работы и связь',
        panelLead: 'Сдайте устройство на диагностику в T/C Domina Shopping. Частые работы выполним за 30–60 минут, пока вы делаете покупки.',
        mapTitle: 'Расположение на карте Риги',
        mapHint: 'Выберите филиал на карте, чтобы переключаться между страницами T/C Domina Shopping и T/C Spice Life.',
        accessTitle: 'Как добраться и парковка',
        accessFacts: [
          {
            label: 'Адрес',
            value: 'Ieriķu iela 3, T/C Domina Shopping, 2-й этаж (вход C или C1), Рига, LV-1084',
          },
          {
            label: 'Парковка',
            value: 'Бесплатная наземная и многоуровневая парковка. Прямой вход C1 на 2-й этаж прямо с парковки.',
          },
          {
            label: 'Общественный транспорт',
            value: 'Удобный доступ от остановок на Ieriķu iela, Brīvības iela и Gustava Zemgala gatve',
          },
          {
            label: 'Рядом с районами',
            value: 'Пурвциемс, Тейка, Чиекуркалнс, Югла, Межциемс, Гризинькалнс, Центр',
          },
        ],
        wayfindingTitle: 'Как найти нас в торговом центре',
        wayfindingLead: 'Мы находимся на 2-м этаже T/C Domina Shopping. Выберите удобный вход и посмотрите короткие видео-маршруты.',
        servicesTitle: 'Услуги в филиале Domina Shopping',
        servicesLead: 'На месте принимаем все виды ремонта iLab: от быстрой замены экрана и батареи iPhone до MacBook, Dyson и фототехники.',
        pricesLinkLabel: 'Смотреть весь прайс-лист',
        reviewsTitle: 'Отзывы Domina',
        reviewsSubtitle: 'Подтверждённые оценки Google от клиентов филиала T/C Domina Shopping.',
        whyTitle: 'Удобный сервис на правом берегу Риги',
        benefits: [
          {
            title: 'Работаем каждый день 10:00–21:00',
            description: 'Включая вечера после работы и выходные, чтобы устройство можно было сдать или забрать в удобное время.',
          },
          {
            title: 'Быстрый ремонт во время покупок',
            description: 'Популярные детали в наличии на месте, поэтому частые работы занимают 30–60 минут.',
          },
          {
            title: 'Бесплатная парковка у торгового центра',
            description: 'Удобно подъехать на машине из Пурвциемса, Тейки, Юглы или центра, в том числе с ноутбуком или пылесосом Dyson.',
          },
          {
            title: 'Понятная цена до начала ремонта',
            description: 'Перед началом работ проводим диагностику и согласуем точную стоимость и сроки.',
          },
          {
            title: 'Гарантия до 1 года',
            description: 'На все выполненные работы и установленные детали предоставляем письменную гарантию до 1 года.',
          },
        ],
        otherBranchTitle: 'Ищете сервис в Пардаугаве?',
        otherBranchCopy: 'Если вам ближе Пардаугава, Иманта, Золитуде, Марупе или Юрмала, посетите наш филиал в T/C Spice Life (Jaunmoku iela 13, вход B).',
        otherBranchCta: 'Перейти к T/C Spice Life',
        allContactsCta: 'Все контакты и реквизиты',
      },
    },
  },
  spice: {
    id: 'spice',
    routeKey: 'spice-life',
    seoKey: 'branchSpice',
    faqScopeKey: 'spice-life',
    otherBranchId: 'domina',
    entrances: [
      {
        code: 'B',
        label: { lv: 'Ieeja B', ru: 'Вход B' },
        floor: { lv: 'T/C Spice Life', ru: 'T/C Spice Life' },
        note: {
          lv: 'Tieša ieeja T/C Spice Life ēkā (Jaunmoku iela 13) ar plašu bezmaksas virszemes stāvvietu pie pašām durvīm.',
          ru: 'Прямой вход в здание T/C Spice Life (Jaunmoku iela 13) с просторной бесплатной парковкой прямо у входа.',
        },
      },
    ],
    walkthroughVideos: [],
    locales: {
      lv: {
        homeCrumb: 'Sākums',
        contactsCrumb: 'Kontakti',
        pageCrumb: 'T/C Spice Life',
        title: 'iLab T/C Spice Life',
        headingParts: ['iLab ', { accent: 'T/C Spice Life' }],
        lead: 'Telefonu, datoru, iPad, Dyson un fototehnikas remonts Jaunmoku ielā 13 (bij. Spice Home), pie B ieejas. Ērti no Pārdaugavas, Imantas, Zolitūdes, Mārupes un Jūrmalas.',
        secondaryCta: 'Adrese un darba laiks',
        entranceSummary: 'Ieeja B · T/C Spice Life',
        heroFacts: [
          { label: 'Adrese', value: 'Jaunmoku iela 13, ieeja B, Rīga, LV-1046' },
          { label: 'Darba laiks', value: 'P–S 10:00–21:00 · Sv 10:00–20:00' },
          { label: 'Pieraksts', value: 'Pieņemam arī bez pieraksta · bezmaksas stāvvieta' },
        ],
        panelTitle: 'Filiāle, darba laiks un saziņa',
        panelLead: 'Nodod ierīci diagnostikai T/C Spice Life pie B ieejas. Populārākos remontus paveicam 30–60 minūtēs, kamēr iepērcies.',
        mapTitle: 'Atrašanās vieta Rīgas kartē',
        mapHint: 'Izvēlies filiāli kartē, lai pārietu starp T/C Spice Life un T/C Domina Shopping lapām.',
        accessTitle: 'Nokļūšana un stāvvieta',
        accessFacts: [
          {
            label: 'Adrese',
            value: 'Jaunmoku iela 13, T/C Spice Life (bij. Spice Home), ieeja B, Rīga, LV-1046',
          },
          {
            label: 'Autostāvvieta',
            value: 'Plaša bezmaksas virszemes stāvvieta pie T/C Spice Life B ieejas un T/C Spice',
          },
          {
            label: 'Sabiedriskais transports',
            value: 'Ērta piekļuve no Kārļa Ulmaņa gatves, Lielirbes ielas un Jaunmoku ielas pieturām',
          },
          {
            label: 'Tuvākie rajoni',
            value: 'Pārdaugava, Imanta, Zolitūde, Āgenskalns, Mārupe, Torņakalns, Jūrmala',
          },
        ],
        wayfindingTitle: 'Kā mūs atrast T/C Spice Life',
        wayfindingLead: 'Atrodamies T/C Spice Life ēkā pie B ieejas. Novieto auto bezmaksas virszemes stāvvietā tieši pie ieejas.',
        servicesTitle: 'Pakalpojumi Spice Life filiālē',
        servicesLead: 'Uz vietas pieņemam visus iLab remontus: no ātras iPhone ekrāna vai baterijas maiņas līdz MacBook, Dyson un fototehnikai.',
        pricesLinkLabel: 'Skatīt visu remonta cenrādi',
        reviewsTitle: 'Spice Life atsauksmes',
        reviewsSubtitle: 'Verificēti Google vērtējumi no klientiem, kuri apmeklējuši T/C Spice Life filiāli.',
        whyTitle: 'Ērts remonts Pārdaugavā un pie Jūrmalas',
        benefits: [
          {
            title: 'Strādājam bez brīvdienām',
            description: 'Pirmdien–sestdien 10:00–21:00 un svētdien 10:00–20:00, lai ierīci varētu nodot vai izņemt sev ērtā laikā.',
          },
          {
            title: 'Ātrs remonts, kamēr iepērcies',
            description: 'Populārākās detaļas ir pieejamas uz vietas, tāpēc biežākos darbus paveicam 30–60 minūtēs.',
          },
          {
            title: 'Bezmaksas stāvvieta pie B ieejas',
            description: 'Ērta piebraukšana no Pārdaugavas, Imantas, Zolitūdes, Mārupes vai Jūrmalas, tostarp ar datoru vai Dyson putekļsūcēju.',
          },
          {
            title: 'Skaidra cena pirms remonta',
            description: 'Pirms darba uzsākšanas pārbaudām ierīci un saskaņojam precīzas izmaksas un izpildes laiku.',
          },
          {
            title: 'Garantija līdz 1 gadam',
            description: 'Visiem veiktajiem darbiem un uzstādītajām detaļām nodrošinām rakstisku garantiju līdz 1 gadam.',
          },
        ],
        otherBranchTitle: 'Meklē servisu Rīgas labajā krastā?',
        otherBranchCopy: 'Ja esi tuvāk Purvciemam, Teikai, Čiekurkalnam, Juglai vai centram, apmeklē mūsu filiāli T/C Domina Shopping (Ieriķu iela 3, 2. stāvs, ieeja C / C1).',
        otherBranchCta: 'Skatīt T/C Domina Shopping',
        allContactsCta: 'Visi kontakti un rekvizīti',
      },
      ru: {
        homeCrumb: 'Главная',
        contactsCrumb: 'Контакты',
        pageCrumb: 'T/C Spice Life',
        title: 'iLab в T/C Spice Life',
        headingParts: ['iLab в ', { accent: 'T/C Spice Life' }],
        lead: 'Ремонт телефонов, ноутбуков, iPad, техники Dyson и фотоаппаратов на Jaunmoku iela 13 (ранее Spice Home), у входа B. Удобно из Пардаугавы, Иманты, Золитуде, Марупе и Юрмалы.',
        secondaryCta: 'Адрес и время работы',
        entranceSummary: 'Вход B · T/C Spice Life',
        heroFacts: [
          { label: 'Адрес', value: 'Jaunmoku iela 13, вход B, Рига, LV-1046' },
          { label: 'Время работы', value: 'Пн–Сб 10:00–21:00 · Вс 10:00–20:00' },
          { label: 'Визит', value: 'Принимаем без записи · бесплатная парковка' },
        ],
        panelTitle: 'Филиал, время работы и связь',
        panelLead: 'Сдайте устройство на диагностику в T/C Spice Life у входа B. Частые работы выполним за 30–60 минут, пока вы делаете покупки.',
        mapTitle: 'Расположение на карте Риги',
        mapHint: 'Выберите филиал на карте, чтобы переключаться между страницами T/C Spice Life и T/C Domina Shopping.',
        accessTitle: 'Как добраться и парковка',
        accessFacts: [
          {
            label: 'Адрес',
            value: 'Jaunmoku iela 13, T/C Spice Life (ранее Spice Home), вход B, Рига, LV-1046',
          },
          {
            label: 'Парковка',
            value: 'Просторная бесплатная наземная парковка у входа B в T/C Spice Life и T/C Spice',
          },
          {
            label: 'Общественный транспорт',
            value: 'Удобный доступ от остановок на Kārļa Ulmaņa gatve, Lielirbes iela и Jaunmoku iela',
          },
          {
            label: 'Рядом с районами',
            value: 'Пардаугава, Иманта, Золитуде, Агенскалнс, Марупе, Торнякалнс, Юрмала',
          },
        ],
        wayfindingTitle: 'Как найти нас в T/C Spice Life',
        wayfindingLead: 'Мы находимся в здании T/C Spice Life у входа B. Бесплатная наземная парковка расположена прямо напротив входа.',
        servicesTitle: 'Услуги в филиале Spice Life',
        servicesLead: 'На месте принимаем все виды ремонта iLab: от быстрой замены экрана и батареи iPhone до MacBook, Dyson и фототехники.',
        pricesLinkLabel: 'Смотреть весь прайс-лист',
        reviewsTitle: 'Отзывы Spice Life',
        reviewsSubtitle: 'Подтверждённые оценки Google от клиентов филиала T/C Spice Life.',
        whyTitle: 'Удобный сервис в Пардаугаве',
        benefits: [
          {
            title: 'Работаем без выходных',
            description: 'Понедельник–суббота 10:00–21:00 и воскресенье 10:00–20:00, чтобы сдать или забрать устройство в удобное время.',
          },
          {
            title: 'Быстрый ремонт во время покупок',
            description: 'Популярные детали в наличии на месте, поэтому частые работы занимают 30–60 минут.',
          },
          {
            title: 'Бесплатная парковка у входа B',
            description: 'Удобно подъехать на машине из Пардаугавы, Иманты, Золитуде, Марупе или Юрмалы, в том числе с ноутбуком или пылесосом Dyson.',
          },
          {
            title: 'Понятная цена до начала ремонта',
            description: 'Перед началом работ проводим диагностику и согласуем точную стоимость и сроки.',
          },
          {
            title: 'Гарантия до 1 года',
            description: 'На все выполненные работы и установленные детали предоставляем письменную гарантию до 1 года.',
          },
        ],
        otherBranchTitle: 'Ищете сервис на правом берегу Риги?',
        otherBranchCopy: 'Если вам ближе Пурвциемс, Тейка, Чиекуркалнс, Югла или центр, посетите наш филиал в T/C Domina Shopping (Ieriķu iela 3, 2-й этаж, вход C / C1).',
        otherBranchCta: 'Перейти к T/C Domina Shopping',
        allContactsCta: 'Все контакты и реквизиты',
      },
    },
  },
};

export function getBranchContent(branchId, locale = 'lv') {
  const safeLocale = locale === 'ru' ? 'ru' : 'lv';
  const branch = BRANCH_CONTENT[branchId];
  if (!branch) {
    throw new Error(`[branchPage.content] Unknown branch id: ${branchId}`);
  }

  const copy = branch.locales[safeLocale] || branch.locales.lv;
  const pagePath = localizedInfoPath(branch.routeKey, safeLocale);
  const contactsPath = localizedInfoPath('kontakti', safeLocale);
  const pricesPath = localizedInfoPath('cenas', safeLocale);
  const homePath = localizedHomePath(safeLocale);

  return {
    ...branch,
    locale: safeLocale,
    copy,
    pagePath,
    contactsPath,
    pricesPath,
    homePath,
    services: buildBranchServices(safeLocale),
    fallbackFaq: BRANCH_FAQ_FALLBACKS[branchId]?.[safeLocale] || { title: '', items: [] },
  };
}
