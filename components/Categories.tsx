import Image from "next/image";

export default function Categories() {

  const categories = [
    {
      title: "Bridal Collection",
      image: "/images/gallery5.jpg",
    },

    {
      title: "Diamond Rings",
      image: "/images/gallery6.jpg",
    },

    {
      title: "Luxury Bangles",
      image: "/images/gallery8.jpg",
    },

    {
      title: "Gold Necklaces",
      image: "/images/gallery9.jpg",
    },
  ];

  return (

    <section
      id="collections"
      className="section-spacing px-6 md:px-10 bg-[#050505]"
    >

      <div className="text-center mb-20">

        <p className="text-yellow-500 uppercase tracking-[5px]">
          Categories
        </p>

        <h2 className="text-5xl md:text-6xl font-bold mt-4">
          Explore Collections
        </h2>

      </div>

      <div className="grid md:grid-cols-4 gap-8">

        {categories.map((item, index) => (

          <div
            key={index}
            className="relative overflow-hidden rounded-[30px] group"
          >

            <Image
              src={item.image}
              alt={item.title}
              width={500}
              height={700}
              className="h-[500px] object-cover group-hover:scale-110 transition duration-700"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>

            <div className="absolute bottom-8 left-8">

              <h3 className="text-3xl font-bold text-white">
                {item.title}
              </h3>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}