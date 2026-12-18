// app/(site)/sections/convert-band/convertBandContent.js

const CONVERT_BAND_CONTENT = {
  lv: {
    default: {
      title: 'Vajadzīga palīdzība?',
      primary: {
        label: 'Sazināties ar tehniķi',
        href: '/kontakti',
        variant: 'primary',
      },
      secondary: {
        label: 'Pieraksties uz remontu',
        href: '/pieraksties-remontam',
        variant: 'text',
      },
    },
  },

  ru: {
    default: {
      title: 'Нужна помощь?',
      primary: {
        label: 'Связаться с техником',
        href: '/ru/kontakty',
        variant: 'primary',
      },
      secondary: {
        label: 'Записаться на ремонт',
        href: '/ru/zapisatsja-na-remont',
        variant: 'text',
      },
    },
  },
};

export function getConvertBandContent(locale = 'lv', variant = 'default') {
  const localeContent = CONVERT_BAND_CONTENT[locale] || CONVERT_BAND_CONTENT.lv;
  return localeContent[variant] || localeContent.default;
}