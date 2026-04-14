import { Controller, Get, Post, Put, Body, Param, Query, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { ReturnsService } from './returns.service';
import { Roles } from '../auth/decorators/roles.decorator';
import { RolesGuard } from '../auth/guards/roles.guard';
import { UserRole } from '../users/schemas/user.schema';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@ApiTags('Returns')
@Controller('returns')
@UseGuards(AuthGuard('jwt'))
@ApiBearerAuth()
export class ReturnsController {
  constructor(private readonly returnsService: ReturnsService) {}

  @Post()
  create(@Body() dto: any) { return this.returnsService.create(dto); }

  @Get()
  @Roles(UserRole.ADMIN, UserRole.EMPLOYEE)
  @UseGuards(RolesGuard)
  findAll(@Query('page') page: number, @Query('limit') limit: number) {
    return this.returnsService.findAll(page, limit);
  }

  @Put(':id/approve')
  @Roles(UserRole.ADMIN)
  @UseGuards(RolesGuard)
  approve(@Param('id') id: string, @CurrentUser() user: any) {
    return this.returnsService.approve(id, user._id.toString());
  }

  @Put(':id/reject')
  @Roles(UserRole.ADMIN)
  @UseGuards(RolesGuard)
  reject(@Param('id') id: string, @CurrentUser() user: any) {
    return this.returnsService.reject(id, user._id.toString());
  }
}
