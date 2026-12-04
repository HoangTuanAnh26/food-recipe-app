import React from 'react';
import { useTranslation } from 'react-i18next';

type Props = { onRetry: () => void };

const ErrorState: React.FC<Props> = ({ onRetry }) => {
  const { t } = useTranslation();

  return (
    <div role="alert" className="py-16 text-center">
      <p className="text-base text-slate-600">{t('common.error')}</p>
      <button
        type="button"
        onClick={onRetry}
        className="mt-5 min-h-12 px-8 rounded-full bg-slate-900 text-sm font-bold text-white hover:bg-slate-700 transition-colors"
      >
        {t('common.retry')}
      </button>
    </div>
  );
};

export default ErrorState;