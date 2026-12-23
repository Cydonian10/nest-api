import { Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('autor-libros')
export class AutorLibro {
  @PrimaryGeneratedColumn()
  id: number;
}
