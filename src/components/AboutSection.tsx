
import { motion } from "framer-motion";
import { Code, Smartphone, Globe, Award, Users, Coffee } from "lucide-react";

const AboutSection = () => {
  const skills = [
    { name: "Flutter", level: 95 },
    { name: "Swift/SwiftUI", level: 90 },
    { name: "Kotlin", level: 85 },
    { name: "React Native", level: 80 },
    { name: "Firebase", level: 90 },
    { name: "REST APIs", level: 95 },
  ];

    const Certifications = [
    { name: "Flutter Certified Application Developer", level: "google" },
    { name: "React Native Developer Certification", level: "Udemy" },
    { name: "Apple App Development with Swift Certification", level: "Certiport" },
    { name: "Google Associate Android Developer", level: "AAD" }
  ];

  const stats = [
    { icon: Code, value: "8+", label: "Years Experience" },
    { icon: Smartphone, value: "50+", label: "Apps Delivered" },
    { icon: Users, value: "30+", label: "Happy Clients" },
    { icon: Coffee, value: "1000+", label: "Cups of Coffee" },
  ];

  return (
    <section id="about" className="py-4 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6 font-sans">
            About <span className="text-gradient">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mb-6 rounded-full"></div>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Full Stack mobile developer dedicated to building high-quality, scalable digital experiences
          </p>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {/* Journey Story - Takes 2 columns on large screens */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <div className="p-8 rounded-2xl h-full border border-white/10 bg-gradient-to-br from-[#0f172a] to-[#1e293b] shadow-xl shadow-black/10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                  <Code className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-3xl font-bold font-sans text-gradient">
                  My Journey
                </h3>
              </div>

              <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                <p>
                  I'm a <span className="text-blue-500 font-semibold">Senior Mobile Developer</span> with over <span className="text-blue-500 font-semibold">7+ years of hands-on experience</span> delivering high-performance apps for both iOS and Android. My expertise lies in cross-platform development using <span className="text-blue-500 font-semibold">Flutter</span>, complemented by deep proficiency in native iOS technologies like <span className="text-orange-500 font-semibold">Swift</span> and <span className="text-orange-500 font-semibold">React Native</span> and <span className="text-red-500 font-semibold">Kotlin</span>.
                </p>

                <p>
                  Throughout my career, I’ve led the development of scalable, production-ready apps — from early-stage MVPs to enterprise-grade solutions. My approach emphasizes clean architecture, optimized performance, and intuitive design, with seamless integration into backend systems such as <span className="text-yellow-500 font-semibold">Firebase</span>, <span className="text-green-500 font-semibold">REST APIs</span>, and modern CI/CD pipelines.
                </p>

                <p>
                  I’m passionate about mentoring teams, improving code quality, and crafting mobile experiences that not only perform flawlessly but also inspire users through design and usability.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Skills Section */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="glass-effect p-8 rounded-2xl h-full">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full flex items-center justify-center">
                  <Award className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold font-sans text-gradient">
                  Certification
                </h3>
              </div>

              <div className="space-y-5">
                {Certifications.map((certification, index) => (
                  <motion.div
                    key={certification.name}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-semibold font-sans text-foreground">{certification.name}</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2.5">
                      <motion.div
                        className="bg-gradient-to-r from-blue-500 to-purple-600 h-2.5 rounded-full"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${certification.level}%` }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1, duration: 1.2, ease: "easeOut" }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats Section */}

      </div>
    </section>
  );
};

export default AboutSection;
