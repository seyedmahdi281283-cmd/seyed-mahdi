"use client"
import React from 'react';
import Link from 'next/link';

const RegisterPage = ({ onNavigate }) => {
    return (
        <main className="bg-white w-full min-h-screen flex items-center justify-center relative font-['Kalameh-Regular'] [direction:rtl]">
            <div className="w-full max-w-[329px] px-4 flex flex-col gap-6 animate-fade-in">
                <header className="text-center">
                    <h1 className="font-['Lalezar'] text-2xl text-black">ساخت حساب کاربری</h1>
                    <p className="text-[#4f4f4f] text-sm mt-2">اطلاعات خود را برای ثبت‌نام وارد کنید</p>
                </header>

                <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
                    <div className="flex flex-col gap-2">
                        <label className="text-right text-[#181818]">نام و نام خانوادگی</label>
                        <input type="text" placeholder="نام خود را وارد کنید" className="h-12 bg-[#ededed] rounded-xl px-4 outline-none focus:ring-2 focus:ring-gray-300" />
                    </div>
                    <div className="flex flex-col gap-2">
                        <label className="text-right text-[#181818]">شماره تلفن</label>
                        <input type="tel" placeholder="۰۹..." className="h-12 bg-[#ededed] rounded-xl px-4 outline-none focus:ring-2 focus:ring-gray-300" />
                    </div>
                    <div className="flex flex-col gap-2">
                        <label className="text-right text-[#181818]">گذرواژه</label>
                        <input type="password" placeholder="******" className="h-12 bg-[#ededed] rounded-xl px-4 outline-none focus:ring-2 focus:ring-gray-300" />
                    </div>

                    <button className="h-12 bg-[#3f3f3f] text-white rounded-xl mt-4 hover:bg-black transition-colors">ثبت‌نام</button>

                    <p className="text-center text-xs">
                        قبلاً ثبت‌نام کرده‌اید؟
                        <Link href={"/login"} className="text-[#0036f7] mr-1 hover:underline">ورود</Link>
                    </p>
                </form>
            </div>
        </main>
    );
};

export default RegisterPage;