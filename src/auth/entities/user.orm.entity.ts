import { TeamMemberOrmEntity } from '../../team-members/entities/team-member.orm.entity';
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'Users' })
export class UserOrmEntity {
  @PrimaryGeneratedColumn('uuid', { name: 'User_uuidId' })
  id!: string;

  @Column({ name: 'User_strName' })
  name!: string;

  @Column({ name: 'User_strLastName' })
  lastName!: string;

  @Column({ name: 'User_strSourName' })
  sourName!: string;

  @Column({ name: 'User_strEmail' })
  email!: string;

  @Column({ name: 'User_strPhone' })
  phone!: string;

  @Column({ name: 'User_strSecret', select: false })
  secret!: string;

  @Column({ name: 'User_dteCreated' })
  createdAt!: Date;

  @Column({ name: 'User_dteUpdate' })
  updatedAt!: Date;

  @Column({ name: 'User_bolIsActive', default: true })
  isActive!: boolean;

  @Column({
    name: 'User_arrRoles',
    type: 'text',
    array: true,
    default: ['viewer'],
  })
  role!: string[];

  @OneToMany(() => TeamMemberOrmEntity, (teamMember) => teamMember.user)
  teamMembers!: TeamMemberOrmEntity[];
}
