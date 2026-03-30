import { IsNotEmpty } from 'class-validator';

export class AdminLoginReqDto {
  @IsNotEmpty()
  username: string;

  @IsNotEmpty()
  password: string;
}
