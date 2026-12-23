import { AutorLibro } from '#app/libros/entities/autor-libro.entity.js';
import { Column, Entity, PrimaryGeneratedColumn, OneToMany } from 'typeorm';

@Entity('libros')
export class Libro {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 150 })
  titulo: string;

  @Column({ type: 'date', name: 'fecha_publicacion' })
  fechaPublicacion: string;

  @OneToMany(() => AutorLibro, (autorLibro) => autorLibro.libro)
  autorLibros: AutorLibro[];
}
