import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { fetchCategories } from '../../features/category/categoryThunks';
import { selectCategoryItems, selectCategoryStatus } from '../../features/category/categorySelectors';
import CategoryHeader from './categoryHeader';
import CategoryCard from './categoryCard';
import SurpriseMeBanner from './surpriseMeBanner';
import LoadingState from '../../components/states/LoadingState';
import ErrorState from '../../components/states/ErrorState';
import EmptyState from '../../components/states/EmptyState';
import { useNavigate } from 'react-router-dom';
import PageTopBar from '../../components/layout/pageTopBar';

const Category: React.FC = () => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const items = useAppSelector(selectCategoryItems);
  const [query, setQuery] = useState('');
  const status = useAppSelector(selectCategoryStatus);
  const isLoading = status === 'idle' || status === 'loading';

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  const keyword = query.trim().toLowerCase();
  const filtered = items.filter((c) => c.name.toLowerCase().includes(keyword));
  const handleSurprise = () => {
    if (items.length === 0) return;
    const random = items[Math.floor(Math.random() * items.length)];
    navigate(`/categories/${encodeURIComponent(random.name)}`);
  };
  return (
    <>
      <PageTopBar title={t('category.barTitle')} backTo="/" tabletBack={false} />
      <CategoryHeader query={query} onQueryChange={setQuery} />

      <div className="max-w-[1950px] w-full mx-auto px-4 md:px-10 xl:px-40 pb-10 md:pb-16 lg:pb-24">
        {status === 'succeeded' && (
          <h2 className="hidden md:block md:pt-8 lg:pt-12 font-serif text-[26px] font-semibold text-slate-900">
            {keyword
              ? t('category.matching', { count: filtered.length })
              : t('category.count', { count: items.length })}
          </h2>
        )}
        {isLoading ? (
          <LoadingState />
        ) : status === 'failed' ? (
          <ErrorState onRetry={() => dispatch(fetchCategories())} />
        ) : filtered.length === 0 ? (
          <EmptyState title={t('category.emptyTitle')} hint={t('category.emptyHint', { total: items.length })} />
        ) : (
          <div className="mt-[18px] md:mt-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-[14px] md:gap-5 lg:gap-6">
            {filtered.map((c) => <CategoryCard key={c.id} category={c} />)}
          </div>
        )}
      </div>

      {status === 'succeeded' && items.length > 0 && (
        <SurpriseMeBanner total={items.length} onSurprise={handleSurprise} />
      )}
    </>
  );
};

export default Category;
