import { CreateUserDto } from './create-user.dto';

describe('CreateUserDto', () => {
  let dto: CreateUserDto;

  beforeEach(() => {
    dto = new CreateUserDto();
  });

  it('should be defined', () => {
    expect(dto).toBeDefined();
  });

  it('should have name property', () => {
    expect(dto.name).toBeDefined();
  });

  it('should allow setting name property', () => {
    const testName = 'Test User';
    dto.name = testName;
    expect(dto.name).toBe(testName);
  });

  it('should have correct property type', () => {
    expect(typeof dto.name).toBe('string');
  });

  it('should be instantiable with constructor', () => {
    const testDto = new CreateUserDto();
    expect(testDto).toBeInstanceOf(CreateUserDto);
  });

  it('should allow object assignment', () => {
    const testData = { name: 'John Doe' };
    Object.assign(dto, testData);
    expect(dto.name).toBe('John Doe');
  });

  it('should handle empty string name', () => {
    dto.name = '';
    expect(dto.name).toBe('');
  });

  it('should handle long name strings', () => {
    const longName = 'A'.repeat(1000);
    dto.name = longName;
    expect(dto.name).toBe(longName);
  });

  it('should handle special characters in name', () => {
    const specialName = 'José María O\'Connor-Smith';
    dto.name = specialName;
    expect(dto.name).toBe(specialName);
  });
});
