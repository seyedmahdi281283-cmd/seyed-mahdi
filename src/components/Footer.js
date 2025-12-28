"use client"
import React from 'react';
import Link from 'next/link';

const Footer = () => {
    return (
        <footer className="w-full py-12 px-6 md:px-20 bg-white border-t border-gray-100 [direction:rtl]">
            <div className="max-w-[1440px] mx-auto flex flex-col items-center">
                <h2 className="font-['Lalezar'] text-4xl md:text-[64px] text-black mb-8">LOGO</h2>

                {/* لینک‌های فوتر */}
                <nav className="flex flex-wrap justify-center gap-6 md:gap-16 mb-10">
                    {['بلاگ', 'تعرفه‌ها', 'ارتباط با ما', 'درباره ما'].map((item) => (
                        <Link key={item} href="#" className="font-['Kalameh-Regular'] text-black text-base md:text-xl hover:opacity-70 transition-opacity">
                            {item}
                        </Link>
                    ))}
                </nav>

                <div className="w-full h-px bg-gray-200 mb-6"></div>

                <p className="font-['Kumbh_Sans'] text-[#000000b2] text-xs">
                    ارائه شده توسط سید 🤍
                </p>
            </div>
        </footer>
    );
};

export default Footer;