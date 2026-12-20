import { useState } from "react";

export default function Faq(){
        const [openFaq,setOpenFaq] = useState(null);

    const faqs = [
               { question: "Is MJToolz free to use?", answer: "Yes! MJToolz provides career tools that you can use to simplify your job search and prepare for new career opportunities." },
            { question: "Can I download my CV or resume as a PDF?", answer: "Yes! You can download your completed CV or resume in PDF format, making it easy to save, share, and submit to potential employers." },
            { question: "Is my personal information safe?", answer: "We value your privacy and aim to keep your personal information secure. Your data should only be used for its intended purpose." },
            { question: "Do I need to create an account to use the tools?", answer: "You don't need an account to use the tools" },

            { question: "Who can use MJToolz", answer: "MJToolz is designed for everyone looking for career opportunities, including students, fresh graduates, job seekers, and professionals who want to take the next step in their careers." },

            
];
    
    return (
        <>
        <div className="flex flex-col justify-center items-center px-4 py-16 md:px-16 min-h-screen">
            <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:items-start max-w-6xl w-full">
                <div className="space-y-4">
                    <h1 className="text-3xl font-bold">Frequently Asked Questions</h1>
                    <p className="text-gray-600">Find answers to common questions about our career tools, resume creation, downloads, and how we help make your job search easier</p>
                </div>

                <div className="space-y-3">
                    {faqs.map((faq,index) => (
                        <div key={index} className="bg-slate-200 rounded-lg">
                            <button
                                onClick={() => setOpenFaq(openFaq === index ? null : index)}
                                className="flex w-full items-center justify-between p-4 text-left font-semibold"
                            >
                                {faq.question}
                                      <i className="fa-solid fa-angle-down"></i>

                            </button>

                            {openFaq === index && (
                                <p className="px-4 pb-4 text-gray-600">{faq.answer}</p>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
        
        </>
    )
}