import { motion } from 'framer-motion';
import '../components/css-components/Title.css'
import titleImage from '../assets/title-1.png'
import titleImage2 from '../assets/title-2.png'
import Sun from '../assets/sun.png'

function Title({ isVisible = true }) {
    return (
        <>
            {/* Grid animada de fondo */}
            <div className="animated-grid">
                <motion.div 
                    className="grid-pattern"
                    animate={{ 
                        x: [0, 100],
                        y: [0, -100]
                    }}
                    transition={{
                        duration: 1.8,
                        repeat: Infinity,
                        ease: "linear"
                    }}
                />
            </div>
            
            <motion.div 
                className='title-container'
                initial={{ opacity: 1 }}
                animate={{ opacity: isVisible ? 1 : 0 }}
                transition={{ duration: 0 }}
            >
                <motion.img 
                    src={titleImage} 
                    alt="" 
                    className='title-image'
                    initial={{ 
                        scale: 0.3, 
                        x: -50, 
                        y: 50, 
                        opacity: 0 
                    }}
                    animate={{ 
                        scale: isVisible ? 1 : 0.8, 
                        x: 20, 
                        y: -20, 
                        opacity: isVisible ? 1 : 0 
                    }}
                    transition={{
                        duration: 1.3,
                        ease: "easeOut",
                        delay: 0.1
                    }}
                />
                <motion.img 
                    src={titleImage2} 
                    alt="" 
                    className='title-image-2'
                    initial={{ 
                        scale: 0.3, 
                        x: -50, 
                        y: 50, 
                        opacity: 0 
                    }}
                    animate={{ 
                        scale: isVisible ? 1 : 0.8, 
                        x: 20, 
                        y: -20, 
                        opacity: isVisible ? 1 : 0 
                    }}
                    transition={{
                        duration: 1.3,
                        ease: "easeOut",
                        delay: 0.2
                    }}
                />
            </motion.div>
            <motion.img 
                src={Sun} 
                alt="Sun image" 
                className='sun-image'
                initial={{ 
                    x: "0vw",  
                    y: "-98vh",   
                    scale: 0.7,
                    opacity: 0.6
                }}
                animate={{ 
                    x: "60vw",   
                    y: "-98vh",   
                    scale: isVisible ? 1.2 : 0.8,
                    opacity: isVisible ? 1 : 0,
                }}
                transition={{
                    duration: isVisible ? 2 : 0,
                    ease: "easeInOut",
                    delay: isVisible ? 0.5 : 0
                }}
            />
        </>
    )
}

export default Title