export default function Stats() {

    const stats = [
      "50+ Years Experience",
      "10,000+ Happy Customers",
      "100% BIS Certified",
      "Premium Bridal Collections",
    ];
  
    return (
  
      <section className="section-spacing px-6 md:px-10 bg-black relative overflow-hidden">
  
        {/* GOLD GLOW */}
        <div className="absolute w-96 h-96 bg-yellow-500/10 blur-3xl rounded-full top-0 left-0"></div>
  
        <div className="absolute w-96 h-96 bg-yellow-500/10 blur-3xl rounded-full bottom-0 right-0"></div>
  
        <div className="relative z-10">
  
          {/* SECTION TITLE */}
          <div className="text-center mb-20">
  
            <p className="text-yellow-500 uppercase tracking-[6px] mb-4">
              Why Choose Us
            </p>
  
            <h2 className="text-5xl md:text-6xl font-bold leading-tight">
  
              Trusted By
              <span className="text-yellow-500">
                {" "}Thousands
              </span>
  
            </h2>
  
            <p className="mt-8 text-gray-400 text-xl max-w-3xl mx-auto leading-relaxed">
  
              Shree Ram Jewellers is known for premium craftsmanship,
              trusted quality, and timeless jewellery collections.
  
            </p>
  
          </div>
  
          {/* STATS CARDS */}
          <div className="grid md:grid-cols-4 gap-8">
  
            {stats.map((item, index) => (
  
              <div
                key={index}
                className="bg-[#0a0a0a] border border-yellow-500/20 rounded-[30px] p-10 text-center hover:border-yellow-500 hover:-translate-y-2 transition-all duration-500"
              >
  
                <h3 className="text-2xl text-yellow-500 font-semibold leading-relaxed">
                  {item}
                </h3>
  
              </div>
  
            ))}
  
          </div>
  
        </div>
  
      </section>
    );
  }