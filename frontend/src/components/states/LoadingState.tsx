import React from 'react';
import { useTranslation } from 'react-i18next';

const SKELETON_COUNT = 8;

const LoadingState: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div role="status" aria-live="polite">
      <p className="text-sm text-slate-500">{t('common.loading')}</p>

      <div className="mt-4 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-[14px] md:gap-5 lg:gap-6">
        {Array.from({ length: SKELETON_COUNT }).map((_, i) => (
          <div
            key={i}
            className="flex flex-col items-center p-[18px_12px] md:p-5 lg:p-[26px] rounded-[18px] md:rounded-[20px] border-[1.5px] border-slate-100 bg-white animate-pulse"
          >
            <span className="w-[72px] h-[72px] md:w-[96px] md:h-[96px] lg:w-[110px] lg:h-[110px] rounded-full bg-slate-100" />
            <span className="mt-3 md:mt-5 h-4 w-3/5 rounded bg-slate-100" />
            <span className="hidden md:block mt-3 h-3 w-full rounded bg-slate-100" />
            <span className="hidden md:block mt-2 h-3 w-4/5 rounded bg-slate-100" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default LoadingState;