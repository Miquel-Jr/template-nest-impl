import { Test, TestingModule } from '@nestjs/testing';
import { UserService } from './user.service';
import { PrismaService } from '../prisma.service';
import { User } from './user.entity';

describe('UserService', () => {
  let service: UserService;
  let prismaServiceMock: Partial<PrismaService>;

  const mockUser: User = {
    id: 1,
    name: 'Test User',
    email: 'test@example.com',
  };

  const mockUsers: User[] = [
    mockUser,
    {
      id: 2,
      name: 'Another User',
      email: 'another@example.com',
    },
  ];

  beforeEach(async () => {
    prismaServiceMock = {
      user: {
        findMany: jest.fn(),
        findUnique: jest.fn(),
        create: jest.fn(),
        update: jest.fn(),
        delete: jest.fn(),
        findUniqueOrThrow: jest.fn(),
        findFirst: jest.fn(),
        findFirstOrThrow: jest.fn(),
        createMany: jest.fn(),
        updateMany: jest.fn(),
        deleteMany: jest.fn(),
        aggregate: jest.fn(),
        count: jest.fn(),
        groupBy: jest.fn(),
      } as any,
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UserService,
        {
          provide: PrismaService,
          useValue: prismaServiceMock,
        },
      ],
    }).compile();

    service = module.get<UserService>(UserService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('findAll', () => {
    it('should return all users', async () => {
      (prismaServiceMock.user!.findMany as jest.Mock).mockResolvedValue(mockUsers);

      const result = await service.findAll();

      expect(result).toEqual(mockUsers);
      expect(prismaServiceMock.user!.findMany).toHaveBeenCalledWith();
    });

    it('should return empty array when no users exist', async () => {
      (prismaServiceMock.user!.findMany as jest.Mock).mockResolvedValue([]);

      const result = await service.findAll();

      expect(result).toEqual([]);
      expect(prismaServiceMock.user!.findMany).toHaveBeenCalledWith();
    });

    it('should handle database errors', async () => {
      const error = new Error('Database error');
      (prismaServiceMock.user!.findMany as jest.Mock).mockRejectedValue(error);

      await expect(service.findAll()).rejects.toThrow('Database error');
      expect(prismaServiceMock.user!.findMany).toHaveBeenCalledWith();
    });
  });

  describe('findOne', () => {
    it('should return a user by id', async () => {
      (prismaServiceMock.user!.findUnique as jest.Mock).mockResolvedValue(mockUser);

      const result = await service.findOne(1);

      expect(result).toEqual(mockUser);
      expect(prismaServiceMock.user!.findUnique).toHaveBeenCalledWith({
        where: { id: 1 },
      });
    });

    it('should return null when user does not exist', async () => {
      (prismaServiceMock.user!.findUnique as jest.Mock).mockResolvedValue(null);

      const result = await service.findOne(999);

      expect(result).toBeNull();
      expect(prismaServiceMock.user!.findUnique).toHaveBeenCalledWith({
        where: { id: 999 },
      });
    });

    it('should handle database errors', async () => {
      const error = new Error('Database error');
      (prismaServiceMock.user!.findUnique as jest.Mock).mockRejectedValue(error);

      await expect(service.findOne(1)).rejects.toThrow('Database error');
      expect(prismaServiceMock.user!.findUnique).toHaveBeenCalledWith({
        where: { id: 1 },
      });
    });
  });

  describe('create', () => {
    it('should create a new user', async () => {
      const createData = { name: 'New User', email: 'new@example.com' };
      const createdUser = { id: 3, ...createData };
      (prismaServiceMock.user!.create as jest.Mock).mockResolvedValue(createdUser);

      const result = await service.create(createData);

      expect(result).toEqual(createdUser);
      expect(prismaServiceMock.user!.create).toHaveBeenCalledWith({
        data: createData,
      });
    });

    it('should handle database errors during creation', async () => {
      const createData = { name: 'New User', email: 'new@example.com' };
      const error = new Error('Database error');
      (prismaServiceMock.user!.create as jest.Mock).mockRejectedValue(error);

      await expect(service.create(createData)).rejects.toThrow('Database error');
      expect(prismaServiceMock.user!.create).toHaveBeenCalledWith({
        data: createData,
      });
    });
  });

  describe('update', () => {
    it('should update an existing user', async () => {
      const updateData = { name: 'Updated User' };
      const updatedUser = { ...mockUser, ...updateData };
      (prismaServiceMock.user!.update as jest.Mock).mockResolvedValue(updatedUser);

      const result = await service.update(1, updateData);

      expect(result).toEqual(updatedUser);
      expect(prismaServiceMock.user!.update).toHaveBeenCalledWith({
        where: { id: 1 },
        data: updateData,
      });
    });

    it('should update user with email only', async () => {
      const updateData = { email: 'updated@example.com' };
      const updatedUser = { ...mockUser, ...updateData };
      (prismaServiceMock.user!.update as jest.Mock).mockResolvedValue(updatedUser);

      const result = await service.update(1, updateData);

      expect(result).toEqual(updatedUser);
      expect(prismaServiceMock.user!.update).toHaveBeenCalledWith({
        where: { id: 1 },
        data: updateData,
      });
    });

    it('should handle database errors during update', async () => {
      const updateData = { name: 'Updated User' };
      const error = new Error('Database error');
      (prismaServiceMock.user!.update as jest.Mock).mockRejectedValue(error);

      await expect(service.update(1, updateData)).rejects.toThrow('Database error');
      expect(prismaServiceMock.user!.update).toHaveBeenCalledWith({
        where: { id: 1 },
        data: updateData,
      });
    });
  });

  describe('remove', () => {
    it('should delete an existing user', async () => {
      (prismaServiceMock.user!.delete as jest.Mock).mockResolvedValue(mockUser);

      const result = await service.remove(1);

      expect(result).toEqual(mockUser);
      expect(prismaServiceMock.user!.delete).toHaveBeenCalledWith({
        where: { id: 1 },
      });
    });

    it('should handle database errors during deletion', async () => {
      const error = new Error('Database error');
      (prismaServiceMock.user!.delete as jest.Mock).mockRejectedValue(error);

      await expect(service.remove(1)).rejects.toThrow('Database error');
      expect(prismaServiceMock.user!.delete).toHaveBeenCalledWith({
        where: { id: 1 },
      });
    });
  });
});
