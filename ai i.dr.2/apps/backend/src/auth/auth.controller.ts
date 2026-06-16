import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';

class LoginDto {
  email!: string;
  password!: string;
}

class RegisterDto {
  name!: string;
  email!: string;
  password!: string;
}

@Controller('api/auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('login')
  async login(@Body() payload: LoginDto) {
    return this.authService.login(payload.email, payload.password);
  }

  @Post('register')
  async register(@Body() payload: RegisterDto) {
    return this.authService.register(payload.name, payload.email, payload.password);
  }
}
