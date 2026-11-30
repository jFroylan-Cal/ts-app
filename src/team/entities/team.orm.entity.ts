import { TeamMemberOrmEntity } from 'src/team-members/entities/team-member.orm.entity';
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';

@Entity('teams')
export class TeamOrmEntity {
  @PrimaryGeneratedColumn('uuid', {
    name: 'Team_uuidId',
  })
  id!: string;

  @Column({ name: 'Team_strName' })
  name!: string;

  @Column({ name: 'Team_strSlug', unique: true })
  slug!: string;

  @Column({ name: 'Team_bolIsActive', default: true })
  isActive!: boolean;

  @Column({ name: 'Team_dteAdded' })
  createdAt!: Date;

  @Column({ name: 'Team_dteDeleted', nullable: true })
  updatedAt!: Date | null;

  @OneToMany(() => TeamMemberOrmEntity, (teamMember) => teamMember.team)
  teamMembers!: TeamMemberOrmEntity[];
}
