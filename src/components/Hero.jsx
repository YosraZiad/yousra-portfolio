import { motion } from 'framer-motion'
import './Hero.css'

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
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

  return (
    <section id="home" className="hero">
      <div className="hero-background">
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
        <div className="gradient-orb orb-3"></div>
      </div>
      
      <motion.div 
        className="hero-content"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div 
          className="hero-badge"
          variants={itemVariants}
        >
          <span>Frontend Developer</span>
        </motion.div>

        <motion.h1 
          className="hero-name"
          variants={itemVariants}
        >
          يسرا زياد
        </motion.h1>

        <motion.p 
          className="hero-title"
          variants={itemVariants}
        >
          Frontend Developer
        </motion.p>

        <motion.p 
          className="hero-description"
          variants={itemVariants}
        >
          متخصصة في تطوير واجهات المستخدم باستخدام React.js، 
          مع خبرة في تطبيقات الويب ثلاثية الأبعاد والواجهات المدعومة بالذكاء الاصطناعي.
          <br />
          أهتم ببناء تجارب مستخدم سلسة وعالية الأداء.
        </motion.p>

        <motion.div 
          className="hero-buttons"
          variants={itemVariants}
        >
          <motion.a 
            href="#projects"
            className="btn btn-primary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            عرض المشاريع
          </motion.a>
          <motion.a 
            href="#contact"
            className="btn btn-secondary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            تواصل معي
          </motion.a>
        </motion.div>

        <motion.div 
          className="scroll-indicator"
          variants={itemVariants}
          animate={{
            y: [0, 10, 0]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <div className="mouse">
            <div className="wheel"></div>
          </div>
          <span>انتقل للأسفل</span>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero

