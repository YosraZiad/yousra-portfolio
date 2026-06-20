import { motion } from 'framer-motion'
import './Skills.css'

const skills = [
  { name: 'React.js', level: 95, icon: '⚛️' },
  { name: 'JavaScript', level: 90, icon: '🟨' },
  { name: 'TypeScript', level: 85, icon: '🔷' },
  { name: 'Three.js', level: 80, icon: '🎨' },
  { name: 'Framer Motion', level: 90, icon: '✨' },
  { name: 'CSS/SCSS', level: 95, icon: '🎨' },
  { name: 'Next.js', level: 85, icon: '▲' },
  { name: 'WebGL', level: 75, icon: '🌐' },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut"
    }
  }
}

const Skills = () => {
  return (
    <section id="skills" className="skills">
      <motion.div
        className="skills-container"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
      >
        <motion.h2 
          className="section-title"
          variants={itemVariants}
        >
          المهارات
        </motion.h2>
        
        <motion.p 
          className="section-subtitle"
          variants={itemVariants}
        >
          التقنيات والأدوات التي أستخدمها في تطوير الواجهات الأمامية
        </motion.p>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              className="skill-card"
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="skill-icon">{skill.icon}</div>
              <h3 className="skill-name">{skill.name}</h3>
              <div className="skill-bar-container">
                <motion.div
                  className="skill-bar"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: index * 0.1 }}
                />
              </div>
              <span className="skill-level">{skill.level}%</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

export default Skills

