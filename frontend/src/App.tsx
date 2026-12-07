import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Category from './views/category/category';
import AppShell from './components/layout/appShell';
import CategoryDetail from './views/category/categoryDetail';

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <main className='flex-1'>
          <AppShell>
            <Routes>
              <Route path="/" element={<Navigate to="/categories" replace />} />
              <Route path="/categories" element={<Category />} />
              <Route path="/categories/:name" element={<CategoryDetail />} />
              <Route path="*" element={<div className="p-10">Page not found</div>} />
            </Routes>
          </AppShell>
        </main>
      </div>
    </BrowserRouter>
  );
};

export default App;
