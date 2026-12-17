import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { fetchRecipeDetail } from '../../features/recipeDetail/recipeDetailThunks';
import { selectRecipeDetail } from '../../features/recipeDetail/recipeDetailSelectors';
import RecipeHeader from './recipeHeader';
import LoadingState from '../../components/states/LoadingState';
import ErrorState from '../../components/states/ErrorState';
import EmptyState from '../../components/states/EmptyState';
import { useTranslation } from 'react-i18next';
import IngredientsPanel from './ingredientsPanel';
import PageTopBar from '../../components/layout/pageTopBar';
import InstructionsPanel from './instructionsPanel';
import type { RecipeTab } from './recipeTabs';
import RecipeTabs from './recipeTabs';

const RecipeDetail: React.FC = () => {
    const { id = '' } = useParams<{ id: string }>();
    const dispatch = useAppDispatch();
    const { t } = useTranslation();
    const { item, status } = useAppSelector((state) => selectRecipeDetail(state, id));
    const [activeTab, setActiveTab] = useState<RecipeTab>('ingredients');

    useEffect(() => {
        if (id) dispatch(fetchRecipeDetail(id));
    }, [dispatch, id]);

    const topBar = (
        <PageTopBar
            title={item?.name ?? ''}
            backTo={item ? `/categories/${encodeURIComponent(item.category)}` : '/categories'}
            hideOnMobile
        />
    );

    // Chặn trước khi render: header cần item chắc chắn là MealDetail
    if (status === 'idle' || status === 'loading') {
        return <>{topBar}<LoadingState /></>;
    }
    if (status === 'failed') {
        return <>{topBar}<ErrorState onRetry={() => dispatch(fetchRecipeDetail(id))} /></>;
    }
    if (!item) {
        return <>{topBar}<EmptyState title={t('recipeDetail.notFound')} /></>;
    }

    return (
        <>
            {topBar}
            <div className="max-w-[1950px] w-full mx-auto pb-12 md:pb-16">
                <RecipeHeader meal={item} />
                <div className="md:hidden px-4 mt-5">
                    <RecipeTabs value={activeTab} onChange={setActiveTab} />
                </div>
                <div
                    className="grid grid-cols-1 gap-8
                md:grid-cols-[270px_1fr] md:gap-8
                xl:grid-cols-[380px_1fr] xl:gap-16
                md:items-start
                mt-6 md:mt-10 xl:mt-16
                px-4 md:px-10 xl:px-40"
                >
                    <div
                        id="ingredients-panel"
                        role="tabpanel"
                        className={`${activeTab === 'ingredients' ? '' : 'hidden'} md:block md:sticky md:top-22 rail:top-25 xl:top-8`}
                    >
                        <IngredientsPanel key={item.id} ingredients={item.ingredients} />
                    </div>

                    <div
                        id="steps-panel"
                        role="tabpanel"
                        className={`${activeTab === 'steps' ? '' : 'hidden'} md:block`}
                    >
                        <InstructionsPanel instructions={item.instructions} />
                    </div>
                </div>
            </div>
        </>
    );
};

export default RecipeDetail;
