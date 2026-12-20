import officer from "../../assets/officer.jpg"

export default function Hero() {
  return (
    <section className="flex min-h-screen flex-col items-center justify-between gap-10 p-4 md:flex-row md:px-16">
      <div className="max-w-xl space-y-6">
        <h1 className="text-4xl  font-semibold leading-tight md:text-5xl">
Build Your Career <br /> Unlock New Opportunities
        </h1>

        <p className="text-gray-600">
       Your career deserves the right tools. From creating standout resumes to preparing for your next interview, MJToolz makes every step of your job search easier, smarter, and more effective
        </p>

        <a
          href="#"
          className="inline-block rounded-lg bg-black px-6 py-3 font-medium text-white transition hover:bg-gray-800"
        >
          Get Started
        </a>
      </div>

      <div className="w-full max-w-lg md:max-w-xl">
        <img src={officer} alt="Professional officer illustration" className="w-full" />
      </div>
    </section>
  );
}