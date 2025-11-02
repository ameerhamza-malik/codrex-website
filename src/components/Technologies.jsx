import { motion } from 'framer-motion';
import { 
  SiPython, 
  SiJavascript, 
  SiTypescript, 
  SiReact, 
  SiNextdotjs,
  SiDocker,
  SiPostgresql,
  SiTailwindcss,
  SiSelenium,
  SiPytorch,
  SiStripe,
  SiSupabase
} from 'react-icons/si';

const Technologies = () => {
  const techCategories = [
    {
      title: 'Languages',
      items: [
        { icon: SiPython, name: 'Python', color: '#3776AB' },
        { icon: SiJavascript, name: 'JavaScript', color: '#F7DF1E' },
        { icon: SiTypescript, name: 'TypeScript', color: '#3178C6' },
      ],
    },
    {
      title: 'Frameworks',
      items: [
        { icon: SiReact, name: 'React', color: '#61DAFB' },
        { icon: SiNextdotjs, name: 'Next.js', color: '#000000' },
        { icon: SiTailwindcss, name: 'Tailwind', color: '#06B6D4' },
      ],
    },
    {
      title: 'Infrastructure',
      items: [
        { icon: SiDocker, name: 'Docker', color: '#2496ED' },
        { icon: SiPostgresql, name: 'PostgreSQL', color: '#4169E1' },
        { icon: SiSupabase, name: 'Supabase', color: '#3ECF8E' },
      ],
    },
    {
      title: 'Specialized',
      items: [
        { icon: SiSelenium, name: 'Selenium', color: '#43B02A' },
        { icon: SiPytorch, name: 'PyTorch', color: '#EE4C2C' },
        { icon: SiStripe, name: 'Stripe', color: '#008CDD' },
      ],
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
    <section id="technologies" className="section-padding bg-gradient-to-b from-dark-800 to-dark-900">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 font-display">
            Tech <span className="gradient-text">Stack</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Mastered technologies powering enterprise solutions
          </p>
        </motion.div>

        {/* Tech Categories */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {techCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              variants={itemVariants}
              className="glass-dark p-6 rounded-2xl"
            >
              <h3 className="text-xl font-bold text-white mb-6 text-center">
                {category.title}
              </h3>
              <div className="space-y-4">
                {category.items.map((tech, techIndex) => (
                  <motion.div
                    key={techIndex}
                    whileHover={{ scale: 1.05, x: 10 }}
                    className="flex items-center space-x-4 p-3 rounded-lg bg-dark-700/30 hover:bg-dark-700/50 transition-all cursor-pointer"
                  >
                    <tech.icon 
                      className="text-3xl" 
                      style={{ color: tech.color }}
                    />
                    <span className="text-gray-300 font-medium">
                      {tech.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Skills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 glass-dark p-8 rounded-2xl"
        >
          <h3 className="text-2xl font-bold text-white mb-6 text-center">
            Additional Expertise
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              'RunPod', 'Twilio', 'OpenAI Whisper', 'JWT Authentication',
              'Chrome Extensions', 'Flask', 'Express', 'PyInstaller',
              'Undetected ChromeDriver', 'Framer Motion', 'Redux', 'Firebase',
              'REST APIs', 'GraphQL', 'WebSockets', 'Microservices',
              'CI/CD', 'Auto-Scaling', 'Load Balancing', 'GPU Optimization'
            ].map((skill, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.1 }}
                className="px-4 py-2 text-sm bg-gradient-to-r from-primary-500/20 to-secondary-500/20 text-gray-300 rounded-full border border-primary-500/30 hover:border-primary-400/50 transition-all cursor-default"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Technologies;
