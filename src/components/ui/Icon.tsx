import {
  Stethoscope,
  Pickaxe,
  CircleDot,
  Sparkles,
  Brain,
  Baby,
  Siren,
  Gem,
  ClipboardCheck,
  ShieldCheck,
  Crown,
  Wallet,
  Award,
  MapPin,
  Users,
  MessageCircle,
  Microscope,
  Navigation,
  Phone,
  Star,
  Clock,
  Check,
  ArrowRight,
  Smile,
  HeartHandshake,
  MessageSquare,
  Sparkle,
  Syringe,
  Grid2x2,
  GraduationCap,
  type LucideIcon,
} from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  Stethoscope,
  Pickaxe,
  CircleDot,
  Sparkles,
  Brain,
  Baby,
  Siren,
  Gem,
  ClipboardCheck,
  ShieldCheck,
  Crown,
  Wallet,
  Award,
  MapPin,
  Users,
  MessageCircle,
  Microscope,
  Navigation,
  Phone,
  Star,
  Clock,
  Check,
  ArrowRight,
  Smile,
  HeartHandshake,
  MessageSquare,
  Sparkle,
  Syringe,
  Grid2x2,
  GraduationCap,
};

export function Icon({
  name,
  className,
  strokeWidth = 1.75,
}: {
  name: string;
  className?: string;
  strokeWidth?: number;
}) {
  const Cmp = ICONS[name] ?? CircleDot;
  return <Cmp className={className} strokeWidth={strokeWidth} aria-hidden />;
}
