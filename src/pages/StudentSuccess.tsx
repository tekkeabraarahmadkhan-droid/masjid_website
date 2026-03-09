import Layout from "@/components/Layout";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const stories = [
  {
    name: "Ahmed Khan",
    achievement: "Completed Hifzul Qur'an",
    testimonial: "Masjid-e-Hasan gave me the opportunity to memorize the entire Qur'an. The teachers were incredibly supportive and patient throughout my journey.",
    year: "2024",
  },
  {
    name: "Mohammed Farhan",
    achievement: "Passed 10th Class with Distinction",
    testimonial: "I had never been to school before joining the 10th education program. Thanks to the dedicated teachers, I passed my board exams with flying colors.",
    year: "2025",
  },
  {
    name: "Syed Imran",
    achievement: "Hafiz-e-Qur'an & AICU Graduate",
    testimonial: "The combined programs allowed me to achieve both Hifz and academic education simultaneously. I am grateful for this holistic approach.",
    year: "2023",
  },
  {
    name: "Abdul Raheem",
    achievement: "English Speaking Course Graduate",
    testimonial: "The English speaking course boosted my confidence tremendously. I can now communicate fluently and it has opened many doors for me.",
    year: "2025",
  },
];

const StudentSuccess = () => {
  return (
    <Layout>
      <section className="section-padding bg-secondary">
        <div className="container-narrow text-center">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-4">
            <Star className="inline h-10 w-10 text-accent mr-3" />
            Student Success Stories
          </motion.h1>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Celebrating the achievements of our students who have excelled in their Qur'anic and academic journeys.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-narrow grid md:grid-cols-2 gap-8">
          {stories.map((s, i) => (
            <motion.div key={s.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="bg-card rounded-xl shadow-card p-8 islamic-border-top">
              <Quote className="h-8 w-8 text-accent/40 mb-4" />
              <p className="text-foreground italic mb-6 leading-relaxed">"{s.testimonial}"</p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-heading text-lg font-bold text-foreground">{s.name}</p>
                  <p className="text-primary text-sm font-medium">{s.achievement}</p>
                </div>
                <span className="text-muted-foreground text-sm">{s.year}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </Layout>
  );
};

export default StudentSuccess;
