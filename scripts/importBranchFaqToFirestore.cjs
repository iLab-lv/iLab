/* scripts/importBranchFaqToFirestore.cjs
 *
 * Imports dedicated branch-page FAQ documents into Firestore `faqGroups`.
 *
 * Writes:
 *  - faqGroups/page_domina-shopping_lv
 *  - faqGroups/page_domina-shopping_ru
 *  - faqGroups/page_spice-life_lv
 *  - faqGroups/page_spice-life_ru
 *
 * Usage:
 *   node scripts/importBranchFaqToFirestore.cjs
 *
 * Optional env:
 *   BRANCH=all               (default: 'all' | 'domina' | 'spice')
 *   IMPORT_MODE=overwrite    (default: 'overwrite' | 'skip')
 */

require('dotenv').config({ path: '.env.local' });

const admin = require('firebase-admin');

const IMPORT_MODE = process.env.IMPORT_MODE || 'overwrite';
const BRANCH = (process.env.BRANCH || 'all').trim().toLowerCase();
const COLLECTION = 'faqGroups';

function assertEnv(name) {
  if (!process.env[name]) {
    throw new Error(`Missing env var: ${name}`);
  }
}

function initFirebaseAdmin() {
  if (admin.apps.length) return;

  assertEnv('FIREBASE_PROJECT_ID');
  assertEnv('FIREBASE_CLIENT_EMAIL');
  assertEnv('FIREBASE_PRIVATE_KEY');

  admin.initializeApp({
    credential: admin.credential.cert({
      projectId: process.env.FIREBASE_PROJECT_ID,
      clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
      privateKey: process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n'),
    }),
  });
}

function normalizeItems(items = []) {
  return items
    .map((item, index) => ({
      q: typeof item.q === 'string' ? item.q.trim() : '',
      aHtml: typeof item.aHtml === 'string' ? item.aHtml.trim() : '',
      order: item.order || (index + 1) * 10,
    }))
    .filter((item) => item.q && item.aHtml)
    .sort((a, b) => a.order - b.order);
}

function buildBranchFaqDocs() {
  const now = admin.firestore.FieldValue.serverTimestamp();

  const docs = [
    {
      branch: 'domina',
      docId: 'page_domina-shopping_lv',
      data: {
        scopeType: 'page',
        scopeKey: 'domina-shopping',
        locale: 'lv',
        title: 'Biežāk uzdotie jautājumi par iLab Domina Shopping',
        isPublished: true,
        order: 30,
        items: normalizeItems([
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
        ]),
        updatedAt: now,
        createdAt: now,
      },
    },
    {
      branch: 'domina',
      docId: 'page_domina-shopping_ru',
      data: {
        scopeType: 'page',
        scopeKey: 'domina-shopping',
        locale: 'ru',
        title: 'Частые вопросы об iLab в T/C Domina Shopping',
        isPublished: true,
        order: 30,
        items: normalizeItems([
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
        ]),
        updatedAt: now,
        createdAt: now,
      },
    },
    {
      branch: 'spice',
      docId: 'page_spice-life_lv',
      data: {
        scopeType: 'page',
        scopeKey: 'spice-life',
        locale: 'lv',
        title: 'Biežāk uzdotie jautājumi par iLab Spice Life',
        isPublished: true,
        order: 35,
        items: normalizeItems([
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
        ]),
        updatedAt: now,
        createdAt: now,
      },
    },
    {
      branch: 'spice',
      docId: 'page_spice-life_ru',
      data: {
        scopeType: 'page',
        scopeKey: 'spice-life',
        locale: 'ru',
        title: 'Частые вопросы об iLab в T/C Spice Life',
        isPublished: true,
        order: 35,
        items: normalizeItems([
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
        ]),
        updatedAt: now,
        createdAt: now,
      },
    },
  ];

  if (BRANCH === 'all') return docs;
  return docs.filter((doc) => doc.branch === BRANCH);
}

async function shouldSkip(docRef) {
  if (IMPORT_MODE !== 'skip') return false;
  const snap = await docRef.get();
  return snap.exists;
}

async function run() {
  console.log('=== Import Branch FAQ to Firestore ===');
  console.log('Collection:', COLLECTION);
  console.log('Branch:', BRANCH);
  console.log('Mode:', IMPORT_MODE);

  initFirebaseAdmin();

  const db = admin.firestore();
  const docs = buildBranchFaqDocs();

  let written = 0;
  let skipped = 0;
  const batch = db.batch();

  for (const doc of docs) {
    const ref = db.collection(COLLECTION).doc(doc.docId);

    if (await shouldSkip(ref)) {
      skipped += 1;
      console.log(`Skipped existing doc: ${doc.docId}`);
      continue;
    }

    batch.set(ref, doc.data, { merge: true });
    written += 1;
    console.log(`Queued doc: ${doc.docId}`);
  }

  if (written > 0) {
    await batch.commit();
  }

  console.log('=== Done ===');
  console.log('Written:', written);
  console.log('Skipped:', skipped);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
