'use client'

import { useState } from 'react'
import { Phone, MessageCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

interface FormTabsProps {
  children?: React.ReactNode
}

export default function FormTabs({ children }: FormTabsProps) {
  const [activeTab, setActiveTab] = useState<'estimate' | 'call'>('estimate')

  return (
    <div className="w-full">
      {/* Tab Navigation */}
      <div className="flex mb-6 bg-brand-black2/50 rounded-xl p-1">
        <button
          onClick={() => setActiveTab('estimate')}
          className={cn(
            'flex-1 flex items-center justify-center py-3 px-4 rounded-lg font-medium transition-all duration-200',
            activeTab === 'estimate'
              ? 'bg-brand-red text-brand-white'
              : 'text-gray-400 hover:text-brand-white'
          )}
        >
          <MessageCircle className="h-4 w-4 mr-2" />
          Book Estimate
        </button>
        <button
          onClick={() => setActiveTab('call')}
          className={cn(
            'flex-1 flex items-center justify-center py-3 px-4 rounded-lg font-medium transition-all duration-200',
            activeTab === 'call'
              ? 'bg-brand-red text-brand-white'
              : 'text-gray-400 hover:text-brand-white'
          )}
        >
          <Phone className="h-4 w-4 mr-2" />
          Request Call
        </button>
      </div>

      {/* Tab Content */}
      <div className="min-h-[400px]">
        {activeTab === 'estimate' && (
          <div className="animate-in fade-in-50 duration-300">
            {children || (
              <div className="space-y-6">
                <div className="text-center mb-8">
                  <h3 className="font-heading text-2xl font-semibold text-brand-white mb-2">
                    Book Your Estimate
                  </h3>
                  <p className="text-gray-300">
                    Tell us about your vehicle and we&apos;ll provide a detailed estimate.
                  </p>
                </div>
                
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        className="w-full px-4 py-3 bg-brand-black2 border border-brand-red/20 rounded-xl text-brand-white placeholder-gray-500 focus:border-brand-red focus:outline-none transition-colors"
                        placeholder="Your full name"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        className="w-full px-4 py-3 bg-brand-black2 border border-brand-red/20 rounded-xl text-brand-white placeholder-gray-500 focus:border-brand-red focus:outline-none transition-colors"
                        placeholder="your@email.com"
                        required
                      />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        className="w-full px-4 py-3 bg-brand-black2 border border-brand-red/20 rounded-xl text-brand-white placeholder-gray-500 focus:border-brand-red focus:outline-none transition-colors"
                        placeholder="(555) 123-4567"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="vehicle" className="block text-sm font-medium text-gray-300 mb-2">
                        Vehicle (Year/Make/Model) *
                      </label>
                      <input
                        type="text"
                        id="vehicle"
                        className="w-full px-4 py-3 bg-brand-black2 border border-brand-red/20 rounded-xl text-brand-white placeholder-gray-500 focus:border-brand-red focus:outline-none transition-colors"
                        placeholder="2023 Ferrari 488 GTB"
                        required
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label htmlFor="services" className="block text-sm font-medium text-gray-300 mb-2">
                      Services of Interest
                    </label>
                    <select
                      id="services"
                      multiple
                      className="w-full px-4 py-3 bg-brand-black2 border border-brand-red/20 rounded-xl text-brand-white focus:border-brand-red focus:outline-none transition-colors"
                    >
                      <option value="paint-correction">Paint Correction</option>
                      <option value="ceramic-coating">Ceramic Coating</option>
                      <option value="ppf">Paint Protection Film</option>
                      <option value="interior">Interior Restoration</option>
                      <option value="wheels">Wheel & Brake Decon</option>
                      <option value="engine">Engine Bay Detail</option>
                    </select>
                  </div>
                  
                  <div>
                    <label htmlFor="notes" className="block text-sm font-medium text-gray-300 mb-2">
                      Additional Notes
                    </label>
                    <textarea
                      id="notes"
                      rows={4}
                      className="w-full px-4 py-3 bg-brand-black2 border border-brand-red/20 rounded-xl text-brand-white placeholder-gray-500 focus:border-brand-red focus:outline-none transition-colors resize-none"
                      placeholder="Tell us about your vehicle&apos;s condition, specific concerns, or any questions you have..."
                    />
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      id="consent"
                      className="mt-1 h-4 w-4 text-brand-red border-brand-red/20 rounded focus:ring-brand-red"
                      required
                    />
                    <label htmlFor="consent" className="text-sm text-gray-300">
                      I consent to being contacted by JVR Detailing regarding my estimate request. *
                    </label>
                  </div>
                  
                  <button
                    type="submit"
                    className="w-full bg-brand-red hover:bg-brand-red-dark text-brand-white font-semibold py-4 px-6 rounded-xl transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-brand-red focus:ring-offset-2 focus:ring-offset-brand-black"
                  >
                    Request Estimate
                  </button>
                </form>
              </div>
            )}
          </div>
        )}
        
        {activeTab === 'call' && (
          <div className="animate-in fade-in-50 duration-300">
            <div className="text-center py-12">
              <Phone className="h-16 w-16 text-brand-red mx-auto mb-4" />
              <h3 className="font-heading text-2xl font-semibold text-brand-white mb-4">
                Request a Call
              </h3>
              <p className="text-gray-300 mb-6 max-w-md mx-auto">
                Prefer to speak directly? Leave your details and we&apos;ll call you back within 2 hours during business hours.
              </p>
              <div className="space-y-4 max-w-md mx-auto">
                <div>
                  <label htmlFor="call-name" className="block text-sm font-medium text-gray-300 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="call-name"
                    className="w-full px-4 py-3 bg-brand-black2 border border-brand-red/20 rounded-xl text-brand-white placeholder-gray-500 focus:border-brand-red focus:outline-none transition-colors"
                    placeholder="Your full name"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="call-phone" className="block text-sm font-medium text-gray-300 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="call-phone"
                    className="w-full px-4 py-3 bg-brand-black2 border border-brand-red/20 rounded-xl text-brand-white placeholder-gray-500 focus:border-brand-red focus:outline-none transition-colors"
                    placeholder="(555) 123-4567"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="call-vehicle" className="block text-sm font-medium text-gray-300 mb-2">
                    Vehicle
                  </label>
                  <input
                    type="text"
                    id="call-vehicle"
                    className="w-full px-4 py-3 bg-brand-black2 border border-brand-red/20 rounded-xl text-brand-white placeholder-gray-500 focus:border-brand-red focus:outline-none transition-colors"
                    placeholder="2023 Ferrari 488 GTB"
                  />
                </div>
                <div>
                  <label htmlFor="call-message" className="block text-sm font-medium text-gray-300 mb-2">
                    Preferred Call Time
                  </label>
                  <select
                    id="call-message"
                    className="w-full px-4 py-3 bg-brand-black2 border border-brand-red/20 rounded-xl text-brand-white focus:border-brand-red focus:outline-none transition-colors"
                  >
                    <option value="">Select preferred time</option>
                    <option value="morning">Morning (8 AM - 12 PM)</option>
                    <option value="afternoon">Afternoon (12 PM - 5 PM)</option>
                    <option value="evening">Evening (5 PM - 7 PM)</option>
                    <option value="anytime">Anytime</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="w-full bg-brand-red text-brand-white py-3 px-6 rounded-xl font-semibold hover:bg-brand-redDark transition-colors duration-200"
                >
                  Request Call Back
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
