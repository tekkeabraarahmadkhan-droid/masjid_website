import Layout from "@/components/Layout";
import { motion } from "framer-motion";
import { GraduationCap, CheckCircle, ArrowDown, Brain, MessageCircle, Award, BookOpen, Clock } from "lucide-react";

const AICUProgram = () => {
  const pathwaySteps = [
    {
      title: "AICU Foundation Program",
      icon: BookOpen,
      desc: "Duration: 6 months to 1 year. Subjects include Mathematics, Science, English, Urdu and basic academic education. This program prepares students for the 10th open school examination.",
      color: "bg-blue-50 text-blue-600 border-blue-100",
    },
    {
      title: "Skill Development Courses",
      icon: Brain,
      desc: "These courses run alongside AICU and 10th preparation. Includes Memory Training Course and English Speaking Course. These courses do not have a fixed duration.",
      color: "bg-purple-50 text-purple-600 border-purple-100",
      subItems: ["Memory Training Course", "English Speaking Course"]
    },
    {
      title: "10th Open School Preparation",
      icon: Award,
      desc: "Students appear for the 10th open board examination after completing AICU preparation. The institute provides subject preparation and exam guidance.",
      color: "bg-amber-50 text-amber-600 border-amber-100",
    },
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="section-padding bg-secondary overflow-hidden relative">
        <div className="container-narrow text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-block p-3 rounded-2xl bg-primary/10 text-primary mb-6"
          >
            <GraduationCap className="h-10 w-10" />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6"
          >
            Academic Intensive Care Unit (AICU)
            <span className="block text-primary mt-2">Complete Academic Pathway</span>
          </motion.h1>
          <p className="text-muted-foreground max-w-3xl mx-auto text-lg md:text-xl leading-relaxed">
            The Academic Intensive Care Unit (AICU) is specifically designed for students who have never attended school or those who require additional academic support. Our students begin their journey with <strong>AICU foundation learning</strong> and progressively advance to prepare for the <strong>10th open board examination</strong>.
          </p>
        </div>
        {/* Background Decorative Element */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl -z-0" />
      </section>

      {/* Structured Pathway Section */}
      <section className="section-padding">
        <div className="container-narrow">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl font-bold text-foreground mb-4">The Journey to Academic Success</h2>
            <div className="h-1.5 w-24 bg-primary mx-auto rounded-full" />
          </div>

          <div className="relative">
            {/* Pathway Timeline Line */}
            <div className="absolute left-[39px] md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary/20 via-primary/40 to-primary/20 -translate-x-1/2 hidden md:block" />

            <div className="space-y-12 relative">
              {pathwaySteps.map((step, i) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className={`flex flex-col md:flex-row items-center gap-8 ${i % 2 === 1 ? "md:flex-row-reverse" : ""}`}
                >
                  {/* Content Box */}
                  <div className="flex-1 w-full">
                    <div className={`p-8 rounded-2xl border bg-card shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group`}>
                      <div className={`absolute top-0 right-0 w-24 h-24 -mr-8 -mt-8 rounded-full opacity-[0.03] group-hover:scale-110 transition-transform ${step.color.split(' ')[0]}`} />

                      <div className="flex items-center gap-4 mb-4">
                        <div className={`p-3 rounded-xl ${step.color} border flex-shrink-0`}>
                          <step.icon className="h-6 w-6" />
                        </div>
                        <h3 className="font-heading text-2xl font-bold text-foreground">{step.title}</h3>
                      </div>

                      <p className="text-muted-foreground leading-relaxed">
                        {step.desc}
                      </p>

                      {step.subItems && (
                        <div className="mt-4 flex flex-wrap gap-2">
                          {step.subItems.map(item => (
                            <span key={item} className="px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-xs font-medium">
                              {item}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Icon Node */}
                  <div className="relative z-10 flex-shrink-0">
                    <div className="w-20 h-20 rounded-full bg-background border-4 border-primary/20 flex items-center justify-center shadow-lg">
                      <span className="text-2xl font-bold text-primary">{i + 1}</span>
                    </div>
                  </div>

                  {/* Spacer for MD screens to keep timeline centered */}
                  <div className="flex-1 hidden md:block" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Foundation Program Detailed Subsection */}
      <section className="section-padding bg-accent/5">
        <div className="container-narrow">
          <div className="bg-card rounded-3xl overflow-hidden shadow-xl border border-primary/10">
            <div className="grid lg:grid-cols-5 items-stretch">
              <div className="lg:col-span-2 bg-primary p-10 text-primary-foreground flex flex-col justify-center">
                <h2 className="font-heading text-3xl font-bold mb-4">AICU Foundation Program</h2>
                <div className="w-12 h-1 bg-islamic-gold mb-6 rounded-full" />
                <p className="text-primary-foreground/90 text-lg mb-8">
                  A specialized bridge course designed to bring out-of-school students up to speed for formal academic excellence.
                </p>
                <div className="flex items-center gap-3 p-4 bg-white/10 rounded-2xl border border-white/20">
                  <Clock className="h-6 w-6 text-islamic-gold" />
                  <div>
                    <div className="text-xs uppercase tracking-wider opacity-70">Duration</div>
                    <div className="font-bold">6 Months to 1 Year</div>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-3 p-10">
                <h3 className="font-heading text-xl font-bold text-foreground mb-6">Core Focus & Subjects</h3>
                <div className="grid sm:grid-cols-2 gap-6 mb-8">
                  {[
                    "Mathematics",
                    "General Science",
                    "English Language",
                    "Urdu Literature",
                    "Basic Academic Education",
                    "Core Literacy & Numeracy"
                  ].map((subject) => (
                    <div key={subject} className="flex items-center gap-3">
                      <div className="h-2 w-2 rounded-full bg-primary flex-shrink-0" />
                      <span className="text-muted-foreground font-medium">{subject}</span>
                    </div>
                  ))}
                </div>
                <div className="p-6 bg-secondary/50 rounded-2xl border border-secondary">
                  <div className="flex gap-4">
                    <div className="p-3 rounded-xl bg-white shadow-sm flex-shrink-0">
                      <Award className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-foreground mb-1">Prepares for 10th Open School</h4>
                      <p className="text-sm text-muted-foreground">
                        This program is specifically curated to provide the necessary foundational knowledge required to excel in the 10th open school board examination.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skill Development Courses Detailed Subsection */}
      <section className="section-padding">
        <div className="container-narrow">
          <div className="bg-card rounded-3xl overflow-hidden shadow-xl border border-primary/10">
            <div className="grid lg:grid-cols-5 items-stretch">
              <div className="lg:col-span-3 p-10 order-2 lg:order-1">
                <h3 className="font-heading text-xl font-bold text-foreground mb-6">Courses Offered</h3>
                <div className="space-y-6 mb-8">
                  <div className="flex gap-4">
                    <div className="p-3 rounded-xl bg-purple-50 flex-shrink-0">
                      <Brain className="h-6 w-6 text-purple-600" />
                    </div>
                    <div>
                      <h4 className="font-bold text-foreground mb-1">Memory Training Course</h4>
                      <p className="text-sm text-muted-foreground">
                        Scientific techniques to improve focus, retention, and recall abilities, helping students master academic subjects with ease.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="p-3 rounded-xl bg-blue-50 flex-shrink-0">
                      <MessageCircle className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-bold text-foreground mb-1">English Speaking Course</h4>
                      <p className="text-sm text-muted-foreground">
                        Interactive sessions focused on building confidence, vocabulary, and communication skills for overall personality development.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="p-6 bg-primary/5 rounded-2xl border border-primary/10">
                  <p className="text-sm text-muted-foreground flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    These courses run concurrently with AICU foundation and 10th class preparation.
                  </p>
                </div>
              </div>
              <div className="lg:col-span-2 bg-islamic-dark p-10 text-white flex flex-col justify-center order-1 lg:order-2">
                <h2 className="font-heading text-3xl font-bold mb-4">Skill Development</h2>
                <div className="w-12 h-1 bg-islamic-gold mb-6 rounded-full" />
                <p className="text-white/80 text-lg mb-8">
                  Holistic cognitive and communication enhancement that goes beyond the standard curriculum.
                </p>
                <div className="flex items-center gap-3 p-4 bg-white/10 rounded-2xl border border-white/20">
                  <Clock className="h-6 w-6 text-islamic-gold" />
                  <div>
                    <div className="text-xs uppercase tracking-wider opacity-70">Course Duration</div>
                    <div className="font-bold">No Fixed Duration</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Program Summary Cards */}
      <section className="section-padding bg-secondary/30">
        <div className="container-narrow">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-card p-8 rounded-2xl shadow-card border-t-4 border-primary">
              <h3 className="font-heading text-2xl font-bold mb-6 flex items-center gap-2">
                <CheckCircle className="text-primary h-6 w-6" />
                Program Highlights
              </h3>
              <ul className="space-y-4">
                {[
                  "Bridge courses for non-school background students",
                  "Structured pathway to 10th Class Board Exams",
                  "Integrated Skill Development (English & Memory Training)",
                  "Qualified teachers specializing in fast-track learning",
                  "Comprehensive study materials and guidance",
                  "Career counseling for professional education"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-muted-foreground">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-primary text-primary-foreground p-8 rounded-2xl shadow-card relative overflow-hidden">
              <div className="relative z-10">
                <h3 className="font-heading text-2xl font-bold mb-4">Ready to start the journey?</h3>
                <p className="mb-8 opacity-90 text-lg">
                  Empower your future with a structured academic pathway designed for real progress.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 p-4 bg-white/10 rounded-xl backdrop-blur-sm border border-white/20">
                    <Award className="h-8 w-8 text-islamic-gold" />
                    <div>
                      <div className="font-bold">Recognized Certification</div>
                      <div className="text-sm opacity-80">10th Board (NIOS/TOSS)</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 p-4 bg-white/10 rounded-xl backdrop-blur-sm border border-white/20">
                    <MessageCircle className="h-8 w-8 text-islamic-gold" />
                    <div>
                      <div className="font-bold">Holistic Skills</div>
                      <div className="text-sm opacity-80">English Speaking & Memory Enhancement</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute bottom-0 right-0 w-64 h-64 -mb-32 -mr-32 bg-white/5 rounded-full blur-3xl" />
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default AICUProgram;
