import React from 'react'
import Header from '../components/Header'
import HeroSection from '../components/HeroSection'
import ServicesSection from '../components/ServicesSection'
import WhyChooseUsSection from '../components/WhyChooseUsSection'
import ContactSection from '../components/ContactSection'
import TestimonialsSection from '../components/TestimonialsSection'
import Footer from '../components/Footer'

const Home = () => {
    return (
        <div>
            <Header />
            <HeroSection />
            <ServicesSection />
            <WhyChooseUsSection />
            <TestimonialsSection />
            <ContactSection />
            <Footer />
        </div>
    )
}

export default Home