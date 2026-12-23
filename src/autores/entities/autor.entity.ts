import { AutorLibro } from '#app/libros/entities/autor-libro.entity.js';
import { Column, Entity, PrimaryGeneratedColumn, OneToMany } from 'typeorm';

@Entity('autores')
export class Autor {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 200 })
  name: string;

  @Column({ type: 'integer' })
  age: number;

  @OneToMany(() => AutorLibro, (autorLibro) => autorLibro.autor)
  autorLibros: AutorLibro[];
}
