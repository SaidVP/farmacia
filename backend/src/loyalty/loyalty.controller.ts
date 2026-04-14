import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { LoyaltyService } from './loyalty.service';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@ApiTags('Loyalty')
@Controller('loyalty')
@UseGuards(AuthGuard('jwt'))
@ApiBearerAuth()
export class LoyaltyController {
  constructor(private readonly loyaltyService: LoyaltyService) {}

  @Get('points')
  getMyPoints(@CurrentUser() user: any) {
    return this.loyaltyService.getPoints(user._id.toString());
  }

  @Post('redeem')
  redeemPoints(@CurrentUser() user: any, @Body() body: { points: number }) {
    return this.loyaltyService.redeemPoints(user._id.toString(), body.points);
  }
}
