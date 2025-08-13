import { Test, TestingModule } from '@nestjs/testing';
import { PrismaService } from './prisma.service';
import { PrismaClient } from '@prisma/client';

// Mock PrismaClient
jest.mock('@prisma/client', () => {
  const mockPrismaClient = {
    $connect: jest.fn(),
    $disconnect: jest.fn(),
    user: {
      findMany: jest.fn(),
      findUnique: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    },
  };
  return {
    PrismaClient: jest.fn(() => mockPrismaClient),
  };
});

describe('PrismaService', () => {
  let service: PrismaService;
  let mockPrismaClient: any;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PrismaService],
    }).compile();

    service = module.get<PrismaService>(PrismaService);
    mockPrismaClient = service;
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('onModuleInit', () => {
    it('should connect to the database', async () => {
      mockPrismaClient.$connect.mockResolvedValue(undefined);

      await service.onModuleInit();

      expect(mockPrismaClient.$connect).toHaveBeenCalledWith();
    });

    it('should handle connection errors', async () => {
      const error = new Error('Connection failed');
      mockPrismaClient.$connect.mockRejectedValue(error);

      await expect(service.onModuleInit()).rejects.toThrow('Connection failed');
      expect(mockPrismaClient.$connect).toHaveBeenCalledWith();
    });
  });

  describe('onModuleDestroy', () => {
    it('should disconnect from the database', async () => {
      mockPrismaClient.$disconnect.mockResolvedValue(undefined);

      await service.onModuleDestroy();

      expect(mockPrismaClient.$disconnect).toHaveBeenCalledWith();
    });

    it('should handle disconnection errors', async () => {
      const error = new Error('Disconnection failed');
      mockPrismaClient.$disconnect.mockRejectedValue(error);

      await expect(service.onModuleDestroy()).rejects.toThrow('Disconnection failed');
      expect(mockPrismaClient.$disconnect).toHaveBeenCalledWith();
    });
  });

  describe('lifecycle management', () => {
    it('should handle complete lifecycle', async () => {
      mockPrismaClient.$connect.mockResolvedValue(undefined);
      mockPrismaClient.$disconnect.mockResolvedValue(undefined);

      // Initialize
      await service.onModuleInit();
      expect(mockPrismaClient.$connect).toHaveBeenCalledWith();

      // Destroy
      await service.onModuleDestroy();
      expect(mockPrismaClient.$disconnect).toHaveBeenCalledWith();
    });

    it('should handle multiple initialization calls', async () => {
      mockPrismaClient.$connect.mockResolvedValue(undefined);

      await service.onModuleInit();
      await service.onModuleInit();

      expect(mockPrismaClient.$connect).toHaveBeenCalledTimes(2);
    });

    it('should handle multiple destruction calls', async () => {
      mockPrismaClient.$disconnect.mockResolvedValue(undefined);

      await service.onModuleDestroy();
      await service.onModuleDestroy();

      expect(mockPrismaClient.$disconnect).toHaveBeenCalledTimes(2);
    });
  });

  describe('PrismaClient inheritance', () => {
    it('should be an instance of PrismaClient', () => {
      expect(service).toBeInstanceOf(PrismaClient);
    });

    it('should have PrismaClient methods available', () => {
      expect(typeof service.$connect).toBe('function');
      expect(typeof service.$disconnect).toBe('function');
    });
  });
});
