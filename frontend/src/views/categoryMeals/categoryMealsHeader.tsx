import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import type { Category } from '../../types';

type Props = {
    category: Category;
    count: number;
};

const CategoryMealsHeader: React.FC<Props> = ({ category, count }) => {
    const { t } = useTranslation();

    return (
        <section className="bg-[#f8f4ec] xl:border-b border-[#f1e9db]" >
            <div className="max-w-[1950px] w-full mx-auto px-4 md:px-10 xl:px-40 py-5 md:py-8 xl:py-14">

                {/* Breadcrumb: chỉ hiện ở xl */}
                <nav aria-label="Breadcrumb" className="hidden xl:flex items-center gap-2 mb-8 text-sm">
                    <Link to="/" className="text-stone-500 hover:text-stone-900">{t('nav.home')}</Link>
                    <span aria-hidden="true" className="text-stone-400">/</span>
                    <Link to="/categories" className="text-stone-500 hover:text-stone-900">{t('nav.category')}</Link>
                    <span aria-hidden="true" className="text-stone-400">/</span>
                    <span aria-current="page" className="font-semibold text-stone-900">{category.name}</span>
                </nav>

                <div className="flex items-center flex-row-reverse xl:flex-row gap-4 md:gap-6 xl:gap-12">

                    {/* Chữ: đứng trước trong HTML */}
                    <div className="flex-1 min-w-0">
                        <span className="hidden xl:inline-block text-xs font-extrabold tracking-[0.16em] uppercase text-amber-700">
                            {t('categoryMeals.eyebrow')}
                        </span>

                        <div className="flex flex-col xl:flex-row xl:items-baseline gap-1 xl:gap-4 xl:mt-3.5">
                            <h1 className="font-serif text-[18px] md:text-[26px] xl:text-4xl font-bold leading-tight tracking-tight text-slate-900">
                                {category.name}
                            </h1>
                            <span className="text-sm md:text-[15px] font-semibold text-stone-500">
                                {t('categoryMeals.count', { count })}
                            </span>
                        </div>

                        <p className="hidden md:block md:line-clamp-3 mt-3 max-w-[70ch] text-[15px] xl:text-[17px] text-stone-600">
                            {category.description}
                        </p>
                    </div>

                    {/* Ảnh: đứng sau trong HTML, trang trí */}
                    <div className="shrink-0 size-24 md:size-[120px] xl:size-[300px] xl:rounded-full xl:bg-white xl:p-10">
                        <img src={category.thumbnail} alt="" className="w-full h-full object-contain" />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CategoryMealsHeader;