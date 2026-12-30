import {
  IsDateString,
  IsIn,
  IsOptional,
  IsString,
  IsUrl,
  Length,
  MinLength,
} from 'class-validator';

export class CreateEventDto {
  @IsString()
  @Length(3, 160)
  title!: string;

  @IsString()
  @MinLength(20)
  description!: string;

  @IsDateString()
  startAt!: string;

  @IsDateString()
  endAt!: string;

  @IsString()
  @Length(2, 80)
  timezone!: string;

  @IsString()
  @Length(2, 160)
  venueName!: string;

  @IsString()
  @Length(2, 200)
  addressLine1!: string;

  @IsString()
  @Length(2, 80)
  city!: string;

  @IsOptional()
  @IsString()
  @Length(2, 80)
  state?: string;

  @IsOptional()
  @IsString()
  @Length(2, 20)
  postalCode?: string;

  @IsOptional()
  @IsString()
  @Length(2, 2)
  country?: string;

  @IsOptional()
  @IsUrl()
  heroImageUrl?: string;

  @IsOptional()
  @IsIn(['PUBLIC', 'UNLISTED'])
  visibility?: 'PUBLIC' | 'UNLISTED';
}
