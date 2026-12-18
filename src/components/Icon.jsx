import {
  BedDouble, CodeXml, Code2, Cpu, Database, GitBranch, Globe, GraduationCap, Layers, MapPin,
  MessageCircle, Mic, Rocket, Scissors, Send, ShoppingBag, Store, TrendingUp, Trophy, Users,
  UtensilsCrossed, Wrench,
} from 'lucide-react'

// data files refer to icons by name, add new ones here
const icons = {
  BedDouble, CodeXml, Code2, Cpu, Database, GitBranch, Globe, GraduationCap, Layers, MapPin,
  MessageCircle, Mic, Rocket, Scissors, Send, ShoppingBag, Store, TrendingUp, Trophy, Users,
  UtensilsCrossed, Wrench,
}

export default function Icon({ name, ...props }) {
  const Component = icons[name]
  return Component ? <Component aria-hidden="true" {...props} /> : null
}
