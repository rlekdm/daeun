import { Outlet } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import AuthModals from '../components/auth/AuthModals';

export default function MainLayout() {
  return (
    <div className="relative font-sans antialiased text-gray-900 bg-canvas">
      <AuthModals />
      <div className="w-full min-h-screen flex flex-col">
        <Header />
        <Outlet />
        <Footer />
      </div>
    </div>
  );
}
