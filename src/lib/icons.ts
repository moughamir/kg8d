import {
  Target,
  Leaf,
  Crosshair,
  Clock,
  RefreshCw,
  Layers,
  Compass,
  Twitter,
  Github,
  Linkedin,
  ArrowRight,
  Terminal,
  ChevronDown,
  Menu,
  X,
  type LucideIcon,
} from "lucide-react";

export const iconMap: Record<string, LucideIcon> = {
  Target,
  Leaf,
  Crosshair,
  Clock,
  RefreshCw,
  Layers,
  Compass,
  Twitter,
  Github,
  Linkedin,
  ArrowRight,
  Terminal,
  ChevronDown,
  Menu,
  X,
};

export function getIcon(name: string, fallback: LucideIcon = Terminal): LucideIcon {
  return iconMap[name] || fallback;
}
