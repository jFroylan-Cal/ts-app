import { InjectRepository } from '@nestjs/typeorm';
import { TeamOrmEntity } from '../entities/team.orm.entity';
import { TeamRepository } from './team.repository';
import { DataSource, Repository } from 'typeorm';

export class TeamRepositoryImpl implements TeamRepository {
  constructor(
    @InjectRepository(TeamOrmEntity)
    private readonly ormRepository: Repository<TeamOrmEntity>,
    private readonly dataSource: DataSource,
  ) {}

  async create(team: Partial<TeamOrmEntity>): Promise<TeamOrmEntity> {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();
    try {
      const newTeam = queryRunner.manager.create(TeamOrmEntity, team);
      const savedTeam = await queryRunner.manager.save(newTeam);
      await queryRunner.commitTransaction();
      return savedTeam;
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  async update(
    id: string,
    team: Partial<TeamOrmEntity>,
  ): Promise<TeamOrmEntity | null> {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();
    try {
      const teamToUpdate = await queryRunner.manager.findOne(TeamOrmEntity, {
        where: { id },
      });
      if (!teamToUpdate) {
        await queryRunner.rollbackTransaction();
        return null;
      }
      const mergedTeam = queryRunner.manager.merge(
        TeamOrmEntity,
        teamToUpdate,
        team,
      );
      const savedTeam = await queryRunner.manager.save(TeamOrmEntity, mergedTeam);
      await queryRunner.commitTransaction();
      return savedTeam;
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  async delete(id: string): Promise<void> {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();
    try {
      const team = await queryRunner.manager.findOne(TeamOrmEntity, {
        where: { id },
      });
      if (!team) {
        throw new Error('Team not found');
      }
      team.isActive = false;
      await queryRunner.manager.save(team);
      await queryRunner.commitTransaction();
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  async findById(id: string): Promise<TeamOrmEntity | null> {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    try {
      const team = await queryRunner.manager.findOne(TeamOrmEntity, {
        where: { id },
      });
      return team;
    } finally {
      await queryRunner.release();
    }
  }

  async findByName(name: string): Promise<TeamOrmEntity | null> {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    try {
      const team = await queryRunner.manager.findOne(TeamOrmEntity, {
        where: { name },
      });
      return team;
    } finally {
      await queryRunner.release();
    }
  }
}
