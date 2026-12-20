export default function Featured(){
    return (
        <>
<div className="min-h-screen px-4 py-16 md:px-16">
    <h1 className="font-bold text-center text-5xl mb-12">Featured</h1>

    <div className="flex  gap-6 justify-center items-stretch">
         <a href="/featured/cv-maker" className="bg-slate-200 p-5 rounded-lg max-w-100 space-y-4 transition hover:shadow-lg hover:-translate-y-1">
            <div className=" border-black bg-white rounded-lg w-14 h-14 flex items-center justify-center">
                <i className="fa-solid fa-file text-2xl"></i>
            </div>

            <div className="space-y-2">
                <h1 className="font-bold text-3xl">CV Maker</h1>
                <p className="text-gray-600">Create a professional CV that highlights your skills, experience, and achievements. Customize your information with ready-to-use templates and build a compelling CV that helps you make a strong first impression on potential employers.</p>
            </div>
        </a>

           <a href="/featured/resume-maker" className="bg-slate-200 p-5 rounded-lg max-w-100 space-y-4 transition hover:shadow-lg hover:-translate-y-1">
            <div className=" bg-white border-black rounded-xl w-14 h-14 flex items-center justify-center">
                           <i className="fa-regular fa-file text-2xl"></i>

            </div>

            <div className="space-y-2">
                <h1 className="font-bold text-3xl">Resume Maker</h1>
                <p className="text-gray-600">Build a resume that gets noticed by recruiters. Organize your work experience, education, and qualifications into a clean and professional layout, making it easier to showcase your strengths and stand out in the competitive job market.</p>
            </div>
        </a>

   <a href="/featured/psychological-test" className="bg-slate-200 p-5 rounded-lg max-w-100 space-y-4 transition hover:shadow-lg hover:-translate-y-1">
            <div className="bg-white border-black rounded-xl w-14 h-14 flex items-center justify-center">
<i className="fa-solid fa-square-poll-horizontal text-2xl"></i>        
    </div>

            <div className="space-y-2">
                <h1 className="font-bold text-3xl">Psychological Test</h1>
                <p className="text-gray-600">Prepare yourself for the recruitment process with interactive psychological tests. Practice various types of assessments, improve your problem-solving skills, and become more familiar with the challenges commonly found in job selection processes.</p>
            </div>
        </a>
    </div>
    <div className="flex flex-col justify-center items-center mt-3">
        <a href="/featured" className="bg-gray-800 p-3  text-lg rounded-lg text-white text-center w-80 font-semibold">View More</a>

    </div>
</div>
        
        </>
    )
}