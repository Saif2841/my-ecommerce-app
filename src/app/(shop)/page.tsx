// src/app/(shop)/page.tsx
'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Layers, Palette, ShieldCheck, Code, Sparkles, Zap, Star } from 'lucide-react';
import Link from 'next/link';
import React, { useRef, useState, useEffect } from 'react';

// Button component
const Button = ({ 
  children, 
  className = '', 
  size = 'md', 
  variant = 'primary',
  ...props 
}: {
  children: React.ReactNode;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'primary' | 'secondary' | 'outline';
  [key: string]: any;
}) => {
  const sizeClasses = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg'
  };
  
  const variantClasses = {
    primary: 'bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200',
    secondary: 'bg-white text-gray-700 font-semibold rounded-xl shadow-lg hover:shadow-xl border border-gray-200 hover:border-gray-300 transform hover:scale-105 transition-all duration-200',
    outline: 'bg-transparent border-2 border-white text-white hover:bg-white hover:text-gray-900 font-semibold rounded-xl transform hover:scale-105 transition-all duration-200'
  };
  
  return (
    <motion.button 
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`${sizeClasses[size]} ${variantClasses[variant]} ${className}`} 
      {...props}
    >
      {children}
    </motion.button>
  );
};

// Floating particles component
const FloatingParticles = () => {
  const particles = Array.from({ length: 30 }, (_, i) => i);
  
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((particle) => (
        <motion.div
          key={particle}
          className="absolute w-1 h-1 bg-blue-400/30 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [-20, -100],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: Math.random() * 3 + 2,
            repeat: Infinity,
            delay: Math.random() * 2,
            ease: "linear"
          }}
        />
      ))}
    </div>
  );
};

// Modern Feature Card with enhanced animations
const FeatureCard = ({
  title,
  description,
  icon,
  className,
  index,
}: {
  title: string;
  description: string;
  icon: React.ReactNode;
  className?: string;
  index: number;
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ scale: 1.02, y: -5 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className={`bg-white rounded-2xl shadow-lg p-8 group hover:shadow-2xl transition-all duration-300 ${className}`}
    >
      {/* Animated background gradient */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
        animate={{
          background: isHovered 
            ? "linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(168, 85, 247, 0.1), rgba(236, 72, 153, 0.1))"
            : "linear-gradient(135deg, rgba(243, 244, 246, 0.5), rgba(249, 250, 251, 0.5), rgba(255, 255, 255, 0.5))"
        }}
      />
      
      <div className="relative z-10">
        {/* Icon container */}
        <motion.div
          className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl mb-6 flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300"
          animate={{
            rotate: isHovered ? 360 : 0,
          }}
          transition={{ duration: 2, ease: "linear" }}
        >
          <motion.div
            animate={isHovered ? { scale: [1, 1.2, 1] } : {}}
            transition={{ duration: 0.5, repeat: isHovered ? Infinity : 0 }}
          >
            {icon}
          </motion.div>
        </motion.div>
        
        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <motion.h3 
            className="text-xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors"
            whileHover={{ scale: 1.05 }}
          >
            {title}
          </motion.h3>
          <motion.p 
            className="text-gray-600 leading-relaxed"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.3 }}
          >
            {description}
          </motion.p>
        </motion.div>
      </div>
    </motion.div>
  );
};

// Animated counter component
const AnimatedCounter = ({ end, label }: { end: number; label: string }) => {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    const timer = setInterval(() => {
      setCount(prev => {
        if (prev < end) {
          return Math.min(prev + Math.ceil(end / 50), end);
        }
        return end;
      });
    }, 50);
    
    return () => clearInterval(timer);
  }, [end]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="text-center"
    >
      <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
        {count}+
      </div>
      <div className="text-gray-600 mt-2">{label}</div>
    </motion.div>
  );
};

export default function HomePage() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.4, 1, 0.4]);

  return (
    <div ref={ref} className="relative">
      {/* Hero Section */}
      <div className="relative min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 overflow-hidden flex items-center">
        {/* Animated background elements */}
        <div className="absolute top-20 left-20 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-float-delayed" />
        
        {/* Floating particles */}
        <FloatingParticles />

        <div className="relative z-10 container mx-auto px-4 text-center">
          {/* Animated badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white px-6 py-2 rounded-full text-sm font-semibold mb-8"
          >
            <Sparkles className="w-4 h-4" />
            Revolutionary Next.js 15 E-commerce
          </motion.div>

          {/* Main heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl font-black tracking-tighter mb-8"
          >
            <span className="block bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-gradient">
              Build, Scale, Dominate
            </span>
            <span className="block mt-4 text-white">
              The Future of Commerce
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="max-w-3xl mx-auto text-xl text-white/80 mb-12 leading-relaxed"
          >
            Revolutionary Next.js 15 e-commerce platform with AI-powered features, 
            quantum-level customization, and military-grade security. 
            The future of online commerce starts here.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link href="/products">
              <Button size="lg" variant="primary">
                Explore Products
                <ArrowRight className="ml-2" size={20} />
              </Button>
            </Link>
            <Link href="/about">
              <Button size="lg" variant="outline">
                Learn More
              </Button>
            </Link>
          </motion.div>

          {/* Stats section */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto mt-16"
          >
            <AnimatedCounter end={10000} label="Happy Customers" />
            <AnimatedCounter end={500} label="Products Sold" />
            <AnimatedCounter end={99} label="Satisfaction Rate" />
          </motion.div>
        </div>
      </div>

      {/* Features Section with Bento Grid */}
      <div className="bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 py-32 relative overflow-hidden">
        {/* Background decoration */}
        <motion.div
          className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-r from-blue-200/30 to-purple-200/30 rounded-full blur-3xl"
          animate={{
            y: [0, -50, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-2 rounded-full text-sm font-semibold mb-6"
            >
              <Zap className="w-4 h-4" />
              Powered by Innovation
            </motion.div>
            
            <h2 className="text-5xl md:text-6xl font-black bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent mb-6">
              Everything You Need
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Cutting-edge features designed for the next generation of e-commerce success.
            </p>
          </motion.div>

          {/* Enhanced Bento Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <FeatureCard
              index={0}
              className="lg:col-span-2"
              title="AI-Powered Commerce + Admin"
              description="Revolutionary storefront with intelligent recommendations and an intuitive admin dashboard that predicts your business needs."
              icon={<Layers size={28} />}
            />
            <FeatureCard
              index={1}
              title="Infinite Customization"
              description="Quantum-level theming system that adapts to any brand identity with real-time preview and AI-assisted design."
              icon={<Palette size={28} />}
            />
            <FeatureCard
              index={2}
              title="Fort Knox Security"
              description="Military-grade role-based access control with biometric authentication and blockchain verification."
              icon={<ShieldCheck size={28} />}
            />
            <FeatureCard
              index={3}
              className="lg:col-span-2"
              title="Developer's Paradise"
              description="Built with quantum-clean architecture, AI-assisted code generation, and modular components that evolve with your vision."
              icon={<Code size={28} />}
            />
          </div>
        </div>
      </div>
    </div>
  );
}