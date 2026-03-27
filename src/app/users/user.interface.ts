export interface User {
  id?: string;
  name: string;
  phonenumber?: string;
  email: string;
  role: 'manager' | 'warden';
  dob?: Date;
  dateJoined?: Date;
  lastUpdated?: Date;
}