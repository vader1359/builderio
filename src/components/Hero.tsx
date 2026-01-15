"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { Play, ChevronLeft, ChevronRight } from "lucide-react";
import clsx from "clsx";

const heroSlides = [
    {
        id: 1,
        backgroundImage: "https://globalenergy.vn/wp-content/uploads/2023/11/global-energy-background-slider-1.jpg",
        title: ["Cung ứng, tư vấn", "thi công các dự án", "điện năng lượng mặt trời"],
        subtitle: "Global Energy - đơn vị tiên phong trong ngành năng lượng mặt trời.",
        panelImage: "https://globalenergy.vn/wp-content/uploads/2023/11/global-energy-tam-pin-jinko-solar-slider-1.png",
        showZoom: false,
    },
    {
        id: 2,
        backgroundImage: "https://globalenergy.vn/wp-content/uploads/2023/11/global-energy-background-slider-2-2.jpg",
        title: ["Giải pháp năng lượng", "sạch và bền vững", "cho tương lai xanh"],
        subtitle: "Cam kết chất lượng - Uy tín hàng đầu Việt Nam.",
        panelImage: "https://globalenergy.vn/wp-content/uploads/2023/11/global-energy-tam-pin-jinko-solar-slider-1.png",
        showZoom: true,
    },
];

export default function Hero() {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [isAnimating, setIsAnimating] = useState(false);

    useEffect(() => {
        const timer = setInterval(() => {
            goToNextSlide();
        }, 6000);

        return () => clearInterval(timer);
    }, [currentSlide]);

    const goToNextSlide = () => {
        if (!isAnimating) {
            setIsAnimating(true);
            setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
            setTimeout(() => setIsAnimating(false), 800);
        }
    };

    const goToPrevSlide = () => {
        if (!isAnimating) {
            setIsAnimating(true);
            setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
            setTimeout(() => setIsAnimating(false), 800);
        }
    };

    const slide = heroSlides[currentSlide];

    return (
        <section className="relative w-full h-[400px] md:h-[500px] lg:h-[611px] overflow-hidden">
            {/* Background Images */}
            {heroSlides.map((s, index) => (
                <div
                    key={s.id}
                    className={clsx(
                        "absolute inset-0 transition-opacity duration-1000",
                        index === currentSlide ? "opacity-100" : "opacity-0"
                    )}
                >
                    <Image
                        src={s.backgroundImage}
                        alt={`Hero background ${index + 1}`}
                        fill
                        className="object-cover"
                        priority={index === 0}
                    />
                    {/* Overlay for better text visibility */}
                    <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/30 to-transparent"></div>
                </div>
            ))}

            {/* Content */}
            <div className="relative z-10 h-full max-w-[1320px] mx-auto px-4 flex items-center">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center w-full">
                    {/* Text Content */}
                    <div
                        className={clsx(
                            "text-white lg:pl-8 pt-16 lg:pt-0 transition-all duration-700",
                            isAnimating ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"
                        )}
                    >
                        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-4">
                            {slide.title.map((line, index) => (
                                <span key={index} className="block">
                                    {line}
                                </span>
                            ))}
                        </h1>
                        <p className="text-base md:text-lg text-white/90 mb-8 max-w-lg">
                            {slide.subtitle}
                        </p>

                        {/* CTA Buttons */}
                        <div className="flex flex-wrap items-center gap-4">
                            <Link
                                href="/lien-he"
                                className="inline-block bg-[#f58b16] text-white font-bold px-8 py-4 rounded-full hover:bg-[#e07d12] transition-all hover:-translate-y-0.5"
                            >
                                Liên hệ
                            </Link>

                            <Link
                                href="https://www.youtube.com/watch?v=4PBtYeZwqYM"
                                target="_blank"
                                rel="nofollow noopener"
                                className="flex items-center gap-3 group"
                            >
                                <span className="w-12 h-12 bg-white rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                                    <Play className="w-5 h-5 text-black ml-0.5 fill-current" />
                                </span>
                                <span className="text-white font-bold hidden sm:inline">Về chúng tôi</span>
                            </Link>
                        </div>
                    </div>

                    {/* Solar Panel Image - Desktop Only */}
                    <div className="hidden lg:block relative h-full">
                        <div
                            className={clsx(
                                "absolute right-0 top-1/2 -translate-y-1/2 transition-all duration-700",
                                isAnimating ? "opacity-0 translate-x-8" : "opacity-100 translate-x-0"
                            )}
                        >
                            {/* Main Panel */}
                            <Image
                                src={slide.panelImage}
                                alt="Solar Panel"
                                width={240}
                                height={430}
                                className="object-contain drop-shadow-2xl"
                            />
                            {/* Additional overlapping panels for depth */}
                            <Image
                                src={slide.panelImage}
                                alt="Solar Panel"
                                width={235}
                                height={420}
                                className="absolute -left-20 -top-8 object-contain drop-shadow-xl opacity-80"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Navigation Arrows */}
            <button
                onClick={goToPrevSlide}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-white/20 hover:bg-white/40 rounded-full flex items-center justify-center backdrop-blur-sm transition-all"
                aria-label="Previous slide"
            >
                <ChevronLeft className="w-6 h-6 text-white" />
            </button>
            <button
                onClick={goToNextSlide}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-white/20 hover:bg-white/40 rounded-full flex items-center justify-center backdrop-blur-sm transition-all"
                aria-label="Next slide"
            >
                <ChevronRight className="w-6 h-6 text-white" />
            </button>

            {/* Slide Indicators */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
                {heroSlides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => {
                            if (!isAnimating) {
                                setIsAnimating(true);
                                setCurrentSlide(index);
                                setTimeout(() => setIsAnimating(false), 800);
                            }
                        }}
                        className={clsx(
                            "w-3 h-3 rounded-full transition-all",
                            index === currentSlide
                                ? "bg-[#f8ae0f] w-8"
                                : "bg-white/50 hover:bg-white/80"
                        )}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div>
        </section>
    );
}
