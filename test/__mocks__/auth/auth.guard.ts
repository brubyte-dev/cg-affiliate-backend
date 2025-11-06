import { AuthGuard } from '../../../src/auth/auth.guard';

export class MockAuthGuard extends AuthGuard {
  public async canActivate(): Promise<boolean> {
    return true;
  }
}
