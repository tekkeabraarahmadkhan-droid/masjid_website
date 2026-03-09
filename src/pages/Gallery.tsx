import Layout from "@/components/Layout";
import { motion } from "framer-motion";
import { Images } from "lucide-react";
import mosqueHero from "@/assets/mosque-hero.jpg";

const galleryItems = [
  { src: mosqueHero, caption: "Masjid-e-Hasan Balanagar" },
  { src: mosqueHero, caption: "Qur'an Classes in Session" },
  { src: mosqueHero, caption: "Hifz Students Group" },
  { src: mosqueHero, caption: "Annual Islamic Program" },
  { src: mosqueHero, caption: "Community Iftar Event" },
  { src: mosqueHero, caption: "Graduation Ceremony" },
];

const Gallery = () => {
  return (
    <Layout>
      <section className="section-padding bg-secondary">
        <div className="container-narrow text-center">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-4">
            <Images className="inline h-10 w-10 text-primary mr-3" />
            Gallery
          </motion.h1>
          <p className="text-muted-foreground text-lg">Glimpses of our masjid, classes, and community events.</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-narrow grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems.map((item, i) => (
            <motion.div key={i} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="group rounded-xl overflow-hidden shadow-card">
              <div className="aspect-video overflow-hidden">
                <img src={item.src} alt={item.caption} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-4 bg-card">
                <p className="text-foreground font-medium text-sm">{item.caption}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </Layout>
  );
};

export default Gallery;
