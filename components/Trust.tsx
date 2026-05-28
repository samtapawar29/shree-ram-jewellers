export default function Trust() {

    const items = [
      "100% BIS Certified",
      "Lifetime Exchange",
      "Premium Craftsmanship",
      "Trusted Jewellery Store",
    ];
  
    return (
  
      <section className="bg-black section-spacing px-10">
  
        <div className="grid md:grid-cols-4 gap-8">
  
          {items.map((item, index) => (
  
            <div
              key={index}
              className="border border-yellow-500/20 rounded-[30px] p-10 text-center hover:border-yellow-500 transition"
            >
  
              <h3 className="text-2xl text-yellow-500 font-semibold">
                {item}
              </h3>
  
            </div>
  
          ))}
  
        </div>
  
      </section>
    );
  }