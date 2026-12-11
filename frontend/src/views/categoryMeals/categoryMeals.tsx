import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { fetchCategories, fetchMealsByCategory } from '../../features/category/categoryThunks';
import {
    selectCategoryItems,
    selectCategoryStatus,
    selectMealsByCategory,
} from '../../features/category/categorySelectors';
import CategoryMealsHeader from './categoryMealsHeader';
import RecipeCard from '../recipe/recipeCard';
import LoadingState from '../../components/states/LoadingState';
import ErrorState from '../../components/states/ErrorState';
import EmptyState from '../../components/states/EmptyState';
import { useTranslation } from 'react-i18next';
import PageTopBar from '../../components/layout/pageTopBar';

const CategoryMeals: React.FC = () => {
    const PAGE_SIZE = 12
    const { t } = useTranslation();
    const dispatch = useAppDispatch();
    const { name = '' } = useParams<{ name: string }>();

    const categories = useAppSelector(selectCategoryItems);
    const categoryStatus = useAppSelector(selectCategoryStatus);
    const meals = useAppSelector((state) => selectMealsByCategory(state, name));
    const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

    useEffect(() => {
        dispatch(fetchCategories());
        if (name) dispatch(fetchMealsByCategory(name));
    }, [dispatch, name]);

    useEffect(() => {
        setVisibleCount(PAGE_SIZE);
    }, [name]);

    const category = categories.find((c) => c.name === name);
    const isPending = (s: string) => s === 'idle' || s === 'loading';
    const CONTAINER = 'max-w-[1950px] w-full mx-auto px-4 md:px-10 xl:px-40 py-6 md:py-8';
    const topBar = <PageTopBar title={name} backTo="/categories" mobileSearch />;

    // Chặn khi chưa có category (cần nó để vẽ header)
    if (isPending(categoryStatus)) {
        return <>{topBar}<div className={CONTAINER}><LoadingState /></div></>;
    }
    if (categoryStatus === 'failed') {
        return (
            <>
                {topBar}
                <div className={CONTAINER}>
                    <ErrorState onRetry={() => dispatch(fetchCategories())} />
                </div>
            </>
        );
    }
    if (!category) {
        return <>{topBar}<div className={CONTAINER}><EmptyState title={t('categoryMeals.notFound')} /></div></>;
    }

    const visibleMeals = meals.items.slice(0, visibleCount);
    const hasMore = visibleCount < meals.items.length;

    return (
        <>
            {topBar}
            <CategoryMealsHeader category={category} count={meals.items.length} />

            <div className={CONTAINER}>
                {/* Mô tả cho mobile: thiết kế đặt dưới banner, trên nền trắng */}
                <p className="md:hidden mb-5 text-[15px] leading-relaxed text-stone-600 line-clamp-2">
                    {category.description}
                </p>

                {isPending(meals.status) ? (
                    <LoadingState />
                ) : meals.status === 'failed' ? (
                    <ErrorState onRetry={() => dispatch(fetchMealsByCategory(name))} />
                ) : meals.items.length === 0 ? (
                    <EmptyState title={t('categoryMeals.emptyTitle')} hint={t('categoryMeals.emptyHint')} />
                ) : (
                    <>
                        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-6 md:gap-x-5 md:gap-y-8 xl:gap-x-8 xl:gap-y-10">
                            {visibleMeals.map((meal) => (
                                <RecipeCard key={meal.id} meal={meal} />
                            ))}
                        </div>

                        {hasMore && (
                            <div className="flex justify-center mt-8 md:mt-11">
                                <button
                                    type="button"
                                    onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                                    className="px-11 py-4 rounded-full border-[1.5px] border-stone-200 bg-white text-sm font-bold text-stone-900 hover:border-stone-900 transition-colors"
                                >
                                    {t('categoryMeals.loadMore')}
                                </button>
                            </div>
                        )}
                    </>
                )}
            </div>
        </>
    );
};

export default CategoryMeals;