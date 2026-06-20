import { useState } from 'react'
import { motion } from 'framer-motion'
import './Contact.css'

const socialLinks = [
  {
    name: 'LinkedIn',
    icon: '💼',
    url: '#',
    color: '#0077b5'
  },
  {
    name: 'GitHub',
    icon: '💻',
    url: '#',
    color: '#333'
  },
  {
    name: 'Email',
    icon: '📧',
    url: 'mailto:yousra@example.com',
    color: '#ea4335'
  },
  {
    name: 'Twitter',
    icon: '🐦',
    url: '#',
    color: '#1da1f2'
  }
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
      duration: 0.6,
      ease: "easeOut"
    }
  }
}

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    setTimeout(() => {
      alert('شكراً لك! سيتم التواصل معك قريباً.')
      setFormData({ name: '', email: '', message: '' })
      setIsSubmitting(false)
    }, 1000)
  }

  return (
    <section id="contact" className="contact">
      <motion.div
        className="contact-container"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
      >
        <motion.h2 
          className="section-title"
          variants={itemVariants}
        >
          تواصل معي
        </motion.h2>
        
        <motion.p 
          className="section-subtitle"
          variants={itemVariants}
        >
          لدي مشروع في ذهنك؟ دعنا نتحدث عنه
        </motion.p>

        <div className="contact-content">
          <motion.div 
            className="contact-info"
            variants={itemVariants}
          >
            <div className="contact-info-card">
              <h3>دعنا نبدأ مشروعك</h3>
              <p>
                أنا دائماً متحمسة للعمل على مشاريع جديدة ومبتكرة. 
                سواء كان لديك فكرة لمشروع أو تحتاجين إلى مساعدة في تطوير واجهة مستخدم، 
                أنا هنا لمساعدتك.
              </p>
              
              <div className="contact-details">
                <div className="contact-detail-item">
                  <span className="detail-icon">📧</span>
                  <div>
                    <div className="detail-label">البريد الإلكتروني</div>
                    <div className="detail-value">yousra@example.com</div>
                  </div>
                </div>
                
                <div className="contact-detail-item">
                  <span className="detail-icon">📱</span>
                  <div>
                    <div className="detail-label">الهاتف</div>
                    <div className="detail-value">+966 50 123 4567</div>
                  </div>
                </div>
              </div>

              <div className="social-links">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.name}
                    href={social.url}
                    className="social-link"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -5 }}
                    whileTap={{ scale: 0.9 }}
                    style={{ '--social-color': social.color }}
                  >
                    <span className="social-icon">{social.icon}</span>
                    <span className="social-name">{social.name}</span>
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.form 
            className="contact-form"
            onSubmit={handleSubmit}
            variants={itemVariants}
          >
            <div className="form-group">
              <label htmlFor="name">الاسم</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="اسمك الكامل"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">البريد الإلكتروني</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="your.email@example.com"
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">الرسالة</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="6"
                placeholder="أخبرني عن مشروعك..."
              ></textarea>
            </div>

            <motion.button
              type="submit"
              className="submit-button"
              disabled={isSubmitting}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {isSubmitting ? 'جاري الإرسال...' : 'إرسال الرسالة'}
            </motion.button>
          </motion.form>
        </div>
      </motion.div>

      <motion.div 
        className="contact-footer"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p>© 2024 يسرا زياد. جميع الحقوق محفوظة.</p>
        <p className="footer-made-with">
          صُنع بـ <span className="heart">❤️</span> باستخدام React.js & Three.js
        </p>
      </motion.div>
    </section>
  )
}

export default Contact

