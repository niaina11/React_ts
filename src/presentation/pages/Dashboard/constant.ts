// src/pages/home/constant.ts
import { Baby, Skull, Users } from 'lucide-react';

export const DASHBOARD_CARD_DATA = [
  {
    id: 1,
    title: "Naissances",
    value: "1,284",
    percentage: 12,
    icon: Baby,
    valueColor: "text-orange-600",
    shadowColor: "shadow-orange-100",
  },
  {
    id: 2,
    title: "Décès",
    value: "432",
    percentage: 5,
    icon: Skull,
    valueColor: "text-slate-700",
    shadowColor: "shadow-slate-100",
  },
  {
    id: 3,
    title: "Mariages",
    value: "156",
    percentage: 8,
    icon: Users,
    valueColor: "text-blue-600",
    shadowColor: "shadow-blue-100",
  }
];