import { Exclude, Expose } from 'class-transformer';
import { Roles } from '../../../common/constants/enums/role.enum.js';

// no need for validation for response as i just want to control output for frontend
export class UserResponseDto {
  @Expose()
  id: string;
  @Expose()
  name: string;
  @Expose()
  email: string;
  @Exclude()
  password: string;
  @Expose()
  phone: string;
  @Expose()
  isActive: true;
  @Expose()
  role: Roles;
}
