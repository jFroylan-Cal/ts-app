import { TeamOrmEntity } from '../entities/team.orm.entity';

export interface TeamRepository {
  create(team: Partial<TeamOrmEntity>): Promise<TeamOrmEntity>;
  update(
    id: string,
    team: Partial<TeamOrmEntity>,
  ): Promise<TeamOrmEntity | null>;
  delete(id: string): Promise<void>;
  findById(id: string): Promise<TeamOrmEntity | null>;
  findByName(name: string): Promise<TeamOrmEntity | null>;
}
