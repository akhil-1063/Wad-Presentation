
// promises/api.js

// Simulated API/database functions using Promises.
function fetchUser(userId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!userId) return reject(new Error('Invalid user id'));
      // Simulated user data
      resolve({ id: userId, name: 'Alice', email: 'alice@example.com' });
    }, 30);
  });
}
function fetchOrders(userId) {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Simulated orders for the user
      resolve([
        { id: 1, userId, total: 29.99 },
        { id: 2, userId, total: 15.0 }
      ]);
    }, 30);
  });
}
module.exports = { fetchUser, fetchOrders };

