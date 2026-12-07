export type StatTone = "brand" | "warning" | "success";

export interface Stat {
  label: string;
  value: string;
  note: string;
  icon: string;
  tone: StatTone;
}
