"use client"
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { FaGithub, FaLinkedin, FaFacebook, FaInstagram } from 'react-icons/fa'

const Hero = () => {
  const buttons = [
    {
      name: "Github",
      link: 'https://github.com/hammadreal02',
      icon: FaGithub
    },
    {
      name: "Linkedin",
      link: 'www.linkedin.com/in/muhammad-hammad-b5554a2b7',
      icon: FaLinkedin
    },
    {
      name: "Facebook",
      link: 'https://www.facebook.com/profile.php?id=100073182916808',
      icon: FaFacebook
    },
    {
      name: "instagram",
      link: "https://www.instagram.com/mdhammad477/",
      icon: FaInstagram
    }
  ]
  const roles = [
    'Frontend Developer',
    'AI Agent Developer',
    'Python Developer'
  ]
  const [roleIndex, setRoleIndex] = useState(0)
  const [text, setText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>
    const fullText = roles[roleIndex]

    if (!isDeleting && text === fullText) {
      // pause at full text before deleting
      timeout = setTimeout(() => setIsDeleting(true), 1500)
    } else if (isDeleting && text === '') {
      // move to next role when fully deleted
      setIsDeleting(false)
      setRoleIndex((ri) => (ri + 1) % roles.length)
    } else {
      // type or delete one character
      const delta = isDeleting ? 50 : 120
      timeout = setTimeout(() => {
        setText((prev) =>
          isDeleting ? fullText.substring(0, prev.length - 1) : fullText.substring(0, prev.length + 1)
        )
      }, delta)
    }

    return () => clearTimeout(timeout)
  }, [text, isDeleting, roleIndex, roles])
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/back-portfolio.jpeg"
          alt="Background"
          fill
          className="object-cover"
          priority
        />

        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-gray-900 dark:to-gray-900" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-5xl md:text-7xl font-bold text-white mb-4"
        >
          Hi, I'm <span className="text-yellow-700">Hammad iqbal</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-xl md:text-3xl text-gray-300 mb-8"
        >
          <span className="inline-block">
            {text}
            <span className="inline-block w-1 h-6 align-middle bg-yellow-700 ml-1 animate-pulse" aria-hidden />
          </span>
        </motion.p>
        <div className='flex justify-center items-center mb-8 gap-2'>
          {buttons.map((btn, index) => {
            const Icon = btn.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                whileHover={{ scale: 1.10 }}
                whileTap={{ scale: 0.99 }}

              >
                <Link
                  href={btn.link}
                  target='_blank'
                  rel='noopener norefeerer'
                  className="text-3xl text-gray-600 hover:text-yellow-700 flex justify-center items-center "
                >
                  <Icon />
                </Link>
              </motion.div>
            )
          }
          )}
        </div>
      </div>
    </section>
  )
}

export default Hero