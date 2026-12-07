import type { ReactNode } from 'react';
import Header from './header';
import Footer from './footer/footer';
import NavRail from './navigation/navRail';
import TabBar from './navigation/tabBar';

const AppShell: React.FC<{ children: ReactNode }> = ({ children }) => (
  <div className="min-h-screen flex flex-col rail:pl-24 xl:pl-0">
    <Header />
    <NavRail />
    <main className="flex-1 pb-16 rail:pb-0">{children}</main>
    <Footer />
    <TabBar />
  </div>
);

export default AppShell;