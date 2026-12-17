import React from 'react';
import { useTranslation } from 'react-i18next';

export type RecipeTab = 'ingredients' | 'steps';

type Props = {
    value: RecipeTab;
    onChange: (tab: RecipeTab) => void;
};

const TABS: { id: RecipeTab; labelKey: string }[] = [
    { id: 'ingredients', labelKey: 'ingredientsPanel.title' },
    { id: 'steps', labelKey: 'instructionsPanel.step' },
];

const RecipeTabs: React.FC<Props> = ({ value, onChange }) => {
    const { t } = useTranslation();

    return (
        <div role="tablist" className="flex gap-2 md:hidden">
            {TABS.map((tab) => {
                const isActive = tab.id === value;
                return (
                    <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-controls={`${tab.id}-panel`}
                        onClick={() => onChange(tab.id)}
                        className={`flex-1 h-12 rounded-full text-sm font-bold transition-colors ${isActive
                                ? 'bg-slate-900 text-white'
                                : 'border-[1.5px] border-slate-200 bg-white text-slate-900'
                            }`}
                    >
                        {t(tab.labelKey)}
                    </button>
                );
            })}
        </div>
    );
};

export default RecipeTabs;