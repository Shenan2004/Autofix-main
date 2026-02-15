
import { supabase } from '../src/config/supabase';

async function checkTable() {
  const { error } = await supabase
    .from('providers')
    .select('count', { count: 'exact', head: true });

  if (error) {
    if (error.code === '42P01') { // PostgreSQL error for undefined table
        console.log('Table "providers" does NOT exist.');
    } else {
        console.error('Error checking table:', error.message);
    }
  } else {
    console.log('Table "providers" exists and is accessible.');
  }
}

checkTable();
