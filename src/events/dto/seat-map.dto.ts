import {
  IsEnum,
  IsInt,
  IsNumber,
  IsOptional,
  IsString,
  Max,
  Min,
} from 'class-validator';
export enum SeatStatus {
  AVAILABLE = 'AVAILABLE',
  SOLD = 'SOLD',
  RESERVED = 'RESERVED',
}
export class CreateSeatMapItemDto {
  @IsString() label!: string;
  @IsNumber() x!: number;
  @IsNumber() y!: number;
  @IsOptional() @IsNumber() rotation?: number;
  @IsInt() @Min(1) @Max(1000) capacity!: number;
  @IsNumber() @Min(0) price!: number;
  @IsEnum(SeatStatus) status!: SeatStatus;
}
export class SaveSeatMapDto {
  @IsInt() @Min(0) version!: number;
  @IsString() name!: string;
  items!: CreateSeatMapItemDto[];
}
