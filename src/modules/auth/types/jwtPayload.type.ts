import { Roles } from '../../../common/constants/enums/role.enum.js';

export type JwtPayload = {
  id: string;
  role: Roles;
  iss?: string;
  sub?: string;
  aud?: string | string[];
  exp?: number;
  nbf?: number;
  iat?: number;
  jti?: string;
};
