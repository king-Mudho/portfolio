import { Brain, GraduationCap, Smartphone, Sprout, Wallet, type LucideIcon } from 'lucide-react';
import type { Domain } from './content';

export const domainIcon: Record<Domain, LucideIcon> = {
  'AI & ML': Brain,
  'AgriTech & Research': Sprout,
  'Business & Finance': Wallet,
  Education: GraduationCap,
  Mobile: Smartphone,
};
