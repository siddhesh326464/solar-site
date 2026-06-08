import { motion } from "motion/react";
import { ArrowRight, Sparkles } from "lucide-react";
import hero from "@/assets/hero-solar.jpg";

export function Hero() {
    return (
        <section id="home" className="relative overflow-hidden bg-gradient-sky text-primary-foreground">
            {/* Sun glow */}
            <div className="pointer-events-none absolute -right-32 -top-32 h-[520px] w-[520px] rounded-full bg-gradient-sun opacity-40 blur-3xl animate-sun-pulse" />
            <div className="pointer-events-none absolute -left-40 bottom-0 h-[420px] w-[420px] rounded-full bg-accent/30 blur-3xl" />

            <div className="container relative mx-auto grid gap-12 px-4 py-20 lg:grid-cols-2 lg:py-28">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className="flex flex-col justify-center"
                >
                    <span className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-accent">
                        <Sparkles className="h-3.5 w-3.5" /> आपल्या हक्काचा सोलर साथी
                    </span>
                    <h1 className="font-display text-5xl font-bold leading-[1.1] sm:text-6xl lg:text-7xl">
                        सूर्यप्रकाशातून <span className="text-gradient-sun">वीजेची बचत</span>
                    </h1>
                    <p className="mt-6 max-w-xl text-lg text-primary-foreground/80">
                        सिंधुदुर्गातील सर्वात विश्वासार्ह सोलर कंपनी. ऑन-ग्रीड, ऑफ-ग्रीड व हायब्रीड सोलर सिस्टीम्ससाठी एकमेव ठिकाण — ५ वर्षांचा अनुभव, संपूर्ण महाराष्ट्रात सेवा.
                    </p>
                    <div className="mt-8 flex flex-wrap gap-4">
                        <a
                            href="#subsidy"
                            className="group inline-flex items-center gap-2 rounded-full bg-gradient-sun px-7 py-3.5 font-semibold text-primary shadow-glow transition hover:scale-105"
                        >
                            ₹78,000 सबसिडी मिळवा
                            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                        </a>
                        <a
                            href="#products"
                            className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/30 px-7 py-3.5 font-semibold text-primary-foreground/90 transition hover:bg-primary-foreground/10"
                        >
                            आमची उत्पादने पाहा
                        </a>
                    </div>

                    <div className="mt-12 grid max-w-md grid-cols-3 gap-6">
                        {[
                            { n: "5+", l: "वर्षे अनुभव" },
                            { n: "200+", l: "इन्स्टॉलेशन्स" },
                            { n: "100%", l: "ग्राहक समाधान" },
                        ].map((s) => (
                            <div key={s.l}>
                                <p className="font-display text-3xl font-bold text-gradient-sun">{s.n}</p>
                                <p className="mt-1 text-xs text-primary-foreground/70">{s.l}</p>
                            </div>
                        ))}
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="relative"
                >
                    <div className="absolute -inset-4 rounded-3xl bg-gradient-sun opacity-30 blur-2xl" />
                    <img
                        src={hero}
                        alt="सोलर पॅनेल लावलेले घर"
                        width={1600}
                        height={1024}
                        className="relative rounded-3xl border border-white/10 shadow-glow"
                    />
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                        className="absolute -bottom-6 -left-6 rounded-2xl bg-card p-4 text-card-foreground shadow-soft animate-float-slow"
                    >
                        <p className="text-xs font-medium text-muted-foreground">मासिक बचत</p>
                        <p className="font-display text-2xl font-bold text-accent">₹ 4,500+</p>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
