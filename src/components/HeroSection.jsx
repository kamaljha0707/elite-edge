import React, { useState, useEffect } from "react";
import { ArrowRight } from "lucide-react";
import logo from "../assets/logo.png";
import bg from '../assets/bg-1.jpg'
import bg2 from '../assets/bg-2.jpg'
import bg3 from '../assets/bg-3.jpg'
import bg4 from '../assets/bg-4.jpg'

const slides = [
    {
        id: 1,
        image:
            bg,
        category: "Kitchens",
    },
    {
        id: 2,
        image:
            bg3,
        category: "Bathrooms",
    },
    {
        id: 3,
        image:
            bg2,
        category: "ADUs",
    },
    {
        id: 4,
        image:
            bg4,
        category: "Full Remodels",
    },
];

const HeroSection = () => {
    const [current, setCurrent] = useState(0);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 10) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);


    useEffect(() => {
        const interval = setInterval(() => {
            setCurrent((prev) => (prev + 1) % slides.length);
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    return (
        <section className="relative text-white h-screen overflow-hidden">
            {/* Background Slideshow */}
            <div className="absolute inset-0">
                {slides.map((slide, index) => (
                    <div
                        key={slide.id}
                        className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === current ? "opacity-100" : "opacity-0"
                            }`}
                    >
                        <img
                            src={slide.image}
                            alt={slide.category}
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/50" />
                    </div>
                ))}
            </div>

            {/* Navbar - Fixed */}
            <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-black/40 backdrop-blur-md py-2 shadow-lg' : 'py-4'}`}>
                <div className="max-w-screen mx-auto px-6 lg:px-20 flex justify-between items-center">
                    {/* Logo */}
                    <a href="/" className="flex items-center">

                        {/* Logo */}
                        <a href="/" className="flex items-center">
                            <img src={logo} alt="Logo" className="h-16 w-auto" />
                        </a>
                    </a>

                    {/* Menu */}
                    <nav className="hidden md:flex items-center space-x-8 text-md font-medium">
                        <a href="#about" className="hover:text-gray-300 transition-colors">
                            About Us
                        </a>
                        <a href="#faqs" className="hover:text-gray-300 transition-colors">
                            FAQs
                        </a>
                        <a href="#contact" className="hover:text-gray-300 transition-colors">
                            Contact Us
                        </a>
                        <a href="#portfolio" className="hover:text-gray-300 transition-colors">
                            Portfolio
                        </a>
                        <a href="#shop" className="hover:text-gray-300 transition-colors">
                            Shop
                        </a>
                    </nav>

                    {/* Floating CTA */}
                    <button className="px-6 py-3 rounded-xl border border-white/70 bg-white/10 backdrop-blur-md text-white font-medium hover:bg-white/20 transition">
                        Get Estimate
                    </button>
                </div>
            </header>

            {/* Hero Content */}
            <div className="relative z-10 max-w-screen mx-auto px-6 lg:px-20 flex flex-col justify-center h-full">
                <div className="max-w-3xl mt-24"> 
                    <h1 className="text-4xl lg:text-7xl font-bold leading-tight md:leading-loose">
                        Design-Build Remodeling in <br /> Los Angeles.
                    </h1>
                    <p className="mt-6 text-lg text-gray-200 leading-relaxed">
                        From kitchens to full remodels, we bring your vision to life.
                    </p>

                    {/* CTA Buttons */}
                    <div className="mt-8 flex space-x-8">
  {/* Primary Button */}
  <button className="px-6 py-2 bg-white text-black font-medium rounded-xl flex items-center gap-3 shadow-md 
    transform transition-all duration-300 ease-in-out 
    hover:bg-gray-100 hover:scale-105 hover:shadow-lg">
    Get Estimate
    <span className="bg-black text-white rounded-full p-2 flex items-center justify-center 
      transform transition-transform duration-300 ease-in-out group-hover:translate-x-1">
      <ArrowRight size={16} />
    </span>
  </button>

  {/* Secondary Link */}
  <a
    href="#portfolio"
    className="flex items-center text-center font-medium transition-all duration-300 ease-in-out hover:underline hover:scale-105"
  >
    View Portfolio
  </a>
</div>

                </div>
            </div>
        </section>
    );
};

export default HeroSection;
