import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';

// Mock NestFactory
jest.mock('@nestjs/core', () => ({
  NestFactory: {
    create: jest.fn(),
  },
}));

// Mock Swagger
jest.mock('@nestjs/swagger', () => ({
  DocumentBuilder: jest.fn(),
  SwaggerModule: {
    createDocument: jest.fn(),
    setup: jest.fn(),
  },
}));

// Mock console.log
const consoleSpy = jest.spyOn(console, 'log').mockImplementation();

describe('main.ts', () => {
  let mockApp: any;

  beforeEach(() => {
    jest.clearAllMocks();
    
    mockApp = {
      setGlobalPrefix: jest.fn(),
      listen: jest.fn(),
      getHttpAdapter: jest.fn(),
    };

    (NestFactory.create as jest.Mock).mockResolvedValue(mockApp);
    (DocumentBuilder as jest.Mock).mockImplementation(() => ({
      setTitle: jest.fn().mockReturnThis(),
      setDescription: jest.fn().mockReturnThis(),
      setVersion: jest.fn().mockReturnThis(),
      addBearerAuth: jest.fn().mockReturnThis(),
      build: jest.fn().mockReturnValue({}),
    }));
    (SwaggerModule.createDocument as jest.Mock).mockReturnValue({});
    (SwaggerModule.setup as jest.Mock).mockImplementation(() => {});
    mockApp.listen.mockResolvedValue(undefined);
  });

  afterEach(() => {
    consoleSpy.mockClear();
  });

  afterAll(() => {
    consoleSpy.mockRestore();
  });

  it('should bootstrap the application successfully', async () => {
    // Import and execute the bootstrap function
    const mainModule = await import('./main');
    
    await mainModule.bootstrap();

    expect(NestFactory.create).toHaveBeenCalledWith(AppModule);
    expect(mockApp.setGlobalPrefix).toHaveBeenCalledWith('api/v1');
    expect(mockApp.listen).toHaveBeenCalledWith(3000);
  });

  it('should configure Swagger documentation', async () => {
    const mainModule = await import('./main');
    
    await mainModule.bootstrap();

    expect(DocumentBuilder).toHaveBeenCalled();
    expect(SwaggerModule.createDocument).toHaveBeenCalledWith(mockApp, {}, {});
    expect(SwaggerModule.setup).toHaveBeenCalledWith('docs', mockApp, {}, {
      swaggerOptions: { persistAuthorization: true },
    });
  });

  it('should log startup messages', async () => {
    const mainModule = await import('./main');
    
    await mainModule.bootstrap();

    expect(consoleSpy).toHaveBeenCalledWith('Swagger: http://localhost:3000/docs');
    expect(consoleSpy).toHaveBeenCalledWith('GraphQL: http://localhost:3000/graphql');
  });

  it('should handle application startup errors', async () => {
    const error = new Error('Startup failed');
    (NestFactory.create as jest.Mock).mockRejectedValue(error);

    const mainModule = await import('./main');
    
    await expect(mainModule.bootstrap()).rejects.toThrow('Startup failed');
  });

  it('should handle Swagger configuration errors', async () => {
    const error = new Error('Swagger config failed');
    (DocumentBuilder as jest.Mock).mockImplementation(() => {
      throw error;
    });

    const mainModule = await import('./main');
    
    await expect(mainModule.bootstrap()).rejects.toThrow('Swagger config failed');
  });

  it('should handle server listen errors', async () => {
    const error = new Error('Port already in use');
    mockApp.listen.mockRejectedValue(error);

    const mainModule = await import('./main');
    
    await expect(mainModule.bootstrap()).rejects.toThrow('Port already in use');
  });
});
