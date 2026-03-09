import { useState } from "react";
import Layout from "@/components/Layout";
import { motion } from "framer-motion";
import { toast } from "sonner";

const courses = [
  "Hifz Program",
  "AICU Program",
  "10th Program",
  "English Speaking Course",
  "Memory Training Course",
];

const Admissions = () => {
  const [form, setForm] = useState({
    studentName: "",
    fatherName: "",
    age: "",
    previousEducation: "",
    course: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.studentName || !form.fatherName || !form.age || !form.course) {
      toast.error("Please fill in all required fields.");
      return;
    }
    toast.success("Application submitted successfully! We will contact you soon.");
    setForm({ studentName: "", fatherName: "", age: "", previousEducation: "", course: "" });
  };

  return (
    <Layout>
      <section className="section-padding bg-secondary">
        <div className="container-narrow text-center">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-4">
            Admissions
          </motion.h1>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Fill out the form below to apply for admission to any of our programs.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-narrow max-w-xl">
          <form onSubmit={handleSubmit} className="bg-card rounded-xl shadow-card p-8 islamic-border-top space-y-6">
            {[
              { label: "Student Name *", key: "studentName", type: "text" },
              { label: "Father Name *", key: "fatherName", type: "text" },
              { label: "Age *", key: "age", type: "number" },
              { label: "Previous Education", key: "previousEducation", type: "text" },
            ].map((field) => (
              <div key={field.key}>
                <label className="block text-sm font-medium text-foreground mb-2">{field.label}</label>
                <input
                  type={field.type}
                  value={form[field.key as keyof typeof form]}
                  onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
            ))}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Course Selection *</label>
              <select
                value={form.course}
                onChange={(e) => setForm({ ...form, course: e.target.value })}
                className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              >
                <option value="">Select a course</option>
                {courses.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <button
              type="submit"
              className="w-full py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity"
            >
              Submit Application
            </button>
          </form>
        </div>
      </section>
    </Layout>
  );
};

export default Admissions;
