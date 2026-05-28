export default function Testimonials() {

    const reviews = [
      {
        name: "Rahul Sharma",
        review: "Amazing jewellery collection and excellent service.",
      },
  
      {
        name: "Priya Verma",
        review: "Beautiful bridal collections and premium quality.",
      },
  
      {
        name: "Sneha Patel",
        review: "Trusted jewellery store with elegant designs.",
      },
    ];
  
    return (
  
      <section className="section-spacing px-6 md:px-10 bg-black">
  
        <div className="text-center mb-20">
  
          <p className="text-yellow-500 uppercase tracking-[5px]">
            Testimonials
          </p>
  
          <h2 className="text-5xl md:text-6xl font-bold mt-4">
            What Our Customers Say
          </h2>
  
        </div>
  
        <div className="grid md:grid-cols-3 gap-8">
  
          {reviews.map((item, index) => (
  
            <div
              key={index}
              className="bg-[#0a0a0a] border border-yellow-500/10 rounded-[30px] p-10 hover:border-yellow-500 hover:-translate-y-2 transition-all duration-500"
            >
  
              <div className="flex text-yellow-500 mb-4">
                ★★★★★
              </div>
  
              <h3 className="text-3xl font-bold text-yellow-500">
                {item.name}
              </h3>
  
              <p className="mt-6 text-gray-300 text-lg">
                {item.review}
              </p>
  
            </div>
  
          ))}
  
        </div>
  
      </section>
    );
  }