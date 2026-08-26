import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { TeamMemberOrmEntity } from '../entities/team-member.orm.entity';
import { TeamMembersRepository } from './team-members.repository';

export class TeamMembersRepositoryImpl implements TeamMembersRepository {
  constructor(
    @InjectRepository(TeamMemberOrmEntity)
    private readonly ormRepository: Repository<TeamMemberOrmEntity>,
    private readonly dataSource: DataSource,
  ) {}

  async create(
    teamMembersData: Partial<TeamMemberOrmEntity>,
  ): Promise<TeamMemberOrmEntity> {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();
    try {
      const newTeamMember = queryRunner.manager.create(
        TeamMemberOrmEntity,
        teamMembersData,
      );
      const saveTeamMember = await queryRunner.manager.save(newTeamMember);
      await queryRunner.commitTransaction();
      return saveTeamMember;
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  async update(
    id: string,
    teamMembers: Partial<TeamMemberOrmEntity>,
  ): Promise<TeamMemberOrmEntity | null> {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();
    try {
      const teamMemberToUpdate = await queryRunner.manager.findOne(
        TeamMemberOrmEntity,
        {
          where: { id },
        },
      );
      if (!teamMemberToUpdate) {
        await queryRunner.rollbackTransaction();
        return null;
      }
      const mergedTeamMember = queryRunner.manager.merge(
        TeamMemberOrmEntity,
        teamMemberToUpdate,
        teamMembers,
      );
      const saveTeamMember = await queryRunner.manager.save(
        TeamMemberOrmEntity,
        mergedTeamMember,
      );
      await queryRunner.commitTransaction();
      return saveTeamMember;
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
      const teamMember = await queryRunner.manager.findOne(
        TeamMemberOrmEntity,
        {
          where: { id },
        },
      );
      if (!teamMember) {
        throw new Error('Team member not found');
      }
      teamMember.isActive = false;
      const saveTeamMember = await queryRunner.manager.save(teamMember);
      await queryRunner.commitTransaction();
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  async findTeamMemberByUserId(
    userId: string,
  ): Promise<TeamMemberOrmEntity | null> {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    try {
      const teamMember = await queryRunner.manager.findOne(
        TeamMemberOrmEntity,
        {
          where: { user: { id: userId } },
        },
      );
      return teamMember;
    } finally {
      await queryRunner.release();
    }
  }

  findTeamMemberByTeamId(teamId: string): Promise<TeamMemberOrmEntity | null> {
    throw new Error('Method not implemented.');
  }
}
