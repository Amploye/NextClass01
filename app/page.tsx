import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Stats from "@/components/Stats";

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      <Stats />
      <Services />
      
      {/* Registration Section Placeholder */}
      <section id="registration" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-8 text-gray-900">
            Ready to <span className="text-saylani-green">Start Your Journey</span>?
          </h2>
          <p className="text-xl text-gray-600 mb-10 max-w-3xl mx-auto">
            Registration is now open for our upcoming batches. Don't miss this opportunity to transform your career with free IT education.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <button className="bg-saylani-green hover:bg-saylani-green-hover text-white px-10 py-4 rounded-xl font-bold text-xl transition-all shadow-xl hover:shadow-2xl">
              Apply Now
            </button>
            <button className="border-2 border-saylani-green text-saylani-green hover:bg-saylani-green hover:text-white px-10 py-4 rounded-xl font-bold text-xl transition-all shadow-lg">
              Check Status
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
