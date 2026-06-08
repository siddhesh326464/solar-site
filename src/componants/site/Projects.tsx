import { motion } from "motion/react";
import { MapPin } from "lucide-react";

const projects = [
    { title: "निवासी प्रकल्प", loc: "वेंगुर्ला, सिंधुदुर्ग", capacity: "5 kW On-Grid", color: "from-amber-400 to-orange-500" },
    { title: "व्यावसायिक प्रतिष्ठान", loc: "कुडाळ", capacity: "20 kW Hybrid", color: "from-orange-400 to-rose-500" },
    { title: "शेती पंप योजना", loc: "मालवण", capacity: "7.5 HP Off-Grid", color: "from-yellow-400 to-amber-500" },
    { title: "बंगला इन्स्टॉलेशन", loc: "सावंतवाडी", capacity: "10 kW On-Grid", color: "from-amber-500 to-red-500" },
    { title: "रिसॉर्ट सोलर", loc: "तारकर्ली", capacity: "25 kW Hybrid", color: "from-orange-500 to-pink-500" },
    { title: "स्कूल प्रोजेक्ट", loc: "कणकवली", capacity: "15 kW On-Grid", color: "from-yellow-500 to-orange-600" },
];

export function Projects() {
    return (
        <section id="projects" className="bg-gradient-sky py-24 text-primary-foreground">
            <div className="container mx-auto px-4">
                <div className="mx-auto mb-14 max-w-2xl text-center">
                    <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-accent">
                        आमचे प्रोजेक्ट्स
                    </p>
                    <h2 className="font-display text-4xl font-bold sm:text-5xl">
                        २०० हून अधिक यशस्वी <span className="text-gradient-sun">इन्स्टॉलेशन्स</span>
                    </h2>
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {projects.map((p, i) => (
                        <motion.div
                            key={p.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.06 }}
                            className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur-sm transition hover:bg-white/10"
                        >
                            <div className={`absolute -right-12 -top-12 h-40 w-40 rounded-full bg-gradient-to-br ${p.color} opacity-40 blur-2xl transition group-hover:opacity-70`} />
                            <div className="relative">
                                <p className="text-sm font-semibold text-accent">{p.capacity}</p>
                                <h3 className="mt-2 font-display text-2xl font-bold">{p.title}</h3>
                                <p className="mt-3 flex items-center gap-1.5 text-sm text-primary-foreground/70">
                                    <MapPin className="h-4 w-4" /> {p.loc}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
