-- Clean Papers Database Seed Data
-- Sample data for development and testing

-- ============================================================================
-- SAMPLE PRODUCTS
-- ============================================================================

-- Get category IDs for reference
DO $$
DECLARE
    office_paper_id UUID;
    art_paper_id UUID;
    printing_paper_id UUID;
    specialty_paper_id UUID;
    weight_attr_id UUID;
    size_attr_id UUID;
    color_attr_id UUID;
    finish_attr_id UUID;
BEGIN
    -- Get category IDs
    SELECT id INTO office_paper_id FROM categories WHERE slug = 'office-paper';
    SELECT id INTO art_paper_id FROM categories WHERE slug = 'art-paper';
    SELECT id INTO printing_paper_id FROM categories WHERE slug = 'printing-paper';
    SELECT id INTO specialty_paper_id FROM categories WHERE slug = 'specialty-paper';
    
    -- Get attribute IDs
    SELECT id INTO weight_attr_id FROM product_attributes WHERE name = 'Weight';
    SELECT id INTO size_attr_id FROM product_attributes WHERE name = 'Size';
    SELECT id INTO color_attr_id FROM product_attributes WHERE name = 'Color';
    SELECT id INTO finish_attr_id FROM product_attributes WHERE name = 'Finish';

    -- Insert sample products
    INSERT INTO products (name, slug, description, short_description, sku, category_id, price, compare_at_price, stock_quantity, weight, is_featured) VALUES
    ('Premium A4 Copy Paper', 'premium-a4-copy-paper', 'High-quality white copy paper perfect for everyday printing and copying needs. Made from sustainable sources with excellent opacity and smoothness.', 'Premium white copy paper for all your printing needs', 'CP-A4-001', office_paper_id, 250.00, 300.00, 500, 2.5, true),
    ('Recycled Office Paper', 'recycled-office-paper', 'Environmentally friendly recycled paper that maintains high quality while supporting sustainability. Perfect for eco-conscious businesses.', 'Eco-friendly recycled paper for office use', 'CP-REC-001', office_paper_id, 200.00, null, 300, 2.3, false),
    ('Watercolor Art Paper', 'watercolor-art-paper', 'Professional-grade watercolor paper with excellent water absorption and texture. Ideal for watercolor paintings and mixed media art.', 'Professional watercolor paper for artists', 'AP-WC-001', art_paper_id, 450.00, 500.00, 150, 1.8, true),
    ('Canvas Texture Paper', 'canvas-texture-paper', 'Textured paper that mimics canvas surface, perfect for acrylic painting and digital art printing. Heavy-weight and durable.', 'Canvas-textured paper for art projects', 'AP-CT-001', art_paper_id, 380.00, null, 200, 2.1, false),
    ('Photo Printing Paper Glossy', 'photo-printing-paper-glossy', 'High-gloss photo paper for professional photo printing. Delivers vibrant colors and sharp details with water-resistant coating.', 'Professional glossy photo paper', 'PP-GL-001', printing_paper_id, 320.00, 350.00, 250, 1.5, true),
    ('Matte Photo Paper', 'matte-photo-paper', 'Premium matte finish photo paper that reduces glare and fingerprints. Perfect for art reproductions and professional photography.', 'Professional matte photo paper', 'PP-MT-001', printing_paper_id, 300.00, null, 180, 1.6, false),
    ('Metallic Specialty Paper', 'metallic-specialty-paper', 'Unique metallic finish paper that adds elegance to invitations, certificates, and special projects. Available in gold and silver.', 'Elegant metallic finish paper', 'SP-MT-001', specialty_paper_id, 580.00, 650.00, 100, 1.9, true),
    ('Transparent Vellum Paper', 'transparent-vellum-paper', 'Semi-transparent vellum paper perfect for overlays, tracing, and architectural drawings. Smooth surface with excellent ink adhesion.', 'Professional vellum tracing paper', 'SP-VL-001', specialty_paper_id, 420.00, null, 120, 1.2, false);

    -- Insert product attributes for each product
    -- Premium A4 Copy Paper attributes
    INSERT INTO product_attribute_product_values (product_id, attribute_id, value) 
    SELECT p.id, weight_attr_id, '80' FROM products p WHERE p.sku = 'CP-A4-001'
    UNION ALL
    SELECT p.id, size_attr_id, 'A4' FROM products p WHERE p.sku = 'CP-A4-001'
    UNION ALL
    SELECT p.id, color_attr_id, 'White' FROM products p WHERE p.sku = 'CP-A4-001';

    -- Recycled Office Paper attributes
    INSERT INTO product_attribute_product_values (product_id, attribute_id, value) 
    SELECT p.id, weight_attr_id, '75' FROM products p WHERE p.sku = 'CP-REC-001'
    UNION ALL
    SELECT p.id, size_attr_id, 'A4' FROM products p WHERE p.sku = 'CP-REC-001'
    UNION ALL
    SELECT p.id, color_attr_id, 'White' FROM products p WHERE p.sku = 'CP-REC-001';

    -- Watercolor Art Paper attributes
    INSERT INTO product_attribute_product_values (product_id, attribute_id, value) 
    SELECT p.id, weight_attr_id, '300' FROM products p WHERE p.sku = 'AP-WC-001'
    UNION ALL
    SELECT p.id, size_attr_id, 'A3' FROM products p WHERE p.sku = 'AP-WC-001'
    UNION ALL
    SELECT p.id, color_attr_id, 'White' FROM products p WHERE p.sku = 'AP-WC-001'
    UNION ALL
    SELECT p.id, finish_attr_id, 'Matte' FROM products p WHERE p.sku = 'AP-WC-001';

    -- Photo Printing Paper Glossy attributes
    INSERT INTO product_attribute_product_values (product_id, attribute_id, value) 
    SELECT p.id, weight_attr_id, '260' FROM products p WHERE p.sku = 'PP-GL-001'
    UNION ALL
    SELECT p.id, size_attr_id, 'A4' FROM products p WHERE p.sku = 'PP-GL-001'
    UNION ALL
    SELECT p.id, color_attr_id, 'White' FROM products p WHERE p.sku = 'PP-GL-001'
    UNION ALL
    SELECT p.id, finish_attr_id, 'Glossy' FROM products p WHERE p.sku = 'PP-GL-001';

END $$;

-- ============================================================================
-- SAMPLE SERVICES
-- ============================================================================

INSERT INTO services (name, slug, description, short_description, price_type, base_price, is_active, sort_order) VALUES
('Custom Printing Service', 'custom-printing', 'Professional custom printing services for business cards, brochures, flyers, and marketing materials. High-quality printing with fast turnaround times.', 'Professional custom printing for all your business needs', 'per_unit', 5.00, true, 1),
('Large Format Printing', 'large-format-printing', 'Large format printing for banners, posters, and signage. Perfect for events, advertising, and professional presentations.', 'Large format printing for banners and posters', 'per_unit', 25.00, true, 2),
('Document Binding Service', 'document-binding', 'Professional document binding services including spiral binding, perfect binding, and hardcover binding for reports, manuals, and books.', 'Professional document binding services', 'per_unit', 15.00, true, 3),
('Design Consultation', 'design-consultation', 'Expert design consultation services to help you create the perfect printed materials. Our designers work with you to achieve your vision.', 'Expert design consultation for your projects', 'custom_quote', null, true, 4);

-- ============================================================================
-- SAMPLE PARTNERS
-- ============================================================================

INSERT INTO partners (name, slug, description, logo_url, website_url, contact_email, partnership_type, is_featured, sort_order) VALUES
('Ethiopian Paper Mills', 'ethiopian-paper-mills', 'Leading paper manufacturer in Ethiopia, providing high-quality raw materials for our premium paper products.', '/placeholder.svg?height=100&width=200&text=Ethiopian+Paper+Mills', 'https://ethiopianpapermills.com', 'contact@ethiopianpapermills.com', 'supplier', true, 1),
('Addis Printing Solutions', 'addis-printing-solutions', 'Professional printing partner offering specialized printing services and equipment for large-scale projects.', '/placeholder.svg?height=100&width=200&text=Addis+Printing', 'https://addisprintingsolutions.com', 'info@addisprintingsolutions.com', 'distributor', true, 2),
('Green Paper Initiative', 'green-paper-initiative', 'Environmental partner focused on sustainable paper production and recycling programs throughout Ethiopia.', '/placeholder.svg?height=100&width=200&text=Green+Paper', 'https://greenpaperinitiative.org', 'contact@greenpaperinitiative.org', 'affiliate', false, 3),
('Office Supply Network', 'office-supply-network', 'Nationwide office supply distributor helping us reach customers across Ethiopia with reliable delivery services.', '/placeholder.svg?height=100&width=200&text=Office+Supply', 'https://officesupplynetwork.com', 'sales@officesupplynetwork.com', 'distributor', true, 4);

-- ============================================================================
-- SAMPLE PAGES
-- ============================================================================

INSERT INTO pages (title, slug, content, excerpt, status, meta_title, meta_description, sort_order) VALUES
('About Clean Papers', 'about', '<h1>About Clean Papers</h1><p>Clean Papers has been Ethiopia''s leading provider of premium paper products since 2010. We are committed to delivering high-quality paper solutions for businesses, artists, and individuals across the country.</p><h2>Our Mission</h2><p>To provide sustainable, high-quality paper products that meet the diverse needs of our customers while supporting environmental responsibility.</p><h2>Our Values</h2><ul><li>Quality Excellence</li><li>Environmental Sustainability</li><li>Customer Satisfaction</li><li>Innovation</li></ul>', 'Learn about Clean Papers, Ethiopia''s leading provider of premium paper products since 2010.', 'published', 'About Clean Papers - Premium Paper Products Ethiopia', 'Learn about Clean Papers, Ethiopia''s leading provider of premium paper products. Quality, sustainability, and customer satisfaction since 2010.', 1),

('Terms of Service', 'terms-of-service', '<h1>Terms of Service</h1><p>Last updated: January 2024</p><h2>1. Acceptance of Terms</h2><p>By accessing and using Clean Papers website and services, you accept and agree to be bound by the terms and provision of this agreement.</p><h2>2. Products and Services</h2><p>Clean Papers provides paper products and related services. All product descriptions, prices, and availability are subject to change without notice.</p><h2>3. Orders and Payment</h2><p>All orders are subject to acceptance and availability. Payment must be made in full before shipment unless credit terms have been arranged.</p><h2>4. Shipping and Delivery</h2><p>We strive to deliver products within the estimated timeframe, but delivery dates are not guaranteed.</p>', 'Terms of Service for Clean Papers - Please read carefully before using our services.', 'published', 'Terms of Service - Clean Papers', 'Read our Terms of Service for Clean Papers. Important information about using our website and services.', 2),

('Privacy Policy', 'privacy-policy', '<h1>Privacy Policy</h1><p>Last updated: January 2024</p><h2>Information We Collect</h2><p>We collect information you provide directly to us, such as when you create an account, make a purchase, or contact us.</p><h2>How We Use Your Information</h2><p>We use the information we collect to provide, maintain, and improve our services, process transactions, and communicate with you.</p><h2>Information Sharing</h2><p>We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except as described in this policy.</p><h2>Data Security</h2><p>We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.</p>', 'Our Privacy Policy explains how we collect, use, and protect your personal information.', 'published', 'Privacy Policy - Clean Papers', 'Learn how Clean Papers protects your privacy and handles your personal information. Our comprehensive privacy policy.', 3),

('Shipping Information', 'shipping-info', '<h1>Shipping Information</h1><h2>Delivery Areas</h2><p>We deliver throughout Ethiopia, with same-day delivery available in Addis Ababa for orders placed before 2 PM.</p><h2>Shipping Rates</h2><ul><li>Addis Ababa: Free delivery on orders over 1000 ETB</li><li>Other cities: Flat rate of 100 ETB</li><li>Rural areas: 150 ETB</li></ul><h2>Processing Time</h2><p>Orders are typically processed within 1-2 business days. Custom orders may require additional time.</p><h2>Tracking</h2><p>You will receive a tracking number via email once your order ships.</p>', 'Complete shipping information including delivery areas, rates, and processing times.', 'published', 'Shipping Information - Clean Papers', 'Complete shipping information for Clean Papers including delivery areas, rates, processing times, and tracking details.', 4);

-- ============================================================================
-- SAMPLE DISCOUNT CODES
-- ============================================================================

INSERT INTO discount_codes (code, name, description, type, value, minimum_order_amount, usage_limit, starts_at, expires_at) VALUES
('WELCOME10', 'Welcome Discount', 'Welcome discount for new customers', 'percentage', 10.00, 500.00, 100, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP + INTERVAL '30 days'),
('BULK20', 'Bulk Order Discount', '20% off for bulk orders over 2000 ETB', 'percentage', 20.00, 2000.00, 50, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP + INTERVAL '60 days'),
('FREESHIP', 'Free Shipping', 'Free shipping on any order', 'free_shipping', 0.00, 0.00, 200, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP + INTERVAL '90 days'),
('STUDENT15', 'Student Discount', 'Special discount for students', 'percentage', 15.00, 300.00, null, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP + INTERVAL '365 days');

-- ============================================================================
-- SAMPLE NOTIFICATION TEMPLATES
-- ============================================================================

INSERT INTO notification_templates (name, type, event, subject, content, variables) VALUES
('Order Confirmation Email', 'email', 'order_confirmed', 'Order Confirmation - {{order_number}}', 
'<h1>Thank you for your order!</h1>
<p>Dear {{customer_name}},</p>
<p>We have received your order #{{order_number}} and it is being processed.</p>
<h2>Order Details:</h2>
<p>Order Total: {{total_amount}} ETB</p>
<p>Estimated Delivery: {{estimated_delivery}}</p>
<p>You can track your order status at: <a href="{{order_url}}">{{order_url}}</a></p>
<p>Thank you for choosing Clean Papers!</p>', 
ARRAY['customer_name', 'order_number', 'total_amount', 'estimated_delivery', 'order_url']),

('Order Shipped Email', 'email', 'order_shipped', 'Your Order Has Shipped - {{order_number}}',
'<h1>Your order is on its way!</h1>
<p>Dear {{customer_name}},</p>
<p>Great news! Your order #{{order_number}} has been shipped.</p>
<p>Tracking Number: {{tracking_number}}</p>
<p>Estimated Delivery: {{estimated_delivery}}</p>
<p>You can track your package at: <a href="{{tracking_url}}">{{tracking_url}}</a></p>',
ARRAY['customer_name', 'order_number', 'tracking_number', 'estimated_delivery', 'tracking_url']),

('Low Stock Alert', 'email', 'low_stock', 'Low Stock Alert - {{product_name}}',
'<h1>Low Stock Alert</h1>
<p>Product: {{product_name}} ({{sku}})</p>
<p>Current Stock: {{current_stock}}</p>
<p>Threshold: {{threshold}}</p>
<p>Please reorder soon to avoid stockouts.</p>',
ARRAY['product_name', 'sku', 'current_stock', 'threshold']),

('Welcome Email', 'email', 'user_registered', 'Welcome to Clean Papers!',
'<h1>Welcome to Clean Papers!</h1>
<p>Dear {{customer_name}},</p>
<p>Thank you for joining Clean Papers! We''re excited to have you as part of our community.</p>
<p>As a welcome gift, use code WELCOME10 for 10% off your first order.</p>
<p>Start shopping: <a href="{{shop_url}}">{{shop_url}}</a></p>',
ARRAY['customer_name', 'shop_url']);

-- ============================================================================
-- SAMPLE SUPPLIERS
-- ============================================================================

INSERT INTO suppliers (name, contact_person, email, phone, address, tax_id, payment_terms) VALUES
('Ethiopian Pulp & Paper Corporation', 'Alemayehu Tadesse', 'procurement@eppc.gov.et', '+251-11-123-4567', 'Addis Ababa, Ethiopia', 'TIN-001234567', 30),
('International Paper Supplies', 'Sarah Johnson', 'sales@intlpaper.com', '+1-555-123-4567', 'New York, USA', 'US-123456789', 45),
('Green Forest Papers Ltd', 'Mohammed Ali', 'orders@greenforest.et', '+251-11-987-6543', 'Bahir Dar, Ethiopia', 'TIN-987654321', 15),
('Premium Paper Solutions', 'Lisa Chen', 'contact@premiumpapers.com', '+86-21-1234-5678', 'Shanghai, China', 'CN-987654321', 60);

-- ============================================================================
-- SAMPLE ANALYTICS DATA
-- ============================================================================

-- Insert sample daily analytics for the past 30 days
INSERT INTO analytics_daily_summary (date, total_visitors, unique_visitors, page_views, bounce_rate, avg_session_duration, conversion_rate, revenue, orders_count)
SELECT 
    date_series,
    FLOOR(RANDOM() * 500 + 100)::INTEGER,
    FLOOR(RANDOM() * 300 + 80)::INTEGER,
    FLOOR(RANDOM() * 1500 + 300)::INTEGER,
    ROUND((RANDOM() * 30 + 40)::NUMERIC, 2),
    FLOOR(RANDOM() * 300 + 120)::INTEGER,
    ROUND((RANDOM() * 3 + 1)::NUMERIC, 2),
    ROUND((RANDOM() * 5000 + 1000)::NUMERIC, 2),
    FLOOR(RANDOM() * 20 + 5)::INTEGER
FROM generate_series(CURRENT_DATE - INTERVAL '29 days', CURRENT_DATE, INTERVAL '1 day') AS date_series
ON CONFLICT (date) DO NOTHING;
-- ============================================================================
-- SAMPLE SYSTEM LOGS
-- ============================================================================

-- Insert sample activity logs
INSERT INTO activity_logs (user_id, action, entity_type, entity_id, ip_address, user_agent) 
SELECT 
    u.id,
    'login',
    'user',
    u.id,
    ('192.168.1.' || FLOOR(RANDOM() * 255 + 1)::TEXT)::inet,
    'Mozilla/5.0 (compatible; sample-browser)'
FROM users u
WHERE u.role = 'super_admin';

-- ============================================================================
-- PERFORMANCE OPTIMIZATION
-- ============================================================================

-- Additional indexes for better query performance
CREATE INDEX CONCURRENTLY idx_products_category_status ON products(category_id, status);
CREATE INDEX CONCURRENTLY idx_orders_user_status ON orders(user_id, status);
CREATE INDEX CONCURRENTLY idx_order_items_product_created ON order_items(product_id, created_at);
CREATE INDEX CONCURRENTLY idx_inventory_transactions_product_type ON inventory_transactions(product_id, type);
CREATE INDEX CONCURRENTLY idx_analytics_events_type_date ON analytics_events(event_type, created_at);

-- Partial indexes for active records only
CREATE INDEX CONCURRENTLY idx_products_active_featured ON products(is_featured) WHERE status = 'active';
CREATE INDEX CONCURRENTLY idx_categories_active ON categories(sort_order) WHERE is_active = true;

-- Composite indexes for common query patterns
CREATE INDEX CONCURRENTLY idx_product_reviews_product_approved ON product_reviews(product_id, is_approved, rating);
CREATE INDEX CONCURRENTLY idx_orders_status_created ON orders(status, created_at);
CREATE INDEX CONCURRENTLY idx_notifications_user_read_created ON notifications(user_id, is_read, created_at);

-- ============================================================================
-- MAINTENANCE PROCEDURES
-- ============================================================================

-- Function to clean up old analytics events (keep last 90 days)
CREATE OR REPLACE FUNCTION cleanup_old_analytics()
RETURNS INTEGER AS $$
DECLARE
    deleted_count INTEGER;
BEGIN
    DELETE FROM analytics_events 
    WHERE created_at < CURRENT_DATE - INTERVAL '90 days';
    
    GET DIAGNOSTICS deleted_count = ROW_COUNT;
    
    INSERT INTO activity_logs (action, entity_type, new_values)
    VALUES ('cleanup_analytics', 'system', jsonb_build_object('deleted_count', deleted_count));
    
    RETURN deleted_count;
END;
$$ LANGUAGE plpgsql;

-- Function to update product search vectors (for full-text search)
CREATE OR REPLACE FUNCTION update_product_search_vectors()
RETURNS VOID AS $$
BEGIN
    -- Add tsvector column if it doesn't exist
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_name = 'products' AND column_name = 'search_vector'
    ) THEN
        ALTER TABLE products ADD COLUMN search_vector tsvector;
        CREATE INDEX idx_products_search_vector ON products USING gin(search_vector);
    END IF;
    
    -- Update search vectors
    UPDATE products SET search_vector = 
        setweight(to_tsvector('english', COALESCE(name, '')), 'A') ||
        setweight(to_tsvector('english', COALESCE(description, '')), 'B') ||
        setweight(to_tsvector('english', COALESCE(sku, '')), 'C');
END;
$$ LANGUAGE plpgsql;

-- Function to recalculate product ratings
CREATE OR REPLACE FUNCTION recalculate_product_ratings()
RETURNS VOID AS $$
BEGIN
    -- Add rating columns if they don't exist
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_name = 'products' AND column_name = 'average_rating'
    ) THEN
        ALTER TABLE products ADD COLUMN average_rating DECIMAL(3,2) DEFAULT 0;
        ALTER TABLE products ADD COLUMN review_count INTEGER DEFAULT 0;
    END IF;
    
    -- Update product ratings
    UPDATE products SET 
        average_rating = COALESCE(review_stats.avg_rating, 0),
        review_count = COALESCE(review_stats.review_count, 0)
    FROM (
        SELECT 
            product_id,
            ROUND(AVG(rating)::NUMERIC, 2) as avg_rating,
            COUNT(*) as review_count
        FROM product_reviews 
        WHERE is_approved = true
        GROUP BY product_id
    ) review_stats
    WHERE products.id = review_stats.product_id;
END;
$$ LANGUAGE plpgsql;

-- ============================================================================
-- BACKUP AND RECOVERY PROCEDURES
-- ============================================================================

-- Function to create a backup manifest
CREATE OR REPLACE FUNCTION create_backup_manifest()
RETURNS JSONB AS $$
DECLARE
    manifest JSONB;
BEGIN
    SELECT jsonb_build_object(
        'timestamp', CURRENT_TIMESTAMP,
        'database_name', current_database(),
        'version', version(),
        'table_counts', jsonb_object_agg(
            schemaname || '.' || tablename,
            n_tup_ins + n_tup_upd + n_tup_del
        )
    ) INTO manifest
    FROM pg_stat_user_tables;
    
    RETURN manifest;
END;
$$ LANGUAGE plpgsql;

-- ============================================================================
-- MONITORING AND HEALTH CHECKS
-- ============================================================================

-- Function to check database health
CREATE OR REPLACE FUNCTION check_database_health()
RETURNS TABLE(
    check_name TEXT,
    status TEXT,
    details TEXT
) AS $$
BEGIN
    -- Check for long-running queries
    RETURN QUERY
    SELECT 
        'long_running_queries'::TEXT,
        CASE WHEN COUNT(*) > 0 THEN 'WARNING' ELSE 'OK' END::TEXT,
        'Found ' || COUNT(*) || ' queries running longer than 5 minutes'::TEXT
    FROM pg_stat_activity 
    WHERE state = 'active' 
    AND query_start < NOW() - INTERVAL '5 minutes'
    AND query NOT LIKE '%pg_stat_activity%';
    
    -- Check for table bloat
    RETURN QUERY
    SELECT 
        'table_sizes'::TEXT,
        'INFO'::TEXT,
        'Largest tables: ' || string_agg(
            schemaname || '.' || tablename || ' (' || 
            pg_size_pretty(pg_total_relation_size(schemaname||'.'||tablename)) || ')',
            ', ' ORDER BY pg_total_relation_size(schemaname||'.'||tablename) DESC
        )::TEXT
    FROM pg_tables 
    WHERE schemaname = 'public'
    LIMIT 5;
    
    -- Check for unused indexes
    RETURN QUERY
    SELECT 
        'unused_indexes'::TEXT,
        CASE WHEN COUNT(*) > 0 THEN 'WARNING' ELSE 'OK' END::TEXT,
        'Found ' || COUNT(*) || ' potentially unused indexes'::TEXT
    FROM pg_stat_user_indexes 
    WHERE idx_scan = 0 
    AND schemaname = 'public';
    
END;
$$ LANGUAGE plpgsql;

-- ============================================================================
-- FINAL SETUP AND VALIDATION
-- ============================================================================

-- Validate foreign key constraints
DO $$
DECLARE
    constraint_violations INTEGER := 0;
BEGIN
    -- Check for orphaned records
    SELECT COUNT(*) INTO constraint_violations
    FROM (
        SELECT 'products' as table_name, COUNT(*) as violations
        FROM products p 
        LEFT JOIN categories c ON p.category_id = c.id 
        WHERE p.category_id IS NOT NULL AND c.id IS NULL
        
        UNION ALL
        
        SELECT 'order_items', COUNT(*)
        FROM order_items oi 
        LEFT JOIN orders o ON oi.order_id = o.id 
        WHERE o.id IS NULL
        
        UNION ALL
        
        SELECT 'cart_items', COUNT(*)
        FROM cart_items ci 
        LEFT JOIN products p ON ci.product_id = p.id 
        WHERE ci.product_id IS NOT NULL AND p.id IS NULL
    ) violations_summary
    WHERE violations > 0;
    
    IF constraint_violations > 0 THEN
        RAISE WARNING 'Found % constraint violations that need to be addressed', constraint_violations;
    ELSE
        RAISE NOTICE 'All foreign key constraints are valid';
    END IF;
END $$;

-- Update statistics for query planner
DO $$
DECLARE
    r RECORD;
BEGIN
    FOR r IN SELECT tablename FROM pg_tables WHERE schemaname = 'public'
    LOOP
        EXECUTE 'ANALYZE ' || quote_ident(r.tablename);
    END LOOP;
END $$;

-- Final success message
DO $$
BEGIN
    RAISE NOTICE 'Clean Papers database schema has been successfully created and seeded!';
    RAISE NOTICE 'Database includes:';
    RAISE NOTICE '- Complete e-commerce schema with proper normalization';
    RAISE NOTICE '- Sample data for testing and development';
    RAISE NOTICE '- Performance indexes and optimization';
    RAISE NOTICE '- Security policies and row-level security';
    RAISE NOTICE '- Maintenance and monitoring functions';
    RAISE NOTICE '- Business logic triggers and functions';
    RAISE NOTICE '';
    RAISE NOTICE 'Next steps:';
    RAISE NOTICE '1. Configure application connection settings';
    RAISE NOTICE '2. Set up regular maintenance jobs';
    RAISE NOTICE '3. Configure backup procedures';
    RAISE NOTICE '4. Review and adjust security policies';
    RAISE NOTICE '5. Monitor performance and optimize as needed';
END $$;
