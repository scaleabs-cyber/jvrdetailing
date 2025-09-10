import Image from 'next/image'
import { Star } from 'lucide-react'

interface ReviewCardProps {
  name: string
  vehicle: string
  rating: number
  review: string
  avatar: string
  avatarAlt: string
}

export default function ReviewCard({
  name,
  vehicle,
  rating,
  review,
  avatar,
  avatarAlt,
}: ReviewCardProps) {
  return (
    <div className="bg-brand-black2/50 backdrop-blur-sm border border-brand-red/20 rounded-2xl p-6 hover:border-brand-red/40 transition-all duration-300">
      <div className="flex items-center mb-4">
        <div className="relative h-12 w-12 rounded-full overflow-hidden mr-4 bg-gradient-to-br from-gray-600 to-gray-800 flex items-center justify-center">
          <span className="text-white font-semibold text-sm">
            {name.split(' ').map(n => n[0]).join('')}
          </span>
        </div>
        <div>
          <h4 className="font-heading font-semibold text-brand-white">
            {name}
          </h4>
          <p className="text-sm text-gray-400">
            {vehicle}
          </p>
        </div>
      </div>
      
      <div className="flex items-center mb-4">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`h-4 w-4 ${
              i < rating
                ? 'text-yellow-400 fill-current'
                : 'text-gray-600'
            }`}
          />
        ))}
      </div>
      
      <blockquote className="text-gray-300 leading-relaxed italic">
        &ldquo;{review}&rdquo;
      </blockquote>
    </div>
  )
}
