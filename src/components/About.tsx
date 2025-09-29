'use client'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Image from 'next/image'

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section className="min-h-screen flex items-center justify-center py-20 bg-gray-900">
      <motion.div 
        ref={ref}
        initial={{ opacity: 0, y: 50 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
        transition={{ duration: 0.8 }}
        className="container mx-auto px-4"
      >
        <h2 className="text-4xl font-bold text-white mb-8 text-center ">About Me</h2>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-4">
            <p className="text-gray-300 text-lg">
              I'm a passionate frontend web developer with experience in building modern web applications.
              I love creating elegant solutions and learning new technologies.
            </p>
            <p className="text-gray-300 text-lg">
              When I'm not coding, you can find me exploring new technologies, contributing to open-source
              projects, or sharing knowledge with the developer community.
            </p>
          </div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative h-80 w-80 mx-auto"
          >
            <div className="absolute inset-0 bg-red-100 rounded-full opacity-10 animate-pulse"></div>
            <Image
              src="/newpics.jpg" 
              alt="Profile" 
              className="rounded-full w-full h-full object-cover "
              width={300}
              height={300}
            />
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}

export default About 