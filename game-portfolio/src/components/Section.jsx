import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import '../components/css-components/Section.css'
import Proyects from './Proyects'
import Contact from './Contact'
import profilePicture from '../assets/profile-picture.png'

export default function Section({ onProyectsShow }) {
    const containerRef = useRef(null)
    const [scrollPosition, setScrollPosition] = useState(0)
    const [overScrollAttempts, setOverScrollAttempts] = useState(0) // Contar intentos de scroll más allá del final
    const [hasReachedEnd, setHasReachedEnd] = useState(false) // Para controlar la pausa al llegar al final
    const [isScrollLocked, setIsScrollLocked] = useState(false) // Para bloquear el scroll después de la primera unidad
    const [lockStartTime, setLockStartTime] = useState(0) // Para rastrear cuándo se bloqueó el scroll
    const [contactScrollAttempts, setContactScrollAttempts] = useState(0) // Para el scroll hacia Contact
    const sectionsCount = 2
    const animationFrameRef = useRef(null) // Para optimizar con requestAnimationFrame 

    // Calcular el ancho del contenedor basado en el scroll
    const calculateWidth = () => {
        // Expandir durante la primera mitad (0-50 para 2 secciones)
        const expansionProgress = Math.min(scrollPosition / 50, 1) // 0 a 1
        const width = 55 + (expansionProgress * 55) // De 55% a 110% para compensar ondas y posición
        return Math.min(width, 110) // Permitir hasta 110% para cubrir completamente
    }

    // No mover el contenedor, mantenerlo fijo para evitar huecos
    const calculateTransform = () => {
        return 0 // Mantener el contenedor fijo en left: 0 siempre
    }

    // Calcular el movimiento del contenido interno independientemente
    const calculateContentTransform = () => {
        const maxScroll = (sectionsCount - 1) * 100 // 100 para 2 secciones
        
        // Dividir el scroll en dos fases:
        // Fase 1 (0-50): Expansión del contenedor (sin mover contenido)
        // Fase 2 (50-100): Navegación horizontal del contenido
        
        if (scrollPosition <= 50) {
            // Durante la expansión, mantener contenido fijo
            return 0
        } else {
            // Durante la navegación, mover el contenido
            const navigationProgress = (scrollPosition - 50) / 50 // 0 a 1
            return navigationProgress * 50 // 0% a 50% (1 sección de movimiento)
        }
    }

    // Calcular el movimiento hacia arriba del componente Section
    const calculateSectionTransformY = () => {
        const maxScroll = (sectionsCount - 1) * 100
        if (scrollPosition >= maxScroll && overScrollAttempts > 0 && hasReachedEnd) {
            // Mover hacia arriba cuando se hace scroll adicional
            const moveProgress = Math.min(overScrollAttempts / 100, 1) // 0 a 1
            return -moveProgress * 100 // De 0% a -100% (salir completamente de la pantalla)
        }
        return 0 // Posición normal
    }

    // Calcular la opacidad del componente Proyects para la revelación
    const calculateProyectsOpacity = () => {
        const maxScroll = (sectionsCount - 1) * 100
        if (scrollPosition >= maxScroll && overScrollAttempts > 0 && hasReachedEnd) {
            return 1 // Aparecer inmediatamente con opacidad completa
        }
        return 0
    }

    // Calcular la opacidad del componente Contact para la revelación
    const calculateContactOpacity = () => {
        const maxScroll = (sectionsCount - 1) * 100
        if (scrollPosition >= maxScroll && hasReachedEnd && contactScrollAttempts > 0) {
            console.log('Contact opacity: 1, contactScrollAttempts:', contactScrollAttempts)
            return 1 // Aparecer inmediatamente con opacidad completa
        }
        console.log('Contact opacity: 0, contactScrollAttempts:', contactScrollAttempts)
        return 0
    }

    // Calcular la transformación Y del componente Contact
    const calculateContactTransformY = () => {
        const maxScroll = (sectionsCount - 1) * 100
        if (scrollPosition >= maxScroll && hasReachedEnd && contactScrollAttempts > 0) {
            // Mover desde abajo hacia arriba
            const moveProgress = Math.min(contactScrollAttempts / 100, 1) // 0 a 1
            const transformY = (1 - moveProgress) * 100 // De 100% (abajo) a 0% (posición normal)
            console.log('Contact transformY:', transformY, 'moveProgress:', moveProgress)
            return transformY
        }
        console.log('Contact transformY: 100 (posición inicial)')
        return 100 // Posición inicial (abajo de la pantalla)
    }

    useEffect(() => {
        const handleWheel = (e) => {
            e.preventDefault()
            
            const currentTime = Date.now()
            
            // Cancelar el frame anterior si existe
            if (animationFrameRef.current) {
                cancelAnimationFrame(animationFrameRef.current)
            }
            
            // Usar requestAnimationFrame para mayor suavidad
            animationFrameRef.current = requestAnimationFrame(() => {
                // Aumentar la velocidad de scroll para que sea más suave
                const scrollSpeed = 0.1 // Aumentado de 0.2 a 0.8 para mayor suavidad
                const newPosition = scrollPosition + (e.deltaY * scrollSpeed)
                
                // Limitar el scroll al máximo (final de la sección 2)
                const maxScroll = (sectionsCount - 1) * 100 // 100 para 2 secciones
                const clampedPosition = Math.max(0, Math.min(maxScroll, newPosition))
                
                // Verificar si acabamos de llegar al final por primera vez
                if (clampedPosition >= maxScroll && !hasReachedEnd) {
                    setHasReachedEnd(true)
                    setScrollPosition(clampedPosition)
                    return // Parar aquí en la primera llegada al final
                }
                
                // Si el usuario intenta scrollear más allá del final después de la pausa inicial
                if (newPosition > maxScroll && scrollPosition >= maxScroll && hasReachedEnd) {
                    // Si el scroll está bloqueado, verificar si debe desbloquearse
                    if (isScrollLocked) {
                        // Solo desbloquear si ha pasado suficiente tiempo desde que se bloqueó
                        const timeSinceLock = currentTime - lockStartTime
                        console.log('Scroll bloqueado, tiempo desde bloqueo:', timeSinceLock)
                        if (timeSinceLock > 350) { // 1 segundo de pausa requerida
                            setIsScrollLocked(false)
                            setLockStartTime(0) // Reset del tiempo de bloqueo
                            // Establecer un valor inicial para evitar que se bloquee de nuevo
                            setOverScrollAttempts(1) // Comenzar con 1 para evitar el bloqueo inmediato
                        }
                        return // No procesar el scroll si está bloqueado
                    }
                    
                    // Está intentando scrollear más allá del final después de la pausa
                    const newOverScrollAttempts = Math.min(overScrollAttempts + Math.abs(e.deltaY * 0.05), 200)
                    
                    // Si es la primera unidad de scroll después del maxScroll, bloquear
                    if (newOverScrollAttempts > 0 && overScrollAttempts === 0) {
                        console.log('Bloqueando scroll - primera unidad')
                        setIsScrollLocked(true)
                        setLockStartTime(currentTime) // Registrar cuándo se bloqueó
                        return
                    }
                    
                    // Si ya llegamos a un punto donde Proyects está visible, permitir scroll hacia Contact
                    if (overScrollAttempts >= 120 && e.deltaY > 0) {
                        const newContactScrollAttempts = Math.min(contactScrollAttempts + Math.abs(e.deltaY * 0.05), 200)
                        console.log('Proyects visible, mostrando Contact, contactScrollAttempts:', newContactScrollAttempts)
                        setContactScrollAttempts(newContactScrollAttempts)
                        return
                    }
                    
                    console.log('Actualizando overScrollAttempts:', newOverScrollAttempts)
                    setOverScrollAttempts(newOverScrollAttempts)
                    
                } else if (scrollPosition >= maxScroll && hasReachedEnd && e.deltaY < 0) {
                    // Si estamos en el final y scrolleamos hacia arriba
                    if (contactScrollAttempts > 0) {
                        // Si Contact está visible, ocultarlo primero
                        const newContactScrollAttempts = Math.max(contactScrollAttempts - Math.abs(e.deltaY * 0.05), 0)
                        console.log('Ocultando Contact desde Section, contactScrollAttempts:', newContactScrollAttempts)
                        setContactScrollAttempts(newContactScrollAttempts)
                    } else {
                        // Si Contact no está visible, bajar el Section
                        const newOverScrollAttempts = Math.max(overScrollAttempts - Math.abs(e.deltaY * 0.05), 0)
                        console.log('Bajando Section, overScrollAttempts:', newOverScrollAttempts)
                        setOverScrollAttempts(newOverScrollAttempts)
                        
                        // Si el Section vuelve completamente a su posición, resetear estados
                        if (newOverScrollAttempts === 0) {
                            setHasReachedEnd(false)
                            setIsScrollLocked(false)
                            setLockStartTime(0)
                            setContactScrollAttempts(0) // Resetear también el scroll de Contact
                        }
                    }
                    
                } else if (scrollPosition >= maxScroll && hasReachedEnd && e.deltaY > 0 && overScrollAttempts >= 120 && contactScrollAttempts === 0) {
                    console.log('Condición Contact cumplida - deltaY:', e.deltaY, 'overScrollAttempts:', overScrollAttempts)
                    // Si estamos en el final, Proyects está visible, y scrolleamos hacia abajo
                    const newContactScrollAttempts = Math.min(contactScrollAttempts + Math.abs(e.deltaY * 0.05), 200)
                    console.log('Mostrando Contact, contactScrollAttempts:', newContactScrollAttempts, 'overScrollAttempts:', overScrollAttempts)
                    setContactScrollAttempts(newContactScrollAttempts)
                    
                } else {
                    // Debug: mostrar valores cuando no se cumple ninguna condición
                    if (scrollPosition >= maxScroll && hasReachedEnd && e.deltaY > 0) {
                        console.log('Debug - scrollPosition:', scrollPosition, 'hasReachedEnd:', hasReachedEnd, 'deltaY:', e.deltaY, 'overScrollAttempts:', overScrollAttempts)
                    }
                    
                    // Reset de intentos si se mueve hacia atrás o no está en el final
                    if (clampedPosition < maxScroll) {
                        setOverScrollAttempts(0)
                        setHasReachedEnd(false) // Reset del estado de llegada al final
                        setIsScrollLocked(false) // Desbloquear si retrocede
                        setLockStartTime(0) // Reset del tiempo de bloqueo
                    }
                    setScrollPosition(clampedPosition)
                }
            })
        }

        // Controlar el scroll del body dinámicamente
        const currentWidth = calculateWidth()
        if (currentWidth >= 110) { // Ajustado para el nuevo máximo
            document.body.style.overflow = 'hidden'
        } else {
            document.body.style.overflow = 'auto'
        }

        // Agregar el event listener al documento completo, no solo al contenedor
        document.addEventListener('wheel', handleWheel, { passive: false })

        return () => {
            document.removeEventListener('wheel', handleWheel)
            // Cancelar cualquier frame pendiente
            if (animationFrameRef.current) {
                cancelAnimationFrame(animationFrameRef.current)
            }
            // Restaurar scroll del body al desmontar
            document.body.style.overflow = 'auto'
        }
    }, [scrollPosition, sectionsCount, hasReachedEnd, overScrollAttempts, contactScrollAttempts, isScrollLocked, lockStartTime, animationFrameRef])

    useEffect(() => {
        // Detectar cuando Proyects se muestra y ocultar el título
        const maxScroll = (sectionsCount - 1) * 100
        if (scrollPosition >= maxScroll && overScrollAttempts > 0 && hasReachedEnd) {
            onProyectsShow?.(false) // Ocultar el título
        } else {
            onProyectsShow?.(true) // Mostrar el título
        }
    }, [scrollPosition, overScrollAttempts, hasReachedEnd, sectionsCount, onProyectsShow])

    return (
        <>
            <motion.div 
                initial={{ x: -450 }}
                animate={{ x: 0 }}
                transition={{ 
                    duration: 1.2, 
                    ease: [0.25, 0.46, 0.45, 0.94]
                }}
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    zIndex: 1
                }}
            >
                <div 
                    className='section-container' 
                    ref={containerRef}
                    style={{
                        transform: `translateX(${calculateTransform()}%) translateY(${calculateSectionTransformY()}%)`,
                        width: `${calculateWidth()}%`
                    }}
                >
                    <div 
                        className='horizontal-scroll-wrapper'
                        style={{
                            transform: `translateX(-${calculateContentTransform()}%)`
                        }}
                    >
                        <div className='section-main'>
                            <h1>Sobre mí</h1>
                            <img src={profilePicture} alt="Imagen de ejemplo" />
                            <p>¡Hola! Soy un desarrollador de videojuegos (y web) entusiasta del buen diseño, el vaporwave, y sobre todo, la creatividad.</p>
                            <p>A lo largo de mi vida, he experimentado con muchos motores, tanto de 2D como de 3D, y mediante esa experiencia, encontré el stack perfecto para mis proyectos: Unity, C#, JavaScript, Rpg Maker y HTML5.</p>
                            <p>¿Te interesan más mis habilidades como desarrollador full-stack? Vé mi portfolio de desarrollador full-stack <a href="https://epicder.tech" target="_blank" rel="noopener noreferrer">aquí</a>!</p>
                            
                            {/* Figuras geométricas decorativas */}
                            <div className="geometric-shapes">
                                <div className="shape shape-circle" style={{ top: '10%', left: '10%' }}></div>
                                <div className="shape shape-triangle" style={{ top: '20%', right: '15%' }}></div>
                                <div className="shape shape-square" style={{ bottom: '30%', left: '20%' }}></div>
                                <div className="shape shape-hexagon" style={{ bottom: '20%', right: '25%' }}></div>
                                <div className="shape shape-diamond" style={{ top: '60%', left: '5%' }}></div>
                            </div>
                        </div>
                        
                        <div className='section-main'>
                            <h1 
                                className='mask-text'
                            >
                                ¿Te interesan mis proyectos?
                            </h1>
                            
                            {/* Figuras geométricas decorativas */}
                            <div className="geometric-shapes">
                                <div className="shape shape-circle" style={{ top: '15%', left: '15%' }}></div>
                                <div className="shape shape-triangle" style={{ top: '25%', right: '10%' }}></div>
                                <div className="shape shape-square" style={{ bottom: '25%', left: '25%' }}></div>
                                <div className="shape shape-hexagon" style={{ bottom: '15%', right: '20%' }}></div>
                                <div className="shape shape-diamond" style={{ top: '70%', left: '10%' }}></div>
                            </div>
                        </div>
                    </div>
                    

                    
                    <div className='scroll-indicator'>
                        <p>SCROLL </p>
                        
                    </div>
                    <div className='progress-indicator'>
                        <div 
                            className='progress-bar'
                            style={{
                                width: `${(scrollPosition / ((sectionsCount - 1) * 100)) * 100}%`
                            }}
                        ></div>
                    </div>
                </div>
            </motion.div>
            
            {/* Componente Proyects que se revela gradualmente debajo del Section */}
            <div 
                className={`proyects-reveal ${overScrollAttempts >= 95 && overScrollAttempts <= 130 ? 'reveal' : ''}`}
                style={{
                    opacity: calculateProyectsOpacity()
                }}
            >
                <Proyects overScrollAttempts={overScrollAttempts} />
            </div>
            
            {/* Componente Contact que se revela desde abajo */}
            <div 
                className="contact-reveal"
                style={{
                    opacity: calculateContactOpacity(),
                    transform: `translateY(${calculateContactTransformY()}%)`
                }}
            >
                <Contact />
            </div>
        </>
    )
}