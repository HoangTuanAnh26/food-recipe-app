import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/layout/header';
import Footer from './components/layout/footer/footer';
import Category from './views/category/category';

import CategoryDetail from './views/category/categoryDetail';
import { Navigate } from 'react-router-dom';


const App: React.FC = () => {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className='flex-1'>
          <Routes>
            <Route path="/" element={<Navigate to="/categories" replace />} />
            <Route path="/categories" element={<Category />} />
            <Route path="/categories/:name" element={<CategoryDetail />} />
            <Route path="*" element={<div className="p-10">Page not found</div>} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
};

export default App;
