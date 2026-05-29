"import React, { useState, useEffect } from 'react';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      text: "The process was exceptionally smooth. Got my Toyota Prado fully registered with customs papers in 3 days. Eagle Fleet is indeed the most trusted dealership in Abuja.",
      author: "Chief Olanrewaju A.",
      role: "Abuja Business Owner"
    },
    {
      text: "I was skeptical about buying a foreign-used car online, but they invited me to their showroom on Airport Road. Excellent customer support, pristine GLE 350, and fair pricing.",
      author: "Dr. Chioma N.",
      role: "Medical Practitioner"
    },
    {
      text: "Their down payment plan option made it very easy for me to upgrade my ride. Transparent rates, no hidden fees, and the car looks brand new. Highly recommend Eagle Fleet!",
      author: "Hon. Ibrahim Bello",
      role: "Civil Servant"
    }
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
    }, 6000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="testimonials-slider">
      <Quote size={40} className="quote-icon" />
      
      <div style={{ minHeight: '180px' }}>
        <p className="testimonial-text">
          "{testimonials[activeIndex].text}"
        </p>
        <h4 className="testimonial-author">{testimonials[activeIndex].author}</h4>
        <span className="testimonial-role">{testimonials[activeIndex].role}</span>
      </div>

      {/* Manual buttons inside slider 
<truncated 563 bytes>