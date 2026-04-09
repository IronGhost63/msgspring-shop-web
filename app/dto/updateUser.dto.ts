import { CreateUserDto } from './createUser.dto';

export type UpdateUserDto = Partial<CreateUserDto> & {
  billingAddress: string;
  shippingAddress: string;
  refreshToken: string;
}
