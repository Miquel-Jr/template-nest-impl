import { User } from './user.entity';

describe('User Entity', () => {
  let user: User;

  beforeEach(() => {
    user = new User();
  });

  it('should be defined', () => {
    expect(user).toBeDefined();
  });

  it('should have id property', () => {
    expect(user.id).toBeDefined();
  });

  it('should have name property', () => {
    expect(user.name).toBeDefined();
  });

  it('should have email property', () => {
    expect(user.email).toBeDefined();
  });

  it('should allow setting all properties', () => {
    const testUser = {
      id: 1,
      name: 'Test User',
      email: 'test@example.com',
    };

    user.id = testUser.id;
    user.name = testUser.name;
    user.email = testUser.email;

    expect(user.id).toBe(testUser.id);
    expect(user.name).toBe(testUser.name);
    expect(user.email).toBe(testUser.email);
  });

  it('should be instantiable with constructor', () => {
    const testUser = new User();
    expect(testUser).toBeInstanceOf(User);
  });

  it('should allow object assignment', () => {
    const testData = {
      id: 2,
      name: 'John Doe',
      email: 'john@example.com',
    };
    Object.assign(user, testData);
    
    expect(user.id).toBe(testData.id);
    expect(user.name).toBe(testData.name);
    expect(user.email).toBe(testData.email);
  });

  it('should handle zero id', () => {
    user.id = 0;
    expect(user.id).toBe(0);
  });

  it('should handle negative id', () => {
    user.id = -1;
    expect(user.id).toBe(-1);
  });

  it('should handle large id values', () => {
    user.id = 999999999;
    expect(user.id).toBe(999999999);
  });

  it('should handle empty string name', () => {
    user.name = '';
    expect(user.name).toBe('');
  });

  it('should handle empty string email', () => {
    user.email = '';
    expect(user.email).toBe('');
  });

  it('should handle long name strings', () => {
    const longName = 'A'.repeat(1000);
    user.name = longName;
    expect(user.name).toBe(longName);
  });

  it('should handle long email strings', () => {
    const longEmail = 'a'.repeat(100) + '@example.com';
    user.email = longEmail;
    expect(user.email).toBe(longEmail);
  });

  it('should handle special characters in name', () => {
    const specialName = 'José María O\'Connor-Smith';
    user.name = specialName;
    expect(user.name).toBe(specialName);
  });

  it('should handle special characters in email', () => {
    const specialEmail = 'test+tag@example-domain.co.uk';
    user.email = specialEmail;
    expect(user.email).toBe(specialEmail);
  });

  it('should have correct property types', () => {
    user.id = 1;
    user.name = 'Test';
    user.email = 'test@example.com';

    expect(typeof user.id).toBe('number');
    expect(typeof user.name).toBe('string');
    expect(typeof user.email).toBe('string');
  });

  it('should be serializable', () => {
    const testData = {
      id: 3,
      name: 'Serializable User',
      email: 'serial@example.com',
    };
    Object.assign(user, testData);

    const serialized = JSON.stringify(user);
    const deserialized = JSON.parse(serialized);

    expect(deserialized.id).toBe(testData.id);
    expect(deserialized.name).toBe(testData.name);
    expect(deserialized.email).toBe(testData.email);
  });
});
