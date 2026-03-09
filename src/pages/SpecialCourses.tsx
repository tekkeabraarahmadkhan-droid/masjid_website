import Layout from "@/components/Layout";
import { motion } from "framer-motion";
import { Brain, MessageCircle, CheckCircle } from "lucide-react";

const SpecialCourses = () => {
  const courses = [
    {
      icon: Brain,
      title: "Memory Training Course",
      desc: "Enhance your memorization abilities with scientific techniques and brain exercises.",
      features: [
        "Quran memorization techniques",
        "Brain exercises and mental agility",
        "Fast learning methods",
        "Concentration improvement",
        "Memory palace technique",
      ],
    },
    {
      icon: MessageCircle,
      title: "English Speaking Course",
      desc: "Build confidence in spoken English through interactive practice sessions.",
      features: [
        "Basic English speaking skills",
        "Conversation practice",
        "Public speaking confidence",
        "Grammar fundamentals",
        "Vocabulary building",
      ],
    },
  ];

  return (
    <Layout>
      <section className="section-padding bg-secondary">
        <div className="container-narrow text-center">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-4">
            Special Courses
          </motion.h1>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Skill-building courses designed to enhance personal development alongside Islamic education.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-narrow grid md:grid-cols-2 gap-8">
          {courses.map((course) => (
            <motion.div key={course.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-card rounded-xl shadow-card overflow-hidden islamic-border-top">
              <div className="p-8">
                <course.icon className="h-12 w-12 text-primary mb-4" />
                <h2 className="font-heading text-2xl font-bold text-foreground mb-3">{course.title}</h2>
                <p className="text-muted-foreground mb-6">{course.desc}</p>
                <div className="space-y-3">
                  {course.features.map((f) => (
                    <div key={f} className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                      <span className="text-foreground text-sm">{f}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </Layout>
  );
};

export default SpecialCourses;
