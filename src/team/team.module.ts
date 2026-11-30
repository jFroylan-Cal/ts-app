import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TeamMembersModule } from '../team-members/team-members.module';
import { TeamOrmEntity } from './entities/team.orm.entity';
import { TeamRepositoryImpl } from './repository/team.repository.impl';
import { TeamController } from './team.controller';
import { TeamService } from './team.service';

@Module({
  imports: [TypeOrmModule.forFeature([TeamOrmEntity]), TeamMembersModule],
  controllers: [TeamController],
  providers: [TeamService, TeamRepositoryImpl],
  exports: [TeamRepositoryImpl],
})
export class TeamModule {}
