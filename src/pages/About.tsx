import Layout from "@/components/Layout";
import { motion } from "framer-motion";
import { BookOpen, Users, Target, Eye } from "lucide-react";

const About = () => {
  const features = [
    { icon: BookOpen, title: "Islamic Education", desc: "Deep-rooted Qur'anic learning with Tajweed and Tafseer for spiritual excellence." },
    { icon: Users, title: "Modern Education", desc: "AICU and 10th class programs ensuring academic growth alongside Islamic values." },
    { icon: Target, title: "Character Building", desc: "Focus on Tarbiyah, discipline, and moral development of every student." },
    { icon: Eye, title: "Qualified Teachers", desc: "Experienced Huffaz, certified educators, and passionate mentors guide students." },
  ];

  return (
    <Layout>
      <section className="section-padding bg-secondary">
        <div className="container-narrow text-center">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-4">
            About Masjid-e-Hasan
          </motion.h1>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Established in Balanagar, Hyderabad, Masjid-e-Hasan is dedicated to nurturing the next generation through comprehensive Islamic and modern education, fostering Qur'anic knowledge, academic excellence, and strong moral character.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-narrow grid md:grid-cols-2 gap-8">
          <div className="bg-card rounded-xl p-8 shadow-card islamic-border-top">
            <h2 className="font-heading text-2xl font-bold text-foreground mb-4">Our Mission</h2>
            <p className="text-muted-foreground leading-relaxed">
              To provide an environment where students can memorize the Holy Qur'an, gain modern academic qualifications, and develop into responsible, God-conscious individuals who contribute positively to society.
            </p>
          </div>
          <div className="bg-card rounded-xl p-8 shadow-card islamic-border-top">
            <h2 className="font-heading text-2xl font-bold text-foreground mb-4">Our Vision</h2>
            <p className="text-muted-foreground leading-relaxed">
              To become a leading center of Islamic and secular education, producing Huffaz and scholars who are well-equipped with both Deen and Duniya knowledge, serving as beacons of light for their communities.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-secondary islamic-pattern-bg">
        <div className="container-narrow">
          <h2 className="font-heading text-3xl font-bold text-foreground text-center mb-12">What We Focus On</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <motion.div key={f.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="bg-card rounded-xl p-6 shadow-card text-center">
                <f.icon className="h-10 w-10 text-primary mx-auto mb-4" />
                <h3 className="font-heading text-lg font-bold text-foreground mb-2">{f.title}</h3>
                <p className="text-muted-foreground text-sm">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
