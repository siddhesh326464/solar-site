import { motion } from "motion/react";
import { Zap, Battery, GitMerge, Wrench, ArrowUpRight } from "lucide-react";

const products = [
    {
        icon: Zap,
        title: "ऑन-ग्रीड सोलर सिस्टीम",
        desc: "महावितरण ग्रीडशी जोडलेली प्रणाली. वीजबिल शून्यापर्यंत आणा आणि अतिरिक्त वीज विकून कमाई करा.",
        tag: "लोकप्रिय",
    },
    {
        icon: Battery,
        title: "ऑफ-ग्रीड सोलर सिस्टीम",
        desc: "बॅटरी बॅकअपसह स्वतंत्र प्रणाली. ग्रीड नसलेल्या ठिकाणीही २४x७ वीज पुरवठा.",
    },
    {
        icon: GitMerge,
        title: "हायब्रीड सोलर सिस्टीम",
        desc: "ग्रीड + बॅटरी दोन्हींचा फायदा. लोडशेडिंगमध्येही अखंडित वीज, सर्वोत्तम ROI.",
    },
    {
        icon: Wrench,
        title: "सोलर उपकरणे",
        desc: "इन्व्हर्टर, बॅटरी, माउंटिंग स्ट्रक्चर — टॉप ब्रँड्सची संपूर्ण रेंज एकाच ठिकाणी.",
    },
];

export function Products() {
    return (
        <section id="products" className="relative bg-background py-24">
            <div className="container mx-auto px-4">
                <div className="mx-auto mb-16 max-w-2xl text-center">
                    <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-accent">
                        आमचे प्रोडक्ट्स
                    </p>
                    <h2 className="font-display text-4xl font-bold text-primary sm:text-5xl">
                        सर्वोत्तम सौर यंत्रणासाठी <span className="text-gradient-sun">एकमेव ठिकाण</span>
                    </h2>
                    <p className="mt-4 text-muted-foreground">
                        तुमच्या गरजेनुसार योग्य सोलर सोल्यूशन निवडा.
                    </p>
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                    {products.map((p, i) => (
                        <motion.article
                            key={p.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.5, delay: i * 0.08 }}
                            className="group relative overflow-hidden rounded-3xl border border-border bg-card p-7 transition hover:-translate-y-1 hover:shadow-soft"
                        >
                            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-sun opacity-0 transition group-hover:opacity-100" />
                            {p.tag && (
                                <span className="absolute right-5 top-5 rounded-full bg-accent/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-accent">
                                    {p.tag}
                                </span>
                            )}
                            <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-warm text-accent">
                                <p.icon className="h-7 w-7" />
                            </div>
                            <h3 className="font-display text-xl font-bold text-primary">{p.title}</h3>
                            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
                            <a
                                href="#contact"
                                className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-accent"
                            >
                                अधिक माहिती <ArrowUpRight className="h-4 w-4" />
                            </a>
                        </motion.article>
                    ))}
                </div>
            </div>
        </section>
    );
}
