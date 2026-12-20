import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './sidebar';

const Layouts = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <main className="w-full min-h-screen flex flex-col md:flex-row relative">
      
      {/* هدر مخصوص موبایل برای دکمه باز کردن منو */}
      <div className="md:hidden flex items-center justify-between bg-blue-800 text-white p-4">
        <span className="font-bold text-lg">پنل مدیریت</span>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 rounded bg-blue-700 hover:bg-blue-600 focus:outline-none"
        >
          {isOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* پس‌زمینه تیره (Overlay) هنگام باز بودن منو در موبایل */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
        />
      )}

      {/* بخش سایدبار */}
      <aside
        className={`
          fixed md:static inset-y-0 right-0 z-40
          w-64 md:w-64 lg:w-72 min-h-screen bg-blue-800 text-white
          transform transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : 'translate-x-full md:translate-x-0'}
        `}
      >
        <Sidebar closeSidebar={() => setIsOpen(false)} />
      </aside>

      {/* بخش محتوای اصلی */}
      <section className="flex-1 min-h-screen bg-amber-200 p-4">
        <Outlet />
      </section>

    </main>
  );
};

export default Layouts;
