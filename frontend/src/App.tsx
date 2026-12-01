import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import Header from './components/layout/header';
import Footer from './components/layout/footer/footer';


const App: React.FC = () => {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className='flex-1'>{/* nội dung trang */}</main>
        <Footer />
      </div>
    </BrowserRouter>
  );
};

export default App;
