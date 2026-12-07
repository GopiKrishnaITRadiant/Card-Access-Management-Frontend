export interface NavItem { label: string; to: string; icon: string; dot?: boolean }

export const navigation: NavItem[] = [
  { label: "Overview", to: "/", icon: "pi-th-large" },
  { label: "Access cards", to: "/cards", icon: "pi-id-card" },
  { label: "People", to: "/people", icon: "pi-users" },
  { label: "Doors & spaces", to: "/spaces", icon: "pi-building" },
  { label: "Activity log", to: "/activity", icon: "pi-clock", dot: true },
];
