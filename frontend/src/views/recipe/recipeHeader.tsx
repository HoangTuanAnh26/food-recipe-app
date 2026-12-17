import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useNavigate } from 'react-router-dom';
import type { MealDetail } from '../../types';
import { FaRegHeart, FaChevronLeft, FaShoppingCart } from "react-icons/fa";

type Props = {
    meal: MealDetail;
};
const RecipeHeader: React.FC<Props> = ({ meal }) => {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const eyebrow = [meal.category, meal.country].filter(Boolean).join(' · ');
    const BTN = 'inline-flex items-center justify-center gap-2 min-h-12 px-6 rounded-full text-sm font-bold transition-colors';
    const BTN_DARK = 'bg-slate-900 text-white hover:bg-slate-700';
    const BTN_OUTLINE = 'border border-slate-200 bg-white text-slate-900 hover:bg-slate-50';
    return (
        <section className='px-0 md:px-10 xl:px-40'>
            <nav aria-label="Breadcrumb" className="hidden xl:flex items-center gap-2 mb-8 text-sm">
                <Link to="/" className="text-stone-500 hover:text-stone-900">{t('nav.home')}</Link>
                <span aria-hidden="true" className="text-stone-400">/</span>
                <Link to="/categories" className="text-stone-500 hover:text-stone-900">{t('nav.category')}</Link>
                <span aria-hidden="true" className="text-stone-400">/</span>
                <Link to={`/categories/${encodeURIComponent(meal.category)}`} className="text-stone-500 hover:text-stone-900">{meal.category}</Link>
                <span aria-hidden="true" className="text-stone-400">/</span>
                <span aria-current="page" className="font-semibold text-stone-900">{meal.name}</span>
            </nav>
            <div className='grid grid-cols-1 xl:grid-cols-2 xl:gap-12 xl:items-center'>
                <div className='relative'>
                    <img className="w-full aspect-[4/3] md:aspect-video xl:aspect-[4/3] object-cover md:rounded-2xl xl:rounded-3xl" src={meal.thumbnail} alt={meal.name}></img>
                    <div
                        aria-hidden="true"
                        className="md:hidden absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-black/70 to-transparent"
                    />
                    <button
                        type="button"
                        onClick={() => navigate(-1)}
                        aria-label={t('nav.back')}
                        className="md:hidden absolute top-4 left-4 flex items-center justify-center size-10 rounded-full bg-white/90 text-slate-900 shadow"
                    >
                        <FaChevronLeft />
                    </button>
                    <button
                        type="button"
                        aria-label={t('recipeDetail.save')}
                        className="md:hidden absolute top-4 right-4 flex items-center justify-center size-10 rounded-full bg-white/90 text-slate-900 shadow"
                    >
                        <FaRegHeart />
                    </button>
                </div>
                <div className="relative px-4 md:px-0 pt-4 md:pt-6 xl:pt-0">
                    <div className="absolute bottom-full inset-x-0 px-4 pb-4 md:static md:p-0">
                        <span className="text-xs font-extrabold tracking-[0.16em] uppercase text-amber-300 md:text-amber-700">
                            {eyebrow}
                        </span>
                        <h1 className="mt-2 font-serif text-[28px] md:text-[32px] xl:text-5xl font-bold leading-tight tracking-tight text-white md:text-slate-900">
                            {meal.name}
                        </h1>
                    </div>
                    {/* Rating */}
                    {meal.rating !== undefined && (
                        <dl className="md:mt-6 py-4 border-t border-slate-100 flex flex-col-reverse md:flex-col md:items-start gap-1">
                            <dt className="text-[11px] font-bold tracking-[0.12em] uppercase text-stone-400">
                                {t('recipeDetail.rating')}
                            </dt>
                            <dd className="text-lg font-bold text-slate-900">
                                {meal.rating.toFixed(1)}
                            </dd>
                        </dl>
                    )}
                    {/* Khối button  */}
                    <div className='hidden md:flex items-center gap-3 mt-6'>
                        <button type="button" className={`${BTN} ${BTN_DARK}`}>
                            <FaShoppingCart aria-hidden="true" />
                            {t('recipeDetail.buy')}
                        </button>
                        <button type="button" className={`${BTN} ${BTN_OUTLINE}`}>
                            {t('recipeDetail.save')}
                        </button>
                        <button type="button" className={`${BTN} ${BTN_OUTLINE}`}>
                            {t('recipeDetail.share')}
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
export default RecipeHeader;