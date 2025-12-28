import Footer from '@/components/Footer';
import React from 'react';

const BlogDetail = () => {
    return (
        <div className="flex flex-col min-h-screen bg-white [direction:rtl]">
            {/* هدر مقاله */}
            <header className="py-10 px-4 md:px-20 bg-gray-50 flex flex-col items-center">
                <h1 className="font-['Lalezar'] text-3xl md:text-5xl text-black mb-6 text-center leading-tight">
                    عنوان اصلی مقاله شما در اینجا قرار می‌گیرد
                </h1>
                <div className="flex gap-4 text-[#8f8f8f] text-sm font-['Kalameh-Regular']">
                    <span>تاریخ انتشار: ۱۴۰۲/۰۹/۲۰</span>
                    <span>•</span>
                    <span>زمان مطالعه: ۱۰ دقیقه</span>
                </div>
            </header>

            {/* محتوای اصلی */}
            <main className="max-w-4xl mx-auto px-6 py-12 flex flex-col gap-8">
                {/* تصویر شاخص (فقط نگهدارنده) */}
                <img src={"/blog.png"} alt={""} className="w-full h-48 object-cover rounded-xl" />


                <article className="font-['Kalameh-Regular'] text-[#3f3f3f] text-lg leading-9 text-justify">
                    <p>
                        در این بخش متن اصلی مقاله قرار می‌گیرد. با استفاده از تگ‌های مناسب می‌توانید ساختار محتوایی خود را مدیریت کنید.
                        این کدها بر اساس استایل‌های Tailwind موجود در فایل‌های CSS ارسالی شما تنظیم شده‌اند.
                    </p>

                    <h2 className="font-['Lalezar'] text-2xl text-black mt-8 mb-4">زیرعنوان اول مقاله</h2>
                    <p>
                        توضیحات تکمیلی و پاراگراف‌های بعدی در این قسمت قرار می‌گیرند تا خوانایی محتوا حفظ شود.
                    </p>
                </article>

                {/* بخش اشتراک‌گذاری و برچسب‌ها */}
                <footer className="border-t border-gray-100 pt-8 mt-8 flex flex-wrap justify-between items-center">
                    <div className="flex gap-2">
                        <span className="bg-gray-100 px-3 py-1 rounded-full text-xs text-[#5f5f5f]">#آموزش</span>
                        <span className="bg-gray-100 px-3 py-1 rounded-full text-xs text-[#5f5f5f]">#تکنولوژی</span>
                    </div>
                    <div className="flex gap-4">
                        {/* آیکون‌های شبکه‌های اجتماعی */}
                        <button className="text-gray-400 hover:text-blue-600 transition-colors">اشتراک‌گذاری</button>
                    </div>
                </footer>

                <Footer />
            </main>
        </div>
    );
};

export default BlogDetail;