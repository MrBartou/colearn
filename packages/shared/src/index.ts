export interface IUser {
  id: string;
  email: string;
  role: 'student' | 'mentor';
}