import { ComponentType } from 'react'
import {
  Gavel,
  Shield,
  Scale,
  Briefcase,
  BookOpen,
  CheckCircle2,
  Star,
  PhoneCall,
  Mail,
  MapPin,
  Clock3,
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
} from 'lucide-react'
import { IconName } from '../../types/cms'
import { cn } from '../../lib/cn'

const iconMap: Record<IconName, ComponentType<{ className?: string }>> = {
  gavel: Gavel,
  shield: Shield,
  scale: Scale,
  briefcase: Briefcase,
  book: BookOpen,
  check: CheckCircle2,
  phone: PhoneCall,
  mail: Mail,
  map: MapPin,
  clock: Clock3,
  star: Star,
  'arrow-right': ArrowRight,
  'arrow-up-right': ArrowUpRight,
  menu: Menu,
  close: X,
}

interface IconProps {
  name: IconName
  className?: string
}

export default function Icon({ name, className }: IconProps) {
  const IconComponent = iconMap[name]
  return <IconComponent className={cn('h-5 w-5', className)} />
}
