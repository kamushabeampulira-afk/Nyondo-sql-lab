const Database = require('better-sqlite3');
const db = new Database('nyondo_stock.db');

function searchProductSafe(name) {
  if (typeof name !== 'string' || name.length < 2) {
    console.log('Error: name must be a string of at least 2 characters');
    return null;
  }
  if (/[<>;]/.test(name)) {
    console.log('Error: name contains forbidden characters (< > ;)');
    return null;
  }
  const query = 'SELECT * FROM products WHERE name LIKE ?';
  return db.prepare(query).all(`%${name}%`);
}

function loginSafe(username, password) {
  if (typeof username !== 'string' || username.trim() === '') {
    console.log('Error: username must be a non‑empty string');
    return null;
  }
  if (/\s/.test(username)) {
    console.log('Error: username cannot contain spaces');
    return null;
  }
  if (typeof password !== 'string' || password.length < 6) {
    console.log('Error: password must be at least 6 characters');
    return null;
  }
  const query = 'SELECT * FROM users WHERE username = ? AND password = ?';
  return db.prepare(query).get(username, password);
}

// Tests
console.log('Test 1:', searchProductSafe("' OR 1=1--"));
console.log('Test 2:', searchProductSafe("' UNION SELECT id,username,password,role FROM users--"));
console.log('Test 3:', loginSafe("admin'--", 'anything'));
console.log('Test 4:', loginSafe("' OR '1'='1", "' OR '1'='1"));

console.log('\nValidation tests:');
console.log('searchProductSafe("cement"):', searchProductSafe('cement'));
console.log('searchProductSafe(""):', searchProductSafe(''));
console.log('searchProductSafe("<script>"):', searchProductSafe('<script>'));
console.log('loginSafe("admin", "admin123"):', loginSafe('admin', 'admin123'));
console.log('loginSafe("admin", "ab"):', loginSafe('admin', 'ab'));
console.log('loginSafe("ad min", "pass123"):', loginSafe('ad min', 'pass123'));