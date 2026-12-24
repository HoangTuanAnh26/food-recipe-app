import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Category from './views/category/category';
import AppShell from './components/layout/appShell';
import CategoryMeals from './views/categoryMeals/categoryMeals';
import RecipeDetail from './views/recipe/recipeDetail';
// import Search from './views/search/search';

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <AppShell>
        <Routes>
          <Route path="/" element={<Navigate to="/categories" replace />} />
          <Route path="/categories" element={<Category />} />
          <Route path="/categories/:name" element={<CategoryMeals />} />
          <Route path="/recipe/:id" element={<RecipeDetail />} />
          {/* <Route path="/search" element={<Search />} /> */}
          <Route path="*" element={<div className="p-10">Page not found</div>} />
        </Routes>
      </AppShell>
    </BrowserRouter>
  );
};

export default App;

