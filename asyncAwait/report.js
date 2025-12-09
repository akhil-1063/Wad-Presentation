
// asyncAwait/report.js


const { fetchUser, fetchOrders } = require('../promises/api');
// generateUserReport aggregates user and order info using async/await
async function generateUserReport(userId) {
  if (!userId) throw new Error('userId required');
  // run dependent async tasks in readable sequential style
  const user = await fetchUser(userId);
  const orders = await fetchOrders(userId);
  // compute derived data
  const totalSpent = orders.reduce((s, o) => s + o.total, 0);
  return {
    user,
    orders,
    summary: {
      totalOrders: orders.length,
      totalSpent
    }
  };
}
module.exports = { generateUserReport };

