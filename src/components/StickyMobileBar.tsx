'use client'

import { useState, useEffect } from 'react'
import { Phone, MessageCircle } from 'lucide-react'
import CTAButton from './CTAButton'

export default function StickyMobileBar() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      // Show after scrolling down 300px
      setIsVisible(window.scrollY > 300)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToContact = () => {
    const element = document.querySelector('#contact')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  if (!isVisible) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 lg:hidden">
      <div className="bg-brand-black/95 backdrop-blur-md border-t border-brand-red/20 p-4">
        <div className="flex items-center justify-between max-w-sm mx-auto space-x-3">
          <CTAButton
            onClick={scrollToContact}
            size="sm"
            className="flex-1"
          >
            <MessageCircle className="h-4 w-4 mr-2" />
            Book Estimate
          </CTAButton>
          
          <a
            href="tel:+1555-JVR-DETAIL"
            className="flex items-center justify-center px-4 py-2 bg-brand-red text-brand-white rounded-lg hover:bg-brand-redDark transition-colors duration-200"
          >
            <Phone className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  )
}

