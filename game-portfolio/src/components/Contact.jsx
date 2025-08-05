import './css-components/Contact.css'
import { useState, useEffect, useRef } from 'react'
import PalmTree from '../assets/palms.png'
import Sun from '../assets/sun.png'
import { SiGmail } from 'react-icons/si'
import { FaTwitter } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa";

export default function Contact() {
    const canvasRef = useRef(null)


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
        
        // Configuración de líneas retrowave
        const lines = []
        const lineCount = 15
        
        class RetrowaveLine {
            constructor() {
                this.x = Math.random() * canvas.width
                this.y = Math.random() * canvas.height
                this.length = Math.random() * 200 + 100
                this.speed = Math.random() * 2 + 1
                this.opacity = Math.random() * 0.8 + 0.2
                this.hue = Math.random() * 60 + 280 // Colores neon
            }
            
            update() {
                this.x -= this.speed
                if (this.x < -this.length) {
                    this.x = canvas.width + this.length
                }
            }
            
            draw() {
                ctx.save()
                ctx.strokeStyle = `hsla(${this.hue}, 100%, 70%, ${this.opacity})`
                ctx.lineWidth = 2
                ctx.shadowColor = `hsl(${this.hue}, 100%, 70%)`
                ctx.shadowBlur = 10
                ctx.beginPath()
                ctx.moveTo(this.x, this.y)
                ctx.lineTo(this.x + this.length, this.y)
                ctx.stroke()
                ctx.restore()
            }
        }
        
        // Crear líneas
        for (let i = 0; i < lineCount; i++) {
            lines.push(new RetrowaveLine())
        }
        
        // Función de animación
        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height)
            
            lines.forEach(line => {
                line.update()
                line.draw()
            })
            
            requestAnimationFrame(animate)
        }
        
        animate()
        
        return () => {
            window.removeEventListener('resize', resizeCanvas)
        }
    }, [])

    const handleInputChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        // Aquí iría la lógica para enviar el formulario
        console.log('Form submitted:', formData)
    }

    return (
        <div className='contact-container'>
            <canvas 
                ref={canvasRef} 
                className="retrowave-lines"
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
            
            <div className='palm-container'>
                <img src={PalmTree} alt='Palm Tree' className='palm-tree' />
            </div>
            
            <div className='sun-container'>
                <img src={Sun} alt='Sun' className='sun' />
            </div>
            
            <div className='contact-content'>
                <div className='contact-header'>
                    <h1 className='contact-title'>CONTACTO</h1>
                    <div className='title-underline'></div>
                    <p className='contact-subtitle'>¿Quieres que trabajemos juntos? <br />
                    Contáctame por las siguientes plataformas:<br /></p>
                </div>
                
                
                <div className='contact-info'>
                <a href='mailto:epicder12@gmail.com' target='_blank' rel='noopener noreferrer' className='contact-link'>
                <div className='info-item'>
                
                            <div className='info-icon'>
                                <SiGmail size={24} />
                            </div>
                            <span>epicder12@gmail.com</span>
                       
                    </div>
                    </a>
                    <a href='https://x.com/epicdxrr' target='_blank' rel='noopener noreferrer' className='contact-link'>
                    <div className='info-item'>
                       
                        <div className='info-icon'>
                            <FaTwitter size={24} />
                        </div>
                        <span>@epicdxrr</span>
                    </div>
                    </a> 
                    
                    <a href='https://www.linkedin.com/in/epicder/' target='_blank' rel='noopener noreferrer' className='contact-link'>
                    <div className='info-item'>
                        
                            <div className='info-icon'>
                                <FaLinkedin size={24} />
                            </div>
                            <span>LinkedIn</span>
                        
                    </div>
                    </a>
                </div>
            </div>
        </div>
    )
}