export interface AppUser{
  id:number,
  email:string|null;
  displayName:string|null;
  role:string;
  employee:string|null;
  team:string|null;
  isActive:boolean;
  lastLoginedAt:Date;
}
