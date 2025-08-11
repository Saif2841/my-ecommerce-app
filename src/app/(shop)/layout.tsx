// src/app/(shop)/layout.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import Link from 'next/link';
import { Wind, Menu, X, ShoppingBag, User, Search } from 'lucide-react';
import AuthButton from '@/components/AuthButton';

// Animated navigation items
const NavItem = ({ href, children, mobile = false }: { href: string; children: React.ReactNode; mobile?: boolean }) => (
  <Link href={href}>
    <motion.div
      className={`relative group ${mobile ? 'text-white text-lg' : 'text-gray-700'}`}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <span className="relative z-10 font-medium transition-colors group-hover:text-blue-600">
        {children}
      </span>
      {!mobile && (
        <motion.div
          className="absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
          initial={{ width: 0 }}
          whileHover={{ width: '100%' }}
          transition={{ duration: 0.3 }}
        />
      )}
    </motion.div>
  </Link>
);

// Animated logo component
const AnimatedLogo = () => (
  <Link href="/">
    <motion.div 
      className="flex items-center gap-3 text-2xl font-black cursor-pointer group"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <motion.div
        className="relative"
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      >
        <Wind className="text-blue-600 group-hover:text-purple-600 transition-colors duration-300" size={32} />
        <motion.div
          className="absolute inset-0 bg-blue-600 rounded-full opacity-20 blur-sm"
          animate={{ scale: [1, 1.5, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </motion.div>
      <span className="bg-gradient-to-r from-gray-900 to-blue-600 bg-clip-text text-transparent group-hover:from-blue-600 group-hover:to-purple-600 transition-all duration-300">
        MyStore
      </span>
    </motion.div>
  </Link>
);

// Mobile menu component
const MobileMenu = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => (
  <AnimatePresence>
    {isOpen && (
      <>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
          onClick={onClose}
        />
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="fixed right-0 top-0 h-full w-80 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 z-50 p-8"
        >
          <div className="flex justify-between items-center mb-12">
            <AnimatedLogo />
            <motion.button
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              onClick={onClose}
              className="text-white hover:text-purple-300 transition-colors"
            >
              <X size={24} />
            </motion.button>
          </div>
          
          <nav className="space-y-8">
            {['Home', 'Products', 'About Us', 'Contact'].map((item, index) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <NavItem href={item === 'Home' ? '/' : `/${item.toLowerCase().replace(' ', '')}`} mobile>
                  {item}
                </NavItem>
              </motion.div>
            ))}
          </nav>
        </motion.div>
      </>
    )}
  </AnimatePresence>
);

export default function ShopLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [headerVisible, setHeaderVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const { scrollY } = useScroll();

  // Auto-hide header on scroll
  useMotionValueEvent(scrollY, "change", (latest) => {
    if (typeof window !== 'undefined') {
      if (latest > lastScrollY && latest > 100) {
        setHeaderVisible(false);
      } else {
        setHeaderVisible(true);
      }
      setLastScrollY(latest);
    }
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 text-gray-900">
      {/* Modern Header */}
      <motion.header
        initial={{ y: 0 }}
        animate={{ y: headerVisible ? 0 : -100 }}
        transition={{ duration: 0.3 }}
        className="fixed top-0 left-0 right-0 z-30 bg-white/90 backdrop-blur-lg border-b border-gray-200/50 shadow-lg"
      >
        <div className="container mx-auto flex justify-between items-center p-4">
          <AnimatedLogo />
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {['Home', 'Products', 'About Us', 'Contact'].map((item, index) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Link 
                  href={item === 'Home' ? '/' : `/${item.toLowerCase().replace(' ', '')}`}
                  className="relative group text-gray-700 font-medium hover:text-blue-600 transition-colors"
                >
                  {item}
                  <motion.div
                    className="absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
                    initial={{ width: 0 }}
                    whileHover={{ width: '100%' }}
                    transition={{ duration: 0.3 }}
                  />
                </Link>
              </motion.div>
            ))}
          </nav>
          
          {/* Action Buttons */}
          <div className="flex items-center gap-3">
            <AuthButton />
            
            {/* Mobile Menu Button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-xl flex items-center justify-center transition-colors"
            >
              <Menu size={18} className="text-gray-600" />
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <MobileMenu isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />

      {/* Main Content */}
      <main className="pt-20">
        {children}
      </main>

      {/* Modern Footer */}
      <footer className="relative bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-20 right-20 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-float-delayed" />
        </div>
        
        <div className="relative container mx-auto py-16 px-4">
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 text-2xl font-bold text-white mb-4">
              <Wind className="text-blue-400" size={28} />
              MyStore
            </div>
            <p className="text-gray-400 mb-8 max-w-md mx-auto">
              The future of commerce, built for innovators who dare to dream beyond conventional e-commerce boundaries.
            </p>
            
            {/* Social Links */}
            <div className="flex justify-center gap-4 mb-8">
              {['T', 'L', 'I'].map((letter, index) => (
                <motion.div
                  key={letter}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center cursor-pointer hover:bg-white/20 transition-colors"
                >
                  <span className="text-white font-semibold">{letter}</span>
                </motion.div>
              ))}
            </div>
          </div>
          
          {/* Copyright */}
          <div className="border-t border-white/10 pt-8 text-center">
            <p className="text-gray-400">
              &copy; 2025 MyStore. The future of commerce, engineered for excellence.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}