import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Put,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { Request } from 'express';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { AuthUser } from '../auth/jwt.strategy';
import { CreateEventDto } from './dto/create-event.dto';
import { UpdateEventDto } from './dto/update-event.dto';
import { EventsService } from './events.service';

@Controller('events')
export class EventsController {
  constructor(private readonly events: EventsService) {}

  @Get()
  list(@Query('search') search?: string) {
    return this.events.publicList(search);
  }

  @Get('mine')
  @UseGuards(JwtAuthGuard)
  mine(@Req() request: Request & { user: AuthUser }) {
    return this.events.mine(request.user.id);
  }

  @Get(':slug')
  detail(@Param('slug') slug: string) {
    return this.events.publicBySlug(slug);
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  create(
    @Req() request: Request & { user: AuthUser },
    @Body() input: CreateEventDto,
  ) {
    return this.events.create(request.user.id, input);
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard)
  update(
    @Param('id') id: string,
    @Req() request: Request & { user: AuthUser },
    @Body() input: UpdateEventDto,
  ) {
    return this.events.update(request.user.id, id, input);
  }

  @Post(':id/publish')
  @UseGuards(JwtAuthGuard)
  publish(
    @Param('id') id: string,
    @Req() request: Request & { user: AuthUser },
  ) {
    return this.events.publish(request.user.id, id);
  }
}
