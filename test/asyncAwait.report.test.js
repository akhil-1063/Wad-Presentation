
// test/asyncAwait.report.test.js


const { expect } = require('chai');
const { generateUserReport } = require('../asyncAwait/report');
describe('async/await: generateUserReport', function() {
  it('creates a report for a valid user using async/await', async function() {
    const report = await generateUserReport(7);
    expect(report).to.be.an('object');
    expect(report.user.id).to.equal(7);
    expect(report.orders).to.be.an('array');
    expect(report.summary.totalOrders).to.equal(report.orders.length);
    expect(report.summary.totalSpent).to.be.a('number');
  });
  it('throws when userId is missing', async function() {
    try {
      await generateUserReport(null);
      throw new Error('should not succeed');
    } catch (err) {
      expect(err).to.be.an('error');
      expect(err.message).to.equal('userId required');
    }
  });
});

