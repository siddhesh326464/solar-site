const brands = [
    "Tata Power Solar", "Adani Solar", "Waaree", "Vikram Solar", "Luminous",
    "Microtek", "Su-Kam", "Havells", "Loom Solar", "Goldi Solar",
];
const finance = ["SBI", "HDFC Bank", "Bank of Maharashtra", "Canara Bank", "Bajaj Finserv", "Tata Capital"];

function Marquee({ items }: { items: string[] }) {
    const doubled = [...items, ...items];
    return (
        <div className="relative overflow-hidden">
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-background to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-background to-transparent" />
            <div className="flex w-max gap-4 animate-marquee">
                {doubled.map((b, i) => (
                    <div
                        key={i}
                        className="flex h-16 min-w-[200px] items-center justify-center rounded-2xl border border-border bg-card px-8 font-display text-lg font-semibold text-primary/80"
                    >
                        {b}
                    </div>
                ))}
            </div>
        </div>
    );
}

export function Partners() {
    return (
        <section className="bg-background py-24">
            <div className="container mx-auto px-4">
                <div className="mb-10 text-center">
                    <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-accent">
                        नामांकित ब्रँड पार्टनर्स
                    </p>
                    <h2 className="font-display text-3xl font-bold text-primary sm:text-4xl">
                        उच्च-गुणवत्तेची उत्पादने, विश्वासार्ह ब्रँड्स
                    </h2>
                </div>
                <Marquee items={brands} />

                <div className="mb-10 mt-20 text-center">
                    <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-accent">
                        फायनान्स पार्टनर्स
                    </p>
                    <h2 className="font-display text-3xl font-bold text-primary sm:text-4xl">
                        सुलभ व पारदर्शक फायनान्स प्रक्रिया
                    </h2>
                </div>
                <Marquee items={finance} />
            </div>
        </section>
    );
}
