import { Test, TestingModule } from '@nestjs/testing';
import { AppModule } from './app.module';
import { UserModule } from './user/user.module';

describe('AppModule', () => {
  let module: TestingModule;

  beforeEach(async () => {
    module = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
  });

  it('should be defined', () => {
    expect(module).toBeDefined();
  });

  it('should import UserModule', () => {
    const userModule = module.get(UserModule, { strict: false });
    expect(userModule).toBeDefined();
  });

  it('should have all required providers', () => {
    // Test that the module can be instantiated without errors
    expect(() => module.createNestApplication()).not.toThrow();
  });

  it('should be able to create a complete application context', async () => {
    const app = module.createNestApplication();
    await app.init();
    
    expect(app).toBeDefined();
    expect(app.getHttpAdapter()).toBeDefined();
    
    await app.close();
  });
});
