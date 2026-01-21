import type { Relation } from 'typeorm';
import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryColumn } from 'typeorm';

import type { UserOrmEntity } from '../../../../../user/infrastructure/persistence/typeorm/entities/user.orm-entity';

@Entity('products')
export class ProductOrmEntity {
  @PrimaryColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column('numeric', { precision: 10, scale: 2 })
  amount: number;

  @Column({ length: 3 })
  currency: string;

  @Column('uuid', { name: 'owner_id' })
  ownerId: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @ManyToOne('UserOrmEntity', 'products')
  @JoinColumn({ name: 'owner_id' })
  owner: Relation<UserOrmEntity>;
}
