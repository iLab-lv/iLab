import HubLocations from '@/_components/sections/catalog-hub/HubLocations';
import ParcelDelivery from '@/_components/sections/parcel-delivery/ParcelDelivery';
import QuickTrustFacts from '@/_components/sections/quick-facts/QuickTrustFacts';
import { getQuickTrustFacts } from '@/_components/sections/quick-facts/quickTrustFacts.content';
import CatalogHero from '@/_components/sections/catalog-hub/CatalogHero';
import BrandPreview from '@/_components/sections/catalog-hub/HubBrandPreview';

import Services from '@/_components/sections/popular-repairs/RepairServices';
import Process from '@/app/_components/sections/process/Process';
import Faq from '@/_components/sections/faq/ServiceFaq';
import ConvertBand from '@sections/convert-band/ConvertBand';
import Reviews from '@/_components/sections/catalog-hub/HubReviews';

import {
  LuTabletSmartphone,
  LuBatteryCharging,
  LuPlugZap,
  LuCamera,
  LuVolume2,
  LuDroplets,
} from 'react-icons/lu';

import s from '@/_components/sections/catalog-hub/CatalogHub.module.scss';
import skin from '@/_components/sections/catalog-hub/CatalogHubSkin.module.scss';

export const CATEGORY_KEY = 'plansetdatoru-remonts';

export function pickLocalized(value, locale = 'lv', fallback = '') {
  if (value == null) return fallback;

  if (typeof value === 'string') return value || fallback;

  if (typeof value === 'object') {
    return (
      value?.[locale] ??
      value?.lv ??
      Object.values(value).find(Boolean) ??
      fallback
    );
  }

  return fallback;
}

function sortDevices(list = []) {
  return [...list].sort((a, b) => {
    const ay = typeof a.year === 'number' ? a.year : -Infinity;
    const by = typeof b.year === 'number' ? b.year : -Infinity;

    if (ay !== by) return by - ay;

    const ao = typeof a.order === 'number' ? a.order : 99999;
    const bo = typeof b.order === 'number' ? b.order : 99999;

    if (ao !== bo) return ao - bo;

    return String(a.name || '').localeCompare(String(b.name || ''), 'lv');
  });
}

function getTabletBrandHref({ brandKey, basePath }) {
  return `${basePath}/${brandKey}`;
}

export function buildTabletBrandBlocks({
  category,
  devices,
  locale = 'lv',
  basePath,
}) {
  const categoryBrands = Array.isArray(category?.brands) ? category.brands : [];

  const tabletDevices = devices.filter((device) => {
    if (!device) return false;
    if (device.type !== 'device') return false;
    if (device.categoryKey !== CATEGORY_KEY) return false;
    if (!device.brandKey || !device.slug || !device.name) return false;
    if (device.isHidden === true) return false;
    return true;
  });

  const devicesByBrand = new Map();

  for (const device of tabletDevices) {
    const brandKey = String(device.brandKey).trim().toLowerCase();

    if (!brandKey) continue;

    if (!devicesByBrand.has(brandKey)) {
      devicesByBrand.set(brandKey, []);
    }

    devicesByBrand.get(brandKey).push(device);
  }

  return categoryBrands
    .map((brand) => {
      const brandKey = String(brand?.key || '').trim().toLowerCase();

      if (!brandKey) return null;

      const brandDevices = sortDevices(devicesByBrand.get(brandKey) || []);

      if (!brandDevices.length) return null;

      const href = getTabletBrandHref({
        brandKey,
        basePath,
      });

      return {
        slug: brandKey,
        name: pickLocalized(brand?.labels, locale, brandKey),
        href,
        items: brandDevices.slice(0, 4),
        total: brandDevices.length,
        order: Number.isFinite(Number(brand?.order))
          ? Number(brand.order)
          : 9999,
      };
    })
    .filter(Boolean)
    .sort((a, b) => a.order - b.order);
}

const FAQ_ITEMS_LV = [
  {
    q: 'Cik ilgi ilgst ekrāna maiņa planšetdatoram?',
    a: 'Bieži tajā pašā dienā - atkarīgs no konkrētā modeļa, detaļu pieejamības un servisa noslodzes.',
  },
  {
    q: 'Vai mani dati saglabāsies?',
    a: 'Mēs darām visu iespējamo, lai dati saglabātos neskarti. Tomēr pirms remonta vienmēr iesakām izveidot dublējumu.',
  },
  {
    q: 'Vai detaļām ir garantija?',
    a: 'Jā - gan uz rezerves detaļām, gan uz paveikto darbu ir garantija līdz 1 gadam, ja nav jaunu mehānisku vai šķidruma bojājumu.',
  },
  {
    q: 'Vai pieejamas oriģinālas detaļas?',
    a: 'Atkarībā no modeļa piedāvājam oriģinālas vai augstas kvalitātes OEM detaļas. Izvēli un cenu vienmēr saskaņojam ar klientu pirms remonta.',
  },
  {
    q: 'Vai varu saņemt aptuveno cenu pirms remonta?',
    a: 'Jā - pēc ātras diagnostikas sniedzam izmaksu diapazonu un termiņu. Dažiem bojājumiem precīza cena atkarīga no bojājuma apjoma.',
  },
];

const FAQ_ITEMS_RU = [
  {
    q: 'Сколько занимает замена экрана планшета?',
    a: 'Часто в тот же день - зависит от конкретной модели, наличия деталей и загрузки сервиса.',
  },
  {
    q: 'Сохранятся ли мои данные?',
    a: 'Мы делаем всё возможное, чтобы сохранить данные. Перед ремонтом всегда рекомендуем сделать резервную копию.',
  },
  {
    q: 'Есть ли гарантия на детали?',
    a: 'Да - на детали и выполненные работы действует гарантия до 1 года, если нет новых механических повреждений или повреждений от жидкости.',
  },
  {
    q: 'Доступны ли оригинальные детали?',
    a: 'В зависимости от модели предлагаем оригинальные или качественные OEM детали. Выбор и цену всегда согласовываем с клиентом до начала ремонта.',
  },
  {
    q: 'Можно ли узнать примерную цену до ремонта?',
    a: 'Да - после быстрой диагностики называем диапазон стоимости и срок. Для некоторых неисправностей точная цена зависит от объёма повреждения.',
  },
];

export function getTabletFallbackFaqItems(locale = 'lv') {
  return locale === 'ru' ? FAQ_ITEMS_RU : FAQ_ITEMS_LV;
}

export function getTabletPageStrings(locale = 'lv') {
  if (locale === 'ru') {
    return {
      metaTitle: 'Ремонт планшетов в Риге - цены, быстро, гарантия | iLab',
      metaDescription:
        'Ремонт планшетов в Риге: экран, батарея, разъём зарядки, камера, повреждения после попадания влаги. Быстрая диагностика, честные цены, гарантия до 1 года.',
      heroAlt: 'ремонт планшетов в Риге',
      introTitle: 'Ремонт планшетов - что мы делаем',
      introLead:
        'Экраны, батареи, разъёмы зарядки, камеры и другие ремонтные работы для планшетов. Стоимость согласовываем до начала работ, самые частые ремонты выполняем в тот же день. Выберите свой бренд и откройте страницу конкретной модели.',
      introP1:
        'Работаем с <strong>iPad</strong>, <strong>Samsung Galaxy Tab</strong> и другими популярными планшетами. Самые частые работы: <strong>замена экрана</strong>, <strong>замена батареи</strong>, <strong>ремонт разъёма зарядки</strong>, <strong>ремонт камеры</strong>, <strong>динамики/микрофон</strong>, а также <strong>повреждения после попадания влаги</strong>. Узнайте, как проходит ремонт, в разделе <a href="#process-h2">«Как проходит ремонт»</a>.',
      introP2:
        'Смотрите также: <a href="/ru/remont-iphone">ремонт iPhone</a> и <a href="/ru/remont-telefonov">ремонт телефонов</a> - если нужен ремонт другого устройства.',
      breadcrumbName: 'Ремонт планшетов',
      serviceName: 'Ремонт планшетов в Риге',
      serviceDescription:
        'Ремонт планшетов в Риге: замена экрана, батареи, разъёма зарядки, камеры, ремонт звука и после попадания влаги. Быстрая диагностика, честные цены и гарантия до 1 года.',
      serviceType: 'Ремонт планшетов',
      servicesTitle: 'Популярный ремонт планшетов',
      servicesItems: [
        {
          title: 'Замена экрана',
          text: 'трещины, пятна, проблемы с сенсором.',
          icon: LuTabletSmartphone,
        },
        {
          title: 'Замена батареи',
          text: 'быстро падает заряд, короткое время работы.',
          icon: LuBatteryCharging,
        },
        {
          title: 'Разъём зарядки',
          text: 'кабель не держится, зарядка медленная или нестабильная.',
          icon: LuPlugZap,
        },
        {
          title: 'Камера',
          text: 'мутное изображение, ошибки фокусировки.',
          icon: LuCamera,
        },
        {
          title: 'Динамики/микрофон',
          text: 'тихий звук, хрипы, вас не слышно во время разговора.',
          icon: LuVolume2,
        },
        {
          title: 'Повреждения после влаги',
          text: 'диагностика и восстановление, если это возможно.',
          icon: LuDroplets,
        },
      ],
      faqTitle: 'Часто задаваемые вопросы',
      processTitle: 'Как проходит ремонт',
      processDescription:
        'Как по шагам проходит диагностика, ремонт и тестирование планшета в сервисе iLab в Риге.',
      processSteps: [
        {
          title: 'Диагностика',
          text: 'Быстро проверяем планшет и подтверждаем проблему.',
        },
        {
          title: 'Цена и срок',
          text: 'Согласовываем стоимость и срок выполнения до начала ремонта.',
        },
        {
          title: 'Ремонт',
          text: 'Сертифицированные мастера выполняют ремонт с использованием качественных деталей.',
        },
        {
          title: 'Проверка',
          text: 'После ремонта тестируем все важные функции и безопасность.',
        },
        {
          title: 'Гарантия',
          text: 'Гарантия до 1 года и рекомендации по дальнейшему использованию.',
        },
      ],
      scrollCta: { label: 'Смотреть бренды', targetId: 'brand-list' },
      fallbackTitle: 'Ремонт планшетов в Риге',
      homeCrumb: 'Главная',
      imageAlt: 'Ремонт планшетов в Риге',
    };
  }

  return {
    metaTitle: 'Planšetdatoru remonts Rīgā - cenas, ātri, garantija | iLab',
    metaDescription:
      'Planšetdatoru remonts Rīgā: ekrāns, baterija, uzlādes ligzda, kamera, ūdens bojājumi. Ātra diagnostika, godīgas cenas, garantija līdz 1 gadam.',
    heroAlt: 'Planšetdatoru remonts Rīgā',
    introTitle: 'Planšetdatoru remonts - ko mēs darām',
    introLead:
      'Ekrāni, baterijas, uzlādes ligzdas, kameras un citi remonta darbi planšetdatoriem. Cenas saskaņojam pirms darba uzsākšanas, biežākos darbus paveicam tajā pašā dienā. Izvēlies savu zīmolu un atver konkrēta modeļa lapu.',
    introP1:
      'Strādājam ar <strong>iPad</strong>, <strong>Samsung Galaxy Tab</strong> un citiem populāriem planšetdatoriem. Biežākie darbi: <strong>ekrāna maiņa</strong>, <strong>baterijas nomaiņa</strong>, <strong>uzlādes ligzdas remonts</strong>, <strong>kameras remonts</strong>, <strong>skaļruņi/mikrofons</strong>, kā arī <strong>ūdens bojājumi</strong>. Uzzini, kā notiek remonts sadaļā <a href="#process-h2">“Kā notiek remonts”</a>.',
    introP2:
      'Skaties arī: <a href="/iphone-remonts">iPhone remonts</a> un <a href="/telefonu-remonts">telefonu remonts</a> - ja meklē remontu citai ierīcei.',
    breadcrumbName: 'Planšetdatoru remonts',
    serviceName: 'Planšetdatoru remonts Rīgā',
    serviceDescription:
      'Planšetdatoru remonts Rīgā: ekrāna maiņa, baterija, uzlādes ligzda, kamera, skaņa un ūdens bojājumi. Ātra diagnostika, godīgas cenas un garantija līdz 1 gadam.',
    serviceType: 'Planšetdatoru remonts',
    servicesTitle: 'Populārākie planšetdatoru remonti',
    servicesItems: [
      {
        title: 'Ekrāna maiņa',
        text: 'plaisas, plankumi, skāriena problēmas.',
        icon: LuTabletSmartphone,
      },
      {
        title: 'Akumulatora maiņa',
        text: 'strauji krīt uzlāde, īss darbības laiks.',
        icon: LuBatteryCharging,
      },
      {
        title: 'Uzlādes ligzda',
        text: 'nenoturas kabelis, lēna vai nestabila uzlāde.',
        icon: LuPlugZap,
      },
      {
        title: 'Kamera',
        text: 'miglains attēls, fokusēšanās kļūdas.',
        icon: LuCamera,
      },
      {
        title: 'Skaļruņi/mikrofons',
        text: 'klusa skaņa, krakšķi, sarunās nedzird.',
        icon: LuVolume2,
      },
      {
        title: 'Ūdens bojājumi',
        text: 'diagnostika un atjaunošana, ja tas iespējams.',
        icon: LuDroplets,
      },
    ],
    faqTitle: 'Biežāk uzdotie jautājumi',
    processTitle: 'Kā notiek remonts',
    processDescription:
      'Kā soli pa solim notiek planšetdatoru diagnostika, remonts un testēšana iLab servisā Rīgā.',
    processSteps: [
      {
        title: 'Diagnostika',
        text: 'Ātri pārbaudām planšetdatoru un apstiprinām problēmu.',
      },
      {
        title: 'Cena un termiņš',
        text: 'Saskaņojam izmaksas un izpildes laiku pirms jebkura remonta.',
      },
      {
        title: 'Remonts',
        text: 'Sertificēti meistari veic remontu, izmantojot kvalitatīvas detaļas.',
      },
      {
        title: 'Pārbaude',
        text: 'Pēc remonta testējam visu funkcionalitāti un drošību.',
      },
      {
        title: 'Garantija',
        text: 'garantija līdz 1 gadam un ieteikumi turpmākai lietošanai.',
      },
    ],
    scrollCta: { label: 'Skatīt zīmolus', targetId: 'brand-list' },
    fallbackTitle: 'Planšetdatoru remonts Rīgā',
    homeCrumb: 'Sākums',
    imageAlt: 'Planšetdatoru remonts Rīgā',
  };
}

export default function TabletRepairPage({
  locale = 'lv',

  page,
  headerTitle,
  headerLead,
  breadcrumbs = [],

  labels,
  brandBlocks = [],

  heroImage = '/images/categories/plansetdatoru_remonts.webp',
  heroHtml,

  faqTitle,
  faqItems = [],
  hasVisibleFaq = false,
}) {
  if (!page) {
    return null;
  }

  const strings = labels || getTabletPageStrings(locale);

  return (
    <>
      <CatalogHero
        hasReviews={page.sections?.hasReviews}
        variant="hub"
        locale={locale}
        title={headerTitle}
        lead={headerLead}
        crumbs={breadcrumbs}
        image={heroImage}
        imageWidth={995}
        imageHeight={1324}
        imageAlt={strings.heroAlt}
        bodyHtml={heroHtml}
        targetId={strings.scrollCta.targetId}
        targetLabel={strings.scrollCta.label}
      >
        <QuickTrustFacts id="why" {...getQuickTrustFacts("tablet", locale)} />
      </CatalogHero>

      <main className={s.hub}>
      {page.sections?.hasReviews && <Reviews locale={locale} />}

      <section className={s.section} aria-labelledby="tablets-intro-h2">
        <div className={s.container}>
          <h2 id="tablets-intro-h2" className={s.h2}>
            {strings.introTitle}
          </h2>

          <p className={s.intro}>{strings.introLead}</p>

          <p
            className={s.paragraph}
            dangerouslySetInnerHTML={{ __html: strings.introP1 }}
          />

          <p
            className={s.paragraph}
            dangerouslySetInnerHTML={{ __html: strings.introP2 }}
          />
        </div>
      </section>

      <div id="brand-list" className={s.anchorTarget} />

      {brandBlocks.map((brand) => (
        <BrandPreview
          key={brand.slug}
          brandSlug={brand.slug}
          brandName={brand.name}
          items={brand.items}
          total={brand.total}
          href={brand.href}
          locale={locale}
        />
      ))}

      <Services
            id="tablet-services"
              locale={locale}
              variant="compact"
            title={strings.servicesTitle}
            items={strings.servicesItems}
            headingLevel={2}
          />

      <div id="process-h2" className={s.anchorTarget} />

      {page.sections?.hasProcess && (
        <Process
              id="process"
              title={strings.processTitle}
              steps={strings.processSteps}
              headingLevel={2}
              variant="cards"
              locale={locale}
            />
      )}

      <HubLocations id="tablet-locations" locale={locale} />

      <ParcelDelivery id="tablet-delivery" locale={locale} />

      {hasVisibleFaq && (
        <div data-service-section="faq" className={skin.block}>
            <Faq
              id="tablets-faq"
              title={faqTitle}
              items={faqItems}
              headingLevel={2}
              variant="accordion"
              locale={locale}
            />
        </div>
      )}

      {page.sections?.hasConvertBand && (
        <div className={`${skin.block} ${skin.closing} ${skin.genericClosing}`}><section>
          <ConvertBand locale={locale} />
        </section></div>
      )}
      </main>
    </>
  );
}
