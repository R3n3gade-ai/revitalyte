-- Prescriptions table
CREATE TABLE prescriptions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  
  -- Personal Information
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  address_line1 TEXT NOT NULL,
  address_line2 TEXT,
  city TEXT NOT NULL,
  state TEXT NOT NULL,
  zip_code TEXT NOT NULL,
  date_of_birth DATE NOT NULL,
  
  -- Medical Information
  medical_conditions TEXT[],
  current_health_status TEXT,
  allergies TEXT[],
  past_medications TEXT[],
  
  -- Weight Information
  current_weight DECIMAL NOT NULL,
  goal_weight DECIMAL NOT NULL,
  height DECIMAL NOT NULL,
  
  -- Product Selection
  selected_product TEXT NOT NULL CHECK (selected_product IN ('tirzepatide', 'retatrutide')),
  
  -- Status
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected'))
);

-- Subscriptions table
CREATE TABLE subscriptions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  prescription_id UUID REFERENCES prescriptions(id),
  customer_email TEXT NOT NULL,
  customer_name TEXT NOT NULL,
  product TEXT NOT NULL CHECK (product IN ('tirzepatide', 'retatrutide')),
  price DECIMAL DEFAULT 240,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'cancelled', 'paused')),
  billing_cycle TEXT DEFAULT 'monthly',
  next_billing_date DATE,
  stripe_subscription_id TEXT,
  stripe_customer_id TEXT
);

-- Orders table
CREATE TABLE orders (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  customer_email TEXT NOT NULL,
  customer_name TEXT,
  items JSONB NOT NULL,
  total DECIMAL NOT NULL,
  order_type TEXT DEFAULT 'one-time' CHECK (order_type IN ('one-time', 'subscription')),
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'shipped', 'cancelled')),
  shipping_address JSONB,
  stripe_payment_intent_id TEXT
);

-- Create indexes for better query performance
CREATE INDEX idx_prescriptions_email ON prescriptions(email);
CREATE INDEX idx_prescriptions_status ON prescriptions(status);
CREATE INDEX idx_subscriptions_customer_email ON subscriptions(customer_email);
CREATE INDEX idx_subscriptions_status ON subscriptions(status);
CREATE INDEX idx_orders_customer_email ON orders(customer_email);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_created_at ON orders(created_at DESC);
