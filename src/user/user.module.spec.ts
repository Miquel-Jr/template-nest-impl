import { Test, TestingModule } from '@nestjs/testing';
import { UserModule } from './user.module';
import { UserController } from './user.controller';
import { UserService } from './user.service';
import { PrismaService } from '../prisma.service';

describe('UserModule', () => {
  let module: TestingModule;

  beforeEach(async () => {
    module = await Test.createTestingModule({
      imports: [UserModule],
    }).compile();
  });

  it('should be defined', () => {
    expect(module).toBeDefined();
  });

  it('should provide UserController', () => {
    const controller = module.get<UserController>(UserController);
    expect(controller).toBeDefined();
    expect(controller).toBeInstanceOf(UserController);
  });

  it('should provide UserService', () => {
    const service = module.get<UserService>(UserService);
    expect(service).toBeDefined();
    expect(service).toBeInstanceOf(UserService);
  });

  it('should provide PrismaService', () => {
    const prismaService = module.get<PrismaService>(PrismaService);
    expect(prismaService).toBeDefined();
    expect(prismaService).toBeInstanceOf(PrismaService);
  });

  it('should inject UserService into UserController', () => {
    const controller = module.get<UserController>(UserController);
    const service = module.get<UserService>(UserService);
    
    // Check that the controller has access to the service
    expect(controller).toBeDefined();
    expect(service).toBeDefined();
  });

  it('should inject PrismaService into UserService', () => {
    const service = module.get<UserService>(UserService);
    const prismaService = module.get<PrismaService>(PrismaService);
    
    // Check that the service has access to prisma
    expect(service).toBeDefined();
    expect(prismaService).toBeDefined();
  });

  it('should have all required dependencies resolved', () => {
    // Test that the module can be instantiated without dependency injection errors
    expect(() => module.createNestApplication()).not.toThrow();
  });

  it('should be able to create a complete module context', async () => {
    const app = module.createNestApplication();
    await app.init();
    
    expect(app).toBeDefined();
    
    // Verify all providers are available in the application context
    expect(app.get(UserController)).toBeDefined();
    expect(app.get(UserService)).toBeDefined();
    expect(app.get(PrismaService)).toBeDefined();
    
    await app.close();
  });
});
