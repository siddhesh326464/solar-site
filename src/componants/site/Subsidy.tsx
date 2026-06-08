import { motion } from "motion/react";
import { CheckCircle2, IndianRupee } from "lucide-react";
import installation from "@/assets/installation.jpg";

const points = [
    "१ kW साठी ₹30,000 पर्यंत अनुदान",
    "२ kW साठी ₹60,000 पर्यंत अनुदान",
    "३ kW व अधिकसाठी ₹78,000 पर्यंत",
    "संपूर्ण कागदपत्रांची मदत आम्ही करतो",
];

export function Subsidy() {
    return (
        <section id="subsidy" className="relative overflow-hidden bg-gradient-warm py-24">
            <div className="container mx-auto grid gap-12 px-4 lg:grid-cols-2 lg:items-center">
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="relative"
                >
                    <div className="absolute -inset-3 rounded-3xl bg-primary/20 blur-2xl" />
                    <img
                        src={installation}
                        alt="सोलर इन्स्टॉलेशन"
                        loading="lazy"
                        width={1200}
                        height={800}
                        className="relative rounded-3xl shadow-soft"
                    />
                    <div className="absolute -bottom-6 -right-6 rounded-2xl bg-primary p-5 text-primary-foreground shadow-glow">
                        <p className="text-xs uppercase tracking-widest text-accent">शासकीय अनुदान</p>
                        <p className="font-display text-3xl font-bold">₹78,000<span className="text-base text-primary-foreground/70">/-</span></p>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
                        <IndianRupee className="h-3.5 w-3.5" /> पंतप्रधान सूर्यघर योजना
                    </span>
                    <h2 className="mt-5 font-display text-4xl font-bold leading-tight text-primary sm:text-5xl">
                        मिळवा <span className="rounded-md bg-accent/30 px-2">₹78,000</span> पर्यंत शासकीय अनुदान
                    </h2>
                    <p className="mt-5 text-foreground/80">
                        आता तुमच्या घरावर सौर पॅनेल लावून वीजबिलात बचत करा आणि मिळवा सरकारकडून थेट सबसिडी. आम्ही नोंदणी, अर्ज व इन्स्टॉलेशन — संपूर्ण प्रक्रिया हाताळतो.
                    </p>
                    <ul className="mt-8 space-y-3">
                        {points.map((p) => (
                            <li key={p} className="flex items-start gap-3 text-foreground/90">
                                <CheckCircle2 className="mt-0.5 h-5 w-5 flex-none text-accent" />
                                <span className="font-medium">{p}</span>
                            </li>
                        ))}
                    </ul>
                    <a
                        href="#contact"
                        className="mt-9 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-semibold text-primary-foreground shadow-soft transition hover:scale-105"
                    >
                        आजच नोंदणी करा
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
