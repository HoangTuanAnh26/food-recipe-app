import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { Ingredient } from '../../types';
import { FaCheck } from 'react-icons/fa';

type Props = {
    ingredients: Ingredient[];
};

const IngredientsPanel: React.FC<Props> = ({ ingredients }) => {
    const { t } = useTranslation();
    const [checked, setChecked] = useState<Set<number>>(new Set());
    const total = ingredients.length;
    const readyCount = checked.size;
    const toBuyCount = total - readyCount;

    const toggle = (index: number) => {
        setChecked((prev) => {
            const next = new Set(prev);          // tạo Set MỚI
            if (next.has(index)) next.delete(index);
            else next.add(index);
            return next;
        });
    };

    return (
        <aside className="p-5 xl:p-7 rounded-[20px] border-[1.5px] border-[#f1e9db] bg-[#fdfbf7]">
            <div className="flex items-baseline justify-between gap-4">
                <h2 className="font-serif text-[26px] font-semibold text-slate-900">
                    {t('ingredientsPanel.title')}
                </h2>
                <span className="shrink-0 whitespace-nowrap text-sm text-stone-500">
                    {t('ingredientsPanel.ready', { count: readyCount, total })}
                </span>
            </div>
            {/* Nguyen lieu */}
            <ul className="mt-4">
                {ingredients.map((ing, index) => {
                    const isChecked = checked.has(index);
                    return (
                        <li key={`${ing.name}-${index}`} className="border-b border-[#f1e9db]">
                            <button
                                type="button"
                                role="checkbox"
                                aria-checked={isChecked}
                                onClick={() => toggle(index)}
                                className="flex w-full items-center gap-3 min-h-[52px] py-2 text-left"
                            >
                                <span
                                    className={`flex items-center justify-center size-[22px] shrink-0 rounded-[7px] border-[1.5px] ${isChecked ? 'border-amber-600 bg-amber-600 text-white' : 'border-stone-300 bg-white'
                                        }`}
                                >
                                    {isChecked && <FaCheck aria-hidden="true" className="text-[10px]" />}
                                </span>

                                <span
                                    className={`flex-1 min-w-0 text-[15px] font-semibold transition-colors ${isChecked ? 'line-through text-stone-400' : 'text-stone-900'
                                        }`}
                                >
                                    {ing.name}
                                </span>

                                <span className="shrink-0 text-sm text-stone-400">{ing.measure}</span>
                            </button>

                        </li>
                    );
                })}
            </ul>
            <p className="mt-5 text-sm font-bold text-slate-900">
                {t('ingredientsPanel.toBuy', { count: toBuyCount })}
            </p>
            <button
                type="button"
                disabled={toBuyCount === 0}
                className="w-full min-h-12 mt-3 rounded-full bg-slate-900 text-sm font-bold text-white hover:bg-slate-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
                {t('ingredientsPanel.buyCount', { count: toBuyCount })}
            </button>
        </aside>
    );
}


export default IngredientsPanel;