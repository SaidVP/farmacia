import { Controller, Get, Query, Param, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { InventoryService } from './inventory.service';
import { Roles } from '../auth/decorators/roles.decorator';
import { RolesGuard } from '../auth/guards/roles.guard';
import { UserRole } from '../users/schemas/user.schema';

@ApiTags('Inventory')
@Controller('inventory')
@UseGuards(AuthGuard('jwt'), RolesGuard)
@ApiBearerAuth()
export class InventoryController {
  constructor(private readonly inventoryService: InventoryService) {}

  @Get('movements')
  @Roles(UserRole.ADMIN, UserRole.EMPLOYEE)
  @ApiOperation({ summary: 'Get all inventory movements' })
  getMovements(
    @Query('productId') productId: string,
    @Query('page') page: number,
    @Query('limit') limit: number,
  ) {
    return this.inventoryService.getMovements(productId, page, limit);
  }

  @Get('history/:productId')
  @Roles(UserRole.ADMIN, UserRole.EMPLOYEE)
  @ApiOperation({ summary: 'Get stock history for a specific product' })
  getProductHistory(@Param('productId') productId: string) {
    return this.inventoryService.getProductHistory(productId);
  }
}
