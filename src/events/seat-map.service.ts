import {
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import { SaveSeatMapDto } from './dto/seat-map.dto';

@Injectable()
export class SeatMapService {
  constructor(private readonly prisma: PrismaService) {}
  async getPublic(eventId: string) {
    const event = await this.prisma.event.findFirst({
      where: { id: eventId, status: 'LIVE', visibility: 'PUBLIC' },
      select: { id: true },
    });
    if (!event) throw new NotFoundException('Event not found');
    return this.prisma.venueMap.findUnique({
      where: { eventId },
      include: { items: true },
    });
  }
  async save(ownerId: string, eventId: string, input: SaveSeatMapDto) {
    const event = await this.prisma.event.findUnique({
      where: { id: eventId },
      select: { ownerId: true },
    });
    if (!event) throw new NotFoundException('Event not found');
    if (event.ownerId !== ownerId)
      throw new ForbiddenException('You do not own this event');
    const current = await this.prisma.venueMap.findUnique({
      where: { eventId },
      select: { version: true },
    });
    if (current && current.version !== input.version)
      throw new ConflictException('Seat map changed. Reload before saving.');
    return this.prisma.$transaction(async (tx) => {
      const map = await tx.venueMap.upsert({
        where: { eventId },
        create: { eventId, name: input.name, version: 1 },
        update: { name: input.name, version: { increment: 1 } },
      });
      await tx.mapItem.deleteMany({ where: { mapId: map.id } });
      await tx.mapItem.createMany({
        data: input.items.map((item) => ({
          ...item,
          mapId: map.id,
          rotation: item.rotation ?? 0,
        })),
      });
      return tx.venueMap.findUnique({
        where: { id: map.id },
        include: { items: true },
      });
    });
  }
}
