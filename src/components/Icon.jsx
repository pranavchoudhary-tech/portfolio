import {
  CalendarCheck, Camera, GitMerge, Globe, KeyRound, LayoutDashboard, MapPin, MapPinOff, MessageCircle,
  MessagesSquare, Mic, Smartphone, Trophy, UserRound, Users, UtensilsCrossed, Wrench, Zap,
} from 'lucide-react'

// data files refer to icons by name, add new ones here
const icons = {
  CalendarCheck, Camera, GitMerge, Globe, KeyRound, LayoutDashboard, MapPin, MapPinOff, MessageCircle,
  MessagesSquare, Mic, Smartphone, Trophy, UserRound, Users, UtensilsCrossed, Wrench, Zap,
}

export default function Icon({ name, ...props }) {
  const Component = icons[name]
  return Component ? <Component aria-hidden="true" {...props} /> : null
}
