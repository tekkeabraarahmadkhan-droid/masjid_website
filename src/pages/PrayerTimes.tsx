import Layout from "@/components/Layout";
import { motion } from "framer-motion";
import { Clock } from "lucide-react";

const prayers = [
  { name: "Fajr", adhan: "5:00 AM", iqamah: "5:15 AM" },
  { name: "Zuhr", adhan: "12:15 PM", iqamah: "12:30 PM" },
  { name: "Asr", adhan: "3:45 PM", iqamah: "4:00 PM" },
  { name: "Maghrib", adhan: "6:10 PM", iqamah: "6:15 PM" },
  { name: "Isha", adhan: "7:15 PM", iqamah: "7:30 PM" },
];

const PrayerTimes = () => {
  return (
    <Layout>
      <section className="section-padding bg-secondary">
        <div className="container-narrow text-center">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-4">
            <Clock className="inline h-10 w-10 text-primary mr-3" />
            Prayer Times
          </motion.h1>
          <p className="text-muted-foreground text-lg">Daily Salah timings at Masjid-e-Hasan Balanagar</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-narrow max-w-2xl">
          <div className="bg-card rounded-xl shadow-elevated overflow-hidden islamic-border-top">
            <div className="bg-primary p-6 text-center">
              <p className="text-primary-foreground/80 font-heading text-2xl">بِسْمِ اللَّهِ</p>
              <p className="text-primary-foreground/60 text-sm mt-1">Today's Prayer Schedule</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-secondary">
                    <th className="text-left p-4 text-sm font-semibold text-foreground">Prayer</th>
                    <th className="text-center p-4 text-sm font-semibold text-foreground">Adhan</th>
                    <th className="text-center p-4 text-sm font-semibold text-foreground">Iqamah</th>
                  </tr>
                </thead>
                <tbody>
                  {prayers.map((p, i) => (
                    <tr key={p.name} className={`${i < prayers.length - 1 ? "border-b border-border" : ""} hover:bg-secondary/50 transition-colors`}>
                      <td className="p-4 font-heading text-lg font-bold text-foreground">{p.name}</td>
                      <td className="p-4 text-center text-muted-foreground">{p.adhan}</td>
                      <td className="p-4 text-center text-primary font-semibold">{p.iqamah}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="p-4 bg-islamic-cream text-center text-sm text-muted-foreground">
              Jumu'ah Prayer: 1:00 PM | Khutbah: 12:45 PM
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default PrayerTimes;
