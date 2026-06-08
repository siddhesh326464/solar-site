import { motion } from "motion/react";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

const info = [
    { icon: Phone, label: "फोन", value: "+91 99999 99999" },
    { icon: Mail, label: "ईमेल", value: "info@sunandshine.in" },
    { icon: MapPin, label: "पत्ता", value: "वेंगुर्ला, सिंधुदुर्ग, महाराष्ट्र" },
    { icon: Clock, label: "वेळ", value: "सोम - शनि · ९:०० ते ७:००" },
];

export function Contact() {
    return (
        <section id="contact" className="bg-background py-24">
            <div className="container mx-auto px-4">
                <div className="overflow-hidden rounded-[2rem] bg-gradient-sky p-10 text-primary-foreground shadow-glow sm:p-14 lg:p-20">
                    <div className="grid gap-12 lg:grid-cols-2">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            <p className="text-xs font-semibold uppercase tracking-widest text-accent">संपर्क</p>
                            <h2 className="mt-3 font-display text-4xl font-bold sm:text-5xl">
                                आजच मिळवा <span className="text-gradient-sun">मोफत साइट व्हिजिट</span>
                            </h2>
                            <p className="mt-5 text-primary-foreground/80">
                                आमची टीम तुमच्या घरी येऊन योग्य सोलर सोल्यूशनचा सल्ला देईल — कोणत्याही शुल्काशिवाय.
                            </p>
                            <div className="mt-10 grid gap-5 sm:grid-cols-2">
                                {info.map((i) => (
                                    <div key={i.label} className="flex gap-3">
                                        <div className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-accent/20 text-accent">
                                            <i.icon className="h-5 w-5" />
                                        </div>
                                        <div>
                                            <p className="text-xs uppercase tracking-wider text-primary-foreground/60">{i.label}</p>
                                            <p className="font-semibold">{i.value}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                        <motion.form
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            onSubmit={(e) => e.preventDefault()}
                            className="space-y-4 rounded-2xl bg-card/5 p-8 backdrop-blur"
                        >
                            {[
                                { l: "तुमचे नाव", t: "text", p: "नाव लिहा" },
                                { l: "मोबाइल नंबर", t: "tel", p: "10-अंकी मोबाइल" },
                                { l: "पत्ता / गाव", t: "text", p: "तुमचे गाव" },
                            ].map((f) => (
                                <label key={f.l} className="block">
                                    <span className="mb-1.5 block text-sm font-medium text-primary-foreground/80">{f.l}</span>
                                    <input
                                        type={f.t}
                                        placeholder={f.p}
                                        className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-primary-foreground placeholder:text-primary-foreground/40 focus:border-accent focus:outline-none"
                                    />
                                </label>
                            ))}
                            <label className="block">
                                <span className="mb-1.5 block text-sm font-medium text-primary-foreground/80">तुमची गरज</span>
                                <textarea
                                    rows={3}
                                    placeholder="कोणत्या प्रकारची सोलर सिस्टीम हवी?"
                                    className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-primary-foreground placeholder:text-primary-foreground/40 focus:border-accent focus:outline-none"
                                />
                            </label>
                            <button
                                type="submit"
                                className="w-full rounded-xl bg-gradient-sun py-3.5 font-semibold text-primary shadow-glow transition hover:scale-[1.02]"
                            >
                                कोटेशन मागवा
                            </button>
                        </motion.form>
                    </div>
                </div>
            </div>
        </section>
    );
}
