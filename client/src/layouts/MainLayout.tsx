import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';

function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-stone-900">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="border-t border-stone-200/80 bg-white mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-stone-500">
          <p className="font-medium text-stone-700">
            Savora — Curated Kitchen Recipes
          </p>
          <p>Crafted with fresh ingredients and MongoDB persistence.</p>
        </div>
      </footer>
    </div>
  );
}

export default MainLayout;

