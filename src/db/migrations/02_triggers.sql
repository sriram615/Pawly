-- 1. updated_at auto-update function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Apply updated_at to tables
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();
CREATE TRIGGER update_pricing_config_updated_at BEFORE UPDATE ON pricing_config FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();

-- 2. Recalculate rating_avg after review insertion
CREATE OR REPLACE FUNCTION update_walker_rating_avg()
RETURNS TRIGGER AS $$
BEGIN
    UPDATE walkers
    SET rating_avg = (
        SELECT AVG(rating)
        FROM reviews
        WHERE walker_id = NEW.walker_id
    )
    WHERE id = NEW.walker_id;
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER tr_update_walker_rating_avg
AFTER INSERT ON reviews
FOR EACH ROW
EXECUTE PROCEDURE update_walker_rating_avg();

-- 3. Increment total_walks after walk_session completion
CREATE OR REPLACE FUNCTION increment_walker_total_walks()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.status = 'completed' AND OLD.status != 'completed' THEN
        UPDATE walkers
        SET total_walks = total_walks + 1
        WHERE id = NEW.walker_id;
    END IF;
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER tr_increment_walker_total_walks
AFTER UPDATE ON walk_sessions
FOR EACH ROW
EXECUTE PROCEDURE increment_walker_total_walks();
