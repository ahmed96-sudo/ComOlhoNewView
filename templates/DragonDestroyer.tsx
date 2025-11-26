import Image from "next/image";
import { useEffect } from "react";

export default function DragonDestroyer({ onDone }: { onDone: () => void }) {

    useEffect(() => {
        const timer = setTimeout(() => {
            onDone();
        }, 2200); // Animation duration

        return () => clearTimeout(timer);
    }, [onDone]);

    return (
        <div className="fixed inset-0 pointer-events-none z-99999 overflow-hidden">
            <div className="dragon-wrapper animate-dragon-flight">
                <Image
                    src="/image-removebg-preview.png"   // <-- put your dragon image here
                    alt="dragon"
                    width={600}
                    height={600}
                    className="dragon"
                />

                {/* Fire effect */}
                <div className="fire-breath animate-fire-burst"></div>
            </div>
        </div>
    );
}
