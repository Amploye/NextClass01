"use client";

import { Laptop, Code, GraduationCap, Cloud, Shield, Database } from "lucide-react";
import ServiceCard from "./ServiceCard";

const services = [
  {
    title: "Web Development",
    description: "Master modern web technologies including React, Next.js, and Node.js to build high-performance applications.",
    icon: Code,
  },
  {
    title: "Mobile App Development",
    description: "Learn to create cross-platform mobile apps for iOS and Android using Flutter and React Native.",
    icon: Laptop,
  },
  {
    title: "Cloud Computing",
    description: "Explore AWS, Azure, and Google Cloud to deploy and manage scalable infrastructure.",
    icon: Cloud,
  },
  {
    title: "Cyber Security",
    description: "Understand the fundamentals of network security, ethical hacking, and data protection.",
    icon: Shield,
  },
  {
    title: "Graphic Design",
    description: "Develop your creative skills with Adobe Creative Suite and UI/UX design principles.",
    icon: GraduationCap,
  },
  {
    title: "Data Science",
    description: "Learn to analyze data, build machine learning models, and visualize insights using Python.",
    icon: Database,
  },
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-background-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-saylani-green font-bold tracking-wider uppercase text-sm mb-3">Our Programs</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
            Specialized IT Training
          </h3>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We offer a wide range of industry-leading courses designed to help you launch your career in the tech industry.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              title={service.title}
              description={service.description}
              icon={service.icon}
              delay={index * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
