import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { 
  LuLayoutDashboard, LuLayers, LuTags, LuWarehouse, LuShoppingBag, 
  LuShoppingCart, LuUsers, LuTruck, LuCreditCard, LuWallet, 
  LuReceipt, LuChartBar, LuUserCog, LuSettings, LuChevronDown 
} from 'react-icons/lu';

const Sidebar = () => {
  const [openMenu, setOpenMenu] = useState(null);
  const location = useLocation();

  const toggleMenu = (index) => {
    setOpenMenu(openMenu === index ? null : index);
  };

  const menuItems = [
    { name: 'داشبورد', path: '/', icon: <LuLayoutDashboard size={20} /> },
    {
      name: 'مدیریت پارچه‌ها',
      icon: <LuLayers size={20} />,
      subItems: [
        { name: 'لیست پارچه‌ها', path: '/product' },
        { name: 'ثبت پارچه جدید', path: '/product/ProductCreate' },
      ]
    },
    { name: 'دسته‌بندی پارچه‌ها', path: '/catagroies', icon: <LuTags size={20} /> },
    {
      name: 'مدیریت انبار',
      icon: <LuWarehouse size={20} />,
      subItems: [
        { name: 'انبار', path: '/inventory' },
        { name: 'مدیریت طاقه‌ها و رول‌ها', path: '/inventory/rules' },
        { name: 'ورود و خروج پارچه', path: '/inventory/movments' },
        { name: 'اصلاح موجودی', path: '/inventory/adjustments' },
        { name: 'پارچه‌های کم‌موجود', path: '/inventory/low_stuck' },
      ]
    },
    {
      name: 'مدیریت فروش',
      icon: <LuShoppingBag size={20} />,
      subItems: [
        { name: 'لیست فروش‌ها', path: '/sales' },
        { name: 'ثبت فروش', path: '/sales/SalesCreate' },
        { name: 'جزئیات فروش', path: '/sales/detailSales' },
      ]
    },
    {
      name: 'مدیریت خرید',
      icon: <LuShoppingCart size={20} />,
      subItems: [
        { name: 'لیست خریدها', path: '/purchases' },
        { name: 'ثبت خرید', path: '/purchases/purchasesCreate' },
        { name: 'جزئیات خرید', path: '/purchases/detail_Purchesas' },
      ]
    },
    {
      name: 'مدیریت مشتریان',
      icon: <LuUsers size={20} />,
      subItems: [
        { name: 'لیست مشتریان', path: '/customers' },
        { name: 'ثبت مشتری جدید', path: '/customers/customersCreat' },
        { name: 'جزئیات مشتری', path: '/customers/detail_customers' },
        { name: 'تراکنش‌های مشتریان', path: '/customers/transactions' },
      ]
    },
    {
      name: 'مدیریت تامین‌کنندگان',
      icon: <LuTruck size={20} />,
      subItems: [
        { name: 'لیست تامین‌کنندگان', path: '/suppliers' },
        { name: 'ثبت تامین‌کننده', path: '/suppliers/SuppliersCreate' },
        { name: 'تراکنش‌های تامین‌کننده', path: '/suppliers/transections' },
      ]
    },
    { name: 'مدیریت پرداخت‌ها', path: '/payments', icon: <LuCreditCard size={20} /> },
    { name: 'مدیریت حساب‌ها', path: '/accounts', icon: <LuWallet size={20} /> },
    { name: 'مدیریت هزینه‌ها', path: '/expenses', icon: <LuReceipt size={20} /> },
    { name: 'گزارش‌ها', path: '/reports', icon: <LuChartBar size={20} /> },
    { name: 'مدیریت کاربران', path: '/users', icon: <LuUserCog size={20} /> },
    { name: 'تنظیمات سیستم', path: '/settings', icon: <LuSettings size={20} /> },
  ];

  return (
    <div className="h-full flex flex-col justify-between bg-slate-900 text-slate-200 p-4 select-none border-l border-slate-800 overflow-y-auto">
      <div>
        {/* لوگو */}
        <div className="flex justify-center items-center gap-3 px-2 py-4 border-b border-slate-800/80 mb-6">
          <div className="bg-blue-600 p-2 rounded-xl text-white shadow-lg shadow-blue-600/30">
            <LuLayers size={24} />
          </div>
        </div>

        {/* لیست منوها */}
        <nav className="space-y-1.5">
          {menuItems.map((item, index) => {
            const isSubActive = item.subItems?.some(sub => location.pathname === sub.path);
            const isOpen = openMenu === index;

            if (item.subItems) {
              return (
                <div key={index} className="space-y-1">
                  <button
                    onClick={() => toggleMenu(index)}
                    className={`w-full flex items-center justify-between px-2 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                      isSubActive || isOpen
                        ? 'bg-slate-800 text-white'
                        : 'text-slate-400 hover:bg-slate-800/70 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className={isSubActive ? 'text-blue-500' : ''}>{item.icon}</span>
                      <span>{item.name}</span>
                    </div>
                    <LuChevronDown
                      size={16}
                      className={`transition-transform duration-200 ${isOpen ? 'rotate-180 text-blue-500' : ''}`}
                    />
                  </button>

                  {/* زیرمنوها */}
                  {isOpen && (
                    <div className="pr-8 pl-2 space-y-1 border-r border-slate-800 mr-5 my-1">
                      {item.subItems.map((sub, subIndex) => (
                        <NavLink
                          key={subIndex}
                          to={sub.path}
                          end
                          className={({ isActive }) =>
                            `block px-1 py-2 rounded-lg text-xs font-medium transition-all duration-200 ${
                              isActive
                                ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                                : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
                            }`
                          }
                        >
                          {sub.name}
                        </NavLink>
                      ))}
                    </div>
                  )}
                </div>
              );
            }

            return (
              <NavLink
                key={index}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                      : 'text-slate-400 hover:bg-slate-800/70 hover:text-white'
                  }`
                }
              >
                {item.icon}
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* بخش پایینی */}
      <div className="pt-4 border-t border-slate-800/80 space-y-3 mt-6">
        {/* جایگاه پروفایل یا خروج */}
      </div>
    </div>
  );
};

export default Sidebar;
