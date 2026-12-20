import Footer from "../components/layout/footer/main";
import Navbar from "../components/layout/navbar/main";

export default function FeaturedPage(){
    return (
        <>
        <Navbar/>
<div className="min-h-screen px-4 py-16 md:px-16">
    <h1 className="font-bold text-center text-5xl mb-12">Featured</h1>

    <div className="flex flex-wrap  gap-6 justify-center items-stretch">
        <a href="/featured/cv-maker" className="bg-slate-200 p-5 rounded-lg max-w-100 space-y-4 transition hover:shadow-lg hover:-translate-y-1">
            <div className=" border-black bg-white rounded-lg w-14 h-14 flex items-center justify-center">
                <i className="fa-solid fa-file text-2xl"></i>
            </div>

            <div className="space-y-2">
                <h1 className="font-bold text-3xl">CV Maker</h1>
                <p className="text-gray-600">Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellat sint sed laudantium labore voluptas reiciendis corporis? Sapiente nesciunt dolor optio alias, molestias omnis voluptatem similique voluptas harum explicabo vero possimus?</p>
            </div>
        </a>

           <a href="/featured/resume-maker" className="bg-slate-200 p-5 rounded-lg max-w-100 space-y-4 transition hover:shadow-lg hover:-translate-y-1">
            <div className=" bg-white border-black rounded-xl w-14 h-14 flex items-center justify-center">
                           <i className="fa-regular fa-file text-2xl"></i>

            </div>

            <div className="space-y-2">
                <h1 className="font-bold text-3xl">Resume Maker</h1>
                <p className="text-gray-600">Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellat sint sed laudantium labore voluptas reiciendis corporis? Sapiente nesciunt dolor optio alias, molestias omnis voluptatem similique voluptas harum explicabo vero possimus?</p>
            </div>
        </a>

   <a href="/featured/psychological-test" className="bg-slate-200 p-5 rounded-lg max-w-100 space-y-4 transition hover:shadow-lg hover:-translate-y-1">
            <div className="bg-white border-black rounded-xl w-14 h-14 flex items-center justify-center">
<i className="fa-solid fa-square-poll-horizontal text-2xl"></i>        
    </div>

            <div className="space-y-2">
                <h1 className="font-bold text-3xl">Psychological Test</h1>
                <p className="text-gray-600">Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellat sint sed laudantium labore voluptas reiciendis corporis? Sapiente nesciunt dolor optio alias, molestias omnis voluptatem similique voluptas harum explicabo vero possimus?</p>
            </div>
        </a>

   <a href="/featired/job-vacancy" className="bg-slate-200 p-5 rounded-lg max-w-100 space-y-4 transition hover:shadow-lg hover:-translate-y-1">
            <div className="bg-white border-black rounded-xl w-14 h-14 flex items-center justify-center">
                <i className="fa-solid fa-briefcase text-2xl"></i>
            </div>

            <div className="space-y-2">
                <h1 className="font-bold text-3xl">Job Vacancy</h1>
                <p className="text-gray-600">Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellat sint sed laudantium labore voluptas reiciendis corporis? Sapiente nesciunt dolor optio alias, molestias omnis voluptatem similique voluptas harum explicabo vero possimus?</p>
            </div>
        </a>
                <a href="/featured/interview-simulation" className="bg-slate-200 p-5 rounded-lg max-w-100 space-y-4 transition hover:shadow-lg hover:-translate-y-1">
                    
            <div className="bg-white rounded-xl w-14 h-14 flex items-center justify-center">
<i className="fa-solid fa-podcast text-2xl"></i>
            </div>

            <div className="space-y-2">
                <h1 className="font-bold text-3xl">Interview Simulation</h1>
                <p className="text-gray-600">Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellat sint sed laudantium labore voluptas reiciendis corporis? Sapiente nesciunt dolor optio alias, molestias omnis voluptatem similique voluptas harum explicabo vero possimus?</p>
            </div>
        </a>
    </div>
</div>
        <Footer/>
        
        
        </>
    )
}