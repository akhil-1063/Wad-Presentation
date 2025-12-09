
// test/promises.api.test.js


const { expect } = require('chai');
const { fetchUser, fetchOrders } = require('../promises/api');
describe('promises: fetchUser & fetchOrders', function() {
  it('fetches user then fetches orders using chaining (return promise)', function() {
    return fetchUser(42)
      .then(user => {
        expect(user).to.be.an('object');
        expect(user.id).to.equal(42);
        return fetchOrders(user.id);
      })
      .then(orders => {
        expect(orders).to.be.an('array').with.length(2);
        expect(orders[0].total).to.equal(29.99);
      });
  });
  it('rejects when userId is invalid', function() {
    return fetchUser(null).then(
      () => Promise.reject(new Error('should not resolve')),
      err => {
        expect(err).to.be.an('error');
        expect(err.message).to.equal('Invalid user id');
      }
    );
  });
});

