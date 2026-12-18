import EditorialWhy from '@/_components/sections/why/EditorialWhy';
import Link from 'next/link';

import InfoHero from '@/_components/sections/service-recovery/InfoHero';
import ServiceRecovery, { ServiceBlock } from '@/_components/sections/service-recovery/ServiceRecovery';
import recovery from '@/_components/sections/service-recovery/RemainingPages.module.scss';
import FullLocations from '@/_components/sections/full-locations/FullLocations';
import ParcelDelivery from '@/_components/sections/parcel-delivery/ParcelDelivery';
import { getLocationsContent } from '@sections/locations/locations.i18n';
import Faq from '@/_components/sections/faq/ServiceFaq';
import ConvertBand from '@sections/convert-band/ConvertBand';

import {
  localizedCategoryPath,
  localizedInfoPath,
  localizedHomePath,
  localizedServicePath,
} from '@/lib/routes/localizedPath';

import s from '@/_components/sections/service-recovery/RemainingPages.module.scss';

export function getContactsPageStrings(locale = 'lv') {
  const pagePath = localizedInfoPath('kontakti', locale);

  if (locale === 'ru') {
    return {
      pagePath,
      homeCrumb: 'Главная',
      pageCrumb: 'Контакты',

      metaTitle: 'Контакты | iLab',
      metaDescription:
        'Контакты iLab: сервисные центры в Риге - Domina Shopping и Spice Life. Телефон 23370088, e-mail info@ilab.lv. Работаем каждый день 10:00–21:00.',

      headerTitle: 'Контакты',
      headerLead:
        'Свяжитесь с iLab или посетите один из наших сервисных центров в Риге - T/C Domina Shopping или T/C Spice Life. Поможем с диагностикой, ремонтом и заменой деталей для телефонов, компьютеров и Dyson.',

      contactTitle: 'Как связаться с iLab',
      contactIntro:
        'iLab - сервисный центр в Риге с двумя удобными локациями - T/C Domina Shopping и T/C Spice Life. Google Maps и Waze покажут маршрут к нам.',
      contactNote: 'Работаем без выходных.',

      servicesIntro:
        'С iLab можно связаться по вопросам диагностики устройства, стоимости ремонта, наличия деталей или записи в выбранный филиал.',

      popularServicesPrefix: 'Чаще всего мы помогаем с',
      popularWorksPrefix: 'Популярные работы -',
      and: 'и',

      serviceArea:
        'Обслуживаем клиентов из всей Риги - Тейка, Пурвциемс, центр, Пардаугава, Югла, Иманта, Золитуде, Марупе, Юрмала и другие районы.',

      deliveryArea:
        'Также принимаем устройства из других городов Латвии с возможностью доставки через курьера.',

      benefitsTitle: 'Почему выбирают iLab?',
      benefits: [
        {
          title: '2 сервисных центра в Риге',
          text:
            'Domina Shopping и Spice Life - можно выбрать филиал, который удобнее по расположению.',
        },
        {
          title: 'Быстрая диагностика',
          text:
            'По частым неисправностям можем быстро сориентировать по срокам, цене и наличию деталей.',
        },
        {
          title: 'Цена до начала ремонта',
          text:
            'Перед выполнением работ уточняем стоимость и согласовываем её с клиентом.',
        },
        {
          title: 'гарантия до 1 года',
          text:
            'Предоставляем гарантию на выполненные работы и использованные детали.',
        },
        {
          title: 'Удобная связь',
          text:
            'Можно позвонить, написать в WhatsApp или сразу открыть маршрут в Google Maps и Waze.',
        },
      ],

      factsTitle: 'Коротко об iLab',
      facts: {
        brand: 'Бренд',
        city: 'Город',
        locations: 'Филиалы',
        languages: 'Языки общения',
        warranty: 'Гарантия',
        legal: 'Юридическая информация',
        registration: 'Рег. №',
        vat: 'PVN / VAT №',
        legalAddress: 'Юридический адрес',
      },

      factsValues: {
        brand: 'iLab',
        city: 'Рига, Латвия',
        locations: 'T/C Domina Shopping и T/C Spice Life',
        languages: 'латышский, русский, английский',
        warranty: 'до 1 года на выполненные работы и использованные детали',
      },

      links: {
        iphone: 'ремонтом iPhone',
        phones: 'ремонтом телефонов',
        tablets: 'ремонтом планшетов',
        computers: 'ремонтом компьютеров',
        dyson: 'ремонтом Dyson',
        screen: 'замена экрана',
        battery: 'замена батареи',
        charging: 'ремонт разъёма зарядки',
      },

      faqTitleFallback: 'Частые вопросы о связи и филиалах',
      eyebrow: 'iLab',
    };
  }

  return {
    pagePath,
    homeCrumb: 'Sākums',
    pageCrumb: 'Kontakti',

    metaTitle: 'Kontakti | iLab',
    metaDescription:
      'iLab kontakti: servisa centri Rīgā - Domina Shopping un Spice Life. Tālrunis 23370088, e-pasts info@ilab.lv. Darba laiks katru dienu 10:00–21:00.',

    headerTitle: 'Kontakti',
    headerLead:
      'Sazinies ar iLab vai apmeklē kādu no mūsu servisa centriem Rīgā - T/C Domina Shopping vai T/C Spice Life. Palīdzēsim ar telefonu, datoru un Dyson ierīču diagnostiku, remontu un detaļu maiņu.',

    contactTitle: 'Kā sazināties ar iLab',
    contactIntro:
      'iLab ir servisa centrs Rīgā ar divām ērtām lokācijām - T/C Domina Shopping un T/C Spice Life. Google Maps un Waze parādīs maršrutu pie mums.',
    contactNote: 'Strādājam bez brīvdienām.',

    servicesIntro:
      'Sazinies ar iLab par Tev aktuālo - diagnostiku, remonta cenu, detaļu pieejamību vai pierakstu izvēlētajā filiālē.',

    popularServicesPrefix: 'Visbiežāk palīdzam ar',
    popularWorksPrefix: 'Populārākie darbi ir',
    and: 'un',

    serviceArea:
      'Apkalpojam klientus no visas Rīgas - Teikas, Purvciema, centra, Pārdaugavas, Juglas, Imantas, Zolitūdes, , Jūrmalas un citiem rajoniem.',

    deliveryArea:
      'Pieņemam ierīces arī no citām Latvijas pilsētām ar iespēju nosūtīt tās ar kurjera starpniecību.',

    benefitsTitle: 'Kāpēc izvēlēties iLab?',
    benefits: [
      {
        title: '2 servisa centri Rīgā',
        text:
          'Domina Shopping un Spice Life - vari izvēlēties sev ērtāko filiāli pēc atrašanās vietas.',
      },
      {
        title: 'Ātra diagnostika',
        text:
          'Par biežākajiem bojājumiem varam ātri precizēt termiņu, cenu un detaļu pieejamību.',
      },
      {
        title: 'Cena pirms remonta',
        text:
          'Pirms darba uzsākšanas precizējam izmaksas un saskaņojam tās ar klientu.',
      },
      {
        title: 'garantija līdz 1 gadam',
        text:
          'Nodrošinām garantiju veiktajiem darbiem un izmantotajām detaļām.',
      },
      {
        title: 'Ērta saziņa',
        text:
          'Vari piezvanīt, uzrakstīt WhatsApp vai uzreiz atvērt maršrutu Google Maps vai Waze.',
      },
    ],

    factsTitle: 'Īsumā par iLab',
    facts: {
      brand: 'Zīmols',
      city: 'Pilsēta',
      locations: 'Filiāles',
      languages: 'Saziņas valodas',
      warranty: 'Garantija',
      legal: 'Juridiskā informācija',
      registration: 'Reģ. Nr.',
      vat: 'PVN / VAT Nr.',
      legalAddress: 'Juridiskā adrese',
    },

    factsValues: {
      brand: 'iLab',
      city: 'Rīga',
      locations: 'T/C Domina Shopping un T/C Spice Life',
      languages: 'latviešu, krievu, angļu',
      warranty: 'līdz 1 gadam veiktajiem darbiem un uzstādītajām detaļām',
    },

    links: {
      iphone: 'iPhone remontu',
      phones: 'telefonu remontu',
      tablets: 'planšetdatoru remontu',
      computers: 'datoru remontu',
      dyson: 'Dyson remontu',
      screen: 'ekrāna maiņa',
      battery: 'baterijas maiņa',
      charging: 'uzlādes ligzdas remonts',
    },

    faqTitleFallback: 'Biežāk uzdotie jautājumi par saziņu un filiālēm',
    eyebrow: 'Kontakti',
  };
}

export function getBusinessFacts(siteSettings = {}, strings) {
  const company = siteSettings?.company || {};

  const legalName =
    company.legalName ||
    company.legalEntity ||
    company.companyName ||
    '';

  const registrationNumber =
    company.registrationNumber ||
    company.regNumber ||
    company.regNr ||
    '';

  const vatNumber =
    company.vatNumber ||
    company.vat ||
    company.pvn ||
    '';

  const legalAddress =
    company.legalAddress ||
    company.registeredAddress ||
    '';

  const legalFacts = [
    legalName
      ? {
          label: strings.facts.legal,
          value: legalName,
        }
      : null,
    registrationNumber
      ? {
          label: strings.facts.registration,
          value: registrationNumber,
        }
      : null,
    vatNumber
      ? {
          label: strings.facts.vat,
          value: vatNumber,
        }
      : null,
    legalAddress
      ? {
          label: strings.facts.legalAddress,
          value: legalAddress,
        }
      : null,
  ].filter(Boolean);

  return [
    {
      label: strings.facts.brand,
      value: company.name || strings.factsValues.brand,
    },
    {
      label: strings.facts.city,
      value: strings.factsValues.city,
    },
    {
      label: strings.facts.locations,
      value: strings.factsValues.locations,
    },
    {
      label: strings.facts.languages,
      value: strings.factsValues.languages,
    },
    {
      label: strings.facts.warranty,
      value: company.warranty || strings.factsValues.warranty,
    },
    ...legalFacts,
  ].filter((item) => item.value);
}

function InternalServiceLinks({ locale, strings }) {
  const dominaPath = localizedInfoPath('domina-shopping', locale);
  const spicePath = localizedInfoPath('spice-life', locale);
  const branchIntro =
    locale === 'ru'
      ? 'Подробнее о каждом филиале, парковке, часах работы и отзывах:'
      : 'Vairāk par katru filiāli, stāvvietu, darba laiku un atsauksmēm:';

  return (
    <div className={s.copyStack}>
      <p className={s.paragraph}>
        {branchIntro}{' '}
        <Link href={dominaPath}>T/C Domina Shopping</Link> {strings.and}{' '}
        <Link href={spicePath}>T/C Spice Life</Link>.
      </p>

      <p className={s.paragraph}>{strings.servicesIntro}</p>

      <p className={s.paragraph}>
        {strings.popularServicesPrefix}{' '}
        <Link href={localizedCategoryPath('iphone-remonts', locale)}>
          {strings.links.iphone}
        </Link>
        ,{' '}
        <Link href={localizedCategoryPath('telefonu-remonts', locale)}>
          {strings.links.phones}
        </Link>
        ,{' '}
        <Link href={localizedCategoryPath('plansetdatoru-remonts', locale)}>
          {strings.links.tablets}
        </Link>
        ,{' '}
        <Link href={localizedCategoryPath('datoru-remonts', locale)}>
          {strings.links.computers}
        </Link>{' '}
        {strings.and}{' '}
        <Link href={localizedCategoryPath('dyson-remonts', locale)}>
          {strings.links.dyson}
        </Link>
        . {strings.popularWorksPrefix}{' '}
        <Link
          href={localizedServicePath(
            'iphone-remonts',
            'ekrana-maina',
            locale
          )}
        >
          {strings.links.screen}
        </Link>
        ,{' '}
        <Link
          href={localizedServicePath(
            'iphone-remonts',
            'baterijas-maina',
            locale
          )}
        >
          {strings.links.battery}
        </Link>{' '}
        {strings.and}{' '}
        <Link
          href={localizedServicePath(
            'iphone-remonts',
            'uzlades-ligzdas-maina',
            locale
          )}
        >
          {strings.links.charging}
        </Link>
        .
      </p>

      <p className={s.paragraph}>{strings.serviceArea}</p>

      {strings.deliveryArea ? (
        <p className={s.paragraph}>{strings.deliveryArea}</p>
      ) : null}
    </div>
  );
}

function BusinessFacts({ facts }) {
  if (!facts.length) return null;

  return (
    <dl className={s.factsGrid}>
      {facts.map((fact) => (
        <div key={fact.label} className={s.factCard}>
          <dt>{fact.label}</dt>
          <dd>{fact.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function ContactsPage({
  locale = 'lv',

  labels,
  siteSettings,
  breadcrumbs = [],
  businessFacts = [],

  contactFaqTitle,
  contactFaqItems = [],
}) {
  const strings = labels || getContactsPageStrings(locale);

  return (
    <ServiceRecovery family="kontakti" className={recovery.page}>
      <InfoHero locale={locale}
        contactAside
        secondary={{ href: '#locations', label: strings.pageCrumb }}
        title={strings.headerTitle}
        lead={strings.headerLead}
        crumbs={breadcrumbs}
      />

      <div id="locations">
        <FullLocations id="contacts-branches" title={getLocationsContent(locale).title} subtitle={strings.contactIntro} locale={locale} locations={siteSettings?.locations || []} pinPositions={siteSettings?.pinPositions || {}} defaultHours={siteSettings?.hours || []} />
      </div>

      <ParcelDelivery id="contacts-delivery" locale={locale} />

      <section className={s.section} aria-labelledby="contacts-info-h2">
        <div className={s.container}>
          <div className={s.infoLayout}>
            <div className={s.infoMain}>
              <p className={s.eyebrow}>{strings.eyebrow}</p>

              <h2 id="contacts-info-h2" className={s.h2}>
                {strings.contactTitle}
              </h2>

              <div className={s.leadBlock}>
                <p className={s.lead}>{strings.contactIntro}</p>

                {strings.contactNote ? (
                  <p className={s.contactNote}>{strings.contactNote}</p>
                ) : null}
              </div>

              <InternalServiceLinks locale={locale} strings={strings} />
            </div>

            <aside className={s.factsPanel} aria-labelledby="contacts-facts-h3">
              <h3 id="contacts-facts-h3">{strings.factsTitle}</h3>

              <BusinessFacts facts={businessFacts} />
            </aside>
          </div>
        </div>
      </section>

      <EditorialWhy id="contacts-benefits" headingId="contacts-benefits-h2" eyebrow="iLab" title={strings.benefitsTitle} entries={strings.benefits.map(({ title, text }) => ({ title, description: text }))} />

      {contactFaqItems.length > 0 ? (
        <section className={s.section} aria-labelledby="contacts-faq-h2">
          <div className={s.container}>
            <ServiceBlock kind="faq"><Faq
              id="contacts-faq"
              title={contactFaqTitle || strings.faqTitleFallback}
              items={contactFaqItems}
              headingLevel={2}
              variant="accordion"
              locale={locale}
            /></ServiceBlock>
          </div>
        </section>
      ) : null}
      <ServiceBlock kind="genericClosing"><ConvertBand locale={locale} /></ServiceBlock>
    </ServiceRecovery>
  );
}
