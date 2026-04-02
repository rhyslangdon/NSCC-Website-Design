import React, { useState, useEffect } from "react";
import { Container, Button } from 'react-bootstrap';

function Hero() {
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const checkScreenSize = () => {
            setIsMobile(window.innerWidth <= 768);
        };

        checkScreenSize();
        window.addEventListener('resize', checkScreenSize);

        return () => window.removeEventListener('resize', checkScreenSize);
    }, []);
    
    return <>
        <div  style={{  padding: '2rem 2rem', borderRadius: '10px' }} >
            <Container className="text-center">
                <div style={{ position: 'relative', display: 'flex', flexDirection: isMobile ? 'column' : 'block', width: '100%', marginBottom: '1.5rem', gap: isMobile ? '0' : 'normal' }}>
                    <img src="/Hero.png" alt="Hero" width="100%" className="rounded-4" style={{ marginBottom: isMobile ? '0' : 'auto' }} />
                    <div style={{
                        position: isMobile ? 'static' : 'absolute',
                        bottom: isMobile ? 'auto' : 0,
                        left: 0,
                        right: 0,
                        height: isMobile ? 'auto' : 'auto',
                        minHeight: isMobile ? 'auto' : '25%',
                        background: 'linear-gradient(135deg, rgba(22, 65, 129, 0.8), rgba(22, 65, 129, 0.6))',
                        borderRadius: isMobile ? '0.75rem' : '0 0 0.75rem 0.75rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        textAlign: 'center',
                        padding: 'clamp(0.5rem, 2vw, 1rem)',
                        marginTop: isMobile ? '0' : '0'
                    }}>
                        <div style={{ width: '100%', maxWidth: '90%' }}>
                            <h1 style={{ 
                                fontSize: 'clamp(1rem, 4vw, 1.5rem)', 
                                fontWeight: 'bold', 
                                color: 'white', 
                                marginBottom: '0.5rem',
                                lineHeight: '1.2'
                            }}>
                                Graphic and Print Production
                            </h1>
                            <p style={{ 
                                fontSize: 'clamp(0.7rem, 2.5vw, 0.9rem)', 
                                marginBottom: '0.75rem',
                                lineHeight: '1.3'
                            }}>
                                Get the experience and knowledge you need to work in the print and signage industries.
                            </p>
                            <Button variant="light" size="sm" className="px-3">Explore the program</Button>
                        </div>
                    </div>
                </div>
                <div style={{ backgroundColor: '#e9ecef', padding: '1rem', borderRadius: '0.375rem' }} className="p-3 rounded-4 text-dark pb-4"> 
                <h1 style={{ fontSize: '3rem', fontWeight: 'bold', color: '#164181ff' }}>Become a Student</h1>
                 <Button variant="primary">Apply Now</Button>
                </div>
                
               
            </Container>
        </div>
    
    </>
}

export default Hero;