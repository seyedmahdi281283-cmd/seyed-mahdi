"use client";
import Link from 'next/link';
import React from 'react';

const ForgotPassword = ({ onNavigate }) => {
    return (
        <main className="bg-white w-full min-h-screen flex items-center justify-center font-['Kalameh-Regular'] [direction:rtl]">
            <div className="w-full max-w-[329px] px-4 flex flex-col gap-6 animate-fade-in">
                <header className="text-center">
                    <h1 className="font-['Lalezar'] text-2xl">بازیابی رمز عبور</h1>
                    <p className="text-[#4f4f4f] text-sm mt-2">شماره تلفن خود را وارد کنید تا کد تایید ارسال شود</p>
                </header>

                <div className="flex flex-col gap-4">
                    <input type="tel" placeholder="شماره تلفن" className="h-12 bg-[#ededed] rounded-xl px-4 outline-none" />
                    <button className="h-12 bg-[#3f3f3f] text-white rounded-xl hover:bg-black">ارسال کد</button>
                    <Link href={"/login"} className="text-[#8f8f8f] text-sm hover:text-black">بازگشت به ورود</Link>
                </div>
            </div>
        </main>
    );
};

export default ForgotPassword;