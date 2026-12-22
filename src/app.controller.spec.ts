import { Test, TestingModule } from '@nestjs/testing';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';

describe('AppController', () => {
  let appController: AppController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [AppService],
    }).compile();

    appController = app.get<AppController>(AppController);
  });

  describe('root', () => {
    it('returns the initial list', () => {
      expect(appController.getHello()).toEqual([
        { name: 'Gabriel', age: 17 },
        { name: 'Felipe', age: 20 },
      ]);
    });
  });
});
