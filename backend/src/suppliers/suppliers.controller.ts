import { Controller, Get, Post, Put, Delete, Param, Body, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { SuppliersService } from './suppliers.service';
import { Roles } from '../auth/decorators/roles.decorator';
import { RolesGuard } from '../auth/guards/roles.guard';
import { UserRole } from '../users/schemas/user.schema';

@ApiTags('Suppliers')
@Controller('suppliers')
@UseGuards(AuthGuard('jwt'), RolesGuard)
@Roles(UserRole.ADMIN, UserRole.EMPLOYEE)
@ApiBearerAuth()
export class SuppliersController {
  constructor(private readonly suppliersService: SuppliersService) {}

  @Get() findAll() { return this.suppliersService.findAll(); }
  @Post() create(@Body() dto: any) { return this.suppliersService.create(dto); }
  @Get(':id') findOne(@Param('id') id: string) { return this.suppliersService.findOne(id); }
  @Put(':id') update(@Param('id') id: string, @Body() dto: any) { return this.suppliersService.update(id, dto); }
  @Delete(':id') remove(@Param('id') id: string) { return this.suppliersService.remove(id); }
}
