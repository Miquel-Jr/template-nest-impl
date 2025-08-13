import { Test, TestingModule } from "@nestjs/testing";
import { UserResolver } from "./user.resolver";
import { UserService } from "./user.service";
import { User } from "./user.entity";

describe("UserResolver (GraphQL)", () => {
  let resolver: UserResolver;
  let userServiceMock: Partial<UserService>;

  beforeEach(async () => {
    userServiceMock = {
      findOne: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UserResolver,
        { provide: UserService, useValue: userServiceMock },
      ],
    }).compile();

    resolver = module.get<UserResolver>(UserResolver);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('user query', () => {
    it("should return the user if it exists", async () => {
      const fakeUser: User = {
        id: 1,
        name: "Miguel",
        email: "milanca221@gmail.com",
      };
      (userServiceMock.findOne as jest.Mock).mockResolvedValue(fakeUser);

      const result = await resolver.user(1);

      expect(result).toEqual(fakeUser);
      expect(userServiceMock.findOne).toHaveBeenCalledWith(1);
    });

    it("should return null if the user does not exist", async () => {
      (userServiceMock.findOne as jest.Mock).mockResolvedValue(null);

      const result = await resolver.user(999);

      expect(result).toBeNull();
      expect(userServiceMock.findOne).toHaveBeenCalledWith(999);
    });

    it("should handle errors thrown by the service", async () => {
      const error = new Error("Service error");
      (userServiceMock.findOne as jest.Mock).mockRejectedValue(error);

      await expect(resolver.user(1)).rejects.toThrow("Service error");
      expect(userServiceMock.findOne).toHaveBeenCalledWith(1);
    });

    it("should call the service with the correct arguments", async () => {
      const fakeUser: User = {
        id: 2,
        name: "Ana",
        email: "ana@example.com",
      };
      (userServiceMock.findOne as jest.Mock).mockResolvedValue(fakeUser);

      const result = await resolver.user(2);

      expect(result).toEqual(fakeUser);
      expect(userServiceMock.findOne).toHaveBeenCalledWith(2);
    });

    it("should handle zero as a valid id", async () => {
      const fakeUser: User = {
        id: 0,
        name: "Zero User",
        email: "zero@example.com",
      };
      (userServiceMock.findOne as jest.Mock).mockResolvedValue(fakeUser);

      const result = await resolver.user(0);

      expect(result).toEqual(fakeUser);
      expect(userServiceMock.findOne).toHaveBeenCalledWith(0);
    });

    it("should handle negative id values", async () => {
      (userServiceMock.findOne as jest.Mock).mockResolvedValue(null);

      const result = await resolver.user(-1);

      expect(result).toBeNull();
      expect(userServiceMock.findOne).toHaveBeenCalledWith(-1);
    });

    it("should handle very large id values", async () => {
      const fakeUser: User = {
        id: 999999999,
        name: "Large ID User",
        email: "large@example.com",
      };
      (userServiceMock.findOne as jest.Mock).mockResolvedValue(fakeUser);

      const result = await resolver.user(999999999);

      expect(result).toEqual(fakeUser);
      expect(userServiceMock.findOne).toHaveBeenCalledWith(999999999);
    });
  });
});
