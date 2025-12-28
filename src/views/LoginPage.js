"use client";
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';
import toast from 'react-hot-toast';

const LoginPage = () => {
    const [rememberMe, setRememberMe] = useState(false);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const router = useRouter();

    const handleLogin = (e) => {
        e.preventDefault();
        if (username === '09123456789' && password === '123456789') {
            toast.success('خوش آمدید امیر عزیز!');
            router.push("/")
        } else {
            toast.error('اطلاعات وارد شده اشتباه است!');
        }
    };

    return (
        <main className="bg-white w-full min-h-screen flex items-center justify-center relative overflow-x-hidden font-['Kalameh-Regular',Helvetica]">
            <div className="flex flex-col lg:flex-row w-full h-full lg:max-w-[1440px] lg:min-h-[1024px] p-4 sm:p-6 lg:p-5 gap-4 sm:gap-6">

                {/* بخش تصویر سمت چپ (فقط در دسکتاپ) */}
                <section className="hidden lg:flex flex-1 bg-[#c0e4de] rounded-[0px_20px_20px_0px] items-center justify-center animate-fade-in">
                    <img
                        className="w-full max-w-[594px] h-auto px-8"
                        alt="Login illustration"
                        src="/11608454-4673524-1.svg"
                    />
                </section>

                {/* بخش فرم ورود */}
                <section className="flex-1 bg-white flex items-center justify-center py-8 sm:py-12 lg:py-0 animate-fade-in [animation-delay:200ms]">
                    <div className="w-full max-w-[329px] px-4 sm:px-0 flex flex-col gap-4 sm:gap-6">

                        <header className="flex flex-col gap-2 sm:gap-3.5 text-center animate-fade-in [animation-delay:400ms]">
                            <h1 className="font-['Lalezar'] text-black text-2xl sm:text-[28px] [direction:rtl]">وارد شوید</h1>
                            <p className="text-[#4f4f4f] text-base sm:text-xl [direction:rtl]">برای ورود اطلاعات زیر را وارد کنید</p>
                        </header>

                        <form className="flex flex-col gap-4 sm:gap-6" onSubmit={(e) => e.preventDefault()}>

                            {/* فیلد شماره تلفن */}
                            <div className="flex flex-col gap-2 sm:gap-[9px] animate-fade-in [animation-delay:600ms]">
                                <label className="text-right text-[#181818] text-base [direction:rtl]" htmlFor="phone">شماره تلفن</label>
                                <input
                                    type="tel"
                                    id="phone"
                                    onChange={(e) => setUsername(e.target.value)}
                                    placeholder="شماره تلفن خود را وارد کنید"
                                    className="h-12 bg-[#ededed] rounded-xl border-0 text-right px-3 text-[#8f8f8f] text-xs focus:ring-2 focus:ring-gray-400 outline-none [direction:rtl]"
                                />
                            </div>

                            {/* فیلد گذرواژه */}
                            <div className="flex flex-col gap-2 sm:gap-[9px] animate-fade-in [animation-delay:700ms]">
                                <label className="text-right text-[#181818] text-base [direction:rtl]" htmlFor="password">گذرواژه</label>
                                <input
                                    type="password"
                                    id="password"
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="گذرواژه خود را وارد کنید"
                                    className="h-12 bg-[#ededed] rounded-xl border-0 text-right px-3 text-[#8f8f8f] text-xs focus:ring-2 focus:ring-gray-400 outline-none [direction:rtl]"
                                />
                            </div>

                            {/* فراموشی رمز و منو بخاطر بسپار */}
                            <div className="flex flex-col-reverse sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0 animate-fade-in [animation-delay:800ms]">
                                <Link href={"/forgot-password"} type="button" className="text-[#0065ff] text-xs hover:underline [direction:rtl]">فراموشی رمز عبور؟</Link>

                                <div className="flex items-center gap-1.5 cursor-pointer" onClick={() => setRememberMe(!rememberMe)}>
                                    <label className="text-[#5f5f5f] text-xs cursor-pointer [direction:rtl]">منو بخاطر بسپار</label>
                                    <div className={`w-[15px] h-[15px] rounded-[3px] transition-colors ${rememberMe ? 'bg-[#3f3f3f]' : 'bg-[#dcdcdc]'}`}>
                                        {rememberMe && <span className="text-white text-[10px] flex justify-center">✓</span>}
                                    </div>
                                </div>
                            </div>

                            {/* دکمه ورود */}
                            <button
                                className="h-11 sm:h-12 bg-[#3f3f3f] hover:bg-[#2f2f2f] text-white rounded-xl text-sm sm:text-base transition-colors animate-fade-in [animation-delay:900ms]"
                                type="submit"
                                onClick={handleLogin}
                            >
                                ورود
                            </button>

                            <p className="text-center text-xs animate-fade-in [animation-delay:1000ms] [direction:rtl]">
                                <span className="text-black">آیا حساب کاربری ندارید؟ </span>
                                <Link href={"/register"} type="button" className="text-[#0036f7] text-sm hover:underline">ساخت حساب</Link>
                            </p>
                        </form>
                    </div>
                </section>
            </div>

            <footer className="absolute bottom-4 left-1/2 -translate-x-1/2 font-['Kumbh_Sans'] text-[#000000b2] text-[10px] sm:text-xs text-center">
                ارائه شده توسط سید 🤍
            </footer>
        </main>
    );
};

export default LoginPage;