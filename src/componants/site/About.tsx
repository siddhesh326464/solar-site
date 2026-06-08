import { motion } from "motion/react";
import { Award, Users, ShieldCheck, Leaf } from "lucide-react";
import panels from "@/assets/solar-panels.jpg";

const features = [
    { icon: Award, title: "५+ वर्षांचा अनुभव", desc: "सोलर क्षेत्रात विश्वासार्ह नाव." },
    { icon: ShieldCheck, title: "२५ वर्षांची वॉरंटी", desc: "पॅनेल्सवर दीर्घकालीन हमी." },
    { icon: Users, title: "तज्ज्ञ टीम", desc: "अनुभवी अभियंत्यांची टीम." },
    { icon: Leaf, title: "हरित ऊर्जा", desc: "पर्यावरणपूरक भविष्यासाठी." },
];

export function About() {
    return (
        <section id="about" className="bg-background py-24">
            <div className="container mx-auto grid gap-14 px-4 lg:grid-cols-5 lg:items-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="lg:col-span-2"
                >
                    <img
                        src={panels}
                        alt="solar panels"
                        loading="lazy"
                        width={1200}
                        height={800}
                        className="rounded-3xl shadow-soft"
                    />
                </motion.div>

                <div className="lg:col-span-3">
                    <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-accent">
                        आमच्याबद्दल
                    </p>
                    <h2 className="font-display text-4xl font-bold text-primary sm:text-5xl">
                        सिंधुदुर्गचे सर्वात <span className="text-gradient-sun">विश्वासार्ह नाव</span>
                    </h2>
                    <p className="mt-5 text-muted-foreground">
                        वेंगुर्ला येथील तरुण यांत्रिक अभियंता श्री. ओंकार कोरगावकर यांनी स्थापन केलेली Sun &amp; Shine Enterprises सोलर क्षेत्रात ५ वर्षांहून अधिक अनुभवासह महाराष्ट्र आणि त्यापुढील भागात अत्याधुनिक सौर तंत्रज्ञान प्रदान करते.
                    </p>
                    <div className="mt-8 grid gap-4 sm:grid-cols-2">
                        {features.map((f, i) => (
                            <motion.div
                                key={f.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.08 }}
                                className="flex gap-4 rounded-2xl border border-border bg-card p-5"
                            >
                                <div className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-gradient-warm text-accent">
                                    <f.icon className="h-5 w-5" />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-primary">{f.title}</h4>
                                    <p className="mt-1 text-sm text-muted-foreground">{f.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
