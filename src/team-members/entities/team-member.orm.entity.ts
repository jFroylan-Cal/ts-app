import { UserOrmEntity } from 'src/auth/entities/user.orm.entity';
import { TeamOrmEntity } from 'src/team/entities/team.orm.entity';
import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  Unique,
} from 'typeorm';

@Entity('team_members')
@Unique(['user'])
export class TeamMemberOrmEntity {
  @PrimaryGeneratedColumn('uuid', { name: 'TeamMember_uuidId' })
  id!: string;
  @Column({ name: 'TeamMember_strRole' })
  role!: string;

  @Column({ name: 'TeamMember_bolIsLeader' })
  isLeader!: boolean;

  @Column({ name: 'TeamMember_bolIsActive', default: true })
  isActive!: boolean;

  @Column({ name: 'TeamMember_dteAdded' })
  addedAt!: Date;

  @Column({ name: 'TeamMember_dteDeleted', nullable: true })
  deletedAt!: Date | null;

  @ManyToOne(() => UserOrmEntity, { onDelete: 'CASCADE' })
  @JoinColumn({
    name: 'User_uuidId',
    referencedColumnName: 'id',
  })
  user!: UserOrmEntity;

  @ManyToOne(() => TeamOrmEntity, { onDelete: 'CASCADE' })
  @JoinColumn({
    name: 'Team_uuidId',
    referencedColumnName: 'id',
  })
  team!: TeamOrmEntity;
}
