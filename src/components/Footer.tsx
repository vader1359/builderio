import Image from "next/image";
import Link from "next/link";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

const FacebookIcon = () => (
    <svg viewBox="0 0 320 512" className="w-5 h-5 fill-current">
        <path d="M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z" />
    </svg>
);

const YoutubeIcon = () => (
    <svg viewBox="0 0 576 512" className="w-5 h-5 fill-current">
        <path d="M549.655 124.083c-6.281-23.65-24.787-42.276-48.284-48.597C458.781 64 288 64 288 64S117.22 64 74.629 75.486c-23.497 6.322-42.003 24.947-48.284 48.597-11.412 42.867-11.412 132.305-11.412 132.305s0 89.438 11.412 132.305c6.281 23.65 24.787 41.5 48.284 47.821C117.22 448 288 448 288 448s170.78 0 213.371-11.486c23.497-6.321 42.003-24.171 48.284-47.821 11.412-42.867 11.412-132.305 11.412-132.305s0-89.438-11.412-132.305zm-317.51 213.508V175.185l142.739 81.205-142.739 81.201z" />
    </svg>
);

const quickLinks = [
    { label: "Trang chủ", href: "/" },
    { label: "Giới thiệu", href: "/gioi-thieu" },
    { label: "Sản phẩm", href: "/san-pham" },
    { label: "Giải pháp", href: "/giai-phap" },
    { label: "Dự án", href: "/du-an" },
    { label: "Tin tức", href: "/tin-tuc" },
    { label: "Liên hệ", href: "/lien-he" },
];

const productLinks = [
    { label: "Tấm Pin Năng Lượng Mặt Trời", href: "/danh-muc-san-pham/tam-pin-nang-luong-mat-troi" },
    { label: "Inverter Năng Lượng Mặt Trời", href: "/danh-muc-san-pham/inverter-nang-luong-mat-troi" },
    { label: "Pin lưu trữ năng lượng", href: "/danh-muc-san-pham/pin-luu-tru-nang-luong-mat-troi" },
    { label: "Đèn Năng Lượng Mặt Trời", href: "/danh-muc-san-pham/den-nang-luong-mat-troi" },
    { label: "Phụ Kiện Năng Lượng", href: "/danh-muc-san-pham/phu-kien-nang-luong-mat-troi" },
];

export default function Footer() {
    return (
        <footer className="bg-gray-900 text-white">
            {/* Main Footer */}
            <div className="max-w-[1320px] mx-auto px-4 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* Company Info */}
                    <div className="lg:col-span-1">
                        <Link href="/" className="inline-block mb-6">
                            <Image
                                src="https://globalenergy.vn/wp-content/uploads/2023/11/global-energy-logo-offical.svg"
                                alt="Global Energy Logo"
                                width={180}
                                height={120}
                                className="brightness-0 invert"
                            />
                        </Link>
                        <p className="text-gray-400 text-sm leading-relaxed mb-6">
                            Global Energy - đơn vị tiên phong trong ngành năng lượng mặt trời tại Việt Nam.
                            Cam kết mang đến giải pháp năng lượng sạch, bền vững cho mọi khách hàng.
                        </p>
                        {/* Social Links */}
                        <div className="flex gap-3">
                            <Link
                                href="https://www.facebook.com/www.globalenergy.vn"
                                target="_blank"
                                rel="nofollow"
                                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#f8ae0f] transition-colors"
                            >
                                <FacebookIcon />
                            </Link>
                            <Link
                                href="https://www.youtube.com/@GlobalEnergyVN"
                                target="_blank"
                                rel="nofollow"
                                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#f8ae0f] transition-colors"
                            >
                                <YoutubeIcon />
                            </Link>
                            <Link
                                href="https://zalo.me/1755245641323381307"
                                target="_blank"
                                rel="nofollow"
                                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#f8ae0f] transition-colors text-xs font-bold"
                            >
                                Zalo
                            </Link>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-bold mb-6 relative inline-block after:absolute after:bottom-0 after:left-0 after:w-12 after:h-0.5 after:bg-[#f8ae0f]">
                            Liên kết nhanh
                        </h3>
                        <ul className="space-y-3">
                            {quickLinks.map((link) => (
                                <li key={link.label}>
                                    <Link
                                        href={link.href}
                                        className="text-gray-400 hover:text-[#f8ae0f] transition-colors flex items-center gap-2 text-sm"
                                    >
                                        <span className="w-1.5 h-1.5 bg-[#f8ae0f] rounded-full"></span>
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Products */}
                    <div>
                        <h3 className="text-lg font-bold mb-6 relative inline-block after:absolute after:bottom-0 after:left-0 after:w-12 after:h-0.5 after:bg-[#f8ae0f]">
                            Sản phẩm
                        </h3>
                        <ul className="space-y-3">
                            {productLinks.map((link) => (
                                <li key={link.label}>
                                    <Link
                                        href={link.href}
                                        className="text-gray-400 hover:text-[#f8ae0f] transition-colors flex items-center gap-2 text-sm"
                                    >
                                        <span className="w-1.5 h-1.5 bg-[#f8ae0f] rounded-full"></span>
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="text-lg font-bold mb-6 relative inline-block after:absolute after:bottom-0 after:left-0 after:w-12 after:h-0.5 after:bg-[#f8ae0f]">
                            Liên hệ
                        </h3>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <div className="w-10 h-10 bg-[#f8ae0f] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                                    <MapPin className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-gray-400 text-sm leading-relaxed">
                                        80/2 Yên Thế, P.2, Q.Tân Bình,<br />TP.Hồ Chí Minh
                                    </p>
                                </div>
                            </li>
                            <li className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-[#f8ae0f] rounded-full flex items-center justify-center flex-shrink-0">
                                    <Phone className="w-5 h-5" />
                                </div>
                                <Link href="tel:+842871027779" className="text-gray-400 hover:text-[#f8ae0f] transition-colors text-sm">
                                    (028) 7102 7779
                                </Link>
                            </li>
                            <li className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-[#f8ae0f] rounded-full flex items-center justify-center flex-shrink-0">
                                    <Mail className="w-5 h-5" />
                                </div>
                                <Link href="mailto:info@globalenergy.vn" className="text-gray-400 hover:text-[#f8ae0f] transition-colors text-sm">
                                    info@globalenergy.vn
                                </Link>
                            </li>
                            <li className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-[#f8ae0f] rounded-full flex items-center justify-center flex-shrink-0">
                                    <Clock className="w-5 h-5" />
                                </div>
                                <span className="text-gray-400 text-sm">
                                    T2 - T7: 8:00 - 17:30
                                </span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-white/10">
                <div className="max-w-[1320px] mx-auto px-4 py-6">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-400">
                        <p>
                            © {new Date().getFullYear()} Global Energy JSC. All rights reserved.
                        </p>
                        <div className="flex items-center gap-4">
                            <Link href="/chinh-sach-bao-mat" className="hover:text-[#f8ae0f] transition-colors">
                                Chính sách bảo mật
                            </Link>
                            <span className="text-white/20">|</span>
                            <Link href="/dieu-khoan-su-dung" className="hover:text-[#f8ae0f] transition-colors">
                                Điều khoản sử dụng
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
