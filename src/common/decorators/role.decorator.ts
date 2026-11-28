import { SetMetadata } from '@nestjs/common';
import { Roles } from '../constants/enums/role.enum.js';

export const HAS_ROLE_KEY = 'hasRole';
export const Authorize = (...roles: Roles[]) =>
  SetMetadata(HAS_ROLE_KEY, roles);
