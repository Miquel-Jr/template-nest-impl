import { Test, TestingModule } from '@nestjs/testing';
import { UserController } from './user.controller';
import { UserService } from './user.service';
import { User } from './user.entity';

describe('UserController', () => {
  let controller: UserController;
  let userServiceMock: Partial<UserService>;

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
    userServiceMock = {
      findAll: jest.fn(),
      findOne: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
      remove: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [UserController],
      providers: [
        {
          provide: UserService,
          useValue: userServiceMock,
        },
      ],
    }).compile();

    controller = module.get<UserController>(UserController);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('getAll', () => {
    it('should return all users', async () => {
      (userServiceMock.findAll as jest.Mock).mockResolvedValue(mockUsers);

      const result = await controller.getAll();

      expect(result).toEqual(mockUsers);
      expect(userServiceMock.findAll).toHaveBeenCalledWith();
    });

    it('should return empty array when no users exist', async () => {
      (userServiceMock.findAll as jest.Mock).mockResolvedValue([]);

      const result = await controller.getAll();

      expect(result).toEqual([]);
      expect(userServiceMock.findAll).toHaveBeenCalledWith();
    });

    it('should handle service errors', async () => {
      const error = new Error('Service error');
      (userServiceMock.findAll as jest.Mock).mockRejectedValue(error);

      await expect(controller.getAll()).rejects.toThrow('Service error');
      expect(userServiceMock.findAll).toHaveBeenCalledWith();
    });
  });

  describe('getOne', () => {
    it('should return a user by id', async () => {
      (userServiceMock.findOne as jest.Mock).mockResolvedValue(mockUser);

      const result = await controller.getOne('1');

      expect(result).toEqual(mockUser);
      expect(userServiceMock.findOne).toHaveBeenCalledWith(1);
    });

    it('should return null when user does not exist', async () => {
      (userServiceMock.findOne as jest.Mock).mockResolvedValue(null);

      const result = await controller.getOne('999');

      expect(result).toBeNull();
      expect(userServiceMock.findOne).toHaveBeenCalledWith(999);
    });

    it('should handle invalid id parameter', async () => {
      (userServiceMock.findOne as jest.Mock).mockResolvedValue(null);

      const result = await controller.getOne('invalid');

      expect(result).toBeNull();
      expect(userServiceMock.findOne).toHaveBeenCalledWith(NaN);
    });

    it('should handle service errors', async () => {
      const error = new Error('Service error');
      (userServiceMock.findOne as jest.Mock).mockRejectedValue(error);

      await expect(controller.getOne('1')).rejects.toThrow('Service error');
      expect(userServiceMock.findOne).toHaveBeenCalledWith(1);
    });
  });

  describe('create', () => {
    it('should create a new user', async () => {
      const createData = { name: 'New User', email: 'new@example.com' };
      const createdUser = { id: 3, ...createData };
      (userServiceMock.create as jest.Mock).mockResolvedValue(createdUser);

      const result = await controller.create(createData);

      expect(result).toEqual(createdUser);
      expect(userServiceMock.create).toHaveBeenCalledWith(createData);
    });

    it('should handle service errors during creation', async () => {
      const createData = { name: 'New User', email: 'new@example.com' };
      const error = new Error('Service error');
      (userServiceMock.create as jest.Mock).mockRejectedValue(error);

      await expect(controller.create(createData)).rejects.toThrow('Service error');
      expect(userServiceMock.create).toHaveBeenCalledWith(createData);
    });

    it('should handle partial user data', async () => {
      const createData = { name: 'Partial User', email: 'partial@example.com' };
      const createdUser = { id: 4, name: 'Partial User', email: 'partial@example.com' };
      (userServiceMock.create as jest.Mock).mockResolvedValue(createdUser);

      const result = await controller.create(createData);

      expect(result).toEqual(createdUser);
      expect(userServiceMock.create).toHaveBeenCalledWith(createData);
    });
  });

  describe('update', () => {
    it('should update an existing user', async () => {
      const updateData = { name: 'Updated User' };
      const updatedUser = { ...mockUser, ...updateData };
      (userServiceMock.update as jest.Mock).mockResolvedValue(updatedUser);

      const result = await controller.update('1', updateData);

      expect(result).toEqual(updatedUser);
      expect(userServiceMock.update).toHaveBeenCalledWith(1, updateData);
    });

    it('should update user with email only', async () => {
      const updateData = { email: 'updated@example.com' };
      const updatedUser = { ...mockUser, ...updateData };
      (userServiceMock.update as jest.Mock).mockResolvedValue(updatedUser);

      const result = await controller.update('1', updateData);

      expect(result).toEqual(updatedUser);
      expect(userServiceMock.update).toHaveBeenCalledWith(1, updateData);
    });

    it('should handle invalid id parameter', async () => {
      const updateData = { name: 'Updated User' };
      const error = new Error('Invalid ID');
      (userServiceMock.update as jest.Mock).mockRejectedValue(error);

      await expect(controller.update('invalid', updateData)).rejects.toThrow('Invalid ID');
      expect(userServiceMock.update).toHaveBeenCalledWith(NaN, updateData);
    });

    it('should handle service errors during update', async () => {
      const updateData = { name: 'Updated User' };
      const error = new Error('Service error');
      (userServiceMock.update as jest.Mock).mockRejectedValue(error);

      await expect(controller.update('1', updateData)).rejects.toThrow('Service error');
      expect(userServiceMock.update).toHaveBeenCalledWith(1, updateData);
    });

    it('should handle empty update data', async () => {
      const updateData = {};
      const updatedUser = { ...mockUser };
      (userServiceMock.update as jest.Mock).mockResolvedValue(updatedUser);

      const result = await controller.update('1', updateData);

      expect(result).toEqual(updatedUser);
      expect(userServiceMock.update).toHaveBeenCalledWith(1, updateData);
    });
  });

  describe('remove', () => {
    it('should delete an existing user', async () => {
      (userServiceMock.remove as jest.Mock).mockResolvedValue(mockUser);

      const result = await controller.remove('1');

      expect(result).toEqual(mockUser);
      expect(userServiceMock.remove).toHaveBeenCalledWith(1);
    });

    it('should handle invalid id parameter', async () => {
      const error = new Error('Invalid ID');
      (userServiceMock.remove as jest.Mock).mockRejectedValue(error);

      await expect(controller.remove('invalid')).rejects.toThrow('Invalid ID');
      expect(userServiceMock.remove).toHaveBeenCalledWith(NaN);
    });

    it('should handle service errors during deletion', async () => {
      const error = new Error('Service error');
      (userServiceMock.remove as jest.Mock).mockRejectedValue(error);

      await expect(controller.remove('1')).rejects.toThrow('Service error');
      expect(userServiceMock.remove).toHaveBeenCalledWith(1);
    });
  });
});
