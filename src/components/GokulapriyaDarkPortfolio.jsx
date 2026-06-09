import { useState, useEffect } from 'react';
import { motion, useScroll, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUp, Github, Linkedin, Mail, ExternalLink, Download, Phone } from 'lucide-react';

const GokulapriyaDarkPortfolio = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', latest => setScrollProgress(latest));
    return () => unsubscribe();
  }, [scrollYProgress]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navItems = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Projects', id: 'projects' },
    { name: 'Skills', id: 'skills' },
    { name: 'Experience', id: 'experience' },
    { name: 'Contact', id: 'contact' },
  ];

  const projects = [
    {
      id: 1,
      title: 'Tripath Logistics',
      subtitle: 'Export & Import Management',
      description: 'Comprehensive logistics platform for managing export and import operations with workflow automation.',
      tech: ['Flutter', '.NET', 'REST API', 'Esanchit'],
      badge: null,
    },
    {
      id: 2,
      title: 'Astro Tree',
      subtitle: 'Astrology Consultation',
      description: 'Real-time astrology consultation platform with live streaming and instant messaging via Agora SDK.',
      tech: ['Flutter', 'Agora SDK', 'Firebase', 'Real-time DB'],
      badge: 'LIVE',
    },
    {
      id: 3,
      title: 'Hotaya Users',
      subtitle: 'Hotel Booking Platform',
      description: 'Customer-facing hotel booking app with Stripe payments and Google Maps integration.',
      tech: ['Flutter', 'Stripe', 'Google Maps', 'Firebase'],
      badge: 'LIVE',
    },
    {
      id: 4,
      title: 'Metaconsult',
      subtitle: 'Online Medical Consultation',
      description: 'Cross-platform healthcare app with multi-role access (Patient, Doctor, Clinic, Admin) and Razorpay payments.',
      tech: ['Flutter', 'PHP', 'Razorpay', 'Firebase'],
      badge: null,
    },
    {
      id: 5,
      title: 'Astro Partner',
      subtitle: 'Astrologer Management Suite',
      description: 'Dedicated app for astrologers to manage sessions, earnings, availability, and client consultations.',
      tech: ['Flutter', 'Agora SDK', 'Firebase', 'Payment API'],
      badge: null,
    },
    {
      id: 6,
      title: 'Hotaya Partner',
      subtitle: 'Hotel Management Dashboard',
      description: 'Property management system for hotel owners to manage inventory, pricing, and reservations.',
      tech: ['Flutter', 'Google Maps', 'Firebase', 'Analytics'],
      badge: 'LIVE',
    },
    {
      id: 7,
      title: 'Attendance App',
      subtitle: 'Employee Attendance System',
      description: 'Internal attendance management with GPS geolocation verification and real-time reporting.',
      tech: ['Flutter', 'Firebase', 'Provider', 'Geolocation'],
      badge: null,
    },
    {
      id: 8,
      title: 'Partz Bazaar',
      subtitle: 'Vehicle Parts E-commerce',
      description: 'Full-featured e-commerce platform for vehicle parts with smart search, cart, and order management.',
      tech: ['Flutter', 'PHP', 'Payment Gateway', 'REST API'],
      badge: null,
    },
    {
      id: 9,
      title: 'Billing App',
      subtitle: 'Invoice Generation System',
      description: 'Internal billing system with automatic invoice generation, PDF export via Syncfusion.',
      tech: ['Flutter', 'Firebase', 'Syncfusion PDF'],
      badge: null,
    },
    {
      id: 10,
      title: 'Domain Reminder',
      subtitle: 'Domain & SSL Monitoring',
      description: 'Flutter Web app for tracking domain and SSL certificate expiry with automated alerts.',
      tech: ['Flutter Web', 'Firebase', 'Notifications'],
      badge: null,
    },
  ];

  const skills = {
    'Mobile Development': ['Flutter', 'Dart', 'Android', 'iOS', 'Provider', 'GetX'],
    'Backend & APIs': ['REST API', '.NET CQRS', 'PHP', 'Python Scripts'],
    'Databases & Services': ['Firebase', 'MySQL', 'Real-time DB', 'Cloud Storage'],
    'SDK Integrations': ['Agora SDK', 'Stripe', 'Razorpay', 'Google Maps', 'FCM'],
    'Dev Tools': ['Android Studio', 'VS Code', 'GitHub', 'FVM', 'Postman'],
  };

  const experience = [
    {
      year: 'Dec 2024 – Present',
      title: 'Flutter Developer',
      company: 'Yeejai Technologies Pvt Ltd',
      location: 'Aruppukottai',
      desc: 'Leading mobile development initiatives, managing deployments, coordinating teams, and developing backend API integrations.',
    },
    {
      year: 'Jan 2022 – Apr 2023',
      title: 'Junior Flutter Developer',
      company: 'Digital Orbis Creators LLP',
      location: 'Coimbatore',
      desc: 'Designed and developed mobile applications, performed testing and debugging, managed deployment and maintenance of live projects.',
    },
    {
      year: 'Aug 2021 – Nov 2021',
      title: 'Flutter Intern',
      company: 'Mr Intelligence Inc',
      location: 'Coimbatore',
      desc: 'Learned Dart and Flutter fundamentals, contributed to internal projects, and mastered mobile development best practices.',
    },
  ];

  const education = [
    {
      year: '2017 – 2021',
      title: 'B.Tech – Information Technology',
      school: 'Info Institute of Engineering',
      location: 'Coimbatore',
      details: 'CGPA: 8.04',
    },
    {
      year: '2016 – 2017',
      title: 'Higher Secondary Certificate (HSC)',
      school: 'RC Govt Girls Hr Sec School',
      location: 'Coimbatore',
      details: 'Percentage: 92.6%',
    },
  ];

  const certifications = [
    'Web Development – Appin Technology (Jun 2019)',
    'Digital Marketing – HD Marketing Company (May 2021)',
    'Flutter Internship – Mr Intelligence Inc (Aug 2021)',
    'Complete Flutter Guide – Udemy (Building iOS & Android apps)',
  ];

  // ── Hero ──────────────────────────────────────────────────────────────────
  const HeroSection = () => (
    <section id="home" className="min-h-screen relative overflow-hidden flex items-center justify-center bg-black">
      {/* Floating particles */}
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-cyan-400 rounded-full opacity-40"
          animate={{
            x: [Math.random() * 400 - 200, Math.random() * 400 - 200],
            y: [Math.random() * 400 - 200, Math.random() * 400 - 200],
          }}
          transition={{ duration: Math.random() * 10 + 20, repeat: Infinity, repeatType: 'mirror' }}
          style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%` }}
        />
      ))}

      {/* Glow blobs */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full filter blur-3xl opacity-10"
        style={{ background: '#00d9ff' }}
        animate={{ x: [0, 50, 0], y: [0, 30, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full filter blur-3xl opacity-10"
        style={{ background: '#0066ff' }}
        animate={{ x: [0, -50, 0], y: [0, -30, 0] }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      <div className="relative z-10 text-center px-4">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-8xl font-bold mb-4 text-white"
          style={{ textShadow: '0 0 30px rgba(0,217,255,0.3)' }}
        >
          Gokulapriya R.
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <p className="text-2xl md:text-4xl text-cyan-400 mb-2 font-semibold" style={{ textShadow: '0 0 20px rgba(0,217,255,0.4)' }}>
            Full Stack Developer
          </p>
          <p className="text-lg text-blue-300 mb-6">Flutter · .NET · REST APIs · Firebase</p>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-10"
        >
          Crafting beautiful, scalable mobile applications with 3+ years of experience. Specialized in Flutter development, backend integration, and real-time communication.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-wrap gap-4 justify-center"
        >
          <a
            href="#projects"
            className="px-8 py-3 bg-cyan-500 hover:bg-cyan-400 text-black rounded-lg font-semibold transition transform hover:scale-105 shadow-lg shadow-cyan-500/50"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="px-8 py-3 border-2 border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black rounded-lg font-semibold transition transform hover:scale-105"
          >
            Contact Me
          </a>
          <a
            href="/Gokulapriya_R_Resume.pdf"
            download
            className="px-8 py-3 border-2 border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-black rounded-lg font-semibold transition transform hover:scale-105 flex items-center gap-2"
          >
            <Download size={18} /> Resume
          </a>
        </motion.div>

        <motion.div
          className="mt-20"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <p className="text-gray-500 text-sm">↓ Scroll to explore</p>
        </motion.div>
      </div>
    </section>
  );

  // ── About ─────────────────────────────────────────────────────────────────
  const AboutSection = () => (
    <section id="about" className="min-h-screen py-24 px-4 bg-black">
      <div className="max-w-6xl mx-auto">
        <SectionHeading>About Me</SectionHeading>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center gap-6"
          >
            <div className="w-40 h-40 rounded-full bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border-2 border-cyan-400/40 flex items-center justify-center text-7xl shadow-lg shadow-cyan-500/20">
              👩‍💻
            </div>
            <div className="text-center">
              <p className="text-cyan-400 font-semibold">Based in</p>
              <p className="text-gray-300">Aruppukottai, Tamil Nadu</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-4"
          >
            <p className="text-gray-300 text-lg leading-relaxed">
              I'm a passionate Full Stack Developer with <span className="text-cyan-400 font-semibold">3+ years of experience</span> building modern mobile and web applications. Specialized in Flutter with expertise in backend integration, payment systems, and real-time communication.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              I've successfully delivered <span className="text-cyan-400 font-semibold">10+ production applications</span> — from e-commerce platforms to live consultation apps. I'm committed to clean, scalable code and staying updated with industry trends.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              <span className="text-cyan-400 font-semibold">Currently</span> working at Yeejai Technologies Pvt Ltd, leading mobile development and backend API integrations.
            </p>
          </motion.div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { label: 'Projects Completed', value: '10+' },
            { label: 'Years Experience', value: '3+' },
            { label: 'Technologies', value: '20+' },
            { label: 'Live Apps', value: '4' },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="bg-zinc-900/80 border border-cyan-400/30 rounded-2xl p-6 text-center hover:border-cyan-400/60 hover:shadow-lg hover:shadow-cyan-400/20 transition"
            >
              <div className="text-3xl font-bold text-cyan-400 mb-2" style={{ textShadow: '0 0 10px rgba(0,217,255,0.5)' }}>{stat.value}</div>
              <p className="text-gray-400 text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );

  // ── Projects ──────────────────────────────────────────────────────────────
  const ProjectsSection = () => (
    <section id="projects" className="py-24 px-4 bg-black">
      <div className="max-w-6xl mx-auto">
        <SectionHeading>Featured Projects</SectionHeading>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: (i % 4) * 0.1 }}
              whileHover={{ y: -6 }}
              className="bg-zinc-900/80 border border-cyan-400/20 rounded-2xl overflow-hidden hover:border-cyan-400/60 hover:shadow-lg hover:shadow-cyan-400/20 transition group"
            >
              {/* Card header */}
              <div className="bg-gradient-to-br from-cyan-500/10 to-blue-500/10 h-36 flex items-center justify-center border-b border-cyan-400/20 relative">
                <span className="text-5xl font-bold text-cyan-400/20 select-none">{String(project.id).padStart(2, '0')}</span>
                {project.badge && (
                  <span className="absolute top-4 right-4 px-3 py-1 bg-green-500/20 text-green-300 text-xs font-bold rounded-full border border-green-500/30 tracking-wider">
                    {project.badge}
                  </span>
                )}
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-1">{project.title}</h3>
                <p className="text-cyan-400 text-sm font-semibold mb-3">{project.subtitle}</p>
                <p className="text-gray-400 text-sm mb-4 leading-relaxed">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((t, j) => (
                    <span key={j} className="px-2 py-1 text-xs bg-cyan-500/10 text-cyan-300 rounded-full border border-cyan-400/30">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );

  // ── Skills ────────────────────────────────────────────────────────────────
  const SkillsSection = () => (
    <section id="skills" className="py-24 px-4 bg-black">
      <div className="max-w-6xl mx-auto">
        <SectionHeading>Skills & Expertise</SectionHeading>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Object.entries(skills).map(([category, items], i) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="bg-zinc-900/80 border border-cyan-400/20 rounded-2xl p-6 hover:border-cyan-400/60 hover:shadow-lg hover:shadow-cyan-400/20 transition"
            >
              <h3 className="text-lg font-semibold text-white mb-4 pb-3 border-b border-zinc-700">{category}</h3>
              <div className="flex flex-wrap gap-2">
                {items.map((skill, j) => (
                  <motion.span
                    key={j}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: j * 0.05 }}
                    className="px-3 py-1.5 text-sm bg-cyan-500/10 text-cyan-300 rounded-full border border-cyan-400/30 hover:bg-cyan-500/20 transition cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}

          {/* Certifications card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="bg-zinc-900/80 border border-blue-400/20 rounded-2xl p-6 hover:border-blue-400/60 hover:shadow-lg hover:shadow-blue-400/20 transition md:col-span-2 lg:col-span-1"
          >
            <h3 className="text-lg font-semibold text-white mb-4 pb-3 border-b border-zinc-700">Certifications</h3>
            <ul className="space-y-3">
              {certifications.map((cert, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                  <span className="text-blue-400 mt-0.5">✦</span>
                  {cert}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );

  // ── Experience ────────────────────────────────────────────────────────────
  const ExperienceSection = () => (
    <section id="experience" className="py-24 px-4 bg-black">
      <div className="max-w-4xl mx-auto">
        <SectionHeading>Experience & Education</SectionHeading>

        <div className="mb-16">
          <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
            <span className="w-8 h-0.5 bg-cyan-400 inline-block" />
            Professional Experience
          </h3>
          <div className="space-y-6">
            {experience.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="bg-zinc-900/80 border border-cyan-400/20 rounded-2xl p-7 hover:border-cyan-400/60 hover:shadow-lg hover:shadow-cyan-400/20 transition"
              >
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3 mb-3">
                  <div>
                    <h4 className="text-xl font-bold text-white">{item.title}</h4>
                    <p className="text-cyan-400 font-semibold">{item.company}</p>
                    <p className="text-gray-500 text-sm">{item.location}</p>
                  </div>
                  <span className="self-start px-4 py-2 bg-cyan-500/10 text-cyan-300 rounded-lg text-sm font-semibold border border-cyan-400/30 whitespace-nowrap">
                    {item.year}
                  </span>
                </div>
                <p className="text-gray-300 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
            <span className="w-8 h-0.5 bg-blue-400 inline-block" />
            Education
          </h3>
          <div className="space-y-6">
            {education.map((edu, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="bg-zinc-900/80 border border-blue-400/20 rounded-2xl p-7 hover:border-blue-400/60 hover:shadow-lg hover:shadow-blue-400/20 transition"
              >
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3 mb-3">
                  <div>
                    <h4 className="text-xl font-bold text-white">{edu.title}</h4>
                    <p className="text-blue-400 font-semibold">{edu.school}</p>
                    <p className="text-gray-500 text-sm">{edu.location}</p>
                  </div>
                  <span className="self-start px-4 py-2 bg-blue-500/10 text-blue-300 rounded-lg text-sm font-semibold border border-blue-400/30 whitespace-nowrap">
                    {edu.year}
                  </span>
                </div>
                <p className="text-gray-300 font-semibold">{edu.details}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );

  // ── Contact ───────────────────────────────────────────────────────────────
  const ContactSection = () => (
    <section id="contact" className="py-24 px-4 bg-black">
      <div className="max-w-4xl mx-auto">
        <SectionHeading>Get In Touch</SectionHeading>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Form */}
          <motion.form
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-5"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="text"
              placeholder="Your Name"
              className="w-full bg-zinc-900/80 border border-cyan-400/30 rounded-lg px-5 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 transition"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full bg-zinc-900/80 border border-cyan-400/30 rounded-lg px-5 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 transition"
            />
            <textarea
              placeholder="Your Message"
              rows={5}
              className="w-full bg-zinc-900/80 border border-cyan-400/30 rounded-lg px-5 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 transition resize-none"
            />
            <button
              type="submit"
              className="w-full px-8 py-3 bg-cyan-500 hover:bg-cyan-400 text-black rounded-lg font-semibold transition transform hover:scale-105 shadow-lg shadow-cyan-500/40"
            >
              Send Message
            </button>
          </motion.form>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-5"
          >
            <ContactCard icon={<Mail className="text-cyan-400" size={24} />} label="Email">
              <a href="mailto:priyaravi24022023@gmail.com" className="text-white hover:text-cyan-400 transition text-sm">
                priyaravi24022023@gmail.com
              </a>
            </ContactCard>

            <ContactCard icon={<Phone className="text-cyan-400" size={24} />} label="Phone">
              <a href="tel:+917397674462" className="text-white hover:text-cyan-400 transition text-sm">
                +91 73976 74462
              </a>
            </ContactCard>

            <ContactCard icon={<span className="text-cyan-400 text-lg">📍</span>} label="Location">
              <p className="text-white text-sm leading-relaxed">
                115, MDR Nagar East, 7th Street<br />
                Chokkalingapuram, Aruppukottai – 626101<br />
                Tamil Nadu, India
              </p>
            </ContactCard>

            {/* Social links */}
            <div className="flex gap-4 pt-2">
              {[
                { icon: <Github size={22} />, label: 'GitHub', href: '#' },
                { icon: <Linkedin size={22} />, label: 'LinkedIn', href: '#' },
                { icon: <Mail size={22} />, label: 'Email', href: 'mailto:priyaravi24022023@gmail.com' },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  title={s.label}
                  className="flex-1 bg-zinc-900/80 border border-cyan-400/20 rounded-lg p-4 flex items-center justify-center text-cyan-400 hover:border-cyan-400/60 hover:shadow-lg hover:shadow-cyan-400/20 transition"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );

  // ── Shared sub-components ─────────────────────────────────────────────────
  const SectionHeading = ({ children }) => (
    <motion.h2
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      className="text-4xl md:text-5xl font-bold text-white mb-14 text-center"
      style={{ textShadow: '0 0 20px rgba(0,217,255,0.2)' }}
    >
      {children}
    </motion.h2>
  );

  const ContactCard = ({ icon, label, children }) => (
    <div className="bg-zinc-900/80 border border-cyan-400/20 rounded-2xl p-5 hover:border-cyan-400/60 hover:shadow-lg hover:shadow-cyan-400/20 transition">
      <div className="flex items-start gap-4">
        <div className="mt-0.5">{icon}</div>
        <div>
          <p className="text-gray-500 text-xs font-semibold uppercase tracking-wider mb-1">{label}</p>
          {children}
        </div>
      </div>
    </div>
  );

  // ── Root render ───────────────────────────────────────────────────────────
  return (
    <div className="bg-black text-white overflow-x-hidden">
      {/* Scroll progress bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-400 origin-left z-50"
        style={{ scaleX: scrollProgress }}
      />

      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-black/90 backdrop-blur-md border-b border-cyan-400/20">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <a href="#home" className="text-2xl font-bold text-cyan-400" style={{ textShadow: '0 0 10px rgba(0,217,255,0.5)' }}>
            GR.
          </a>

          <div className="hidden md:flex gap-8">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-gray-400 hover:text-cyan-400 transition relative group text-sm font-medium"
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-cyan-400 group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </div>

          <button
            className="md:hidden text-gray-400 hover:text-cyan-400 transition"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-black/95 border-t border-cyan-400/20"
            >
              <div className="flex flex-col gap-1 p-4">
                {navItems.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className="text-gray-400 hover:text-cyan-400 transition py-2 px-3 rounded-lg hover:bg-zinc-900"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.name}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Sections */}
      <main className="pt-16">
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <SkillsSection />
        <ExperienceSection />
        <ContactSection />
      </main>

      {/* Footer */}
      <footer className="border-t border-cyan-400/20 py-8 px-4 bg-black">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-center md:text-left">
            <p className="text-gray-400 text-sm">© 2025 Gokulapriya R. All rights reserved.</p>
            <p className="text-gray-600 text-xs mt-1">Flutter Developer · Full Stack · Aruppukottai, Tamil Nadu</p>
          </div>
          <motion.button
            whileHover={{ scale: 1.1 }}
            onClick={scrollToTop}
            className="p-3 bg-zinc-900 hover:bg-zinc-800 border border-cyan-400/30 hover:border-cyan-400 rounded-full transition shadow-lg shadow-cyan-400/10"
            aria-label="Scroll to top"
          >
            <ArrowUp size={18} className="text-cyan-400" />
          </motion.button>
        </div>
      </footer>
    </div>
  );
};

export default GokulapriyaDarkPortfolio;
