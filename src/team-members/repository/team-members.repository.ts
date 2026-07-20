import { TeamMemberOrmEntity } from '../entities/team-member.orm.entity';

export interface TeamMembersRepository {
  findTeamMemberByUserId(userId: string): Promise<TeamMemberOrmEntity | null>;
  findTeamMemberByTeamId(teamId: string): Promise<TeamMemberOrmEntity | null>;
  create(
    teamMembersData: Partial<TeamMemberOrmEntity>,
  ): Promise<TeamMemberOrmEntity>;
  update(
    id: string,
    teamMembersData: Partial<TeamMemberOrmEntity>,
  ): Promise<TeamMemberOrmEntity>;
  delete(id: string): Promise<void>;
}
