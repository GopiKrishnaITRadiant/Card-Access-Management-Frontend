export type CardStatus = "Active" | "Pending" | "Revoked";

export interface AccessCard {
  id: string;
  name: string;
  email: string;
  initials: string;
  access: string;
  status: CardStatus;
  lastUsed: string;
}
