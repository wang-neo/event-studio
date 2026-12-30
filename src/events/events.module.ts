import { Module } from '@nestjs/common';
import { EventsController } from './events.controller';
import { EventsService } from './events.service';
import { SeatMapService } from './seat-map.service';

@Module({
  controllers: [EventsController],
  providers: [EventsService, SeatMapService],
})
export class EventsModule {}
