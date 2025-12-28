"use client"
import React from 'react';
import Link from 'next/link';

const Navbar = () => {
    const navItems = [
        { name: 'خانه', href: '/' },
        { name: 'ویژگی‌ها', href: '/features' },
        { name: 'بلاگ', href: '/blog' },
        { name: 'تعرفه‌ها', href: '/pricing' },
        { name: 'نظرات', href: '/testimonials' },
        { name: 'ارتباط با ما', href: '/contact' },
    ];

    return (
        <nav className="w-full h-20 flex items-center justify-between px-6 md:px-20 bg-white/80 backdrop-blur-md sticky top-0 z-50 [direction:rtl]">
            <div className="font-['Lalezar'] text-2xl text-black">LOGO</div>

            <div className="hidden md:flex gap-8">
                {navItems.map((item) => (
                    <Link
                        key={item.name}
                        href={item.href}
                        className="font-['Kalameh-Regular'] text-black hover:text-green-600 transition-colors text-base"
                    >
                        {item.name}
                    </Link>
                ))}
            </div>

            <Link href={"/login"} className="bg-[#3f3f3f] text-white px-6 py-2 rounded-xl font-['Kalameh-Regular'] text-sm hover:bg-black transition-all">
                ورود / ثبت‌نام
            </Link>
        </nav>
    );
};

export default Navbar;