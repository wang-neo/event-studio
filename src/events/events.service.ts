import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { EventStatus, Prisma } from '@prisma/client';
import { PrismaService } from '../database/prisma.service';
import { CreateEventDto } from './dto/create-event.dto';
import { UpdateEventDto } from './dto/update-event.dto';

const eventSelect = {
  id: true,
  title: true,
  slug: true,
  description: true,
  startAt: true,
  endAt: true,
  timezone: true,
  venueName: true,
  addressLine1: true,
  city: true,
  state: true,
  postalCode: true,
  country: true,
  heroImageUrl: true,
  status: true,
  visibility: true,
  owner: { select: { id: true, displayName: true } },
} satisfies Prisma.EventSelect;

function slugify(value: string) {
  return value
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 100);
}

function dateSuffix(value: string) {
  return value.replace(/-/g, '').slice(0, 8);
}

@Injectable()
export class EventsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(ownerId: string, input: CreateEventDto) {
    const startAt = new Date(input.startAt);
    const endAt = new Date(input.endAt);
    if (endAt <= startAt)
      throw new ForbiddenException('End time must be after start time');

    const base = `${slugify(input.title)}-${slugify(input.city)}-${dateSuffix(input.startAt)}`;
    const slug = await this.uniqueSlug(base);
    return this.prisma.event.create({
      data: {
        owner: { connect: { id: ownerId } },
        title: input.title.trim(),
        slug,
        description: input.description.trim(),
        startAt,
        endAt,
        timezone: input.timezone,
        venueName: input.venueName.trim(),
        addressLine1: input.addressLine1.trim(),
        city: input.city.trim(),
        state: input.state?.trim(),
        postalCode: input.postalCode?.trim(),
        country: input.country ?? 'US',
        heroImageUrl: input.heroImageUrl,
        visibility: input.visibility ?? 'PUBLIC',
      },
      select: eventSelect,
    });
  }

  async update(ownerId: string, id: string, input: UpdateEventDto) {
    await this.assertOwner(ownerId, id);
    const data: Prisma.EventUpdateInput = { ...input };
    if (input.startAt) data.startAt = new Date(input.startAt);
    if (input.endAt) data.endAt = new Date(input.endAt);
    return this.prisma.event.update({
      where: { id },
      data,
      select: eventSelect,
    });
  }

  async publish(ownerId: string, id: string) {
    await this.assertOwner(ownerId, id);
    return this.prisma.event.update({
      where: { id },
      data: { status: EventStatus.LIVE },
      select: eventSelect,
    });
  }

  async mine(ownerId: string) {
    return this.prisma.event.findMany({
      where: { ownerId },
      orderBy: { startAt: 'asc' },
      select: eventSelect,
    });
  }

  async publicList(search?: string) {
    return this.prisma.event.findMany({
      where: {
        status: EventStatus.LIVE,
        visibility: 'PUBLIC',
        ...(search
          ? {
              OR: [
                { title: { contains: search, mode: 'insensitive' } },
                { city: { contains: search, mode: 'insensitive' } },
              ],
            }
          : {}),
      },
      orderBy: { startAt: 'asc' },
      take: 50,
      select: eventSelect,
    });
  }

  async publicBySlug(slug: string) {
    const event = await this.prisma.event.findFirst({
      where: { slug, status: EventStatus.LIVE, visibility: 'PUBLIC' },
      select: eventSelect,
    });
    if (!event) throw new NotFoundException('Event not found');
    return event;
  }

  private async assertOwner(ownerId: string, id: string) {
    const event = await this.prisma.event.findUnique({
      where: { id },
      select: { ownerId: true },
    });
    if (!event) throw new NotFoundException('Event not found');
    if (event.ownerId !== ownerId)
      throw new ForbiddenException('You do not own this event');
  }

  private async uniqueSlug(base: string) {
    let slug = base;
    let suffix = 2;
    while (
      await this.prisma.event.findUnique({
        where: { slug },
        select: { id: true },
      })
    ) {
      slug = `${base}-${suffix++}`;
    }
    return slug;
  }
}
