import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  Unique,
} from 'typeorm';
import type { Relation } from 'typeorm';
import { Autor } from '#app/autores/entities/autor.entity.js';
import { Libro } from '#app/libros/entities/libro.entity.js';

@Entity('autor-libros')
@Unique(['autor', 'libro'])
export class AutorLibro {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Autor, (autor) => autor.autorLibros, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'autor_id' })
  autor: Relation<Autor>;

  @ManyToOne(() => Libro, (libro) => libro.autorLibros, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'libro_id' })
  libro: Relation<Libro>;

  @Column({ type: 'integer' })
  orden: number;
}
