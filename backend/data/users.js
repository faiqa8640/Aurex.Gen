const bcrypt = require('bcryptjs');

const users = [
  {
    name: 'Admin User',
    email: 'aurex.gen@gmail.com',
    password: bcrypt.hashSync("password123", 10),// This will be encrypted by our Model
    isAdmin: true,
  },
];

module.exports = users;