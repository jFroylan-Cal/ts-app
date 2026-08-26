import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from '../auth/auth.module';
import { TeamMemberOrmEntity } from './entities/team-member.orm.entity';
import { TeamMembersRepositoryImpl } from './repository/team-members.repository.impl';
import { TeamMembersController } from './team-members.controller';
import { TeamMembersService } from './team-members.service';

@Module({
  imports: [TypeOrmModule.forFeature([TeamMemberOrmEntity]), AuthModule],
  controllers: [TeamMembersController],
  providers: [TeamMembersService, TeamMembersRepositoryImpl],
  exports: [TeamMembersRepositoryImpl],
})
export class TeamMembersModule {}
