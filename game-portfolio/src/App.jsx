import { useState, useEffect, useRef } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Title from './components/Title'
import Section from './components/Section'
import Proyects from './components/Proyects'
import Contact from './components/Contact'

function App() {
    const canvasRef = useRef(null)
    const [isTitleVisible, setIsTitleVisible] = useState(true)

    useEffect(() => {
        const canvas = canvasRef.current
        const ctx = canvas.getContext('2d')
        
        // Configurar canvas
        const resizeCanvas = () => {
            canvas.width = window.innerWidth
            canvas.height = window.innerHeight
        }
        
        resizeCanvas()
        window.addEventListener('resize', resizeCanvas)
        
        // Configuración de partículas vaporwave
        const particles = []
        const particleCount = 40
        
        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width
                this.y = Math.random() * canvas.height
                this.size = Math.random() * 3 + 1
                this.speedX = Math.random() * 2 - 1
                this.speedY = Math.random() * 2 - 1
                this.opacity = Math.random() * 0.8 + 0.2
                this.hue = Math.random() * 60 + 280 // Colores neon (magenta, cyan, purple)
                this.pulse = 0
                this.pulseSpeed = Math.random() * 0.02 + 0.01
            }
            
            update() {
                this.x += this.speedX
                this.y += this.speedY
                this.pulse += this.pulseSpeed
                
                // Rebote en bordes
                if (this.x > canvas.width || this.x < 0) this.speedX *= -1
                if (this.y > canvas.height || this.y < 0) this.speedY *= -1
                
                // Mantener dentro del canvas
                this.x = Math.max(0, Math.min(canvas.width, this.x))
                this.y = Math.max(0, Math.min(canvas.height, this.y))
            }
            
            draw() {
                const pulseIntensity = Math.sin(this.pulse) * 0.3 + 0.7
                ctx.save()
                ctx.globalAlpha = this.opacity * pulseIntensity
                ctx.fillStyle = `hsl(${this.hue}, 100%, 70%)`
                ctx.shadowColor = `hsl(${this.hue}, 100%, 70%)`
                ctx.shadowBlur = 10
                ctx.beginPath()
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
                ctx.fill()
                ctx.restore()
            }
        }
        
        // Crear partículas
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle())
        }
        
        // Función de animación
        const animate = () => {
            // Limpiar canvas completamente sin dejar trail
            ctx.clearRect(0, 0, canvas.width, canvas.height)
            
            particles.forEach(particle => {
                particle.update()
                particle.draw()
            })
            
            // Conectar partículas cercanas con líneas
            particles.forEach((particle, index) => {
                for (let j = index + 1; j < particles.length; j++) {
                    const dx = particle.x - particles[j].x
                    const dy = particle.y - particles[j].y
                    const distance = Math.sqrt(dx * dx + dy * dy)
                    
                    if (distance < 100) {
                        ctx.save()
                        ctx.globalAlpha = (100 - distance) / 100 * 0.3
                        ctx.strokeStyle = `hsl(${particle.hue}, 100%, 70%)`
                        ctx.lineWidth = 1
                        ctx.beginPath()
                        ctx.moveTo(particle.x, particle.y)
                        ctx.lineTo(particles[j].x, particles[j].y)
                        ctx.stroke()
                        ctx.restore()
                    }
                }
            })
            
            requestAnimationFrame(animate)
        }
        
        animate()
        
        return () => {
            window.removeEventListener('resize', resizeCanvas)
        }
    }, [])

    // Función para ocultar el título cuando se muestra Proyects
    const handleTitleVisibility = (isVisible) => {
        setIsTitleVisible(isVisible)
    }

    return (
        <>
            <canvas 
                ref={canvasRef} 
                className="body-vaporwave-particles"
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    zIndex: -1,
                    pointerEvents: 'none'
                }}
            />
            <Title isVisible={isTitleVisible} />
            <Section onProyectsShow={handleTitleVisibility} />
        </>
    )
}

export default App
