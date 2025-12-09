
// test/sendEmail.test.js


const { expect } = require('chai');
const { sendEmail } = require('../callbacks/sendEmail');
describe('callbacks: sendEmail', function() {
  it('sends an email and returns status object via callback', function(done) {
    sendEmail('user@example.com', 'Welcome', 'Hello!', function(result) {
      try {
        expect(result).to.be.an('object');
        expect(result.to).to.equal('user@example.com');
        expect(result.accepted).to.be.true;
        expect(result.id).to.be.a('string');
        done();
      } catch (err) {
        done(err);
      }
    });
  });
});

