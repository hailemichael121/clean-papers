# Clean Papers Database Schema

This directory contains the complete database schema and setup files for the Clean Papers e-commerce system.

## Overview

The database is designed using PostgreSQL with a fully normalized schema that supports:

- **User Management**: Customer accounts, admin users, profiles, and addresses
- **Product Catalog**: Products, categories, variants, attributes, and inventory
- **Order Processing**: Shopping cart, orders, payments, and fulfillment
- **Content Management**: Pages, blog posts, and dynamic content
- **Business Operations**: Services, bulk orders, partners, and suppliers
- **Analytics**: User behavior tracking, sales analytics, and reporting
- **Communications**: Notifications, email templates, and messaging
- **System Administration**: Settings, logs, and maintenance

## Files

- `schema.sql` - Complete database schema with tables, indexes, triggers, and functions
- `seed-data.sql` - Sample data for development and testing
- `README.md` - This documentation file

## Key Features

### 🏗️ **Normalized Design**

- Third normal form (3NF) compliance
- Proper foreign key relationships
- Minimal data redundancy
- Optimized for data integrity

### 🔒 **Security**

- Row Level Security (RLS) policies
- User role-based access control
- Secure password handling
- Data encryption support

### ⚡ **Performance**

- Strategic indexing for common queries
- Partial indexes for filtered data
- Composite indexes for complex queries
- Query optimization functions

### 🔄 **Business Logic**

- Automated inventory tracking
- Order total calculations
- Stock level monitoring
- Audit trail logging

### 📊 **Analytics Ready**

- Event tracking tables
- Daily summary aggregations
- Customer behavior analysis
- Sales performance metrics

## Database Tables

### Core Tables

- `users` - User accounts and authentication
- `user_profiles` - Extended user information
- `addresses` - Shipping and billing addresses

### Product Catalog

- `categories` - Hierarchical product categories
- `products` - Main product information
- `product_variants` - Product variations (size, color, etc.)
- `product_attributes` - Configurable product attributes
- `product_images` - Product image management

### Order Management

- `orders` - Customer orders
- `order_items` - Individual order line items
- `order_status_history` - Order status tracking
- `cart_items` - Shopping cart functionality

### Inventory

- `inventory_transactions` - Stock movement tracking
- `suppliers` - Supplier information
- `purchase_orders` - Procurement management

### Payments

- `payment_transactions` - Payment processing records
- `discount_codes` - Coupon and discount management

### Content & Communications

- `pages` - Static page content
- `blog_posts` - Blog and news articles
- `notifications` - User notifications
- `email_queue` - Email delivery queue

### Analytics

- `analytics_events` - User behavior tracking
- `analytics_daily_summary` - Aggregated daily metrics
- `activity_logs` - System activity logging

## Setup Instructions

### 1. Prerequisites

- PostgreSQL 12+ installed
- Database user with CREATE privileges
- psql command-line tool

### 2. Create Database

\`\`\`bash
createdb clean_papers_db
\`\`\`

### 3. Run Schema Setup

\`\`\`bash
psql -d clean_papers_db -f schema.sql
\`\`\`

### 4. Load Sample Data (Optional)

\`\`\`bash
psql -d clean_papers_db -f seed-data.sql
\`\`\`

### 5. Verify Installation

\`\`\`sql
-- Check table count
SELECT COUNT(*) FROM information_schema.tables
WHERE table_schema = 'public';

-- Verify sample data
SELECT COUNT(*) FROM products;
SELECT COUNT(*) FROM categories;
SELECT COUNT(*) FROM users;
\`\`\`

## Configuration

### Environment Variables

Set these in your application:

\`\`\`env
DATABASE_URL=postgresql://username:password@localhost:5432/clean_papers_db
DB_HOST=localhost
DB_PORT=5432
DB_NAME=clean_papers_db
DB_USER=your_username
DB_PASSWORD=your_password
\`\`\`

### Connection Pool Settings

Recommended settings for production:

\`\`\`javascript
const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  max: 20, // Maximum connections
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});
\`\`\`

## Maintenance

### Regular Tasks

1. **Update Statistics** (Weekly)
\`\`\`sql
ANALYZE;
\`\`\`

2. **Clean Old Analytics** (Monthly)
\`\`\`sql
SELECT cleanup_old_analytics();
\`\`\`

3. **Update Search Vectors** (As needed)
\`\`\`sql
SELECT update_product_search_vectors();
\`\`\`

4. **Recalculate Ratings** (Daily)
\`\`\`sql
SELECT recalculate_product_ratings();
\`\`\`

### Health Monitoring

\`\`\`sql
-- Check database health
SELECT * FROM check_database_health();

-- Monitor table sizes
SELECT
    schemaname,
    tablename,
    pg_size_pretty(pg_total_relation_size(schemaname||'.'||tablename)) as size
FROM pg_tables
WHERE schemaname = 'public'
ORDER BY pg_total_relation_size(schemaname||'.'||tablename) DESC;
\`\`\`

## Backup Strategy

### Daily Backups

\`\`\`bash

# !/bin/bash

# Daily backup script

DATE=$(date +%Y%m%d)
pg_dump clean_papers_db > backup_${DATE}.sql
\`\`\`

### Point-in-Time Recovery

Enable WAL archiving in postgresql.conf:
\`\`\`
wal_level = replica
archive_mode = on
archive_command = 'cp %p /path/to/archive/%f'
\`\`\`

## Performance Tuning

### Key Indexes

The schema includes optimized indexes for:

- User lookups by email
- Product searches by category and status
- Order queries by user and date
- Analytics queries by event type and date

### Query Optimization Tips

1. Use prepared statements for repeated queries
2. Leverage partial indexes for filtered queries
3. Monitor slow queries with pg_stat_statements
4. Use EXPLAIN ANALYZE for query planning

## Security Considerations

### Row Level Security

- Users can only access their own data
- Admin users have elevated permissions
- Sensitive operations require authentication

### Data Protection

- Passwords are hashed using bcrypt
- PII data is properly indexed and secured
- Audit trails track all data changes

## Migration Strategy

### Version Control

- Use migration files for schema changes
- Track database version in system_settings
- Test migrations on staging environment first

### Deployment Process

1. Backup current database
2. Run migration scripts
3. Update application code
4. Verify functionality
5. Monitor performance

## Troubleshooting

### Common Issues

**Connection Problems**

- Check PostgreSQL service status
- Verify connection parameters
- Review pg_hba.conf settings

**Performance Issues**

- Run ANALYZE to update statistics
- Check for missing indexes
- Monitor connection pool usage

**Data Integrity**

- Validate foreign key constraints
- Check for orphaned records
- Review trigger functionality

### Support

For database-related issues:

1. Check the logs in `/var/log/postgresql/`
2. Review slow query logs
3. Monitor system resources
4. Contact the development team

## License

This database schema is part of the Clean Papers e-commerce system and is proprietary software. All rights reserved.
