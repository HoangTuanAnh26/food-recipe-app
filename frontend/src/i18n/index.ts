import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './locales/en.json';

i18n.use(initReactI18next).init({
  resources: { en: { translation: en } },
  lng: 'en',            // ngôn ngữ đang dùng
  fallbackLng: 'en',    // ngôn ngữ dự phòng khi thiếu khóa
  interpolation: { escapeValue: false },
});

export default i18n;