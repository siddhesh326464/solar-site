import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ZoomIn } from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import hero from "@/assets/hero-solar.jpg";
import installation from "@/assets/installation.jpg";
import panels from "@/assets/solar-panels.jpg";
import gallery1 from "@/assets/gallery1.jpg";
import gallery2 from "@/assets/gallery2.jpg";
import gallery3 from "@/assets/gallery3.jpg";
import gallery4 from "@/assets/gallery4.jpg";

const images = [
    { src: hero, title: "निवासी सोलर प्रोजेक्ट", desc: "वेंगुर्ला — ५ kW On-Grid सिस्टीम" },
    { src: installation, title: "इन्स्टॉलेशन प्रक्रिया", desc: "तज्ज्ञ टीमकडून व्यावसायिक बांधकाम" },
    { src: panels, title: "सोलर पॅनेल्स", desc: "उच्च कार्यक्षमता वाले Tier-1 पॅनेल्स" },
    { src: gallery1, title: "रुफटॉप सोलर", desc: "आधुनिक घरांसाठी कस्टम सोल्यूशन" },
    { src: gallery2, title: "सोलर वॉटर हीटर", desc: "ऊष्मा ऊर्जेचा चांगला वापर" },
    { src: gallery3, title: "व्यावसायिक प्रोजेक्ट", desc: "कारखान्यांसाठी मोठी क्षमता" },
    { src: gallery4, title: "शेती सोलर पंप", desc: "शेतकऱ्यांसाठी विश्वासार्ह पंप योजना" },
];

export function Gallery() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <section id="gallery" className="bg-background py-24">
            <div className="container mx-auto px-4">
                <div className="mx-auto mb-14 max-w-2xl text-center">
                    <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-accent">
                        गॅलरी
                    </p>
                    <h2 className="font-display text-4xl font-bold text-primary sm:text-5xl">
                        आमची <span className="text-gradient-sun">कामे पाहा</span>
                    </h2>
                </div>

                <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
                    {images.map((img, i) => (
                        <motion.div
                            key={img.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.06 }}
                            className="group relative mb-5 cursor-pointer overflow-hidden rounded-2xl border border-border"
                            onClick={() => setOpenIndex(i)}
                        >
                            <img
                                src={img.src}
                                alt={img.title}
                                loading="lazy"
                                width={1024}
                                height={768}
                                className="w-full object-cover transition duration-500 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
                            <div className="absolute inset-0 flex flex-col justify-end p-5 opacity-0 transition duration-300 group-hover:opacity-100">
                                <h3 className="font-display text-xl font-bold text-white">{img.title}</h3>
                                <p className="mt-1 text-sm text-white/80">{img.desc}</p>
                            </div>
                            <div className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-white opacity-0 backdrop-blur-sm transition duration-300 group-hover:opacity-100">
                                <ZoomIn className="h-4 w-4" />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            <Dialog open={openIndex !== null} onOpenChange={() => setOpenIndex(null)}>
                <DialogContent className="max-w-5xl border-none bg-transparent p-0 shadow-none">
                    <AnimatePresence mode="wait">
                        {openIndex !== null && (
                            <motion.div
                                key={openIndex}
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ duration: 0.25 }}
                                className="relative overflow-hidden rounded-2xl bg-card shadow-2xl"
                            >
                                <button
                                    onClick={() => setOpenIndex(null)}
                                    className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm transition hover:bg-black/70"
                                >
                                    <X className="h-4 w-4" />
                                </button>
                                <img
                                    src={images[openIndex].src}
                                    alt={images[openIndex].title}
                                    width={1200}
                                    height={800}
                                    className="max-h-[80vh] w-full object-contain"
                                />
                                <div className="bg-card p-5">
                                    <h3 className="font-display text-xl font-bold text-primary">{images[openIndex].title}</h3>
                                    <p className="mt-1 text-muted-foreground">{images[openIndex].desc}</p>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </DialogContent>
            </Dialog>
        </section>
    );
}
