import { Body, Controller, Get, Param, Patch, UseGuards } from '@nestjs/common';
import { JwtGuard } from '../auth/jwt.guard';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';
import { UsersService } from './users.service';

class UpdateRoleDto {
  role!: string;
}

@Controller('api/users')
@UseGuards(JwtGuard, RolesGuard)
export class UsersController {
  constructor(private usersService: UsersService) {}

  @Get()
  @Roles('OWNER', 'ADMIN')
  all() {
    return this.usersService.findAll();
  }

  @Patch(':id/role')
  @Roles('OWNER')
  updateRole(@Param('id') id: string, @Body() payload: UpdateRoleDto) {
    return this.usersService.updateRole(id, payload.role);
  }
}
