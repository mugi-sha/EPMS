require('dotenv').config();
const bcrypt = require('bcryptjs');
const db     = require('./config/db');

async function main() {
  const hash = await bcrypt.hash('admin123', 10);
  await db.query(
    'INSERT INTO Users (username, password) VALUES (?,?) ON DUPLICATE KEY UPDATE password=?',
    ['admin', hash, hash]
  );
  console.log('Admin user created. Username: admin | Password: admin123');
  process.exit(0);
}
main().catch(e => { console.error(e); process.exit(1); });
