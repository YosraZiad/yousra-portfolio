import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './AIChatbot.css'

const AIChatbot = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    { text: 'مرحباً! أنا مساعدك الذكي. كيف يمكنني مساعدتك اليوم؟', isBot: true }
  ])
  const [input, setInput] = useState('')

  const handleSend = () => {
    if (!input.trim()) return

    const userMessage = { text: input, isBot: false }
    setMessages([...messages, userMessage])
    setInput('')

    // Simulate AI response
    setTimeout(() => {
      const responses = [
        'شكراً لسؤالك! يمكنني مساعدتك في معرفة المزيد عن مهارات يسرا ومشاريعها.',
        'ممتاز! يسرا متخصصة في React.js وتطوير الواجهات التفاعلية ثلاثية الأبعاد.',
        'يمكنك الاطلاع على قسم المشاريع لرؤية أعمالها السابقة.',
        'يسرا لديها خبرة واسعة في بناء تطبيقات ويب عالية الأداء باستخدام أحدث التقنيات.'
      ]
      const botMessage = {
        text: responses[Math.floor(Math.random() * responses.length)],
        isBot: true
      }
      setMessages(prev => [...prev, botMessage])
    }, 1000)
  }

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="chatbot-container"
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
          >
            <div className="chatbot-header">
              <div className="chatbot-title">
                <span className="ai-icon">🤖</span>
                <span>المساعد الذكي</span>
              </div>
              <button
                className="close-button"
                onClick={() => setIsOpen(false)}
              >
                ✕
              </button>
            </div>

            <div className="chatbot-messages">
              {messages.map((msg, index) => (
                <motion.div
                  key={index}
                  className={`message ${msg.isBot ? 'bot' : 'user'}`}
                  initial={{ opacity: 0, x: msg.isBot ? -20 : 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {msg.text}
                </motion.div>
              ))}
            </div>

            <div className="chatbot-input-container">
              <input
                type="text"
                className="chatbot-input"
                placeholder="اكتب رسالتك..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              />
              <motion.button
                className="send-button"
                onClick={handleSend}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                ➤
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        className="chatbot-toggle"
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        animate={{
          boxShadow: isOpen
            ? '0 0 0 0 rgba(99, 102, 241, 0.7)'
            : [
                '0 0 0 0 rgba(99, 102, 241, 0.7)',
                '0 0 0 10px rgba(99, 102, 241, 0)',
                '0 0 0 0 rgba(99, 102, 241, 0)'
              ]
        }}
        transition={{
          boxShadow: {
            duration: 2,
            repeat: Infinity,
            repeatDelay: 0.5
          }
        }}
      >
        <span className="chatbot-icon">💬</span>
      </motion.button>
    </>
  )
}

export default AIChatbot

