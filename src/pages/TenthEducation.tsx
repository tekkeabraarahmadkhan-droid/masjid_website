import Layout from "@/components/Layout";
import { motion } from "framer-motion";
import { Award, CheckCircle } from "lucide-react";

const TenthEducation = () => {
  const features = [
    "10th class board exam preparation",
    "Open schooling support (NIOS)",
    "Basic education for non-school students",
    "Qualified and experienced teachers",
    "Study material provided",
    "Regular mock tests and assessments",
    "Career guidance and counseling",
    "Flexible timings for working students",
  ];

  return (
    <Layout>
      <section className="section-padding bg-secondary">
        <div className="container-narrow text-center">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-4">
            <Award className="inline h-10 w-10 text-primary mr-3" />
            10th Education Program
          </motion.h1>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Designed for students who have never attended school or wish to complete their 10th class education through open schooling.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-narrow max-w-3xl">
          <h2 className="font-heading text-2xl font-bold text-foreground mb-6">Program Highlights</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {features.map((f) => (
              <div key={f} className="flex items-start gap-3 bg-card p-4 rounded-lg shadow-card">
                <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <span className="text-foreground text-sm">{f}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default TenthEducation;
