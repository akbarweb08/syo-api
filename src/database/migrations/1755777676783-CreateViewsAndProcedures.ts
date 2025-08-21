// src/migrations/008-create-views-and-procedures.ts (Updated)
import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateViewsAndProcedures1755777676783 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    // Create sales report view
    await queryRunner.query(`
      CREATE OR REPLACE VIEW sales_report AS
      SELECT 
        DATE(b.created_at) as sale_date,
        COUNT(b.id) as total_bookings,
        SUM(b.total_amount) as total_revenue,
        AVG(b.total_amount) as avg_booking_value,
        SUM(b.total_days) as total_rental_days
      FROM bookings b
      WHERE b.status NOT IN ('cancelled')
      GROUP BY DATE(b.created_at)
      ORDER BY sale_date DESC
    `);
    await queryRunner.query(`DROP PROCEDURE IF EXISTS CheckProductAvailability;`);
    // Create product availability check procedure
    await queryRunner.query(`
      CREATE PROCEDURE CheckProductAvailability(
        IN p_product_id INT,
        IN p_start_date DATE,
        IN p_end_date DATE,
        IN p_quantity INT,
        OUT p_available BOOLEAN
      )
      BEGIN
        DECLARE v_total_stock INT;
        DECLARE v_booked_quantity INT DEFAULT 0;
        
        SELECT stock_quantity INTO v_total_stock 
        FROM products WHERE id = p_product_id;
        
        SELECT COALESCE(SUM(bi.quantity), 0) INTO v_booked_quantity
        FROM booking_items bi
        JOIN bookings b ON bi.booking_id = b.id
        WHERE bi.product_id = p_product_id
        AND b.status IN ('confirmed', 'ongoing')
        AND (
          (b.start_date <= p_end_date AND b.end_date >= p_start_date)
        );
        
        SET p_available = (v_total_stock - v_booked_quantity) >= p_quantity;
      END
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP VIEW IF EXISTS sales_report`);
    await queryRunner.query(`DROP PROCEDURE IF EXISTS CheckProductAvailability`);
  }
}