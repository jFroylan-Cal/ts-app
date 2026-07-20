import { Injectable, Logger } from '@nestjs/common';
import { CreateTeamMemberDto } from './dto/create-team-member.dto';
import { UpdateTeamMemberDto } from './dto/update-team-member.dto';
import { TeamMembersRepositoryImpl } from './repository/team-members.repository.impl';
import { formatDates } from 'src/common/functions/formatDates';
import { UserRepositoryImpl } from 'src/auth/repository/user.repository.impl';

@Injectable()
export class TeamMembersService {
  private readonly logger = new Logger(TeamMembersService.name);
  constructor(
    private readonly teamMemberRepository: TeamMembersRepositoryImpl,
    private readonly userRepository: UserRepositoryImpl,
  ) {}

  async create(createTeamMemberDto: CreateTeamMemberDto) {
    const { role, isLeader, addedAt, userId } = createTeamMemberDto;
    try {
      const existingUser = await this.userRepository.findById(userId);
      if (!existingUser) {
        this.logger.error('User not found');
        throw new Error('User not found');
      }
      const newTeamMember = await this.teamMemberRepository.create({
        role,
        isLeader,
        addedAt: new Date(formatDates(addedAt)),
        user: existingUser,
      });
      this.logger.log('Team member created successfully');
      return newTeamMember;
    } catch (error) {
      this.logger.error('Error creating team member');
      throw error;
    }
  }

  findAll() {
    return `This action returns all teamMembers`;
  }

  findOne(id: string) {
    return `This action returns a #${id} teamMember`;
  }

  async update(id: string, updateTeamMemberDto: UpdateTeamMemberDto) {
    try {
      const teamMember =
        await this.teamMemberRepository.findTeamMemberByTeamId(id);
      if (!teamMember) {
        this.logger.error('Team member not found');
        throw new Error('Team member not found');
      }
      if (
        updateTeamMemberDto.role.length === 0 &&
        updateTeamMemberDto.isLeader === undefined
      ) {
        throw new Error('Team member cannot be updated');
      }
      const { role, isLeader } = updateTeamMemberDto;
      if (role && role.length > 0) {
        teamMember.role = role;
      }
      if (isLeader === true || isLeader === false) {
        teamMember.isLeader = isLeader;
      }
      const updatedTeamMember = await this.teamMemberRepository.update(
        id,
        teamMember,
      );
      this.logger.log('Team member updated successfully');
      return updatedTeamMember;
    } catch (error) {
      this.logger.error('Error updating team member');
      throw error;
    }
  }

  async remove(id: string) {
    try {
      const teamMember =
        await this.teamMemberRepository.findTeamMemberByUserId(id);
      if (!teamMember) {
        this.logger.error('Team member not found');
        throw new Error('Team member not found');
      }
      if (teamMember.isActive === false) {
        this.logger.error('Team member is already inactive');
        throw new Error('Team member is already inactive');
      }
      teamMember.isActive = false;
      this.teamMemberRepository.update(id, teamMember);
      this.logger.log('Team member removed successfully');
    } catch (error) {
      this.logger.error('Error removing team member');
      throw error;
    }
  }
}
