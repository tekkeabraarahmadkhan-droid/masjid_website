import Layout from "@/components/Layout";
import { motion } from "framer-motion";
import { GraduationCap, CheckCircle, ArrowRight, BookOpen, Microscope, Globe, Award, Users } from "lucide-react";
import { Link } from "react-router-dom";

const IntermediateProgram = () => {
    const highlights = [
        {
            title: "Science & Home Science",
            icon: Microscope,
            desc: "Preparation for MPC, BiPC, and other academic streams geared towards professional degrees.",
            color: "bg-blue-50 text-blue-600 border-blue-100",
        },
        {
            title: "Commercial & Arts",
            icon: Globe,
            desc: "Streams like CEC and MEC for students aiming for careers in business and economics.",
            color: "bg-purple-50 text-purple-600 border-purple-100",
        },
        {
            title: "Flexible Admission",
            icon: Users,
            desc: "Direct admission for external students or continuation for post-10th AICU graduates.",
            color: "bg-emerald-50 text-emerald-600 border-emerald-100",
        },
        {
            title: "Career Foundation",
            icon: Award,
            desc: "Strong academic base for higher education and professional career success.",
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
                        Intermediate Program
                        <span className="block text-primary mt-2">Professional Academic Foundation</span>
                    </motion.h1>
                    <p className="text-muted-foreground max-w-3xl mx-auto text-lg md:text-xl leading-relaxed">
                        Our Intermediate Program offers a pathway to higher education and professional careers. Students can take <strong>direct admission</strong> or <strong>continue after completing the 10th examination</strong>. We provide a range of streams to suit diverse career aspirations.
                    </p>
                </div>
                {/* Background Decorative Element */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl -z-0" />
            </section>

            {/* Admission Routes Section */}
            <section className="section-padding">
                <div className="container-narrow">
                    <div className="text-center mb-16">
                        <h2 className="font-heading text-3xl font-bold text-foreground mb-4">Admission Pathways</h2>
                        <div className="h-1.5 w-24 bg-primary mx-auto rounded-full" />
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="bg-card p-8 rounded-3xl border shadow-sm hover:shadow-md transition-shadow"
                        >
                            <div className="flex items-center gap-4 mb-6">
                                <div className="p-3 rounded-xl bg-primary/10 text-primary">
                                    <Users className="h-6 w-6" />
                                </div>
                                <h3 className="font-heading text-2xl font-bold">Direct Admission</h3>
                            </div>
                            <p className="text-muted-foreground mb-6 leading-relaxed">
                                We welcome students from all educational backgrounds who have completed their 10th grade examination from any recognized board.
                            </p>
                            <ul className="space-y-3 mb-8">
                                {["Open to all boards", "Simple verification process", "Merit-based scholarships available"].map((i) => (
                                    <li key={i} className="flex items-center gap-2 text-sm text-foreground">
                                        <CheckCircle className="h-4 w-4 text-primary" /> {i}
                                    </li>
                                ))}
                            </ul>
                            <Link to="/admissions" className="inline-flex items-center gap-2 text-primary font-bold hover:underline">
                                Apply Directly <ArrowRight className="h-4 w-4" />
                            </Link>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="bg-card p-8 rounded-3xl border border-primary/20 bg-primary/5 shadow-sm hover:shadow-md transition-shadow"
                        >
                            <div className="flex items-center gap-4 mb-6">
                                <div className="p-3 rounded-xl bg-primary text-primary-foreground">
                                    <Award className="h-6 w-6" />
                                </div>
                                <h3 className="font-heading text-2xl font-bold">Post-10th Progression</h3>
                            </div>
                            <p className="text-muted-foreground mb-6 leading-relaxed">
                                For our AICU students, the Intermediate program is the natural next step in their academic journey towards higher education.
                            </p>
                            <ul className="space-y-3 mb-8">
                                {["Seamless transition", "Continuity of learning environment", "Focused academic counseling"].map((i) => (
                                    <li key={i} className="flex items-center gap-2 text-sm text-foreground">
                                        <CheckCircle className="h-4 w-4 text-primary" /> {i}
                                    </li>
                                ))}
                            </ul>
                            <Link to="/contact" className="inline-flex items-center gap-2 text-primary font-bold hover:underline">
                                Consult Your Teacher <ArrowRight className="h-4 w-4" />
                            </Link>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Available Streams Section */}
            <section className="section-padding bg-accent/5">
                <div className="container-narrow">
                    <div className="text-center mb-16">
                        <h2 className="font-heading text-3xl font-bold text-foreground mb-4">Available Academic Streams</h2>
                        <p className="text-muted-foreground italic">Students can choose from the following streams based on their career goals and subject availability.</p>
                        <div className="h-1.5 w-24 bg-primary mx-auto rounded-full mt-4" />
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            { name: "MPC", full: "Maths, Physics, Chemistry", desc: "For Engineering and Technology careers." },
                            { name: "BiPC", full: "Biology, Physics, Chemistry", desc: "For Medicine, Pharmacy, and Life Sciences." },
                            { name: "CEC", full: "Commerce, Economics, Civics", desc: "For CA, MBA, and Business Administration." },
                            { name: "MEC", full: "Maths, Economics, Commerce", desc: "For Actuarial Science and Financial Analytics." }
                        ].map((stream) => (
                            <div key={stream.name} className="bg-card p-6 rounded-2xl border border-primary/10 shadow-sm text-center">
                                <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4 font-bold text-xl">
                                    {stream.name}
                                </div>
                                <h3 className="font-bold mb-1">{stream.full}</h3>
                                <p className="text-xs text-muted-foreground">{stream.desc}</p>
                            </div>
                        ))}
                    </div>
                    <div className="mt-8 p-4 bg-amber-50 rounded-xl border border-amber-100 text-center text-sm text-amber-800">
                        Note: Specific streams are offered depending on student demand and faculty availability.
                    </div>
                </div>
            </section>

            {/* Program Highlights Grid */}
            <section className="section-padding bg-secondary/30">
                <div className="container-narrow">
                    <div className="text-center mb-16">
                        <h2 className="font-heading text-3xl font-bold">Why Choose Our Intermediate Program?</h2>
                    </div>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {highlights.map((h, i) => (
                            <motion.div
                                key={h.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="bg-card p-6 rounded-2xl border islamic-border-top"
                            >
                                <div className={`p-3 rounded-xl ${h.color} w-fit mb-4`}>
                                    <h.icon className="h-6 w-6" />
                                </div>
                                <h3 className="font-heading font-bold text-lg mb-2">{h.title}</h3>
                                <p className="text-muted-foreground text-sm">{h.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Career & Higher Education Focus */}
            <section className="section-padding islamic-pattern-bg">
                <div className="container-narrow">
                    <div className="bg-primary text-primary-foreground rounded-3xl p-10 md:p-16 relative overflow-hidden shadow-2xl">
                        <div className="relative z-10 max-w-2xl">
                            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6">Preparing You for Global Careers</h2>
                            <p className="text-primary-foreground/90 text-lg mb-8 leading-relaxed">
                                Our curriculum is tailored to provide a strong base in science and academic subjects, opening doors to careers in Engineering, Medicine, Technology, and Research. We focus on conceptual clarity and critical thinking.
                            </p>
                            <div className="flex flex-wrap gap-4">
                                <Link to="/admissions" className="bg-accent text-accent-foreground font-bold px-8 py-4 rounded-xl hover:opacity-90 transition-opacity shadow-lg">
                                    Join the Program
                                </Link>
                                <Link to="/contact" className="bg-white/10 backdrop-blur-sm border border-white/20 font-bold px-8 py-4 rounded-xl hover:bg-white/20 transition-all">
                                    Contact Counselor
                                </Link>
                            </div>
                        </div>

                        {/* Visual Decoration */}
                        <div className="absolute top-0 right-0 w-64 h-64 -mr-32 -mt-32 bg-white/5 rounded-full blur-3xl shrink-0" />
                        <div className="absolute bottom-0 right-0 p-10 opacity-10 hidden lg:block">
                            <Microscope className="h-64 w-64" />
                        </div>
                    </div>
                </div>
            </section>
        </Layout>
    );
};

export default IntermediateProgram;
