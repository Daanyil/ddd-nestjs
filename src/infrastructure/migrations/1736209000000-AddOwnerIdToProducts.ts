import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddOwnerIdToProducts1736209000000 implements MigrationInterface {
  name = 'AddOwnerIdToProducts1736209000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    // Add owner_id column
    await queryRunner.query(`ALTER TABLE "products" ADD "owner_id" uuid`);

    // Pick an existing user (the superuser from first migration) to be the owner of existing products
    // Assuming the superuser ID is fixed or we can find one.
    // For simplicity and safety in a dev environment, we'll just set it to a valid UUID if one exists.
    // In a real scenario, we might need a more complex strategy.
    await queryRunner.query(`
      UPDATE "products" 
      SET "owner_id" = (SELECT id FROM "users" LIMIT 1) 
      WHERE "owner_id" IS NULL
    `);

    // Make it NOT NULL after seeding
    await queryRunner.query(`ALTER TABLE "products" ALTER COLUMN "owner_id" SET NOT NULL`);

    // Add foreign key constraint
    await queryRunner.query(`
      ALTER TABLE "products" 
      ADD CONSTRAINT "FK_products_owner" 
      FOREIGN KEY ("owner_id") REFERENCES "users"("id") ON DELETE CASCADE
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "products" DROP CONSTRAINT "FK_products_owner"`);
    await queryRunner.query(`ALTER TABLE "products" DROP COLUMN "owner_id"`);
  }
}
