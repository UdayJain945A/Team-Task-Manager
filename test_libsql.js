const { createClient } = require('@libsql/client');
try {
  createClient({ url: 'file:./dev.db' });
  console.log("Success with file:./dev.db");
} catch(e) {
  console.log("Error with file:./dev.db", e.message);
}
try {
  createClient({ url: process.env.DATABASE_URL || 'file:./dev.db' });
  console.log("Success with process.env");
} catch(e) {
  console.log("Error with process.env", e.message);
}
