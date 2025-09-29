'use client'
// Import required dependencies for animations and intersection observer
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

// Project data array containing information about each project
const projects = [
  {
    title: "Calculator",
    description: "A calculator that can perform all arithmetics operations.",
    image: "/calculator.png",
    tech: ["HTML5", "CSS3", "Javascript"],
    link: "#"
  },
  {
    title: "Mini-Virtual Assistant",
    description: "A virtual assistant that can perform open websites with your voice and can also perform all arithmetics operations.",
    image: "/virtual.png",
    tech: ["HTML5", "CSS3", "Javascript"],
    link: "#"
  },
  {
    title:"Unit Converter",
    description:"A unit converter that can convert between different units of measurement such as length, weight, temperature, and more. A handy tool for quick conversions.",
    image:"/converter.png",
    tech:["python","streamlit"],
    link:"https://unit-converter-app-hammad-iqbal.streamlit.app/"
  },
  {
    title:"Tic-Tac-Toe Game",
    description:"A classic tic-tac-toe game where you can play against your friend. A fun way to pass the time and test your skills.",
    image:"/tictac-game.png",
    tech:["HTML5","CSS3","Javascript"],
    link:"#"
  },
  {
    title: "Rock Paper Scissor",
    description: "A simple rock paper scissor game where you can play against the computer. a fun way to pass the time and test your luck.",
    image:"/stonepaper.png",
    tech: ["HTML5","CSS3","Javascript"],
    link: "#"
  },
  {
    title:"E-commerce website",
    description:"An e-commerce website that allows users to browse products, add them to a cart, and proceed to checkout.online shopping experience.",
    image:"/website.png",
    tech:["Node JS","Next JS","TailwindCSS","Typescript"],
    link:"#",
  },
  {
    title: "Weather App",
    description:"A weather application that fetches real-time weather data using a weather API.",
    image:"/weather.png",
    tech:["HTML5","CSS3","javascript","weather Api"],
    link:"#",
  }
]

// Projects component to display a grid of project cards with animations
const Projects = () => {
  // Setup intersection observer to trigger animations when component comes into view
  const [ref, inView] = useInView({
    triggerOnce: true,  // Only trigger animation once
    threshold: 0.1,     // Trigger when 10% of component is visible
  })

  return (
    <section className="min-h-screen py-20 bg-gray-800">
      <div className="container mx-auto px-4">
        {/* Animated section title */}
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          className="text-4xl font-bold text-white mb-12 text-center"
        >
          My Projects
        </motion.h2>
        {/* Grid container for project cards */}
        <div ref={ref} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            // Individual project card with staggered animation
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}  // Stagger animation based on index
              className="bg-gray-900 rounded-lg overflow-hidden transition-transform hover:translate-y-10 duration-600"
            >
              {/* Project image */}
              <img src={project.image} alt={project.title} className="w-full h-48 object-cover" />
              <div className="p-6">
                {/* Project details */}
                <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                <p className="text-gray-300 mb-4">{project.description}</p>
                {/* Technology tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="bg-blue-500 text-white px-2 py-1 rounded-full text-sm">
                      {tech}
                    </span>
                  ))}
                </div>
                {/* Project link */}
                <a href={project.link} target="_blank" className="text-blue-400 hover:text-blue-300" >View Project →</a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects