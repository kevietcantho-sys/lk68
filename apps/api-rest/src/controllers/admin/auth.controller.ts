import { APIException } from 'src/exceptions';
import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from 'src/services/auth.service';
import { RoleType } from 'src/constants/RoleType';
import { validateHash } from 'src/utils/hash';
import { AdminService } from 'src/services/admin.service';
import { AdminLoginReqDto } from 'src/models/dto/AdminLoginReqDto';

@Controller('/admin/auth')
export class AuthController {
  constructor(
    private adminService: AdminService,
    private authService: AuthService,
  ) { }

  @Post('login')
  async login(@Body() body: AdminLoginReqDto) {
    const admin = await this.adminService.getAdminByUsername(body.username);
    if (!admin) {
      throw new APIException("Username or password error");
    }

    const isPasswordValid = await validateHash(body.password, admin.password);
    if (!isPasswordValid) {
      throw new APIException("Username or password error");
    }

    const { expiresIn, accessToken } = await this.authService.createAccessToken({
      userId: admin.id,
      role: RoleType.ADMIN,
    });

    return {
      user: admin,
      token: accessToken,
    };
  }
}
