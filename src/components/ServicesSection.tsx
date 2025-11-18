import { motion } from "framer-motion";
import { Smartphone, Code, Globe, Shield, Headphones } from "lucide-react";

const ServicesSection = () => {
  const services = [
    {
      icon: Smartphone,
      title: "Flutter App Development",
      description:
        "Crafting high-quality, cross-platform mobile applications with Flutter, ensuring fluid UI, native-like performance, and consistent UX across iOS and Android.",
      technologies: ["Flutter", "Dart", "Firebase", "Bloc", "GetX"],
      color: "from-purple-500 to-indigo-600",
    },
    {
      icon: Code,
      title: "Native Android Development",
      description:
        "Building scalable and high-performance Android applications using Kotlin and Jetpack Compose, with clean architecture and modern design principles.",
      technologies: ["Kotlin", "Jetpack Compose", "Room", "Hilt", "Coroutines"],
      color: "from-green-500 to-emerald-600",
    },
    {
      icon: Globe,
      title: "Cross-Platform Solutions",
      description:
        "Delivering robust Flutter-based applications optimized for performance, code reusability, and seamless experience across mobile and web platforms.",
      technologies: ["Flutter", "Dart", "Firebase", "Provider", "Bloc"],
      color: "from-purple-600 to-fuchsia-600",
    },
    {
      icon: Smartphone,
      title: "Native iOS Development",
      description:
        "Developing elegant, high-performance iOS applications in Swift, leveraging UIKit and SwiftUI for an exceptional user experience.",
      technologies: ["Swift", "SwiftUI", "UIKit", "Core Data", "ARKit"],
      color: "from-blue-500 to-cyan-600",
    },
    {
      icon: Shield,
      title: "App Security & Authentication",
      description:
        "Implementing advanced security layers, encryption, and biometric authentication to protect user data and ensure app integrity.",
      technologies: ["OAuth", "Biometrics", "Encryption", "Secure Storage", "HTTPS"],
      color: "from-red-500 to-rose-600",
    },
    {
      icon: Headphones,
      title: "Consulting & Technical Support",
      description:
        "Providing expert consultation on app architecture, technology selection, and continuous improvement for long-term project success.",
      technologies: ["Architecture", "Code Review", "CI/CD", "Performance Tuning", "Maintenance"],
      color: "from-indigo-500 to-violet-600",
    },
  ];

  return (
    <section id="services" className="py-20 relative overflow-hidden">
      {/* Background Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-900/5 to-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
            <span className="text-gradient">Premium Mobile Development</span> Services
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            End-to-end mobile app solutions designed to scale — blending creativity, performance, and modern engineering excellence.
          </p>
        </motion.div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="group relative"
              >
                <div className="glass-effect rounded-2xl p-8 h-full flex flex-col justify-between premium-shadow transition-all duration-300">
                  {/* Icon */}
                  <div className="relative mb-6">
                    <div
                      className={`absolute inset-0 bg-gradient-to-r ${service.color} rounded-full blur-lg opacity-30 group-hover:opacity-60 transition-opacity`}
                    />
                    <div
                      className={`relative w-16 h-16 bg-gradient-to-r ${service.color} rounded-full flex items-center justify-center`}
                    >
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                  </div>

                  {/* Title & Description */}
                  <div>
                    <h3 className="text-2xl font-semibold text-white mb-3">{service.title}</h3>
                    <p className="text-gray-300 mb-6 leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {service.technologies.map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 text-xs font-medium bg-white/10 text-blue-300 rounded-full border border-blue-500/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
