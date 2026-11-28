import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddBookingExclusionConstraint1794075436236 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
    CREATE EXTENSION IF NOT EXISTS btree_gist;
  `);

    await queryRunner.query(`
    ALTER TABLE bookings
    ADD CONSTRAINT no_overlapping_bookings
    EXCLUDE USING GIST (
      "unitId" WITH =,
      daterange(check_in, check_out, '[)') WITH &&
    )
    WHERE (status IN ('PENDING', 'CONFIRMED'));
  `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE bookings
      DROP CONSTRAINT no_overlapping_bookings;
    `);
  }
}
