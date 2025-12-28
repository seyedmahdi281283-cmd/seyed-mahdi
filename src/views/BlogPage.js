import React from 'react';
import BlogCard from '@/components/BlogCard';
import Footer from '@/components/Footer';

const BlogsPage = () => {
    const blogs = [
        {
            id: 1,
            title: "عنوان مقاله اول",
            description: "توضیحات کوتاهی درباره این مقاله و محتوای آن که کاربر را جذب کند...",
            date: "۱۴۰۲/۰۹/۱۵",
            image: "/blog.png"
        },
        // می‌توانید مقالات بیشتری اینجا اضافه کنید
    ];

    return (
        <div className="bg-[#f9f9f9] min-h-screen p-4 sm:p-8">
            <div className="max-w-[1200px] mx-auto">
                <header className="flex justify-between items-center mb-10 [direction:rtl]">
                    <h1 className="font-['Lalezar'] text-3xl sm:text-4xl text-black">وبلاگ‌های آموزشی</h1>
                    <div className="flex gap-2">
                        <img src="/icon.svg" alt="icon" className="w-6 h-6" />
                    </div>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {blogs.map(blog => (
                        <BlogCard key={blog.id} {...blog} />
                    ))}
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default BlogsPage;