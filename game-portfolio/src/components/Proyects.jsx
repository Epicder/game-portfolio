import './css-components/Proyects.css'
import { useEffect, useRef } from 'react'
import PenaltyCardShootout from '../assets/penalty-card-shootout.png'
import GragasJumpscare from '../assets/gragas-jumpscare.png'
import PartyZone from '../assets/party-zone.png'
import { FaGithub, FaItchIo, FaSteam } from 'react-icons/fa'
import { SiFlutter, SiDart, SiFirebase, SiUnity, SiJavascript, SiHtml5 } from 'react-icons/si'
import { TbBrandCSharp } from 'react-icons/tb'
import PixiJS from '../assets/pixijs.png'

export default function Proyects({ overScrollAttempts = 0 }) {
    const canvasRef = useRef(null)
    const containerRef = useRef(null)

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
        const particleCount = 50
        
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

    
    return (
        <div className="proyects-container" ref={containerRef}>
            <canvas 
                ref={canvasRef} 
                className="vaporwave-particles"
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    zIndex: 0,
                    pointerEvents: 'none'
                }}
            />
            <div className="proyects-content">
                <div className="proyects-header">
                    <h1 className="proyects-title">
                        {'Proyectos'.split('').map((letter, index) => (
                            <span key={index}>{letter}</span>
                        ))}
                    </h1>
                    <p className="proyects-subtitle">Una colección de mis proyectos y experimentos</p>
                </div>
                
                <div className="proyects-grid">
                    <div className="project-card">
                        <div className="project-placeholder">
                            <div className="project-image">
                                <img src={PenaltyCardShootout} alt="Penalty Card Shootout" />
                            </div>
                            <h3>Penalty Card Shootout</h3>
                            <p>Videojuego de cartas de fútbol para teléfonos móviles desarrollado como proyecto final de Holberton School.</p>
                            <div className="project-buttons">
                                <a href="https://github.com/epicder/penalty-card-shootout" target="_blank" rel="noopener noreferrer">
                                    <FaGithub size={24} />
                                </a>
                            </div>
                        </div>
                        <div className='project-technologies'>
                            <div className='technology-item'>
                                <SiFlutter size={24} />
                            </div>
                            <div className='technology-item'>
                                <SiDart size={24} />
                            </div>
                            <div className='technology-item'>
                                <SiFirebase size={24} />
                            </div>
                        </div>
                    </div>
                    
                    <div className="project-card">
                        <div className="project-placeholder">
                            <div className="project-image">
                                <img src={GragasJumpscare} alt="Gragas Jumpscare" />
                            </div>
                            <h3>Gragas Jumpscare</h3>
                            <p>Videojuego de terror/cómico 3D desarrollado en Unity.</p>
                            <p>&nbsp;</p>
                        </div>
                        <div className="project-buttons">
                            <a href="https://itch.io/x" target="_blank" rel="noopener noreferrer">
                                <FaItchIo size={24} />
                            </a>
                        </div>
                        <div className='project-technologies'>
                            <div className='technology-item'>
                                <SiUnity size={24} />
                            </div>
                            <div className='technology-item'>
                                <TbBrandCSharp size={24} />
                            </div>
                        </div>
                    </div>
                    
                    <div className="project-card">
                        <div className="project-placeholder">
                            <div className="project-image">
                                <img src={PartyZone} alt="Party Zone" />
                            </div>
                            <h3>Party Zone</h3>
                            <p>Videojuego 2D de simulación creado con Rpg Maker.</p>
                            <p>(Fecha de lanzamiento: 15/10/2025)</p>
                            <div className="project-buttons">
                                <a href="https://steampowered.com/" target="_blank" rel="noopener noreferrer">
                                    <FaSteam size={24} />
                                </a>
                            </div>
                        </div>
                        <div className='project-technologies'>
                            <div className='technology-item'>
                                <img src={PixiJS} alt="PixiJS" style={{ width: '24px', height: 'auto' }} />
                            </div>
                            <div className='technology-item'>
                                <SiJavascript size={24} />
                            </div>
                            <div className='technology-item'>
                                <SiHtml5 size={24} />
                            </div>
                        </div>
                    </div>
                </div>
                
                <div className="proyects-footer">
                    <div className="animated-arrow">
                        <span>↓</span>
                    </div>
                </div>
            </div>
        </div>
    )
}