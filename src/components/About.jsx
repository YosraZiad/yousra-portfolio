import { motion } from 'framer-motion'
import './About.css'

const stats = [
  { number: '50+', label: 'مشروع مكتمل' },
  { number: '3+', label: 'سنوات خبرة' },
  { number: '30+', label: 'عميل سعيد' },
  { number: '100%', label: 'رضا العملاء' }
]

const features = [
  {
    icon: '⚡',
    title: 'أداء عالي',
    description: 'تحسين الكود لضمان سرعة تحميل فائقة وتجربة مستخدم سلسة'
  },
  {
    icon: '🎨',
    title: 'تصميم حديث',
    description: 'واجهات مستخدم عصرية وجذابة مع التركيز على تجربة المستخدم'
  },
  {
    icon: '📱',
    title: 'متجاوب بالكامل',
    description: 'تصميم يعمل بسلاسة على جميع الأجهزة من الهواتف إلى الشاشات الكبيرة'
  },
  {
    icon: '🚀',
    title: 'تقنيات حديثة',
    description: 'استخدام أحدث التقنيات والأدوات في تطوير الواجهات الأمامية'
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
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut"
    }
  }
}

const About = () => {
  return (
    <section id="about" className="about">
      <motion.div
        className="about-container"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
      >
        <motion.div className="about-content" variants={itemVariants}>
          <motion.div 
            className="about-badge"
            variants={itemVariants}
          >
            <span>من أنا</span>
          </motion.div>

          <motion.h2 
            className="about-title"
            variants={itemVariants}
          >
            Frontend Developer متخصصة في بناء تجارب رقمية استثنائية
          </motion.h2>

          <motion.p 
            className="about-description"
            variants={itemVariants}
          >
            أنا يسرا زياد، مطورة واجهات أمامية شغوفة بتحويل الأفكار الإبداعية إلى واقع رقمي. 
            أتخصص في بناء تطبيقات ويب عالية الأداء باستخدام React.js، مع خبرة واسعة في تطوير 
            واجهات ثلاثية الأبعاد تفاعلية وتطبيقات مدعومة بالذكاء الاصطناعي.
          </motion.p>

          <motion.p 
            className="about-description"
            variants={itemVariants}
          >
            أؤمن بأن التصميم الجيد والكود النظيف هما أساس أي مشروع ناجح. لذلك، أركز دائماً على 
            كتابة كود قابل للصيانة، وتحسين الأداء، وضمان تجربة مستخدم استثنائية في كل مشروع أعمل عليه.
          </motion.p>

          <motion.div 
            className="about-stats"
            variants={itemVariants}
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                className="stat-card"
                whileHover={{ scale: 1.05, y: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div 
          className="about-features"
          variants={itemVariants}
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              className="feature-card"
              variants={itemVariants}
              whileHover={{ scale: 1.03, y: -5 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="feature-icon">{feature.icon}</div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}

export default About

