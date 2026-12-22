import React from 'react';

const Dashbord = () => {
  return (
    <section className="w-full min-h-screen bg-slate-100 p-4" dir="rtl">
      <div className="relative w-full h-32 rounded-2xl overflow-hidden bg-gradient-to-l from-[#10255a] via-[#1b3a82] to-[#1e3a8a] shadow-lg flex items-center justify-center">
        <div className="relative z-20 text-center px-4">
          <h1 className="text-white font-extrabold text-lg sm:text-2xl md:text-[25px] tracking-tight drop-shadow">
            به سیستم مدیریتی <span className="text-amber-400">تکه فروشی</span> خوش آمدید!
          </h1>
          <p className="text-slate-200/90 text-xs sm:text-sm md:text-base mt-2 font-medium"> مدیریت هوشمند فروش، خرید و موجودی پارچه‌ها</p>
        </div>

        <div className="absolute left-0 top-0 h-full w-2/5 sm:w-1/3 overflow-hidden z-10">
          <img src='12.jpg' className="w-full h-full object-cover object-center opacity-80"/>
          <div className="absolute inset-0 bg-gradient-to-l from-[#1b3a82] via-[#1b3a82]/70 to-transparent"></div>
        </div>

      </div>
    </section>
  );
};

export default Dashbord;
