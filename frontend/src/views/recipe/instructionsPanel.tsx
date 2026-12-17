import React from 'react';
import { useTranslation } from 'react-i18next';

type Props = {
    instructions: string[];
};

const InstructionsPanel: React.FC<Props> = ({ instructions }) => {
    const { t } = useTranslation();

    if (instructions.length === 0) {
        return (
            <section aria-labelledby="instructions-title">
                <h2 id="instructions-title" className="font-serif text-[26px] font-semibold text-slate-900">
                    {t('instructionsPanel.title')}
                </h2>
                <p className="mt-6 text-[15px] text-stone-500">
                    {t('instructionsPanel.empty')}
                </p>
            </section>
        );
    }

    return (
        <section aria-labelledby="instructions-title">
            <h2
                id="instructions-title"
                className="font-serif text-[26px] font-semibold text-slate-900"
            >
                {t('instructionsPanel.title')}
            </h2>

            <ol className="mt-6 space-y-6 md:space-y-7">
                {instructions.map((step, index) => (
                    <li key={index} className="flex gap-4 md:gap-5">
                        <span
                            aria-hidden="true"
                            className="flex items-center justify-center shrink-0
                                size-9 md:size-11 rounded-full
                                bg-slate-900 text-sm md:text-base font-bold text-white"
                        >
                            {index + 1}
                        </span>
                        <p className="pt- text-[15px] md:text-base xl:text-[17px] leading-relaxed text-slate-700">
                            {step}
                        </p>
                    </li>
                ))}
            </ol>
        </section>
    );
};

export default InstructionsPanel;