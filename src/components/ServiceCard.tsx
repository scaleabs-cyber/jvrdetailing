import Image from 'next/image'
import { LucideIcon } from 'lucide-react'
import CTAButton from './CTAButton'

interface ServiceCardProps {
  icon: LucideIcon
  title: string
  description: string
  image: string
  imageAlt: string
  features: string[]
  learnMoreHref: string
}

export default function ServiceCard({
  icon: Icon,
  title,
  description,
  image,
  imageAlt,
  features,
  learnMoreHref,
}: ServiceCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-2xl bg-brand-black2 border border-brand-red/10 hover:border-brand-red/30 transition-all duration-300 hover:shadow-soft">
      <div className="aspect-[4/3] relative overflow-hidden">
        <div className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
          <div className="text-center">
            <Icon className="h-16 w-16 text-brand-red mx-auto mb-2" />
            <p className="text-gray-400 text-sm">{title}</p>
          </div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-brand-black/80 via-transparent to-transparent" />
        <div className="absolute top-4 left-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-red/90 backdrop-blur-sm">
            <Icon className="h-6 w-6 text-brand-white" />
          </div>
        </div>
      </div>
      
      <div className="p-6">
        <h3 className="font-heading text-xl font-semibold text-brand-white mb-2">
          {title}
        </h3>
        <p className="text-gray-300 mb-4 leading-relaxed">
          {description}
        </p>
        
        <ul className="space-y-2 mb-6">
          {features.map((feature, index) => (
            <li key={index} className="flex items-center text-sm text-gray-400">
              <div className="h-1.5 w-1.5 bg-brand-red rounded-full mr-3 flex-shrink-0" />
              {feature}
            </li>
          ))}
        </ul>
        
        <CTAButton
          href={learnMoreHref}
          variant="outline"
          size="sm"
          className="w-full"
        >
          Learn More
        </CTAButton>
      </div>
    </div>
  )
}

