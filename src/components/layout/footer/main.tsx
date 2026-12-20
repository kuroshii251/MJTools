export default function Footer(){
    return (
        <>
   <div className="bg-black px-4 py-12 md:px-16">
    <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
        <div className="max-w-100 space-y-3">
            <h1 className="text-white font-bold text-2xl">MJToolz</h1>
            <p className="text-gray-400">Lorem ipsum dolor sit amet consectetur adipisicing elit. Facilis enim quae quas neque delectus dolores ea eaque voluptate, sunt, aliquam veritatis exercitationem temporibus ratione molestias! Harum consequuntur a necessitatibus praesentium!</p>
        </div>

        <div className="space-y-3">
            <h1 className="text-white font-bold text-2xl">Menu</h1>
            <div className="">
                <a href="" className="text-gray-400 font-semibold transition hover:text-white">Homepage</a>
            </div>

            <div className="">
                <a href="" className="text-gray-400 font-semibold transition hover:text-white">Featured</a>
            </div>

            <div className="">
                <a href="" className="text-gray-400 font-semibold transition hover:text-white">FAQ</a>
            </div>
        </div>

        <div className="space-y-3">
            <h1 className="text-white font-bold text-2xl">Resources</h1>
            <div className="">
                <a href="" className="text-gray-400 font-semibold transition hover:text-white">CV Maker</a>
            </div>

            <div className="">
                <a href="" className="text-gray-400 font-semibold transition hover:text-white">Resume Maker</a>
            </div>

            <div className="">
                <a href="" className="text-gray-400 font-semibold transition hover:text-white">Psychological Test</a>
            </div>

            <div className="">
                <a href="" className="text-gray-400 font-semibold transition hover:text-white">Interview Simulation</a>
            </div>

            <div className="">
                <a href="" className="text-gray-400 font-semibold transition hover:text-white">Job Vacancy</a>
            </div>
        </div>
    </div>

    <div className="mt-10 border-t border-gray-800 pt-6 text-sm text-gray-500">
        © 2026 MJToolz. All rights reserved.
    </div>
</div>
        </>
    )
}