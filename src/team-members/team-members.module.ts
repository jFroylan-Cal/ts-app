import { Module } from '@nestjs/common';
import { TeamMembersService } from './team-members.service';
import { TeamMembersController } from './team-members.controller';
import { TeamMembersRepositoryImpl } from './repository/team-members.repository.impl';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TeamMemberOrmEntity } from './entities/team-member.orm.entity';
import { AuthModule } from 'src/auth/auth.module';

@Module({
  imports: [TypeOrmModule.forFeature([TeamMemberOrmEntity]), AuthModule],
  controllers: [TeamMembersController],
  providers: [TeamMembersService, TeamMembersRepositoryImpl],
  exports: [TeamMembersRepositoryImpl, TypeOrmModule],
})
export class TeamMembersModule {}
