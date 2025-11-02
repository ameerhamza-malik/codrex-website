import { motion, AnimatePresence } from 'framer-motion';
import { HiX, HiExternalLink, HiCode } from 'react-icons/hi';
import { FaGithub } from 'react-icons/fa';

const ProjectModal = ({ project, isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-4 md:inset-8 lg:inset-16 z-50 overflow-hidden"
          >
            <div className="glass-dark rounded-2xl h-full flex flex-col">
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-dark-700/50">
                <div>
                  <div className="text-sm text-primary-400 font-semibold mb-1">
                    {project.category}
                  </div>
                  <h2 className="text-3xl font-bold text-white font-display">
                    {project.title}
                  </h2>
                </div>
                <button
                  onClick={onClose}
                  className="w-10 h-10 rounded-lg bg-dark-700/50 hover:bg-dark-600 flex items-center justify-center transition-colors"
                >
                  <HiX className="text-2xl text-gray-300" />
                </button>
              </div>

              {/* Content */}
              <div className="flex-1 overflow-y-auto p-6 space-y-8">
                {/* Project Banner */}
                <div 
                  className="h-64 rounded-xl flex items-center justify-center relative overflow-hidden"
                  style={{ background: project.image }}
                >
                  <div className="absolute inset-0 bg-dark-900/20 backdrop-blur-sm flex items-center justify-center">
                    <h3 className="text-4xl font-bold text-white font-display">
                      {project.title}
                    </h3>
                  </div>
                </div>

                {/* Stats & Links */}
                <div className="flex flex-wrap gap-4">
                  {project.stats && (
                    <div className="glass px-6 py-3 rounded-lg">
                      <div className="text-sm text-gray-400">Stats</div>
                      <div className="text-primary-400 font-semibold">
                        {project.stats}
                      </div>
                    </div>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="glass px-6 py-3 rounded-lg hover:bg-primary-500/20 transition-colors flex items-center space-x-2"
                    >
                      <HiExternalLink className="text-primary-400" />
                      <span className="text-white">Live Demo</span>
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="glass px-6 py-3 rounded-lg hover:bg-primary-500/20 transition-colors flex items-center space-x-2"
                    >
                      <FaGithub className="text-primary-400" />
                      <span className="text-white">Source Code</span>
                    </a>
                  )}
                </div>

                {/* Description */}
                <div>
                  <h3 className="text-2xl font-bold text-white mb-4">
                    Overview
                  </h3>
                  <p className="text-gray-400 text-lg leading-relaxed">
                    {project.fullDescription || project.description}
                  </p>
                </div>

                {/* Key Features */}
                {project.features && (
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-4">
                      Key Features
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {project.features.map((feature, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="glass-dark p-4 rounded-lg flex items-start space-x-3"
                        >
                          <div className="w-2 h-2 rounded-full bg-primary-400 mt-2 flex-shrink-0" />
                          <span className="text-gray-300">{feature}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Screenshots */}
                {project.screenshots && project.screenshots.length > 0 && (
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-4">
                      Screenshots
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {project.screenshots.map((screenshot, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: index * 0.1 }}
                          className="glass-dark rounded-lg overflow-hidden aspect-video"
                        >
                          <img
                            src={screenshot.url || screenshot}
                            alt={screenshot.caption || `Screenshot ${index + 1}`}
                            className="w-full h-full object-cover"
                          />
                          {screenshot.caption && (
                            <div className="p-3 text-sm text-gray-400">
                              {screenshot.caption}
                            </div>
                          )}
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Video Demo */}
                {project.videoUrl && (
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-4">
                      Video Demo
                    </h3>
                    <div className="glass-dark rounded-lg overflow-hidden aspect-video">
                      <iframe
                        src={project.videoUrl}
                        title={`${project.title} Demo`}
                        className="w-full h-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                  </div>
                )}

                {/* Tech Stack */}
                <div>
                  <h3 className="text-2xl font-bold text-white mb-4">
                    Technologies Used
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {project.tech.map((tech, index) => (
                      <span
                        key={index}
                        className="px-4 py-2 bg-gradient-to-r from-primary-500/20 to-secondary-500/20 text-gray-300 rounded-lg border border-primary-500/30 font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Technical Details */}
                {project.technicalDetails && (
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-4">
                      Technical Architecture
                    </h3>
                    <div className="glass-dark p-6 rounded-lg">
                      <pre className="text-gray-300 whitespace-pre-wrap font-mono text-sm">
                        {project.technicalDetails}
                      </pre>
                    </div>
                  </div>
                )}

                {/* Performance Metrics */}
                {project.metrics && (
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-4">
                      Performance Metrics
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {project.metrics.map((metric, index) => (
                        <div key={index} className="glass-dark p-4 rounded-lg text-center">
                          <div className="text-3xl font-bold gradient-text mb-2">
                            {metric.value}
                          </div>
                          <div className="text-sm text-gray-400">
                            {metric.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Challenges & Solutions */}
                {project.challenges && (
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-4">
                      Challenges & Solutions
                    </h3>
                    <div className="space-y-4">
                      {project.challenges.map((item, index) => (
                        <div key={index} className="glass-dark p-6 rounded-lg">
                          <h4 className="text-lg font-semibold text-primary-400 mb-2">
                            Challenge: {item.challenge}
                          </h4>
                          <p className="text-gray-300">
                            Solution: {item.solution}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ProjectModal;
