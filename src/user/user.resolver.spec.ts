import { Test, TestingModule } from '@nestjs/testing';
import sinon from 'sinon';
import { expect } from 'chai';
import { UserResolver } from './user.resolver';
import { UserService } from './user.service';
import { User } from './user.entity';

describe('UserResolver (GraphQL)', () => {
  let resolver: UserResolver;
  let userServiceStub: sinon.SinonStubbedInstance<UserService>;

  beforeEach(async () => {
    userServiceStub = sinon.createStubInstance(UserService);

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UserResolver,
        { provide: UserService, useValue: userServiceStub },
      ],
    }).compile();

    resolver = module.get<UserResolver>(UserResolver);
  });

  afterEach(() => {
    sinon.restore();
  });

  it('debería devolver el usuario si existe', async () => {
    const fakeUser: User = { id: 1, name: 'Miguel' };
    userServiceStub.findById.resolves(fakeUser);

    const result = await resolver.user(1);

    expect(result).to.deep.equal(fakeUser);
    sinon.assert.calledOnceWithExactly(userServiceStub.findById, 1);
  });

  it('debería devolver null si no existe', async () => {
    userServiceStub.findById.resolves(null);

    const result = await resolver.user(999);

    expect(result).to.be.null;
  });
});
