import Image from 'next/image';
import React from 'react';

const HeroSection = () => {
    return (
        <section className="w-full py-16 px-6 md:px-20 flex flex-col md:flex-row items-center gap-10 [direction:rtl]">
            <div className="flex-1 flex flex-col gap-6">
                <h1 className="font-['Lalezar'] text-4xl md:text-6xl text-black leading-tight">
                    بهترین راه برای مدیریت <br /> <span className="text-green-600">پروژه‌های شما</span>
                </h1>
                <p className="font-['Kalameh-Regular'] text-[#5f5f5f] text-lg md:text-xl leading-8 max-w-lg">
                    با استفاده از ابزارهای هوشمند ما، بهره‌وری تیم خود را چندین برابر کنید و تمام امور را در یک جا مدیریت کنید.
                </p>
                <div className="flex gap-4 mt-4">
                    <button className="h-12 px-8 bg-[#3f3f3f] text-white rounded-xl font-bold hover:shadow-lg transition-all">
                        شروع رایگان
                    </button>
                    <button className="h-12 px-8 border border-gray-300 rounded-xl font-bold hover:bg-gray-50 transition-all">
                        مشاهده دمو
                    </button>
                </div>
            </div>

            <div className="flex-1 w-full aspect-video bg-gray-100 rounded-[40px] flex items-center justify-center">
                {/* تصویر یا ویدئو در اینجا قرار می‌گیرد */}
                <Image src="/admin-bro-1.svg" alt="feature" width={500} height={500} />
                {/* <div className="text-gray-400 font-['Lalezar'] text-xl">Main Illustration Placeholder</div> */}
            </div>
        </section>
    );
};

export default HeroSection;