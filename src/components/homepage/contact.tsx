export default function Contact(){
    return (
        <>
<div className="flex flex-col justify-center p-4 ">
    <div className="bg-slate-200 p-5 min-h-screen w-300 rounded-xl mx-auto">
        <div className="grid grid-cols-2 place-items-center p-4">
            <div className="">
                <h1 className="text-5xl font-bold mb-3">Contact Us</h1>
                <p className="text-gray-600">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Veritatis tenetur atque mollitia nemo, sit quae quod deserunt aliquam maiores sequi dolorem vel asperiores quis quos harum. Eveniet aliquid nostrum ex!</p>

                <div className="mt-6 space-y-3 text-gray-600">
                    <p><i className="fa-solid fa-envelope text-blue-500 mr-3"></i>hello@example.com</p>
                    <p><i className="fa-solid fa-phone text-blue-500 mr-3"></i>+62 812 3456 7890</p>
                    <p><i className="fa-solid fa-location-dot text-blue-500 mr-3"></i>Depok, Jawa Barat</p>
                </div>
            </div>

            <div className="pt-15">
                <form action="" className="space-y-3">
                    <div className="relative">
                        <i className="fa-solid fa-user absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"></i>
                        <input type="text" className="p-3 pl-11 rounded-md bg-white w-100" placeholder="Name..." />
                    </div>
                    <div className="relative">
                        <i className="fa-solid fa-envelope absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"></i>
                        <input type="email" className="p-3 pl-11 rounded-md bg-white w-100" placeholder="Email..." />
                    </div>
                    <div className="relative">
                        <i className="fa-solid fa-phone absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"></i>
                        <input type="tel" className="p-3 pl-11 rounded-md bg-white w-100" placeholder="Phone..." />
                    </div>
                    <div className="relative">
                        <i className="fa-solid fa-message absolute left-4 top-4 text-gray-400"></i>
                        <textarea className="resize-none h-50 w-100 p-3 pl-11 rounded-md bg-white" placeholder="Message..." />
                    </div>
                    <div className="">
                        <button type="submit" className="p-3 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600">
                            <i className="fa-solid fa-paper-plane mr-2"></i>Submit
                        </button>
                    </div>
                </form>
            </div>
        </div>
    </div>
</div>
        
        
        </>
    )
}