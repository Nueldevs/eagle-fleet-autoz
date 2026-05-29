import React from 'react';
import { ShieldCheck, Headphones, Landmark, Settings } from 'lucide-react';

export default function WhyChooseUs() {
  const points = [
    {
      icon: <ShieldCheck size={36} />,
      title: "Quality Assured",
      desc: "All vehicles undergo a rigorous 150-point inspection before listing to ensure absolute peace of mind."
    },
    {
      icon: <Headphones size={36} />,
      title: "Expert Support",
      desc: "Our sales advisors provide professional, pressure-free support throughout your buying journey."
    },
    {
      icon: <Landmark size={36} />,
      title: "Easy Financing",
      desc: "Get access to flexible payment plans and quick loan approvals through our elite partner banks."
    },
    {
      icon: <Settings size={36} />,
      title: "After-Sales Care",
      desc: "We stand by our clients with maintenance packages, spare parts sourcing, and servicing post-purchase."
    }
  ];

  return (
    <div className="why-us-grid">
      {points.map((point, index) => (
        <div key={index} className="why-us-card">
          <div className="why-us-icon">{point.icon}</div>
          <h3 className="why-us-title">{point.title}</h3>
          <p className="why-us-desc">{point.desc}</p>
        </div>
      ))}
    </div>
  );
}