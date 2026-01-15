"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Search, Menu, X, MapPin, ChevronDown } from "lucide-react";
import clsx from "clsx";

const navigationItems = [
    { label: "Trang chủ", href: "/" },
    { label: "Giới thiệu", href: "/gioi-thieu" },
    {
        label: "Sản phẩm",
        href: "/san-pham",
        children: [
            { label: "Tấm Pin Năng Lượng Mặt Trời", href: "/danh-muc-san-pham/tam-pin-nang-luong-mat-troi" },
            { label: "Inverter Năng Lượng Mặt Trời", href: "/danh-muc-san-pham/inverter-nang-luong-mat-troi" },
            { label: "Pin lưu trữ năng lượng mặt trời", href: "/danh-muc-san-pham/pin-luu-tru-nang-luong-mat-troi" },
            { label: "Đèn Năng Lượng Mặt Trời", href: "/danh-muc-san-pham/den-nang-luong-mat-troi" },
            { label: "Phụ Kiện Năng Lượng Mặt Trời", href: "/danh-muc-san-pham/phu-kien-nang-luong-mat-troi" },
            { label: "Cáp Điện Solar", href: "/danh-muc-san-pham/cap-dien-solar" },
            { label: "Tra Cứu Bảo Hành Jinko Solar", href: "/bao-hanh" },
            { label: "Tính điện NLMT online", href: "/tinh-he-thong-dien-mat-troi-online" },
        ],
    },
    { label: "Giải pháp", href: "/giai-phap" },
    { label: "Dự án", href: "/du-an" },
    {
        label: "Tin tức",
        href: "/tin-tuc",
        children: [
            { label: "Báo chí – Sự kiện", href: "/category/bao-chi-su-kien" },
            { label: "Kiến thức", href: "/category/kien-thuc" },
            { label: "Tuyển dụng", href: "/category/tuyen-dung" },
        ],
    },
    { label: "Liên hệ", href: "/lien-he" },
];

const FacebookIcon = () => (
    <svg viewBox="0 0 320 512" className="w-4 h-4 fill-current">
        <path d="M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z" />
    </svg>
);

const YoutubeIcon = () => (
    <svg viewBox="0 0 576 512" className="w-4 h-4 fill-current">
        <path d="M549.655 124.083c-6.281-23.65-24.787-42.276-48.284-48.597C458.781 64 288 64 288 64S117.22 64 74.629 75.486c-23.497 6.322-42.003 24.947-48.284 48.597-11.412 42.867-11.412 132.305-11.412 132.305s0 89.438 11.412 132.305c6.281 23.65 24.787 41.5 48.284 47.821C117.22 448 288 448 288 448s170.78 0 213.371-11.486c23.497-6.321 42.003-24.171 48.284-47.821 11.412-42.867 11.412-132.305 11.412-132.305s0-89.438-11.412-132.305zm-317.51 213.508V175.185l142.739 81.205-142.739 81.201z" />
    </svg>
);

export default function Header() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");

    return (
        <header className="w-full bg-white">
            {/* Top Bar - Desktop Only */}
            <div className="hidden lg:block border-b border-gray-100">
                <div className="max-w-[1320px] mx-auto px-4 py-4">
                    <div className="flex items-center justify-between">
                        {/* Left - Tagline */}
                        <div className="flex items-center gap-2 text-[#555]">
                            <span className="inline-block w-3 h-3 bg-[#f8ae0f] rounded-sm"></span>
                            <span className="font-bold text-sm">
                                Global Energy đồng hành cùng chính phủ hướng tới Net Zero Carbon 2050
                            </span>
                        </div>

                        {/* Center - Search */}
                        <div className="flex-shrink-0 w-64">
                            <form className="relative">
                                <input
                                    type="search"
                                    placeholder="Tìm kiếm..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full h-12 pl-4 pr-12 bg-gray-100 rounded text-sm focus:outline-none focus:ring-2 focus:ring-[#f8ae0f]"
                                />
                                <button
                                    type="submit"
                                    className="absolute right-0 top-0 h-12 w-12 bg-[#69727d] text-white flex items-center justify-center rounded-r hover:bg-[#555] transition-colors"
                                    aria-label="Tìm kiếm"
                                >
                                    <Search className="w-4 h-4" />
                                </button>
                            </form>
                        </div>

                        {/* Right - Social & Office */}
                        <div className="flex items-center gap-4">
                            {/* Social Icons */}
                            <div className="flex items-center gap-1">
                                <Link
                                    href="https://www.facebook.com/www.globalenergy.vn"
                                    target="_blank"
                                    rel="nofollow"
                                    className="p-2 text-[#555] hover:text-[#f8ae0f] transition-colors border-r border-gray-300"
                                >
                                    <FacebookIcon />
                                </Link>
                                <Link
                                    href="https://zalo.me/1755245641323381307"
                                    target="_blank"
                                    rel="nofollow"
                                    className="p-2 text-[#555] hover:text-[#f8ae0f] transition-colors border-r border-gray-300"
                                >
                                    <span className="text-xs font-bold">Zalo</span>
                                </Link>
                                <Link
                                    href="https://www.youtube.com/@GlobalEnergyVN"
                                    target="_blank"
                                    rel="nofollow"
                                    className="p-2 text-[#555] hover:text-[#f8ae0f] transition-colors"
                                >
                                    <YoutubeIcon />
                                </Link>
                            </div>

                            {/* Office Link */}
                            <Link
                                href="https://maps.app.goo.gl/Ghq1STE23U5PRRrHA"
                                target="_blank"
                                className="flex items-center gap-2 text-[#555] font-bold hover:text-[#f8ae0f] transition-colors"
                            >
                                <MapPin className="w-4 h-4" />
                                <span className="text-sm">Văn phòng Global Energy</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Divider Line */}
            <div className="hidden lg:block max-w-[1320px] mx-auto px-4">
                <div className="border-b border-gray-200"></div>
            </div>

            {/* Main Header */}
            <div className="max-w-[1320px] mx-auto px-4">
                <div className="flex items-center justify-between py-2 lg:py-0">
                    {/* Logo */}
                    <Link href="/" className="flex-shrink-0">
                        <Image
                            src="https://globalenergy.vn/wp-content/uploads/2024/03/Logo-Global-energy-r.png"
                            alt="Global Energy Logo"
                            width={200}
                            height={37}
                            className="h-auto w-40 lg:w-52"
                            priority
                        />
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden lg:flex items-center">
                        <ul className="flex items-center">
                            {navigationItems.map((item) => (
                                <li key={item.label} className="nav-item relative group">
                                    <Link
                                        href={item.href}
                                        className={clsx(
                                            "flex items-center gap-1 px-4 py-8 text-black font-bold hover:text-[#f8ae0f] transition-colors text-sm",
                                            item.children && "group"
                                        )}
                                    >
                                        {item.label}
                                        {item.children && (
                                            <ChevronDown className="w-3 h-3 transition-transform group-hover:rotate-180" />
                                        )}
                                    </Link>
                                    {/* Dropdown */}
                                    {item.children && (
                                        <ul className="nav-dropdown absolute left-0 top-full z-50 min-w-[220px] bg-white shadow-lg border-b-[3px] border-[#f58b16] py-4 px-5">
                                            {item.children.map((child) => (
                                                <li key={child.label}>
                                                    <Link
                                                        href={child.href}
                                                        className="block py-2 pl-5 text-sm font-bold text-black hover:text-[#f8ae0f] transition-colors relative before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:w-2 before:h-2 before:bg-[#f8ae0f] before:rounded-full before:opacity-0 hover:before:opacity-100 before:transition-opacity"
                                                    >
                                                        {child.label}
                                                    </Link>
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </nav>

                    {/* Price Button - Desktop */}
                    <Link
                        href="/bang-gia"
                        className="hidden lg:block bg-[#f58b16] text-white font-bold px-8 py-5 rounded-full hover:bg-[#e07d12] transition-all hover:-translate-y-0.5"
                    >
                        Bảng giá
                    </Link>

                    {/* Mobile Menu Button */}
                    <button
                        className="lg:hidden p-2 bg-[#f8ae0f] text-white rounded"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <div
                className={clsx(
                    "lg:hidden fixed inset-0 z-50 transition-all duration-300",
                    isMobileMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"
                )}
            >
                {/* Overlay */}
                <div
                    className="absolute inset-0 bg-black/60"
                    onClick={() => setIsMobileMenuOpen(false)}
                ></div>

                {/* Menu Panel */}
                <div
                    className={clsx(
                        "absolute left-0 top-0 h-full w-[310px] max-w-[80vw] bg-white border-r-[3px] border-[#f8ae0f] transition-transform duration-300 overflow-y-auto",
                        isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
                    )}
                >
                    {/* Close Button */}
                    <button
                        className="absolute right-3 top-3 w-8 h-8 bg-[#f8ae0f] text-white rounded-full flex items-center justify-center"
                        onClick={() => setIsMobileMenuOpen(false)}
                    >
                        <X className="w-5 h-5" />
                    </button>

                    {/* Mobile Logo */}
                    <div className="p-6 pb-4 text-center">
                        <Image
                            src="https://globalenergy.vn/wp-content/uploads/2023/11/global-energy-logo-offical.svg"
                            alt="Global Energy Logo"
                            width={150}
                            height={100}
                            className="mx-auto"
                        />
                    </div>

                    {/* Mobile Navigation */}
                    <nav className="px-6 pb-6">
                        <ul className="divide-y divide-gray-100">
                            {navigationItems.map((item) => (
                                <li key={item.label}>
                                    <Link
                                        href={item.href}
                                        className="block py-3 text-black font-medium capitalize hover:text-[#f8ae0f]"
                                        onClick={() => setIsMobileMenuOpen(false)}
                                    >
                                        {item.label}
                                    </Link>
                                    {item.children && (
                                        <ul className="pl-5 pb-2">
                                            {item.children.map((child) => (
                                                <li key={child.label}>
                                                    <Link
                                                        href={child.href}
                                                        className="block py-2 text-sm text-gray-600 hover:text-[#f8ae0f]"
                                                        onClick={() => setIsMobileMenuOpen(false)}
                                                    >
                                                        {child.label}
                                                    </Link>
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </nav>
                </div>
            </div>
        </header>
    );
}
