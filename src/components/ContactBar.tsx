import Link from "next/link";
import { Phone, MapPin, Mail } from "lucide-react";

const contactItems = [
    {
        icon: Phone,
        label: "Hotline:",
        value: "(028) 7102 7779",
        href: "tel:+842871027779",
        bgColor: "bg-[#f8ae0f]",
        iconColor: "text-[#f8ae0f]",
    },
    {
        icon: MapPin,
        label: "",
        value: "80/2 Yên Thế, P.2, Q.Tân Bình, TP.Hồ Chí Minh",
        href: "https://maps.app.goo.gl/Ghq1STE23U5PRRrHA",
        bgColor: "bg-[#f58b16]",
        iconColor: "text-[#f58b16]",
        hasOverlay: true,
    },
    {
        icon: Mail,
        label: "Email:",
        value: "info@globalenergy.vn",
        href: "mailto:info@globalenergy.vn",
        bgColor: "bg-[#f8ae0f]",
        iconColor: "text-[#f8ae0f]",
    },
];

export default function ContactBar() {
    return (
        <section className="relative z-10 -mb-14 hidden lg:block">
            <div className="max-w-[1290px] mx-auto">
                <div className="flex">
                    {contactItems.map((item, index) => (
                        <div key={index} className="flex-1 relative">
                            <div
                                className={`${item.bgColor} relative py-7 flex items-center justify-center gap-4`}
                            >
                                {/* Darker overlay for middle item */}
                                {item.hasOverlay && (
                                    <div className="absolute inset-0 bg-black/10"></div>
                                )}

                                {/* Icon Circle */}
                                <div className="relative z-10 bg-white rounded-full p-4 flex-shrink-0">
                                    <item.icon className={`w-5 h-5 ${item.iconColor}`} />
                                </div>

                                {/* Content */}
                                <div className="relative z-10">
                                    <p className="text-white font-bold text-sm max-w-[250px]">
                                        {item.label && <span>{item.label} </span>}
                                        <Link
                                            href={item.href}
                                            target={item.href.startsWith("http") ? "_blank" : undefined}
                                            className="hover:underline transition-all"
                                        >
                                            {item.value}
                                        </Link>
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
