"use client";

import { motion } from "framer-motion";
import { Users, Clock, Award } from "lucide-react";

const features = [
  {
    icon: <Users className="w-12 h-12 text-wpestate-blue mb-4" />,
    title: "More than 50,000 Customers",
    description: "50,000+ clients trust our products and use them successfully for their real estate or rental websites.",
  },
  {
    icon: <Clock className="w-12 h-12 text-wpestate-blue mb-4" />,
    title: "14 development years",
    description: "We started the company in 2012, and we've constantly improved our real estate products ever since.",
  },
  {
    icon: <Award className="w-12 h-12 text-wpestate-blue mb-4" />,
    title: "5 Star Support",
    description: "We offer top notch support for all our customers, guiding them through every step.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function Features() {
  return (
    <section className="py-16 sm:py-24 bg-white w-full">
      <div className="site-container">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="flex flex-col items-center p-6 rounded-2xl hover:bg-gray-50 transition-colors duration-300"
            >
              <div className="p-4 bg-wpestate-light rounded-full mb-6">
                {feature.icon}
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
