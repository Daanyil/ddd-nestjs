import type { Relation } from 'typeorm';
import { Column, CreateDateColumn, Entity, OneToMany, PrimaryColumn } from 'typeorm';

import type { ProductOrmEntity } from '../../../../../product/infrastructure/persistence/typeorm/entities/product.orm-entity';

@Entity('users')
export class UserOrmEntity {
  @PrimaryColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column({ unique: true })
  email: string;

  @Column({ name: 'password_hash' })
  passwordHash: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @OneToMany('ProductOrmEntity', 'owner')
  products: Relation<ProductOrmEntity[]>;
}
