"use client";

import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  delay: number;
}

const ServiceCard = ({ title, description, icon: Icon, delay }: ServiceCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -10 }}
      className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:border-saylani-green/20 transition-all duration-300 group"
    >
      <div className="w-14 h-14 bg-background-light rounded-xl flex items-center justify-center mb-6 group-hover:bg-saylani-green transition-colors duration-300">
        <Icon className="w-8 h-8 text-saylani-green group-hover:text-white transition-colors duration-300" />
      </div>
      <h3 className="text-xl font-bold mb-3 text-gray-900">{title}</h3>
      <p className="text-gray-600 leading-relaxed">{description}</p>
      <button className="mt-6 text-saylani-green font-semibold flex items-center gap-2 group-hover:gap-3 transition-all">
        Learn More <span>→</span>
      </button>
    </motion.div>
  );
};

export default ServiceCard;
