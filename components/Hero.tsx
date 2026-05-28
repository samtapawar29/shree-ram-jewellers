"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
  return (

    <section
      id="home"
      className="min-h-screen bg-black text-white flex items-center px-6 md:px-10 relative overflow-hidden pt-32"
    >

      <div className="absolute w-96 h-96 bg-yellow-500/20 blur-3xl rounded-full top-10 left-10"></div>

      <div className="grid md:grid-cols-2 gap-24 items-center relative z-10 w-full">

        <motion.div
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >

          <p className="text-yellow-500 uppercase tracking-[5px] mb-6">
            Luxury Jewellery Collection
          </p>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight">

            Timeless

            <span className="text-yellow-500">
              {" "}Elegance{" "}
            </span>

            Crafted In Gold

          </h1>

          <p className="mt-8 text-gray-300 text-lg md:text-xl max-w-xl leading-relaxed">

            Discover premium handcrafted jewellery collections
            inspired by elegance and tradition.

          </p>

          <div className="flex flex-wrap gap-6 mt-10">

            <button className="bg-yellow-500 text-black px-8 py-4 rounded-xl font-semibold hover:scale-105 transition duration-300">

              Explore Collection

            </button>

            <button className="border border-yellow-500 px-8 py-4 rounded-xl hover:bg-yellow-500 hover:text-black transition duration-300">

              Visit Store

            </button>

          </div>

        </motion.div>

        <motion.div
          className="flex justify-center"
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >

          <Image
            src="/images/gallery1.jpg"
            alt="Jewellery"
            width={500}
            height={650}
            className="rounded-[40px] object-cover glow hover:scale-105 transition duration-700"
          />

        </motion.div>

      </div>

    </section>
  );
}