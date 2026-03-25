'use client'

import { useState, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { 
  Menu, X, ChevronDown, Phone, Mail, MapPin, 
  ArrowRight, Star, Instagram, Facebook, Linkedin,
  Sparkles, Home as HomeIcon, Palette, Box, Heart
} from 'lucide-react'

// Navigation Component
function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ]

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      isScrolled ? 'bg-cream/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="font-playfair text-2xl md:text-3xl font-semibold text-walnut">
            PAWLUXE
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-charcoal/80 hover:text-gold transition-colors text-sm tracking-wide"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* CTA Button */}
          <a
            href="#contact"
            className="hidden md:inline-flex btn-gold bg-walnut text-cream px-6 py-2.5 text-sm tracking-wider hover:bg-gold transition-colors"
          >
            Book Consultation
          </a>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-charcoal"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-cream absolute top-full left-0 right-0 shadow-xl py-6"
          >
            <div className="flex flex-col gap-4 px-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-charcoal hover:text-gold transition-colors py-2"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#contact"
                className="bg-walnut text-cream px-6 py-3 text-center tracking-wider mt-4"
              >
                Book Consultation
              </a>
            </div>
          </motion.div>
        )}
      </div>
    </nav>
  )
}

// Hero Section
function Hero() {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 500], [0, 150])

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1586671267731-da2cf3ceeb80?auto=format&fit=crop&q=80&w=2000)'
          }}
        />
        <div className="hero-overlay absolute inset-0" />
      </div>

      {/* Parallax Content */}
      <motion.div 
        style={{ y }}
        className="relative z-10 text-center px-6 max-w-4xl mx-auto"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="inline-block text-gold text-sm tracking-[0.3em] mb-4 font-cormorant">
            LUXURY INTERIOR DESIGN
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-poppins text-4xl md:text-6xl lg:text-7xl text-cream font-semibold leading-tight mb-6"
        >
          Luxury Interiors for
          <span className="block text-gold">Discerning Dogs</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="font-cormorant text-xl md:text-2xl text-cream/80 mb-10 max-w-2xl mx-auto"
        >
          Where elegance meets the art of pet care. Create spaces that feel more like a boutique hotel than a pet store.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#services"
            className="bg-gold text-walnut px-8 py-3.5 tracking-wider hover:bg-cream transition-colors"
          >
            Explore Our Designs
          </a>
          <a
            href="#portfolio"
            className="border border-cream text-cream px-8 py-3.5 tracking-wider hover:bg-cream hover:text-walnut transition-colors"
          >
            View Portfolio
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <a href="#services" className="text-cream/60 hover:text-gold transition-colors">
          <ChevronDown size={32} className="animate-float" />
        </a>
      </motion.div>
    </section>
  )
}

// Services Section
function Services() {
  const services = [
    {
      icon: HomeIcon,
      title: 'Full Interior Design',
      description: 'Complete transformation of your space with custom design, furniture, and finishing touches that embody luxury.',
    },
    {
      icon: Sparkles,
      title: 'Grooming Suite Design',
      description: 'Professional grooming areas with ergonomic stations, premium fixtures, and optimized workflow design.',
    },
    {
      icon: Box,
      title: 'Retail Space Planning',
      description: 'Strategic product displays and merchandising solutions that enhance customer experience and boost sales.',
    },
    {
      icon: Heart,
      title: 'Spa & Wellness Areas',
      description: 'Serene relaxation zones with calming aesthetics, premium treatment rooms, and luxury amenities.',
    },
  ]

  return (
    <section id="services" className="section-py bg-cream grid-pattern">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-gold text-sm tracking-[0.3em] font-cormorant">OUR EXPERTISE</span>
          <h2 className="font-playfair text-4xl md:text-5xl text-walnut mt-4 mb-6">Premium Services</h2>
          <div className="gold-line w-24 mx-auto mb-6" />
          <p className="text-charcoal/70 max-w-2xl mx-auto">
            We specialize in creating extraordinary spaces that combine functionality with luxury aesthetics.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="card-luxury bg-taupe p-8 text-center group"
            >
              <div className="w-16 h-16 mx-auto mb-6 bg-gold/10 rounded-full flex items-center justify-center group-hover:bg-gold transition-colors">
                <service.icon className="text-gold group-hover:text-cream transition-colors" size={28} />
              </div>
              <h3 className="font-playfair text-xl text-walnut mb-4">{service.title}</h3>
              <p className="text-charcoal/70 text-sm leading-relaxed mb-6">
                {service.description}
              </p>
              <a href="#contact" className="inline-flex items-center text-gold text-sm tracking-wider hover:text-walnut transition-colors">
                Learn More <ArrowRight size={16} className="ml-2" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Portfolio Section
function Portfolio() {
  const projects = [
    {
      title: 'Royal Paws Salon',
      location: 'Beverly Hills, CA',
      image: 'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&q=80&w=800',
    },
    {
      title: 'The Luxury Dog',
      location: 'Manhattan, NY',
      image: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&q=80&w=800',
    },
    {
      title: 'Paws & Co. Boutique',
      location: 'Miami, FL',
      image: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&q=80&w=800',
    },
    {
      title: 'Bark Avenue Grooming',
      location: 'Chicago, IL',
      image: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&q=80&w=800',
    },
    {
      title: 'The Pampered Pup',
      location: 'San Francisco, CA',
      image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&q=80&w=800',
    },
    {
      title: 'Elite Pet Suites',
      location: 'Austin, TX',
      image: 'https://images.unsplash.com/photo-1518882605630-8eb582dd4b5d?auto=format&fit=crop&q=80&w=800',
    },
  ]

  return (
    <section id="portfolio" className="section-py bg-taupe">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-gold text-sm tracking-[0.3em] font-cormorant">OUR WORK</span>
          <h2 className="font-playfair text-4xl md:text-5xl text-walnut mt-4 mb-6">Featured Projects</h2>
          <div className="gold-line w-24 mx-auto mb-6" />
          <p className="text-charcoal/70 max-w-2xl mx-auto">
            Explore our portfolio of stunning dog shop interiors that redefine luxury pet care spaces.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative overflow-hidden cursor-pointer"
            >
              <div className="img-zoom aspect-[4/3]">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Overlay */}
              <div className="absolute inset-0 bg-walnut/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="text-center text-cream">
                  <h3 className="font-playfair text-2xl mb-2">{project.title}</h3>
                  <p className="text-cream/70 text-sm">{project.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Philosophy Section
function Philosophy() {
  const stats = [
    { value: '50+', label: 'Projects Completed' },
    { value: '10+', label: 'Years Experience' },
    { value: '100%', label: 'Client Satisfaction' },
    { value: '15', label: 'Design Awards' },
  ]

  return (
    <section id="about" className="section-py bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <img
              src="https://images.unsplash.com/photo-1586671267731-da2cf3ceeb80?auto=format&fit=crop&q=80&w=800"
              alt="Luxury dog interior"
              className="w-full h-[500px] object-cover rounded-lg"
            />
            <div className="absolute -bottom-8 -right-8 bg-gold p-8 max-w-xs hidden lg:block">
              <p className="font-cormorant text-walnut text-lg italic">
                "Create an atmosphere that feels more like a boutique hotel than a pet store."
              </p>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-gold text-sm tracking-[0.3em] font-cormorant">OUR PHILOSOPHY</span>
            <h2 className="font-playfair text-4xl md:text-5xl text-walnut mt-4 mb-6">
              Designing Spaces with Purpose
            </h2>
            <div className="gold-line w-24 mb-6" />
            
            <div className="space-y-6 text-charcoal/70">
              <p>
                At Pawluxe Interiors, we believe every dog deserves a space that exudes comfort, luxury, and care. Our design philosophy centers on creating environments that feel more like a boutique hotel than a traditional pet facility.
              </p>
              <p>
                We combine timeless elegance with functional design, ensuring every space serves both pets and their owners. From custom millwork to premium materials, every detail is carefully considered.
              </p>
              <p>
                Our approach focuses on warm neutrals, rich wood tones, and sophisticated gold accents that create an inviting atmosphere while maintaining the highest standards of functionality.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-10">
              {stats.map((stat, index) => (
                <div key={stat.label} className="text-center">
                  <div className="font-playfair text-3xl md:text-4xl text-gold mb-1">{stat.value}</div>
                  <div className="text-charcoal/60 text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// Materials Section
function Materials() {
  const materials = [
    {
      name: 'Italian Marble',
      description: 'Reception areas and feature surfaces',
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=400',
    },
    {
      name: 'Walnut Millwork',
      description: 'Custom cabinetry and shelving',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&q=80&w=400',
    },
    {
      name: 'Brushed Brass',
      description: 'Hardware and fixtures',
      image: 'https://images.unsplash.com/photo-1556906781-9a412961c28e?auto=format&fit=crop&q=80&w=400',
    },
    {
      name: 'Velvet Upholstery',
      description: 'Premium seating and decor',
      image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=400',
    },
  ]

  return (
    <section className="section-py bg-walnut">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-gold text-sm tracking-[0.3em] font-cormorant">QUALITY MATERIALS</span>
          <h2 className="font-playfair text-4xl md:text-5xl text-cream mt-4 mb-6">Premium Finishes</h2>
          <div className="gold-line w-24 mx-auto mb-6" />
          <p className="text-cream/70 max-w-2xl mx-auto">
            We source only the finest materials to ensure lasting beauty and durability.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {materials.map((material, index) => (
            <motion.div
              key={material.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <div className="overflow-hidden mb-4">
                <img
                  src={material.image}
                  alt={material.name}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="font-playfair text-xl text-cream mb-1">{material.name}</h3>
              <p className="text-cream/60 text-sm">{material.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Testimonials Section
function Testimonials() {
  const testimonials = [
    {
      name: 'Sarah Mitchell',
      role: 'Owner, Royal Paws Salon',
      text: 'Pawluxe transformed our space into a luxurious retreat. Our clients are amazed by the elegant design, and our staff loves working in such a beautiful environment.',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100',
      rating: 5,
    },
    {
      name: 'Michael Chen',
      role: 'Director, The Luxury Dog',
      text: 'The attention to detail was exceptional. They understood our vision and created a space that exceeds all expectations. Highly recommended!',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100',
      rating: 5,
    },
    {
      name: 'Emma Rodriguez',
      role: 'Founder, Paws & Co. Boutique',
      text: 'Our retail space has never looked better. Sales have increased since the redesign, and customers spend more time browsing thanks to the beautiful display areas.',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100',
      rating: 5,
    },
  ]

  return (
    <section className="section-py bg-taupe">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-gold text-sm tracking-[0.3em] font-cormorant">TESTIMONIALS</span>
          <h2 className="font-playfair text-4xl md:text-5xl text-walnut mt-4 mb-6">Client Stories</h2>
          <div className="gold-line w-24 mx-auto mb-6" />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-cream p-8 shadow-lg"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="text-gold fill-gold" size={18} />
                ))}
              </div>
              <p className="text-charcoal/70 mb-6 italic font-cormorant text-lg">
                "{testimonial.text}"
              </p>
              <div className="flex items-center gap-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <div className="font-playfair text-walnut">{testimonial.name}</div>
                  <div className="text-charcoal/60 text-sm">{testimonial.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Contact Section
function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: '',
    message: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log('Form submitted:', formData)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <section id="contact" className="section-py bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-gold text-sm tracking-[0.3em] font-cormorant">GET IN TOUCH</span>
            <h2 className="font-playfair text-4xl md:text-5xl text-walnut mt-4 mb-6">Start Your Project</h2>
            <div className="gold-line w-24 mb-8" />
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-charcoal/70 text-sm mb-2">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-taupe border-0 px-4 py-3 focus:ring-2 focus:ring-gold focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-charcoal/70 text-sm mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-taupe border-0 px-4 py-3 focus:ring-2 focus:ring-gold focus:outline-none"
                    required
                  />
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-charcoal/70 text-sm mb-2">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full bg-taupe border-0 px-4 py-3 focus:ring-2 focus:ring-gold focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-charcoal/70 text-sm mb-2">Project Type</label>
                  <select
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleChange}
                    className="w-full bg-taupe border-0 px-4 py-3 focus:ring-2 focus:ring-gold focus:outline-none"
                  >
                    <option value="">Select type</option>
                    <option value="full">Full Interior Design</option>
                    <option value="grooming">Grooming Suite</option>
                    <option value="retail">Retail Space</option>
                    <option value="spa">Spa & Wellness</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-charcoal/70 text-sm mb-2">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  className="w-full bg-taupe border-0 px-4 py-3 focus:ring-2 focus:ring-gold focus:outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                className="btn-gold bg-walnut text-cream px-8 py-4 tracking-wider hover:bg-gold transition-colors w-full md:w-auto"
              >
                Send Message
              </button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:pl-16"
          >
            <div className="bg-taupe p-10 h-full">
              <h3 className="font-playfair text-2xl text-walnut mb-8">Contact Information</h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-gold" size={20} />
                  </div>
                  <div>
                    <div className="font-medium text-walnut mb-1">Address</div>
                    <div className="text-charcoal/70">
                      123 Luxury Lane, Suite 100<br />
                      Beverly Hills, CA 90210
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="text-gold" size={20} />
                  </div>
                  <div>
                    <div className="font-medium text-walnut mb-1">Phone</div>
                    <div className="text-charcoal/70">+1 (310) 555-0123</div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail className="text-gold" size={20} />
                  </div>
                  <div>
                    <div className="font-medium text-walnut mb-1">Email</div>
                    <div className="text-charcoal/70">hello@pawluxeinteriors.com</div>
                  </div>
                </div>
              </div>

              <div className="mt-10 pt-10 border-t border-charcoal/10">
                <div className="font-medium text-walnut mb-4">Follow Us</div>
                <div className="flex gap-4">
                  <a href="#" className="w-10 h-10 bg-walnut text-cream rounded-full flex items-center justify-center hover:bg-gold transition-colors">
                    <Instagram size={18} />
                  </a>
                  <a href="#" className="w-10 h-10 bg-walnut text-cream rounded-full flex items-center justify-center hover:bg-gold transition-colors">
                    <Facebook size={18} />
                  </a>
                  <a href="#" className="w-10 h-10 bg-walnut text-cream rounded-full flex items-center justify-center hover:bg-gold transition-colors">
                    <Linkedin size={18} />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// Footer
function Footer() {
  return (
    <footer className="bg-walnut py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="font-playfair text-3xl text-cream mb-4">PAWLUXE</div>
            <p className="text-cream/60 max-w-sm">
              Creating luxurious spaces for discerning dogs and their owners. Where elegance meets the art of pet care.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-playfair text-lg text-cream mb-4">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#services" className="text-cream/60 hover:text-gold transition-colors">Services</a></li>
              <li><a href="#portfolio" className="text-cream/60 hover:text-gold transition-colors">Portfolio</a></li>
              <li><a href="#about" className="text-cream/60 hover:text-gold transition-colors">About</a></li>
              <li><a href="#contact" className="text-cream/60 hover:text-gold transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-playfair text-lg text-cream mb-4">Hours</h4>
            <ul className="space-y-2 text-cream/60">
              <li>Monday - Friday: 9am - 6pm</li>
              <li>Saturday: 10am - 4pm</li>
              <li>Sunday: Closed</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-cream/10 mt-12 pt-8 text-center text-cream/40 text-sm">
          © 2024 Pawluxe Interiors. All rights reserved.
        </div>
      </div>
    </footer>
  )
}

// Main Page Component
export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Services />
      <Portfolio />
      <Philosophy />
      <Materials />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  )
}