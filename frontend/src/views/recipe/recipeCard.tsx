import React from 'react';
import { Link } from 'react-router-dom';
import type { MealSummary } from '../../types';
import { FaStar } from 'react-icons/fa';

type Props = {
    meal: MealSummary;
};

const RecipeCard: React.FC<Props> = ({ meal }) => {
    const to = `/recipe/${meal.id}`;

    return (
        <article className="flex flex-col">
            <Link to={to} className="block aspect-[4/3] overflow-hidden rounded-xl md:rounded-2xl bg-slate-200">
                <img
                    src={meal.thumbnail}
                    alt={meal.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                />
            </Link>

            <Link
                to={to}
                className="mt-3 text-[15px] md:text-base xl:text-lg font-bold leading-snug text-slate-900 line-clamp-2 hover:text-amber-600 transition-colors"
            >
                {meal.name}
            </Link>

            {meal.rating != null && (
                <p className="mt-1 flex items-center gap-1 text-[13px] md:text-sm text-stone-500">
                    <FaStar aria-hidden="true" className="text-amber-500 text-xs" />
                    <span>{meal.rating.toFixed(1)}</span>
                </p>
            )}
        </article>
    );
};

export default RecipeCard;