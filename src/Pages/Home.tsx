import { motion } from "framer-motion";
import { useState } from "react";
import Hero3D from "../components/Hero3D";

export default function Home() {
  const [dark, setDark] = useState(true);

  return (
    <div className={dark ? "dark" : ""}>
      <div className="min-h-screen bg-white dark:bg-black text-black dark:text-white transition-colors duration-700 overflow-hidden">

        {/* NAV */}
        <header className="fixed top-0 w-full z-50 backdrop-blur-xl bg-white/10 dark:bg-black/20 border-b border-white/10">
          <div className="max-w-7xl mx-auto px-10 py-6 flex justify-between items-center">
            <h1 className="text-xl tracking-[0.4em] font-light">
              NOVA
            </h1>

            <div className="flex items-center gap-8 text-sm uppercase tracking-widest">
              <button
                onClick={() => setDark(!dark)}
                className="opacity-60 hover:opacity-100 transition"
              >
                {dark ? "Light" : "Dark"}
              </button>

              <button className="border border-white/20 px-8 py-3 hover:bg-white hover:text-black transition">
                Enter
              </button>
            </div>
          </div>
        </header>

        {/* HERO WITH 3D */}
        <section className="h-screen relative flex items-center justify-center overflow-hidden bg-black">

          <Hero3D />

          <div className="relative z-10 text-center px-6">
            
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="text-6xl md:text-8xl font-light tracking-tight text-white"
            >
              The Future Engineered
              <div className="absolute inset-0 bg-black opacity-60" />

            </motion.h1>
          </div>
        </section>

        {/* PRODUCTS */}
        <section className="py-40 max-w-7xl mx-auto px-10">
          <h3 className="text-5xl font-light mb-24 tracking-tight">
            Flagship Technology
          </h3>

          <div className="grid md:grid-cols-3 gap-20">
            {products.map((product, i) => (
              <motion.div
                key={product.name}
                initial={{ opacity: 0, y: 80 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: i * 0.2 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="overflow-hidden rounded-3xl">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-130 w-full object-cover group-hover:scale-110 transition duration-700"
                  />
                </div>

                <div className="mt-8 flex justify-between items-center">
                  <h4 className="text-2xl font-light">
                    {product.name}
                  </h4>
                  <span className="opacity-50">
                    ${product.price}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* FOOTER */}
        <footer className="py-20 text-center text-xs uppercase tracking-[0.4em] opacity-40">
          © 2026 Nova Systems
        </footer>

      </div>
    </div>
  );
}

const products = [
  {
    name: "Quantum Processor X",
    price: 2499,
    image:
      "https://images.unsplash.com/photo-1581090700227-4c4f50b90d9d",
  },
  {
    name: "Neural Interface Pro",
    price: 1799,
    image:
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8",
  },
  {
    name: "Photon Glass Display",
    price: 1399,
    image:
      "https://images.unsplash.com/photo-1492724441997-5dc865305da7",
  },
];
