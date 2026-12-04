import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/layout/header';
import Footer from './components/layout/footer/footer';
import Category from './views/category/category';

import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from './app/hooks';
import { fetchCategories } from './features/category/categoryThunks';


const App: React.FC = () => {
  const dispatch = useAppDispatch();
  const list = useAppSelector((state) => state.category.list);

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  console.log(list.status, list.items.length);
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className='flex-1'>
          <Routes>
            <Route path="/categories" element={<Category />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
};

export default App;
