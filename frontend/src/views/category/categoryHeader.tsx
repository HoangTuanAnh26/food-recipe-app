import React from 'react';
import { useTranslation } from 'react-i18next';
import { FaSearch } from 'react-icons/fa';

type Props = {
  query: string;
  onQueryChange: (value: string) => void;
};

const CategoryHeader: React.FC<Props> = ({ query, onQueryChange }) => {
  const { t } = useTranslation();

  return (
    <div className="md:bg-[#fdfbf7] md:border-b md:border-[#f1e9db]">
      <div className="max-w-[1950px] w-full mx-auto px-4 md:px-10 xl:px-40 pt-4 md:pt-10 lg:pt-[60px] md:pb-10 lg:pb-14 flex flex-col md:flex-row md:items-end md:justify-between gap-6 lg:gap-12">

        {/* Chỉ hiện từ md trở lên */}
        <div className="hidden md:block">
          <span className="inline-block text-xs font-extrabold tracking-[0.16em] uppercase text-amber-700">
            {t('category.eyebrow')}
          </span>
          <h1 className="mt-3.5 font-serif text-[28px] lg:text-[34px] xl:text-[42px] leading-[1.15] font-bold tracking-tight text-slate-900">
            {t('category.title')}
          </h1>
          <p className="mt-3 lg:mt-3.5 max-w-[52ch] text-[15px] lg:text-[17px] text-stone-600">{t('category.subtitle')}</p>
        </div>

        {/* Hiện ở cả hai chế độ */}
        <label className="flex items-center gap-2.5 w-full md:w-[300px] lg:w-[420px] h-12 md:h-[50px] px-4 rounded-full border-[1.5px] border-[#f1e9db] bg-[#fdfbf7] md:bg-white shrink-0">
          <FaSearch className="shrink-0 text-[17px] text-stone-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder={t('category.filterPlaceholder')}
            className="flex-1 bg-transparent outline-none text-base md:text-[15px] text-stone-900 placeholder:text-stone-400"
          />
        </label>
      </div>
    </div>
  );
};

export default CategoryHeader;