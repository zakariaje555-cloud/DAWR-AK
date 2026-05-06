-- Dawrak Database Schema
-- Run this in your Supabase SQL Editor

-- Shops table
CREATE TABLE shops (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  owner_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'other',
  avg_service_time INTEGER NOT NULL DEFAULT 15,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Queue entries table
CREATE TABLE queue_entries (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  shop_id UUID REFERENCES shops(id) ON DELETE CASCADE,
  customer_name TEXT NOT NULL,
  customer_phone TEXT,
  position INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'waiting', -- waiting, serving, done, no_show, cancelled
  push_subscription JSONB,
  joined_at TIMESTAMPTZ DEFAULT now(),
  called_at TIMESTAMPTZ,
  completed_at TIMESTAMPTZ
);

-- Indexes
CREATE INDEX idx_queue_shop_status ON queue_entries(shop_id, status);
CREATE INDEX idx_queue_shop_date ON queue_entries(shop_id, joined_at);

-- Enable Realtime
ALTER PUBLICATION supabase_realtime ADD TABLE queue_entries;

-- Row Level Security
ALTER TABLE shops ENABLE ROW LEVEL SECURITY;
ALTER TABLE queue_entries ENABLE ROW LEVEL SECURITY;

-- Public read for queue (customers need to see it)
CREATE POLICY "Anyone can read queue" ON queue_entries FOR SELECT USING (true);
CREATE POLICY "Anyone can insert to queue" ON queue_entries FOR INSERT WITH CHECK (true);
CREATE POLICY "Anyone can read shops" ON shops FOR SELECT USING (true);
CREATE POLICY "Anyone can create shops" ON shops FOR INSERT WITH CHECK (true);
CREATE POLICY "Shop owner can update queue" ON queue_entries FOR UPDATE USING (true);
