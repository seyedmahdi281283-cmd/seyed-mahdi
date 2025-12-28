import React from 'react';
import Navbar from '@/components/Navbar';
import HeroSection from '../components/HeroSection';
import Image from 'next/image';

const HomePage = () => {
  return (
    <div className="w-full bg-white overflow-hidden">
      <Navbar />
      <main>
        <HeroSection />

        {/* بخش ویژگی‌ها (بصورت خلاصه) */}
        <section className="py-20 bg-[#f9f9f9] text-center px-6">
          <h2 className="font-['Lalezar'] text-3xl mb-12">چرا ما را انتخاب کنید؟</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-green-100 rounded-full mx-auto mb-4"></div>
                <h3 className="font-['Lalezar'] text-xl mb-3">ویژگی شماره {i}</h3>
                <p className="font-['Kalameh-Regular'] text-[#8f8f8f] text-sm">توضیحات مربوط به این ویژگی کاربردی در اینجا نوشته می‌شود.</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default HomePage;