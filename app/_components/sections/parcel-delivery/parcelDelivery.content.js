export const DELIVERY_SERVICES = ['Omniva', 'DPD', 'SmartPosti', 'Latvijas Pasts'];

export const PARCEL_DELIVERY_PARTNERS = [
  {
    name: 'Omniva',
    file: 'Omniva_logo.svg',
    src: '/images/delivery/Omniva_logo.svg',
    alt: {
      lv: 'Omniva pakomātu piegāde remontam',
      ru: 'Доставка в ремонт через пакомат Omniva',
    },
  },
  {
    name: 'DPD',
    file: 'DPD_logo.svg',
    src: '/images/delivery/DPD_logo.svg',
    alt: {
      lv: 'DPD pakomātu piegāde remontam',
      ru: 'Доставка в ремонт через пакомат DPD',
    },
  },
  {
    name: 'SmartPosti',
    file: 'SmartPosti_logo.svg',
    src: '/images/delivery/SmartPosti_logo.svg',
    alt: {
      lv: 'SmartPosti pakomātu piegāde remontam',
      ru: 'Доставка в ремонт через пакомат SmartPosti',
    },
  },
  {
    name: 'Latvijas Pasts',
    file: 'Latvijas_Pasts.svg',
    src: '/images/delivery/Latvijas_Pasts.svg',
    alt: {
      lv: 'Latvijas Pasts pakomātu un pasta piegāde remontam',
      ru: 'Доставка в ремонт через Latvijas Pasts',
    },
  },
];

function normalizeLocale(locale) {
  return locale === 'ru' ? 'ru' : 'lv';
}

const PARCEL_DELIVERY_CONTENT = {
  lv: {
    eyebrow: 'Ar piegādi',
    title: 'Nosūti ierīci ar pakomātu',
    accent: 'saņem atpakaļ bez papildu maksas',
    subtitle:
      'Vari nosūtīt ierīci ar Omniva, DPD, SmartPosti vai Latvijas Pastu. Pārbaudīsim problēmu, saskaņosim risinājumu un nosūtīsim atpakaļ uz tev ērtāko pakomātu.',
    note:
      'Populārākos darbus bieži veicam tajā pašā dienā pēc ierīces saņemšanas.',
    cta: 'Pieteikt ar piegādi',
    partnersLabel: 'Pieejamie pakomātu un piegādes partneri',
    steps: [
      {
        title: 'Aizpildi pieteikumu',
        text:
          'Apraksti problēmu un ierīces modeli. Izvērtēsim situāciju un sazināsimies ar precīzāku informāciju.',
      },
      {
        title: 'Nosūti ierīci',
        text:
          'Pēc apstiprinājuma nosūti ierīci ar sev ērtāko pakomātu vai pasta piegādi.',
      },
      {
        title: 'Saņem atpakaļ',
        text:
          'Pēc darbu pabeigšanas nosūtām ierīci atpakaļ uz adresi vai pakomātu bez papildu maksas.',
      },
    ],
  },

  ru: {
    eyebrow: 'Помощь с доставкой',
    title: 'Отправь устройство через пакомат',
    accent: 'получи обратно бесплатно',
    subtitle:
      'Можно отправить устройство через Omniva, DPD, SmartPosti или Latvijas Pasts. Проверим проблему, согласуем решение и отправим обратно в удобный пакомат без дополнительной платы.',
    note:
      'Популярные работы часто выполняем в тот же день после получения устройства.',
    cta: 'Оставить заявку с доставкой',
    partnersLabel: 'Доступные службы доставки и пакоматы',
    steps: [
      {
        title: 'Оставляешь заявку',
        text:
          'Опиши проблему и модель устройства. Проверим информацию и свяжемся с деталями.',
      },
      {
        title: 'Отправляешь устройство',
        text:
          'После подтверждения отправь устройство удобным пакоматом или почтовой доставкой.',
      },
      {
        title: 'Получаешь обратно',
        text:
          'После завершения работ отправим устройство обратно на адрес или в пакомат без дополнительной платы.',
      },
    ],
  },
};

export function getParcelDeliveryContent(locale = 'lv') {
  return PARCEL_DELIVERY_CONTENT[normalizeLocale(locale)];
}

export function getCompactParcelDeliveryContent(locale = 'lv', deviceName = '') {
  const loc = normalizeLocale(locale);
  const cleanDevice = String(deviceName || '').trim();

  if (loc === 'ru') {
    return {
      eyebrow: 'Доставка пакоматом по всей Латвии',
      title: cleanDevice
        ? `Отправь ${cleanDevice} через пакомат`
        : 'Отправь устройство через пакомат',
      text:
        'Omniva, DPD, SmartPosti и Latvijas Pasts. Проверим устройство, согласуем цену и отправим обратно бесплатно.',
      cta: 'Оставить заявку с доставкой',
    };
  }

  return {
    eyebrow: 'Piegāde ar pakomātu visā Latvijā',
    title: cleanDevice
      ? `Nosūti ${cleanDevice} ar pakomātu`
      : 'Nosūti ierīci ar pakomātu',
    text:
      'Omniva, DPD, SmartPosti vai Latvijas Pasts. Pārbaudīsim ierīci, saskaņosim cenu un nosūtīsim atpakaļ bez papildu maksas.',
    cta: 'Pieteikt ar piegādi',
  };
}

const DELIVERY_FORM_CONTENT = {
  lv: {
    drawerTitle: 'Pieteikt ar piegādi',
    intro:
      'Apraksti problēmu un ierīces modeli. Sazināsimies, precizēsim izmaksas un nosūtīšanas instrukciju izvēlētajam pakomātam.',
    locationLegend: 'Filiāle, uz kuru nosūtīsi ierīci',
    deliveryServiceLegend: 'Piegādes pakalpojums',
    returnParcelLabel: 'Pakomāts vai pilsēta atpakaļsūtīšanai (neobligāti)',
    returnParcelPlaceholder: 'Piem., Liepāja, Omniva t/c Baata',
    commentLabel: 'Papildu komentārs (neobligāti)',
    commentPlaceholder: 'Jebkura papildu informācija par ierīci vai piegādi',
    submit: 'Pieteikt ar piegādi',
    submitAriaLabel: 'Nosūtīt remonta pieteikumu ar piegādi',
    successTitle: 'Paldies, pieteikums saņemts!',
    successText:
      'Tuvākajā laikā sazināsimies ar tevi, lai apstiprinātu remonta detaļas un nosūtīšanas adresi izvēlētajam pakomātam.',
  },

  ru: {
    drawerTitle: 'Заявка с доставкой',
    intro:
      'Опиши проблему и модель устройства. Свяжемся с вами, уточним стоимость и подскажем инструкцию для отправки через выбранный пакомат.',
    locationLegend: 'Филиал, в который отправите устройство',
    deliveryServiceLegend: 'Служба доставки',
    returnParcelLabel: 'Пакомат или город для обратной доставки (необязательно)',
    returnParcelPlaceholder: 'Напр., Лиепая, Omniva t/c Baata',
    commentLabel: 'Дополнительный комментарий (необязательно)',
    commentPlaceholder: 'Любая дополнительная информация об устройстве или доставке',
    submit: 'Оставить заявку с доставкой',
    submitAriaLabel: 'Отправить заявку на ремонт с доставкой',
    successTitle: 'Спасибо, заявка получена!',
    successText:
      'В ближайшее время свяжемся с вами, чтобы уточнить детали ремонта и данные для отправки через выбранный пакомат.',
  },
};

export function getDeliveryFormContent(locale = 'lv') {
  return DELIVERY_FORM_CONTENT[normalizeLocale(locale)];
}
