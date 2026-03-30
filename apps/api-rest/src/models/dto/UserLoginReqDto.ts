import { IsNotEmpty } from 'class-validator';

export class UserLoginReqDto {
  @IsNotEmpty()
  email: string;

  @IsNotEmpty()
  password: string;

  referral: string;
}
