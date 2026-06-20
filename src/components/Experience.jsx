import { motion } from 'framer-motion'
import './Experience.css'

const experiences = [
  {
    year: '2023 - الحاضر',
    title: 'Senior Frontend Developer',
    company: 'شركة تقنية رائدة',
    description: 'قيادة فريق تطوير الواجهات الأمامية وتطوير واجهات مستخدم متقدمة باستخدام React.js و Next.js. العمل على مشاريع ثلاثية الأبعاد وتطبيقات مدعومة بالذكاء الاصطناعي. تحسين الأداء وتطبيق أفضل الممارسات في التطوير.',
    skills: ['React', 'Next.js', 'Three.js', 'TypeScript', 'Team Leadership'],
    icon: '💼'
  },
  {
    year: '2022 - 2023',
    title: 'Frontend Developer',
    company: 'استوديو تطوير رقمي',
    description: 'بناء واجهات مستخدم تفاعلية وتطبيقات ويب متجاوبة عالية الأداء. التعاون مع فريق التصميم لتحويل التصاميم إلى كود عالي الجودة. تطوير مكتبات مكونات قابلة لإعادة الاستخدام.',
    skills: ['React', 'JavaScript', 'CSS', 'Framer Motion', 'Component Libraries'],
    icon: '🚀'
  },
  {
    year: '2021 - 2022',
    title: 'Junior Frontend Developer',
    company: 'شركة ناشئة تقنية',
    description: 'تعلم أساسيات تطوير الواجهات الأمامية والعمل على مشاريع صغيرة ومتوسطة. تطوير مهارات في React و JavaScript و CSS. المشاركة في بناء تطبيقات ويب حديثة.',
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Git'],
    icon: '📚'
  }
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
}

const itemVariants = {
  hidden: { opacity: 0, x: -50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut"
    }
  }
}

const Experience = () => {
  return (
    <section id="experience" className="experience">
      <motion.div
        className="experience-container"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
      >
        <motion.h2 
          className="section-title"
          variants={itemVariants}
        >
          الخبرات المهنية
        </motion.h2>
        
        <motion.p 
          className="section-subtitle"
          variants={itemVariants}
        >
          رحلة تطوري في عالم تطوير الواجهات الأمامية
        </motion.p>

        <div className="experience-timeline">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              className="experience-item"
              variants={itemVariants}
              whileHover={{ scale: 1.02, x: 10 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="experience-icon">{exp.icon}</div>
              <div className="experience-content">
                <div className="experience-year">{exp.year}</div>
                <h3 className="experience-title">{exp.title}</h3>
                <div className="experience-company">{exp.company}</div>
                <p className="experience-description">{exp.description}</p>
                <div className="experience-skills">
                  {exp.skills.map((skill, skillIndex) => (
                    <span key={skillIndex} className="skill-badge">{skill}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

export default Experience

