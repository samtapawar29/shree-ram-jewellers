import Image from "next/image";

export default function Gallery() {

  const images = [
    "/images/gallery11.jpg",
    "/images/gallery2.jpg",
    "/images/gallery12.jpg",
    "/images/gallery13.jpg",
  ];

  return (

    <section className="section-spacing px-6 md:px-10 bg-[#050505]">

      <div className="text-center mb-20">

        <p className="text-yellow-500 uppercase tracking-[5px]">
          Gallery
        </p>

        <h2 className="text-5xl md:text-6xl font-bold mt-4">
          Jewellery Showcase
        </h2>

      </div>

      <div className="grid md:grid-cols-4 gap-8">

        {images.map((image, index) => (

          <div
            key={index}
            className="overflow-hidden rounded-[30px]"
          >

            <Image
              src={image}
              alt="Jewellery"
              width={500}
              height={700}
              className="h-[450px] object-cover hover:scale-110 transition duration-700"
            />

          </div>

        ))}

      </div>

    </section>
  );
}