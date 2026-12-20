import { useState } from "react";

export default function Navbar(){
    const [openNav,setOpenNav] = useState(false);

    return (
        <>
        <div className="sticky top-0 z-50 border-b border-gray-100 bg-white">
            <div className="flex items-center justify-between p-5 md:px-16">
                <div className="">
                    <h1 className="font-bold text-2xl text-black">MJTools</h1>
                </div>

                {/* menu desktop */}
                <div className="hidden items-center gap-8 md:flex">
                    <div className="">
                        <a href="" className="font-semibold text-black transition hover:text-blue-600">Home</a>
                    </div>

                    <div className="">
                        <a href="" className="font-semibold text-black transition hover:text-blue-600">Featured</a>
                    </div>

                    <div className="">
                        <a href="" className="font-semibold text-black transition hover:text-blue-600">About</a>
                    </div>

                    <div className="">
                        <a href="" className="font-semibold text-black transition hover:text-blue-600">FAQ</a>
                    </div>

                    <div className="">
                        <a href="" className="font-semibold text-black transition hover:text-blue-600">Contact</a>
                    </div>

                    <div className="">
                        <a href="" className="font-semibold text-black transition hover:text-blue-600">Blog</a>
                    </div>
                </div>

                <button onClick={() => setOpenNav(!openNav)} className="text-2xl text-black md:hidden" aria-label="Toggle menu">
                </button>
            </div>

            {openNav && (
                <div className="flex flex-col gap-4 border-t border-gray-100 p-5 md:hidden">
                    <a href="" className="font-semibold text-black">Home</a>
                    <a href="" className="font-semibold text-black">Featured</a>
                    <a href="" className="font-semibold text-black">About</a>
                    <a href="" className="font-semibold text-black">FAQ</a>
                    <a href="" className="font-semibold text-black">Contact</a>
                    <a href="" className="font-semibold text-black">Blog</a>
                    <a href="" className="w-fit rounded-md bg-blue-600 px-5 py-2 font-semibold text-white">Login</a>
                </div>
            )}
        </div>
        </>
    )
}