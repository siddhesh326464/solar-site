import { Sun } from "lucide-react";

export function Footer() {
    return (
        <footer className="border-t border-border bg-background py-10">
            <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 text-sm text-muted-foreground sm:flex-row">
                <p className="flex items-center gap-2">
                    <Sun className="h-4 w-4 text-accent" />
                    © {new Date().getFullYear()} Sun &amp; Shine Enterprises. सर्व हक्क राखीव.
                </p>
                <p>आपल्या हक्काचा सोलर साथी · वेंगुर्ला, सिंधुदुर्ग</p>
            </div>
        </footer>
    );
}
