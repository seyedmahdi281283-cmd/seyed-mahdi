import React from 'react';
import Link from 'next/link';

const BlogCard = ({ image, title, description, date }) => {
    console.log("Image => ", image);
    return (
        <div className="flex flex-col gap-4 bg-white rounded-2xl shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-300">
            <img src={image} alt={title} className="w-full h-48 object-cover" />
            <div className="p-4 flex flex-col gap-2 [direction:rtl]">
                <h3 className="font-['Lalezar'] text-xl text-black">{title}</h3>
                <p className="font-['Kalameh-Regular'] text-[#5f5f5f] text-sm leading-6">
                    {description}
                </p>
                <div className="flex justify-between items-center mt-2">
                    <span className="text-[#8f8f8f] text-xs">{date}</span>
                    <Link href={"/blog/details"} className="text-[#0065ff] text-sm font-bold hover:underline">
                        ادامه مطلب
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default BlogCard;