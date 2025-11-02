import { motion } from 'framer-motion';
import { 
  HiCode, 
  HiDeviceMobile, 
  HiShoppingCart, 
  HiServer, 
  HiCube,
  HiLightningBolt 
} from 'react-icons/hi';

const Services = () => {
  const services = [
    {
      icon: HiCode,
      title: 'Web Automation',
      description: 'Enterprise-grade automation systems with Selenium, anti-detection, proxy rotation, and 24/7 monitoring. Docker containerization for scalability.',
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      icon: HiServer,
      title: 'AI/ML Deployment',
      description: 'Serverless AI model deployment with zero cold start, auto-scaling, GPU optimization, and dynamic batching. RunPod & cloud expertise.',
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      icon: HiCube,
      title: 'Full-Stack Platforms',
      description: 'Complete SaaS solutions with Next.js, TypeScript, real-time features, payment integration, and scalable architecture. Multi-role systems.',
      gradient: 'from-green-500 to-emerald-500',
    },
    {
      icon: HiLightningBolt,
      title: 'Browser Extensions',
      description: 'Chrome extensions with advanced features: audio capture, AI transcription, auto-booking, JWT auth, and real-time processing.',
      gradient: 'from-orange-500 to-red-500',
    },
    {
      icon: HiDeviceMobile,
      title: 'Mobile Development',
      description: 'Native Android applications with social features, event management, ticket booking, and real-time notifications.',
      gradient: 'from-indigo-500 to-blue-500',
    },
    {
      icon: HiShoppingCart,
      title: 'Desktop Applications',
      description: 'Standalone executables for automation, data scraping, Excel exports, and scheduled tasks. PyInstaller packaging for distribution.',
      gradient: 'from-yellow-500 to-orange-500',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <section id="services" className="section-padding bg-dark-900">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-4 font-display"
          >
            Our <span className="gradient-text">Services</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-400 max-w-2xl mx-auto"
          >
            Comprehensive development services to bring your vision to life
          </motion.p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -10 }}
              className="glass-dark p-8 rounded-2xl group cursor-pointer relative overflow-hidden"
            >
              {/* Gradient Background on Hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
              
              {/* Icon */}
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
                className={`w-16 h-16 rounded-xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-6 relative z-10`}
              >
                <service.icon className="text-3xl text-white" />
              </motion.div>

              {/* Content */}
              <h3 className="text-2xl font-bold mb-4 text-white relative z-10">
                {service.title}
              </h3>
              <p className="text-gray-400 relative z-10">
                {service.description}
              </p>

              {/* Arrow Icon */}
              <motion.div
                initial={{ x: -10, opacity: 0 }}
                whileHover={{ x: 0, opacity: 1 }}
                className="absolute bottom-8 right-8 text-primary-400 text-2xl"
              >
                →
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-primary inline-block"
          >
            Let's Discuss Your Project
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
