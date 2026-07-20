import { IsBoolean, IsNotEmpty, IsString, IsUUID } from 'class-validator';

export class CreateTeamMemberDto {
  @IsString()
  @IsNotEmpty()
  role: string;

  @IsBoolean()
  isLeader: boolean;

  @IsString()
  addedAt: string;

  @IsString()
  @IsNotEmpty()
  @IsUUID()
  userId: string;
}
