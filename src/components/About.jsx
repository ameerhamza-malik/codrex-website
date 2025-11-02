import { motion } from 'framer-motion';
import { 
  HiLightningBolt, 
  HiUsers, 
  HiTrendingUp, 
  HiCheckCircle 
} from 'react-icons/hi';

const About = () => {
  const features = [
    {
      icon: HiLightningBolt,
      title: 'Fast Delivery',
      description: 'Agile development process ensuring quick turnaround times',
    },
    {
      icon: HiUsers,
      title: 'Expert Team',
      description: 'Skilled developers with years of industry experience',
    },
    {
      icon: HiTrendingUp,
      title: 'Scalable Solutions',
      description: 'Architecture designed to grow with your business',
    },
    {
      icon: HiCheckCircle,
      title: 'Quality Assurance',
      description: 'Rigorous testing to ensure bug-free applications',
    },
  ];

  const stats = [
    { value: '50K+', label: 'Lines of Code' },
    { value: '10+', label: 'Major Projects' },
    { value: '30+', label: 'Deployable Apps' },
    { value: '100+', label: 'Scripts & Utilities' },
  ];

  return (
    <section id="about" className="section-padding bg-dark-900 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary-500/20 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Left Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 font-display">
              About <span className="gradient-text">Codrex</span>
            </h2>
            <p className="text-lg text-gray-400 mb-6">
              We specialize in enterprise automation, AI/ML deployment, and full-stack development. 
              From 24/7 Docker-based automation systems to serverless AI infrastructure handling 
              50+ GPU workers, we build production-ready solutions that scale.
            </p>
            <p className="text-lg text-gray-400 mb-8">
              Our expertise spans web automation with Selenium, browser extensions with AI 
              transcription, SaaS platforms with real-time features, and mobile applications. 
              With 50,000+ lines of code across 10+ major projects, we deliver robust, 
              enterprise-grade solutions.
            </p>

            {/* Features List */}
            <div className="space-y-4">
              {['Docker & Kubernetes', 'AI/ML Integration', 'Serverless Architecture', 'Anti-Detection Systems'].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center space-x-3"
                >
                  <HiCheckCircle className="text-2xl text-primary-400 flex-shrink-0" />
                  <span className="text-gray-300 text-lg">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Column - Features Cards */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 gap-6"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="glass-dark p-6 rounded-xl"
              >
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center mb-4"
                >
                  <feature.icon className="text-2xl text-white" />
                </motion.div>
                <h3 className="text-lg font-bold mb-2 text-white">
                  {feature.title}
                </h3>
                <p className="text-sm text-gray-400">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-dark rounded-2xl p-8 md:p-12"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <motion.div
                  initial={{ scale: 1 }}
                  whileInView={{ scale: [1, 1.2, 1] }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="text-4xl md:text-5xl font-bold gradient-text mb-2"
                >
                  {stat.value}
                </motion.div>
                <div className="text-gray-400 text-sm md:text-base">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
