import { TenantInjectorGuard } from './tenant-injector.guard';

describe('TenantInjectorGuard', () => {
  it('should be defined', () => {
    expect(new TenantInjectorGuard()).toBeDefined();
  });
});
