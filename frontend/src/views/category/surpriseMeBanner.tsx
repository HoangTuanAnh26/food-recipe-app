import React from 'react';
import { useTranslation } from 'react-i18next';

type Props = {
  total: number;
  onSurprise: () => void;
};

const SurpriseMeBanner: React.FC<Props> = ({ total, onSurprise }) => {
  const { t } = useTranslation();

  return (
    <div className="hidden md:block max-w-[1950px] w-full mx-auto px-10 lg:px-40 pb-16 lg:pb-[90px]">
      <div className="flex items-center justify-between gap-6 lg:gap-12 px-8 lg:px-12 py-8 lg:py-11 rounded-3xl bg-slate-900 text-white">
        <div>
          <h2 className="font-serif text-2xl lg:text-[32px] font-semibold">{t('category.surpriseTitle')}</h2>
          <p className="mt-2.5 text-[15px] text-slate-400">{t('category.surpriseText', { total })}</p>
        </div>
        <button
          type="button"
          onClick={onSurprise}
          className="shrink-0 px-[34px] py-4 rounded-full bg-amber-600 text-sm font-extrabold tracking-[0.04em] uppercase hover:bg-amber-700 transition-colors"
        >
          {t('category.surpriseButton')}
        </button>
      </div>
    </div>
  );
};

export default SurpriseMeBanner;