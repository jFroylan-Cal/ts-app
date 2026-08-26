import { TeamMemberOrmEntity } from '../entities/team-member.orm.entity';

export interface TeamMembersRepository {
  findTeamMemberByUserId(userId: string): Promise<TeamMemberOrmEntity | null>;
  findTeamMemberByTeamId(teamId: string): Promise<TeamMemberOrmEntity | null>;
  create(
    teamMembers: Partial<TeamMemberOrmEntity>,
  ): Promise<TeamMemberOrmEntity | null>;
  update(
    id: string,
    teamMembers: Partial<TeamMemberOrmEntity>,
  ): Promise<TeamMemberOrmEntity | null>;
  delete(id: string): Promise<void>;
}
