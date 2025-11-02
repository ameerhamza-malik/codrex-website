import { useState } from 'react';
import { motion } from 'framer-motion';
import { HiExternalLink, HiCode } from 'react-icons/hi';
import ProjectModal from './ProjectModal';

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const projects = [
    {
      title: 'Facebook Marketplace Automation',
      category: 'Enterprise Automation',
      description: '24/7 vehicle search automation with Docker multi-instance deployment, proxy rotation, and SMS alerts. Handles 4+ parallel instances with intelligent filtering.',
      fullDescription: 'An advanced, enterprise-grade automation system for Facebook Marketplace vehicle searching and matching. Designed to run 24/7 with Docker containerization, supporting multiple client configurations simultaneously with intelligent filtering, SMS notifications, and anti-detection measures.',
      image: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      tech: ['Python', 'Docker', 'Selenium', 'Twilio', 'Undetected ChromeDriver', 'VNC'],
      color: 'from-purple-500 to-indigo-500',
      stats: '99.9% uptime, 3,500+ lines',
      features: [
        'Multi-Instance Docker Deployment - 4+ parallel instances',
        'Advanced Proxy Rotation - 10 proxy ports with 3-4 hour rotation',
        'Intelligent Vehicle Matching - Price, mileage, transmission filtering',
        'Real-time SMS Notifications via Twilio',
        'Human-like Behavior Simulation - Mouse movements, scrolling',
        'Session Management - Persistent Facebook login',
        'VNC Browser Access - Remote viewing capability',
        'Deduplication System - Tracks visited listings',
      ],
      metrics: [
        { value: '99.9%', label: 'Uptime' },
        { value: '< 30s', label: 'Response Time' },
        { value: '4+', label: 'Instances' },
        { value: '< 1%', label: 'Detection Rate' },
      ],
      technicalDetails: `Architecture:
4 Docker Containers (Instances)
├── Instance 1-4 (Ports 8001-8004)
├── Undetected Chrome Browser
├── Proxy Rotation System
├── Client Configuration
└── VNC Server (ports 5901-5904)

Each instance rotates through 10 proxy ports
with automatic 3-4 hour rotation cycles.`,
      challenges: [
        {
          challenge: 'Facebook detection of automation',
          solution: 'Implemented undetected ChromeDriver with human-like behavior patterns including random delays, mouse movements, and scrolling'
        },
        {
          challenge: 'Managing multiple client configurations',
          solution: 'Created JSON-based configuration system with per-instance data isolation in Docker volumes'
        },
      ],
      screenshots: [
        'https://via.placeholder.com/800x450/667eea/ffffff?text=Docker+Dashboard',
        'https://via.placeholder.com/800x450/764ba2/ffffff?text=VNC+Browser+View',
      ],
    },
    {
      title: 'RunPod AI Deployment',
      category: 'AI/ML Infrastructure',
      description: 'Serverless deployment for AI models (Wan 2.2 & InfiniteTalk) with zero cold start, dynamic batching, and auto-scaling across 50+ GPU workers.',
      fullDescription: 'Enterprise-grade serverless deployment solution for AI models on RunPod infrastructure. Built to handle thousands of concurrent users with intelligent auto-scaling, comprehensive monitoring, and cost optimization.',
      image: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      tech: ['Python', 'PyTorch', 'Docker', 'RunPod', 'Flask', 'XFormers', 'FP16 Optimization'],
      color: 'from-pink-500 to-red-500',
      stats: '45 req/s throughput',
      features: [
        'Zero Cold Start - Pre-loaded models in Docker images',
        'Dynamic Batching - Multiple requests per GPU call',
        'FP16 Optimization - 2x faster inference',
        'XFormers Integration - Memory-efficient attention',
        'Auto-scaling - Queue-based intelligent scaling',
        'Multi-GPU Support - Horizontal scaling',
        'Circuit Breaker - Prevents cascade failures',
        'Cost Tracking - Real-time expense monitoring',
      ],
      metrics: [
        { value: '45', label: 'Req/Second' },
        { value: '6.5s', label: 'Avg Response' },
        { value: '50+', label: 'GPU Workers' },
        { value: '12s', label: 'Cold Start' },
      ],
      technicalDetails: `Architecture:
Client Request
    ↓
RunPod API Gateway
    ↓
├── Wan 2.2 Endpoint
│   ├── Request Queue
│   ├── Batch Processor
│   └── Auto-Scaling Workers (2-50)
│       └── A40 GPUs (48GB each)
│
└── InfiniteTalk Endpoint
    ├── Request Queue
    └── Auto-Scaling Workers (2-30)`,
      challenges: [
        {
          challenge: 'High cold start times affecting user experience',
          solution: 'Pre-loaded models into Docker images and implemented warm worker pools with minimum instance counts'
        },
        {
          challenge: 'GPU memory optimization',
          solution: 'Integrated FP16 precision and XFormers for 2x performance improvement and 40% memory reduction'
        },
      ],
      screenshots: [
        'https://via.placeholder.com/800x450/f093fb/ffffff?text=RunPod+Dashboard',
        'https://via.placeholder.com/800x450/f5576c/ffffff?text=Scaling+Metrics',
      ],
    },
    {
      title: 'JobSource Platform',
      category: 'Full-Stack SaaS',
      description: 'Comprehensive freelance marketplace with learning platform. Multi-role auth, real-time chat, payment processing, and referral system.',
      fullDescription: 'Complete SaaS platform combining freelance marketplace functionality with online learning capabilities. Supports 4 user types with advanced features including job postings, course marketplace, referral system, and real-time communication.',
      image: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      tech: ['Next.js 14', 'TypeScript', 'Supabase', 'Stripe', 'Tailwind CSS', 'Real-time Subscriptions'],
      color: 'from-cyan-500 to-blue-500',
      stats: '30+ pages, 13 tables',
      features: [
        'Multi-Role Authentication - Admin, Freelancer, Company, Client',
        'Job Marketplace - Post jobs, apply, proposal management',
        'Course Platform - Create, sell, and take courses',
        'Real-Time Chat - Direct messaging with file attachments',
        'Notification System - Multi-type real-time notifications',
        'Payment Processing - Stripe integration with 5% commission',
        'Referral Program - Tiered system with automatic earnings',
        'Analytics Dashboard - Growth, revenue, performance metrics',
      ],
      metrics: [
        { value: '30+', label: 'Pages' },
        { value: '13', label: 'DB Tables' },
        { value: '4', label: 'User Roles' },
        { value: '5%', label: 'Commission' },
      ],
      technicalDetails: `Database Schema (13 Tables):
├── users (Authentication)
├── user_profiles (Extended profiles)
├── jobs (Job postings)
├── applications (Job applications)
├── courses (Course listings)
├── course_purchases (Purchase tracking)
├── conversations (Chat threads)
├── messages (Chat messages)
├── notifications (Alerts)
├── transactions (Payment records)
├── payouts (Withdrawals)
├── referrals (Referral tracking)
└── reviews (Ratings)`,
      challenges: [
        {
          challenge: 'Real-time features across multiple user roles',
          solution: 'Implemented Supabase real-time subscriptions with row-level security policies for each user type'
        },
        {
          challenge: 'Complex payment flow with commission',
          solution: 'Built custom Stripe Connect integration with automatic commission calculation and split payments'
        },
      ],
      screenshots: [
        'https://via.placeholder.com/800x450/4facfe/ffffff?text=Dashboard+View',
        'https://via.placeholder.com/800x450/00f2fe/ffffff?text=Job+Marketplace',
      ],
    },
    {
      title: 'EchoAssist Extension',
      category: 'Browser Extension',
      description: 'Chrome extension for audio recording with live AI transcription using Whisper. Real-time speech-to-text with automatic summarization.',
      fullDescription: 'A sophisticated Chrome extension that records audio from browser tabs with live AI transcription and summarization. Built through 6 iterative versions, evolving from basic recording to real-time Whisper AI transcription with side panel interface.',
      image: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
      tech: ['Chrome API', 'Whisper AI', 'Flask', 'JavaScript', 'Web Audio API', 'Python'],
      color: 'from-green-500 to-teal-500',
      stats: '90%+ accuracy, 6 versions',
      features: [
        'Browser Tab Audio Capture - Record any audio in browser',
        'Live Transcription - Real-time speech-to-text using Whisper',
        'AI Summarization - Automatic summary generation',
        'Side Panel Interface - Modern UI for viewing transcripts',
        'Recording Management - Save, export, organize recordings',
        'Multiple Audio Formats - Support for various audio types',
        'Real-time Processing - Streaming transcription',
        'Export Options - Download as TXT, JSON, or audio files',
      ],
      metrics: [
        { value: '90%+', label: 'Accuracy' },
        { value: '< 2s', label: 'Latency' },
        { value: '6', label: 'Versions' },
        { value: '< 100MB', label: 'Memory' },
      ],
      technicalDetails: `Evolution Timeline:
Ver1: Basic audio recording
Ver2: Added transcription capability
Ver3: Live transcription + storage
Ver4: Improved live transcription
Ver5: Side panel interface added
Ver6: Summary generation + optimizations

Architecture:
Browser Tab → Audio Capture API → Web Audio
→ Whisper Server (Flask) → Transcription
→ Side Panel Display`,
      challenges: [
        {
          challenge: 'Real-time transcription latency',
          solution: 'Implemented streaming audio chunks to Whisper server with background processing to minimize perceived delay'
        },
        {
          challenge: 'Browser audio capture permissions',
          solution: 'Used Chrome Tab Capture API with proper manifest permissions and user consent flow'
        },
      ],
      screenshots: [
        'https://via.placeholder.com/800x450/43e97b/ffffff?text=Side+Panel+UI',
        'https://via.placeholder.com/800x450/38f9d7/ffffff?text=Live+Transcription',
      ],
    },
    {
      title: 'Ohio Auctions Bot',
      category: 'Desktop Automation',
      description: 'Multi-county property auction tracker with Excel export, change detection, and Google Maps integration. Standalone executable.',
      fullDescription: 'Desktop automation tool for monitoring Ohio county property auctions. Scrapes multiple county auction websites, tracks listings, detects changes, and exports to Excel with color-coded counties. Built as a standalone executable for easy distribution.',
      image: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
      tech: ['Python', 'Selenium', 'OpenPyXl', 'PyInstaller', 'Undetected ChromeDriver', 'JSON'],
      color: 'from-orange-500 to-yellow-500',
      stats: '900+ lines, Daily automation',
      features: [
        'Multi-County Support - Monitor multiple Ohio counties',
        'Auction Status Tracking - Closed, Running, Waiting auctions',
        'Change Detection - Automatic color coding for updates',
        'Excel Export - Organized spreadsheet with links',
        'Address Parsing - Extract and format property addresses',
        'Google Maps Integration - Direct search links',
        'County Auditor Links - Quick access to records',
        'Standalone Executable - No Python installation required',
      ],
      metrics: [
        { value: '900+', label: 'Lines of Code' },
        { value: 'Daily', label: 'Automation' },
        { value: '10+', label: 'Counties' },
        { value: '< 5min', label: 'Scan Time' },
      ],
      technicalDetails: `Data Extracted:
├── Auction date
├── County name
├── Property address
├── Auction website link
├── Google Maps search link
├── County auditor link
└── Auction status

Features:
- Deduplication system
- Color coding per county
- Date formatting (M-D)
- Automatic link generation
- Persistent color mapping`,
      challenges: [
        {
          challenge: 'Inconsistent county website structures',
          solution: 'Created flexible scraping logic with fallback selectors and error handling for each county'
        },
        {
          challenge: 'Maintaining color consistency across runs',
          solution: 'Implemented JSON-based color persistence to remember county-color mappings'
        },
      ],
      screenshots: [
        'https://via.placeholder.com/800x450/fa709a/ffffff?text=Excel+Output',
        'https://via.placeholder.com/800x450/fee140/ffffff?text=Console+View',
      ],
    },
    {
      title: 'TrafikBevakning Extension',
      category: 'Browser Automation',
      description: 'Automated driving test booking for Sweden (Trafikverket). Auto-books slots, manages cancellations, and sends notifications.',
      fullDescription: 'Chrome extension for automated driving test booking in Sweden. Monitors available test slots, automatically books based on preferences, manages cancellations, and sends notifications. Built through 7 versions with increasing sophistication.',
      image: 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)',
      tech: ['Chrome Extension', 'JWT', 'REST API', 'JavaScript', 'LocalStorage', 'Manifest V3'],
      color: 'from-blue-500 to-purple-500',
      stats: '7 iterations, JWT auth',
      features: [
        'Slot Monitoring - Continuous checking for available slots',
        'Auto-booking - Automatic reservation when criteria met',
        'Cancellation Management - Cancel existing bookings',
        'Memory System - Remember booked slots across sessions',
        'Date Preferences - 30-hour minimum, preferred dates',
        'Notification System - Browser alerts for bookings',
        'JWT Authentication - Secure API communication',
        'Most Recent Booking - Always book earliest available',
      ],
      metrics: [
        { value: '7', label: 'Iterations' },
        { value: 'JWT', label: 'Auth Type' },
        { value: '< 5s', label: 'Check Interval' },
        { value: '100%', label: 'Auto Success' },
      ],
      technicalDetails: `Version Evolution:
Ver1: Basic slot checking
Ver2: Auto-booking capability
Ver3: 30-hour booking window
Ver4: Date configuration
Ver5: Cancel + memory system
Ver6: Slot count tracking
Ver7: Most recent date tracking

API Integration:
Extension → JWT Token → REST API
→ Trafikverket System → Booking Confirmation`,
      challenges: [
        {
          challenge: 'Maintaining session across browser restarts',
          solution: 'Implemented LocalStorage-based memory system to persist booking state and JWT tokens'
        },
        {
          challenge: 'Race conditions with multiple users',
          solution: 'Added slot count tracking and immediate retry logic when booking fails'
        },
      ],
      screenshots: [
        'https://via.placeholder.com/800x450/30cfd0/ffffff?text=Extension+Popup',
        'https://via.placeholder.com/800x450/330867/ffffff?text=Booking+Success',
      ],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <section id="projects" className="section-padding bg-gradient-to-b from-dark-900 to-dark-800">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 font-display">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Explore our portfolio of successful projects across various industries
          </p>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              onClick={() => setSelectedProject(project)}
              className="glass-dark rounded-2xl overflow-hidden group cursor-pointer"
            >
              {/* Project Image/Gradient */}
              <div 
                className="h-48 relative overflow-hidden"
                style={{ background: project.image }}
              >
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  className="absolute inset-0 bg-dark-900/80 flex items-center justify-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    whileHover={{ scale: 1 }}
                    className="text-white text-lg font-semibold"
                  >
                    Click to view details →
                  </motion.div>
                </motion.div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <div className="text-sm text-primary-400 mb-2 font-semibold">
                  {project.category}
                </div>
                <h3 className="text-2xl font-bold mb-3 text-white">
                  {project.title}
                </h3>
                <p className="text-gray-400 mb-3 text-sm">
                  {project.description}
                </p>

                {/* Stats */}
                {project.stats && (
                  <div className="mb-4 text-xs text-primary-300 font-semibold">
                    📊 {project.stats}
                  </div>
                )}

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 text-xs bg-dark-700/50 text-gray-300 rounded-full border border-dark-600"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View More Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setSelectedProject(projects[0])}
            className="btn-secondary"
          >
            View Project Details
          </motion.button>
        </motion.div>
      </div>

      {/* Project Modal */}
      <ProjectModal
        project={selectedProject}
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};

export default Projects;
