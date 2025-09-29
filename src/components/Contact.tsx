"use client"
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useEffect, useState } from 'react'
import emailjs from '@emailjs/browser'

// Make sure your .env.local file contains:
// NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
// NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
// NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key

// Read public EmailJS keys exposed to the client (NEXT_PUBLIC_*)
// Make sure these are defined in .env.local as documented above
const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID
const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY

type FormData = {
  name: string
  email: string
  message: string
}

type Status = {
  loading: boolean
  error: boolean
  success: boolean
  errorMessage?: string
}

const Contact = () => {
  // initialize EmailJS once on client
  useEffect(() => {
    if (PUBLIC_KEY) {
      try {
        emailjs.init(PUBLIC_KEY)
      } catch (err) {
        // initialization failure is non-fatal; sending may still work using the public key param
        // log for debugging
        // eslint-disable-next-line no-console
        console.warn('EmailJS init failed:', err)
      }
    }
  }, [])
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    message: ''
  })

  const [status, setStatus] = useState<Status>({
    loading: false,
    error: false,
    success: false,
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target
    setFormData((prev) => ({ ...prev, [id]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // basic client-side validation
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus({ loading: false, error: true, success: false, errorMessage: 'Please fill in all fields.' })
      setTimeout(() => setStatus((prev) => ({ ...prev, error: false, errorMessage: undefined })), 4000)
      return
    }

    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      // inform developer / user that env vars are missing
      setStatus({ loading: false, error: true, success: false, errorMessage: 'Email service not configured.' })
      // eslint-disable-next-line no-console
      console.error('Missing EmailJS environment variables. Ensure NEXT_PUBLIC_EMAILJS_* are set in .env.local')
      return
    }

    setStatus({ loading: true, error: false, success: false })

    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      message: formData.message,
    }

    try {
      // send the email; we've initialized emailjs above, but send also accepts the public key param
      const result = await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY)

      // EmailJS returns a status-like object; 'OK' is the typical success text
      if ((result as any)?.text === 'OK') {
        setStatus({ loading: false, error: false, success: true })
        setFormData({ name: '', email: '', message: '' })
        setTimeout(() => setStatus((prev) => ({ ...prev, success: false })), 5000)
      } else {
        setStatus({ loading: false, error: true, success: false, errorMessage: 'Failed to send message.' })
        setTimeout(() => setStatus((prev) => ({ ...prev, error: false, errorMessage: undefined })), 5000)
        // eslint-disable-next-line no-console
        console.error('EmailJS unexpected response:', result)
      }
    } catch (err) {
      setStatus({ loading: false, error: true, success: false, errorMessage: 'An error occurred. Please try again.' })
      setTimeout(() => setStatus((prev) => ({ ...prev, error: false, errorMessage: undefined })), 5000)
      // eslint-disable-next-line no-console
      console.error('EmailJS error:', err)
    }
  }

  return (
    <section className="min-h-screen py-20 bg-gray-800 dark:bg-gray-900 transition-colors duration-300">
      <div className="container mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-4xl font-bold text-white mb-12 text-center"
        >
          Contact To Me
        </motion.h2>
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="max-w-lg mx-auto bg-gray-900 dark:bg-gray-800 rounded-lg p-8 shadow-xl"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-white mb-2">Name</label>
              <input
                type="text"
                id="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 bg-gray-800 dark:bg-gray-700 text-white rounded-lg 
                          focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-white mb-2">Email</label>
              <input
                type="email"
                id="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 bg-gray-800 dark:bg-gray-700 text-white rounded-lg 
                          focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-white mb-2">Message</label>
              <textarea
                id="message"
                rows={4}
                value={formData.message}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 bg-gray-800 dark:bg-gray-700 text-white rounded-lg 
                          focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
              />
            </div>
            <button
              type="submit"
              disabled={status.loading}
              className="w-full bg-blue-500 text-white py-3 rounded-lg hover:bg-blue-600 
                       transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {status.loading ? 'Sending...' : 'Send Message'}
            </button>

            {/* Status Messages */}
            {status.success && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-green-500 text-center mt-4"
              >
                Message sent successfully!
              </motion.div>
            )}
            {status.error && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-red-500 text-center mt-4"
              >
                Failed to send message. Please try again.
              </motion.div>
            )}
          </form>
        </motion.div>
      </div>
    </section>
  )
}

export default Contact