CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Types
DO $$ BEGIN
    CREATE TYPE size_category_enum AS ENUM ('small', 'medium', 'large', 'giant');
    CREATE TYPE slot_enum AS ENUM ('early', 'morning', 'afternoon', 'evening', 'night');
    CREATE TYPE booking_status_enum AS ENUM ('pending', 'confirmed', 'in_progress', 'completed', 'cancelled');
    CREATE TYPE frequency_enum AS ENUM ('once', '3week', '5week', 'daily');
    CREATE TYPE session_status_enum AS ENUM ('started', 'completed', 'interrupted');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- 1. users
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    phone TEXT NOT NULL, -- E.164 format
    password_hash TEXT NOT NULL,
    is_walker BOOLEAN DEFAULT false,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2. pets
CREATE TABLE pets (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    owner_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    breed TEXT,
    dob DATE,
    weight_kg NUMERIC,
    size_category size_category_enum NOT NULL,
    special_needs JSONB DEFAULT '[]', -- e.g. ["aggressive","medical"]
    photo_url TEXT,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 3. walkers
CREATE TABLE walkers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID UNIQUE NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    bio TEXT,
    service_radius_km INT DEFAULT 5,
    location JSONB, -- {lat, lng}
    accepts_reactive BOOLEAN DEFAULT false,
    accepts_senior BOOLEAN DEFAULT false,
    accepts_medical BOOLEAN DEFAULT false,
    rating_avg NUMERIC DEFAULT 0,
    total_walks INT DEFAULT 0,
    is_available BOOLEAN DEFAULT true,
    verified_at TIMESTAMP WITH TIME ZONE
);

-- 4. walker_slots
CREATE TABLE walker_slots (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    walker_id UUID NOT NULL REFERENCES walkers(id) ON DELETE CASCADE,
    slot slot_enum NOT NULL,
    day_of_week INT NOT NULL CHECK (day_of_week >= 0 AND day_of_week <= 6),
    is_active BOOLEAN DEFAULT true
);

-- 5. pricing_config
CREATE TABLE pricing_config (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    key TEXT UNIQUE NOT NULL,
    value NUMERIC NOT NULL,
    description TEXT,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_by UUID REFERENCES users(id)
);

-- 6. subscriptions
CREATE TABLE subscriptions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    owner_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    frequency frequency_enum NOT NULL,
    slot slot_enum NOT NULL,
    pet_ids JSONB NOT NULL, -- array of uuids
    duration_min INT NOT NULL,
    preferred_walker_id UUID REFERENCES walkers(id),
    discount_pct NUMERIC DEFAULT 0,
    start_date DATE NOT NULL,
    next_booking_date DATE NOT NULL,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 7. bookings
CREATE TABLE bookings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    owner_id UUID NOT NULL REFERENCES users(id),
    walker_id UUID REFERENCES walkers(id),
    pet_ids JSONB NOT NULL, -- array of uuids
    duration_min INT CHECK (duration_min IN (15, 30, 45, 60)),
    slot slot_enum NOT NULL,
    scheduled_date DATE NOT NULL,
    status booking_status_enum DEFAULT 'pending',
    frequency frequency_enum DEFAULT 'once',
    subscription_id UUID REFERENCES subscriptions(id),
    pricing_snapshot JSONB NOT NULL, -- full breakdown
    base_price NUMERIC NOT NULL,
    final_price NUMERIC NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 8. walk_sessions
CREATE TABLE walk_sessions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    booking_id UUID UNIQUE NOT NULL REFERENCES bookings(id),
    walker_id UUID NOT NULL REFERENCES walkers(id),
    started_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    ended_at TIMESTAMP WITH TIME ZONE,
    actual_duration_min INT,
    gps_route JSONB DEFAULT '[]', -- array of {lat, lng, ts}
    distance_km NUMERIC DEFAULT 0,
    status session_status_enum DEFAULT 'started',
    walker_notes TEXT
);

-- 9. reviews
CREATE TABLE reviews (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    booking_id UUID UNIQUE NOT NULL REFERENCES bookings(id),
    owner_id UUID NOT NULL REFERENCES users(id),
    walker_id UUID NOT NULL REFERENCES walkers(id),
    rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
    comment TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
