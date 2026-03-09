import Layout from "@/components/Layout";
import { motion } from "framer-motion";
import { BookOpen, Clock, CheckCircle } from "lucide-react";

const HifzProgram = () => {
  const schedule = [
    { time: "5:00 AM – 6:30 AM", activity: "Fajr Prayer & Quran Revision" },
    { time: "7:00 AM – 9:00 AM", activity: "New Lesson Memorization" },
    { time: "9:30 AM – 11:00 AM", activity: "Nazira & Tajweed Class" },
    { time: "2:00 PM – 3:30 PM", activity: "Revision with Teacher" },
    { time: "4:00 PM – 5:00 PM", activity: "Manzil (Long Revision)" },
    { time: "7:30 PM – 8:30 PM", activity: "Evening Revision & Isha" },
  ];

  const features = [
    "Full Quran memorization (30 Juz)",
    "Nazira classes for beginners",
    "Tajweed training with qualified teachers",
    "Daily structured schedule",
    "Experienced Huffaz as instructors",
    "Regular assessments and tracking",
    "Supportive learning environment",
    "Individual attention to each student",
  ];

  return (
    <Layout>
      <section className="section-padding bg-secondary">
        <div className="container-narrow text-center">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-4">
            <BookOpen className="inline h-10 w-10 text-primary mr-3" />
            Hifzul Qur'an Program
          </motion.h1>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            A comprehensive Quran memorization program guided by experienced Huffaz, covering full memorization, Nazira, and Tajweed training.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-narrow grid lg:grid-cols-2 gap-12">
          <div>
            <h2 className="font-heading text-2xl font-bold text-foreground mb-6">Program Features</h2>
            <div className="space-y-3">
              {features.map((f) => (
                <div key={f} className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-foreground">{f}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h2 className="font-heading text-2xl font-bold text-foreground mb-6">
              <Clock className="inline h-6 w-6 text-primary mr-2" />
              Daily Schedule
            </h2>
            <div className="bg-card rounded-xl shadow-card overflow-hidden islamic-border-top">
              {schedule.map((s, i) => (
                <div key={i} className={`flex gap-4 p-4 ${i < schedule.length - 1 ? "border-b border-border" : ""}`}>
                  <span className="text-primary font-semibold text-sm min-w-[140px]">{s.time}</span>
                  <span className="text-foreground text-sm">{s.activity}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default HifzProgram;
