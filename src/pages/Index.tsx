import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { BookOpen, GraduationCap, Award, Clock, Users, Star, ArrowRight } from "lucide-react";
import Layout from "@/components/Layout";
import heroBg from "@/assets/masjid-home-bg.png";

const programs = [
  {
    icon: BookOpen,
    title: "Hifzul Qur'an",
    desc: "Complete Quran memorization with Tajweed under experienced Huffaz teachers.",
    link: "/hifz-program",
  },
  {
    icon: GraduationCap,
    title: "Academic Intensive Care Unit (AICU) – Complete Academic Pathway",
    desc: "A complete academic journey for students who have never attended school, bridging the gap from foundation learning to 10th education.",
    link: "/aicu-program",
  },
  {
    icon: GraduationCap,
    title: "Intermediate Program",
    desc: "A two-year curriculum focusing on higher education and science-related careers, with direct admission or progression after 10th.",
    link: "/intermediate-program",
  },
];

const prayerTimes = [
  { name: "Fajr", time: "5:15 AM" },
  { name: "Zuhr", time: "12:30 PM" },
  { name: "Asr", time: "4:00 PM" },
  { name: "Maghrib", time: "6:15 PM" },
  { name: "Isha", time: "7:30 PM" },
];

const announcements = [
  "Admissions open for Hifz Program 2026 – Apply now!",
  "AICU exam results declared – Congratulations to all students!",
  "Ramadan special Taraweeh timings will be updated soon.",
  "English Speaking Course batch starting next month.",
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5 },
  }),
};

const Index = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroBg} alt="Masjid-e-Hasan Balanagar" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-islamic-dark/25" />
        </div>
        <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-islamic-gold font-heading text-lg mb-2 drop-shadow-md"
          >
            بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-heading text-4xl md:text-6xl font-bold text-primary-foreground mb-4 drop-shadow-lg"
          >
            Masjid-e-Hasan
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-primary-foreground text-lg md:text-xl mb-8 drop-shadow-md font-medium"
          >
            Center for Qur'an, Education and Character Building
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              to="/admissions"
              className="px-8 py-3 rounded-lg bg-accent text-accent-foreground font-semibold hover:opacity-90 transition-opacity"
            >
              Apply for Admission
            </Link>
            <Link
              to="/about"
              className="px-8 py-3 rounded-lg border border-primary-foreground/30 text-primary-foreground font-semibold hover:bg-primary-foreground/10 transition-colors"
            >
              Learn More
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Programs */}
      <section className="section-padding islamic-pattern-bg">
        <div className="container-narrow">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-3">
              Our Programs
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Comprehensive Islamic and modern education programs for holistic development.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {programs.map((prog, i) => (
              <motion.div
                key={prog.title}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
              >
                <Link
                  to={prog.link}
                  className="block bg-card rounded-xl p-6 shadow-card hover:shadow-elevated transition-shadow islamic-border-top group"
                >
                  <prog.icon className="h-10 w-10 text-primary mb-4" />
                  <h3 className="font-heading text-xl font-bold text-foreground mb-2">
                    {prog.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4">{prog.desc}</p>
                  <span className="text-primary text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                    Learn More <ArrowRight className="h-4 w-4" />
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Prayer Times + Announcements */}
      <section className="section-padding bg-secondary">
        <div className="container-narrow grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Prayer Times */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-card rounded-xl shadow-card overflow-hidden"
          >
            <div className="bg-primary p-4">
              <div className="flex items-center gap-2 text-primary-foreground">
                <Clock className="h-5 w-5" />
                <h3 className="font-heading text-xl font-bold">Prayer Times</h3>
              </div>
            </div>
            <div className="p-6">
              {prayerTimes.map((prayer, i) => (
                <div
                  key={prayer.name}
                  className={`flex justify-between items-center py-3 ${i < prayerTimes.length - 1 ? "border-b border-border" : ""
                    }`}
                >
                  <span className="font-medium text-foreground">{prayer.name}</span>
                  <span className="text-primary font-semibold">{prayer.time}</span>
                </div>
              ))}
              <Link
                to="/prayer-times"
                className="mt-4 block text-center text-sm text-primary font-medium hover:underline"
              >
                View Full Timetable →
              </Link>
            </div>
          </motion.div>

          {/* Announcements */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-card rounded-xl shadow-card overflow-hidden"
          >
            <div className="bg-accent p-4">
              <h3 className="font-heading text-xl font-bold text-accent-foreground">
                📢 Latest Announcements
              </h3>
            </div>
            <div className="p-6 space-y-4">
              {announcements.map((a, i) => (
                <div key={i} className="flex gap-3 items-start">
                  <div className="mt-1.5 h-2 w-2 rounded-full bg-primary flex-shrink-0" />
                  <p className="text-foreground text-sm">{a}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Success Highlights */}
      <section className="section-padding">
        <div className="container-narrow text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-12">
            Student Success Highlights
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "150+", label: "Huffaz Graduated" },
              { value: "500+", label: "Students Enrolled" },
              { value: "20+", label: "Years of Service" },
              { value: "95%", label: "Pass Rate" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
              >
                <div className="text-3xl md:text-4xl font-bold text-primary font-heading">
                  {stat.value}
                </div>
                <div className="text-muted-foreground text-sm mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-primary islamic-pattern-bg">
        <div className="container-narrow text-center">
          <Users className="h-12 w-12 text-primary-foreground/60 mx-auto mb-4" />
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            Join Our Community
          </h2>
          <p className="text-primary-foreground/80 max-w-lg mx-auto mb-8">
            Enroll your child in our programs and give them the gift of Qur'anic knowledge, modern education, and strong character.
          </p>
          <Link
            to="/admissions"
            className="inline-block px-8 py-3 rounded-lg bg-accent text-accent-foreground font-semibold hover:opacity-90 transition-opacity"
          >
            Apply for Admission
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
