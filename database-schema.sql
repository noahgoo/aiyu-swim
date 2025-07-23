-- Create inventory table
CREATE TABLE IF NOT EXISTS inventory (
  id SERIAL PRIMARY KEY,
  item_type VARCHAR(10) NOT NULL CHECK (item_type IN ('top', 'bottom')),
  size VARCHAR(5) NOT NULL,
  quantity INTEGER NOT NULL DEFAULT 0 CHECK (quantity >= 0),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(item_type, size)
);

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_inventory_item_size ON inventory(item_type, size);

-- Insert initial inventory data (XS, S, M, L only)
INSERT INTO inventory (item_type, size, quantity) VALUES
  ('top', 'XS', 10),
  ('top', 'S', 15),
  ('top', 'M', 20),
  ('top', 'L', 15),
  ('bottom', 'XS', 10),
  ('bottom', 'S', 15),
  ('bottom', 'M', 20),
  ('bottom', 'L', 15)
ON CONFLICT (item_type, size) DO NOTHING;

-- Create function to update inventory safely
CREATE OR REPLACE FUNCTION update_inventory(
  p_item_type VARCHAR(10),
  p_size VARCHAR(5),
  p_quantity_change INTEGER
)
RETURNS BOOLEAN
LANGUAGE plpgsql
AS $$
DECLARE
  current_qty INTEGER;
BEGIN
  -- Get current quantity
  SELECT quantity INTO current_qty 
  FROM inventory 
  WHERE item_type = p_item_type AND size = p_size;
  
  -- Check if we have enough stock
  IF current_qty + p_quantity_change < 0 THEN
    RETURN FALSE;
  END IF;
  
  -- Update the quantity
  UPDATE inventory 
  SET quantity = quantity + p_quantity_change,
      updated_at = NOW()
  WHERE item_type = p_item_type AND size = p_size;
  
  RETURN TRUE;
END;
$$; 

CREATE TABLE reviews (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  author_name TEXT NOT NULL,
  author_initial TEXT NOT NULL,
  text TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
); 