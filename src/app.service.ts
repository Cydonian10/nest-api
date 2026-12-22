import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  public autores = [
    {
      name: 'Gabriel',
      age: 17,
    },
    {
      name: 'Felipe',
      age: 20,
    },
  ];

  getHello() {
    return this.autores;
  }
}
