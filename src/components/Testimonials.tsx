import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import bannerImage from 'figma:asset/9e2c66f4895b3e7eac938970e2637aeb16e388d1.png';

const testimonials = [
  {
    text: "Hervorragender Service! Die Transporter sind immer in einwandfreiem Zustand und die Abwicklung ist unkompliziert. Wir mieten regelmäßig für unsere Bauprojekte.",
    author: "Michael Weber",
    location: "Reutlingen"
  },
  {
    text: "Sehr zuverlässig und professionell. Die Fahrzeuge sind perfekt gewartet und das Team ist immer hilfsbereit. Beste Wahl für Transporter in Reutlingen!",
    author: "Sarah Müller",
    location: "Stuttgart"
  },
  {
    text: "Faire Preise und top Qualität. Wir nutzen die Services seit Jahren für unser Unternehmen. Absolute Empfehlung!",
    author: "Thomas Schmidt",
    location: "Tübingen"
  },
  {
    text: "Schnelle Buchung, flexible Mietzeiten und immer saubere Fahrzeuge. Genau das, was man braucht!",
    author: "Julia Hoffmann",
    location: "Esslingen"
  }
];

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [fadeIn, setFadeIn] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setFadeIn(false);
      setTimeout(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
        setFadeIn(true);
      }, 500);
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  const handlePrevious = () => {
    setFadeIn(false);
    setTimeout(() => {
      setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
      setFadeIn(true);
    }, 300);
  };

  const handleNext = () => {
    setFadeIn(false);
    setTimeout(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
      setFadeIn(true);
    }, 300);
  };

  const goToSlide = (index: number) => {
    setFadeIn(false);
    setTimeout(() => {
      setCurrentIndex(index);
      setFadeIn(true);
    }, 300);
  };

  return (
    <section className="relative h-[700px] overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src={bannerImage}
          alt="Person driving van"
          className="w-full h-full object-cover"
        />
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="w-full px-4 sm:px-6 lg:px-12">
          <div className="w-full max-w-7xl mx-auto">
            {/* Testimonial Text */}
            <p 
              className={`text-white text-4xl md:text-5xl lg:text-6xl leading-tight mb-12 transition-opacity duration-500 ${
                fadeIn ? 'opacity-100' : 'opacity-0'
              }`}
            >
              {testimonials[currentIndex].text}
            </p>

            {/* Author Info */}
            <p 
              className={`text-white/90 text-lg md:text-xl mb-20 transition-opacity duration-500 ${
                fadeIn ? 'opacity-100' : 'opacity-0'
              }`}
            >
              — {testimonials[currentIndex].author}, {testimonials[currentIndex].location}
            </p>
          </div>
        </div>

        {/* Navigation Dots - Bottom Left */}
        <div className="absolute bottom-8 left-8 flex gap-2">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentIndex 
                  ? 'bg-white w-8' 
                  : 'bg-white/40 hover:bg-white/60'
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>

        {/* Arrow Navigation - Bottom Right */}
        <div className="absolute bottom-8 right-8 flex gap-2">
          <button
            onClick={handlePrevious}
            className="w-12 h-12 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm flex items-center justify-center transition-all duration-300"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-6 h-6 text-white" />
          </button>
          <button
            onClick={handleNext}
            className="w-12 h-12 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm flex items-center justify-center transition-all duration-300"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-6 h-6 text-white" />
          </button>
        </div>
      </div>
    </section>
  );
}