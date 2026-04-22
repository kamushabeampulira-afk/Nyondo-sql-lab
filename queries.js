const Database = require('better-sqlite3');
const db = new Database('nyondo_stock.db');

console.log('A. All products:');
console.log(db.prepare('SELECT * FROM products').all());

console.log('\nB. Name & price:');
console.log(db.prepare('SELECT name, price FROM products').all());

console.log('\nC. id=3:');
console.log(db.prepare('SELECT * FROM products WHERE id = ?').get(3));

console.log('\nD. Contains "sheet":');
console.log(db.prepare("SELECT * FROM products WHERE name LIKE '%sheet%'").all());

console.log('\nE. Price descending:');
console.log(db.prepare('SELECT * FROM products ORDER BY price DESC').all());

console.log('\nF. 2 most expensive:');
console.log(db.prepare('SELECT * FROM products ORDER BY price DESC LIMIT 2').all());

console.log('\nG. Update Cement to 38000:');
db.prepare('UPDATE products SET price = ? WHERE id = ?').run(38000, 1);
console.log(db.prepare('SELECT * FROM products WHERE id = 1').get());