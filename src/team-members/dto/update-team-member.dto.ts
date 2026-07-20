import { IsBoolean, IsNotEmpty, IsString, IsUUID } from 'class-validator';

export class UpdateTeamMemberDto {
  @IsString()
  @IsNotEmpty()
  id: string;
  @IsString()
  @IsNotEmpty()
  role: string;
  @IsBoolean()
  isLeader: boolean;
}
