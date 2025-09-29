'use client'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const skills = [
  { name: "HTML5", level: 90 },
  { name: "CSS3", level: 90 },
  { name: "TypeScript", level: 65 },
  { name: "Javascript", level: 65 },
  { name: "Next.js", level: 80 },
  { name: "Node.js", level: 70 },
  { name: "TailwindCSS", level: 90 },
  { name: "Python", level: 85 },
  { name: "Openai Agent SDK", level: 85 },
  { name: "Pydantic", level: 65 },
]

const Skills = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section className="min-h-screen py-20 bg-gray-900">
      <div className="container mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          className="text-4xl font-bold text-white mb-12 text-center"
        >
          Skills
        </motion.h2>

        <div
          ref={ref}
          className="flex items-center justify-start gap-6 md:gap-12 overflow-x-auto md:overflow-visible px-4 py-6 max-w-full mx-auto md:flex-wrap md:justify-center"
        >
          {skills.map((skill, index) => {
            const size = 140 // increased SVG size
            const stroke = 12
            const radius = (size - stroke) / 2
            const innerRadius = Math.max(0, radius - stroke - 4)
            // prefer wider text area but clamp to available inner space so words won't break mid-word
            const maxInnerWidth = Math.max(40, size - stroke * 2 - 12)
            const textWidth = Math.min(maxInnerWidth, Math.max(40, Math.floor(innerRadius * 2)))
            const circumference = 2 * Math.PI * radius
            const dashOffset = circumference * (1 - skill.level / 100)

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: index * 0.06 }}
                className="inline-flex flex-col items-center justify-center flex-shrink-0 md:flex-shrink"
              >
                <div className="bg-gray-800 rounded-full p-3 md:p-4 flex items-center justify-center">
                  <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="block">
                    <circle
                      cx={size / 2}
                      cy={size / 2}
                      r={radius}
                      stroke="#374151" /* gray-700 track */
                      strokeWidth={stroke}
                      fill="transparent"
                    />
                    {/* subtle filled center */}
                    {innerRadius > 0 && (
                      <circle
                        cx={size / 2}
                        cy={size / 2}
                        r={innerRadius}
                        fill="#0ea5e9" /* sky-500 */
                        opacity={0.06}
                      />
                    )}
                    <motion.circle
                      cx={size / 2}
                      cy={size / 2}
                      r={radius}
                      stroke="#f59e0b" /* amber-500 for stronger fill */
                      strokeWidth={stroke}
                      strokeLinecap="round"
                      fill="transparent"
                      strokeDasharray={circumference}
                      // If not in view, render at final dash offset so it's visible after reload.
                      initial={{ strokeDashoffset: inView ? circumference : dashOffset }}
                      animate={{ strokeDashoffset: dashOffset }}
                      transition={{ duration: 1, ease: 'easeInOut' }}
                      transform={`rotate(-90 ${size / 2} ${size / 2})`}
                    />
                    <foreignObject x={0} y={0} width={size} height={size}>
                      <div className="w-full h-full flex flex-col items-center justify-center">
                        <div
                          style={{ width: `${textWidth}px` }}
                          className="text-center"
                        >
                          <div className="text-white font-semibold text-xs md:text-sm break-normal whitespace-normal leading-tight">
                            {skill.name}
                          </div>
                          <div className="text-blue-400 text-xs mt-1">{skill.level}%</div>
                        </div>
                      </div>
                    </foreignObject>
                  </svg>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Skills 