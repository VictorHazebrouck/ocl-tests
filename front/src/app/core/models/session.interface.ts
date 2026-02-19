export interface Session {
  id?: number; // @TODO, CREATE PROPER VARATION WITH OR WITHOUT ID
  name: string;
  description: string;
  date: Date;
  teacher_id: number;
  users: number[];
  createdAt?: Date;
  updatedAt?: Date;
}
