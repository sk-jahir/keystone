import React from 'react'
import { Layers } from "lucide-react";

const Navbar = () => {
    return (
        <nav className='bg-white sticky top-0'>
            <div className='flex justify-between items-center px-2 py-2 shadow-md lg:px-5 lg:py-3'>
                <div className="inline-flex items-center gap-2 select-none">
                    <Layers size={27} strokeWidth={1.8} className="text-accent size-5 sm:size-6 lg:size-7" />
                    <span className="
                        text-xs font-extrabold uppercase tracking-widest text-primary 
                        sm:text-sm lg:text-lg
                    ">
                        Keystone
                    </span>
                </div>

                <div className='flex gap-5 *:py-2.5 *:px-5 *:rounded-md text-xs font-bold *:cursor-pointer *:lg:text-sm'>
                    <button className='bg-soft border border-gray-500 hidden sm:block'>
                        Sign in
                    </button>

                    <button className='bg-primary text-white'>
                        Get started
                    </button>
                </div>
            </div>
        </nav>
    )
}

export default Navbar
