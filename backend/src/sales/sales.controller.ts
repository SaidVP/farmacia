import {
  Controller, Get, Post, Delete, Param, Body, Query, UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { SalesService } from './sales.service';
import { CreateSaleDto } from './dto/sale.dto';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { Roles } from '../auth/decorators/roles.decorator';
import { RolesGuard } from '../auth/guards/roles.guard';
import { UserRole } from '../users/schemas/user.schema';

@ApiTags('Sales')
@Controller('sales')
@UseGuards(AuthGuard('jwt'))
@ApiBearerAuth()
export class SalesController {
  constructor(private readonly salesService: SalesService) {}

  @Post()
  @Roles(UserRole.ADMIN, UserRole.EMPLOYEE)
  @UseGuards(RolesGuard)
  @ApiOperation({ summary: 'Create a new sale (checkout)' })
  create(@Body() createSaleDto: CreateSaleDto, @CurrentUser() user: any) {
    return this.salesService.create(createSaleDto, user._id.toString());
  }

  @Get()
  @Roles(UserRole.ADMIN, UserRole.EMPLOYEE)
  @UseGuards(RolesGuard)
  @ApiOperation({ summary: 'Get all sales with pagination' })
  findAll(
    @Query('page') page: number,
    @Query('limit') limit: number,
    @Query('startDate') startDate: string,
    @Query('endDate') endDate: string,
  ) {
    return this.salesService.findAll(page, limit, startDate, endDate);
  }

  @Get('daily-summary')
  @Roles(UserRole.ADMIN, UserRole.EMPLOYEE)
  @UseGuards(RolesGuard)
  @ApiOperation({ summary: 'Get daily sales summary' })
  getDailySummary(@Query('date') date: string) {
    return this.salesService.getDailySummary(date);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get sale by ID with invoice' })
  findOne(@Param('id') id: string) {
    return this.salesService.findOne(id);
  }

  @Delete(':id/cancel')
  @Roles(UserRole.ADMIN)
  @UseGuards(RolesGuard)
  @ApiOperation({ summary: 'Cancel a sale and restore stock' })
  cancel(@Param('id') id: string, @CurrentUser() user: any) {
    return this.salesService.cancel(id, user._id.toString());
  }
}
