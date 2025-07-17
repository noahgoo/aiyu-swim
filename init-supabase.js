const { createClient } = require('@supabase/supabase-js');
const inventory = require('./src/lib/inventory.json');
require('dotenv').config({ path: '.env' });

async function initializeSupabase() {
  console.log('🚀 Initializing Supabase inventory...');
  
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !supabaseServiceKey) {
    console.error('❌ Missing Supabase environment variables!');
    console.log('Required:');
    console.log('  NEXT_PUBLIC_SUPABASE_URL');
    console.log('  SUPABASE_SERVICE_ROLE_KEY');
    return;
  }

  const supabase = createClient(supabaseUrl, supabaseServiceKey);

  try {
    // Test connection
    const { data: testData, error: testError } = await supabase
      .from('inventory')
      .select('count', { count: 'exact', head: true });

    if (testError) {
      console.error('❌ Cannot connect to Supabase:', testError.message);
      console.log('\n📋 Make sure you have:');
      console.log('1. Created the inventory table using database-schema.sql');
      console.log('2. Set the correct environment variables');
      return;
    }

    console.log('✅ Connected to Supabase successfully');

    // Prepare inventory data for insertion
    const inventoryData = [];

    // Add tops
    for (const [size, quantity] of Object.entries(inventory.tops)) {
      inventoryData.push({
        item_type: 'top',
        size: size.toUpperCase(),
        quantity: quantity
      });
    }

    // Add bottoms
    for (const [size, quantity] of Object.entries(inventory.bottoms)) {
      inventoryData.push({
        item_type: 'bottom',
        size: size.toUpperCase(),
        quantity: quantity
      });
    }

    console.log('📦 Inserting inventory data...');

    // Insert data (upsert to handle duplicates)
    const { data, error } = await supabase
      .from('inventory')
      .upsert(inventoryData, { 
        onConflict: 'item_type,size',
        ignoreDuplicates: false 
      })
      .select();

    if (error) {
      console.error('❌ Error inserting inventory:', error);
      return;
    }

    console.log('✅ Inventory data inserted successfully!');
    console.log(`📊 Inserted ${data.length} records`);

    // Verify the data
    console.log('\n📋 Current inventory:');
    const { data: allInventory } = await supabase
      .from('inventory')
      .select('*')
      .order('item_type')
      .order('size');

    allInventory?.forEach(item => {
      console.log(`  ${item.item_type.toUpperCase()} ${item.size}: ${item.quantity}`);
    });

    console.log('\n🎉 Supabase initialization complete!');
    
  } catch (error) {
    console.error('❌ Error initializing Supabase:', error);
  }
}

initializeSupabase(); 