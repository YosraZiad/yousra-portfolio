import { motion } from 'framer-motion'
import './Projects.css'

const projects = [
  {
    title: 'AI-Powered E-Commerce Platform',
    description: 'منصة تجارة إلكترونية متقدمة مدعومة بالذكاء الاصطناعي مع دعم Multi-Tenancy. تتضمن توصيات منتجات ذكية، chatbot للمساعدة في التسوق، وتحليل سلوك المستخدم. نظام Full-Stack مع React Frontend و Laravel Backend، مع عزل كامل للبيانات لكل tenant. يدعم آلاف المتاجر من نفس البنية التحتية.',
    tech: ['React', 'Laravel', 'Multi-Tenancy', 'OpenAI API', 'Redis', 'Stripe', 'TypeScript'],
    image: '🛒',
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    features: ['Multi-Tenant Architecture', 'AI Product Recommendations', 'Smart Chatbot', 'Real-time Analytics', 'Payment Integration'],
    github: '#',
    demo: '#',
    category: 'SaaS / Full-Stack',
    highlight: true,
    complexity: 'advanced',
    isMultiTenant: true
  },
  {
    title: 'Real-Time Collaboration Platform',
    description: 'منصة تعاون في الوقت الفعلي Multi-Tenant تشبه Notion/Slack. تتيح تحرير المستندات بشكل متزامن، مكالمات فيديو/صوت مدمجة، و AI Assistant للمساعدة في الكتابة. كل شركة (tenant) لها مساحة عمل منفصلة مع عزل كامل للبيانات. مبني باستخدام React و Node.js مع Socket.io للـ Real-Time Communication و WebRTC للمكالمات.',
    tech: ['React', 'Node.js', 'Multi-Tenancy', 'Socket.io', 'WebRTC', 'MongoDB', 'Express'],
    image: '🤝',
    gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    features: ['Multi-Tenant Architecture', 'Real-time Editing', 'Video/Audio Calls', 'AI Writing Assistant', 'Team Management'],
    github: '#',
    demo: '#',
    category: 'SaaS / Real-Time',
    highlight: true,
    complexity: 'advanced',
    isMultiTenant: true
  },
  {
    title: 'Modern Dashboard UI Library',
    description: 'مكتبة مكونات UI عصرية وحديثة مبنية بـ React و TypeScript. تتضمن أكثر من 50 مكون قابل لإعادة الاستخدام مثل Tables، Charts، Forms، و Navigation Components. تصميم متجاوب بالكامل مع دعم Dark Mode و Customization كامل. مناسبة لبناء لوحات تحكم احترافية بسرعة.',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Storybook', 'Framer Motion'],
    image: '🎨',
    gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
    features: ['50+ Reusable Components', 'Dark Mode Support', 'Fully Responsive', 'TypeScript', 'Storybook Documentation'],
    github: '#',
    demo: '#',
    category: 'Frontend / UI Library',
    highlight: false,
    complexity: 'intermediate',
    isMultiTenant: false
  },
  {
    title: 'Weather App with 3D Visualizations',
    description: 'تطبيق طقس تفاعلي مع تصورات ثلاثية الأبعاد للطقس. يعرض الطقس الحالي والمتوقع مع رسوم بيانية تفاعلية وخرائط حرارية. يستخدم Three.js لعرض تأثيرات الطقس ثلاثية الأبعاد مثل المطر والثلج. تصميم حديث وسلس مع Animations متقدمة.',
    tech: ['React', 'Three.js', 'Weather API', 'Chart.js', 'Framer Motion'],
    image: '🌤️',
    gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    features: ['3D Weather Visualizations', 'Interactive Charts', 'Real-time Updates', 'Location-based', 'Beautiful UI'],
    github: '#',
    demo: '#',
    category: 'Frontend / 3D',
    highlight: false,
    complexity: 'intermediate',
    isMultiTenant: false
  },
  {
    title: 'Task Tracker with Drag & Drop',
    description: 'تطبيق إدارة مهام بسيط وفعال مع واجهة سحب وإفلات. يتيح إنشاء وإدارة المهام مع Kanban Board تفاعلي. ميزات مثل Filters، Search، و Categories. تصميم نظيف وحديث مع Animations سلسة. مثال ممتاز على تطبيق Frontend كامل مع State Management.',
    tech: ['React', 'TypeScript', 'React DnD', 'LocalStorage', 'Framer Motion'],
    image: '✅',
    gradient: 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)',
    features: ['Drag & Drop', 'Kanban Board', 'Filters & Search', 'Local Storage', 'Clean UI'],
    github: '#',
    demo: '#',
    category: 'Frontend / Productivity',
    highlight: false,
    complexity: 'beginner',
    isMultiTenant: false
  },
  {
    title: 'Healthcare Analytics Dashboard',
    description: 'لوحة تحكم متقدمة Multi-Tenant لتحليل البيانات الطبية. كل مستشفى أو عيادة (tenant) لها بياناتها المعزولة بالكامل مع امتثال HIPAA. تتضمن رسوم بيانية تفاعلية معقدة باستخدام D3.js، تنبؤات باستخدام Machine Learning، وتحديثات فورية للبيانات. يظهر قدرة على التعامل مع بيانات حساسة ومعقدة مع ضمان الأمان الكامل.',
    tech: ['React', 'Node.js', 'Multi-Tenancy', 'D3.js', 'Chart.js', 'WebSocket', 'Python ML'],
    image: '🏥',
    gradient: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
    features: ['Multi-Tenant Architecture', 'Advanced Data Visualization', 'ML Predictions', 'Real-time Updates', 'HIPAA Compliant'],
    github: '#',
    demo: '#',
    category: 'Enterprise / Healthcare',
    highlight: false,
    complexity: 'advanced',
    isMultiTenant: true
  }
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut"
    }
  }
}

const Projects = () => {
  return (
    <section id="projects" className="projects">
      <motion.div
        className="projects-container"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
      >
        <motion.h2 
          className="section-title"
          variants={itemVariants}
        >
          المشاريع
        </motion.h2>
        
        <motion.p 
          className="section-subtitle"
          variants={itemVariants}
        >
          مجموعة متنوعة من المشاريع تعرض مهاراتي في تطوير تطبيقات Frontend و Full-Stack، من المشاريع البسيطة إلى المعقدة، مع التركيز على الجودة والتصميم الحديث
        </motion.p>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              className="project-card"
              variants={itemVariants}
              whileHover={{ y: -10 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div 
                className="project-image"
                style={{ background: project.gradient }}
              >
                <span className="project-emoji">{project.image}</span>
              </div>
              
              <div className="project-content">
                {project.highlight && (
                  <div className="project-badge-featured">
                    <span>⭐ Featured</span>
                  </div>
                )}
                {project.isMultiTenant && (
                  <div className="project-badge-multitenant">
                    <span>Multi-Tenant SaaS</span>
                  </div>
                )}
                {project.complexity === 'beginner' && (
                  <div className="project-badge-complexity beginner">
                    <span>Beginner</span>
                  </div>
                )}
                {project.complexity === 'intermediate' && (
                  <div className="project-badge-complexity intermediate">
                    <span>Intermediate</span>
                  </div>
                )}
                {project.complexity === 'advanced' && (
                  <div className="project-badge-complexity advanced">
                    <span>Advanced</span>
                  </div>
                )}
                <div className="project-category">{project.category}</div>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                
                <div className="project-features">
                  {project.features && project.features.slice(0, 3).map((feature, idx) => (
                    <span key={idx} className="feature-item">
                      <span className="feature-icon">✓</span>
                      {feature}
                    </span>
                  ))}
                </div>
                
                <div className="project-tech">
                  {project.tech.map((tech) => (
                    <span key={tech} className="tech-tag">{tech}</span>
                  ))}
                </div>
                
                <div className="project-actions">
                  <motion.a
                    href={project.demo}
                    className="project-button project-button-primary"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    عرض المشروع
                  </motion.a>
                  <motion.a
                    href={project.github}
                    className="project-button project-button-secondary"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

export default Projects

