import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('autores')
export class Autor {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 200 })
  name: string;

  @Column({ type: 'integer' })
  age: number;
}
