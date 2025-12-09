
// test/readConfig.test.js


const { expect } = require('chai');
const { readConfig } = require('../callbacks/readConfig');
describe('error-first callbacks: readConfig', function() {
  it('returns parsed config for good.json', function(done) {
    readConfig('good.json', function(err, config) {
      try {
        expect(err).to.be.null;
        expect(config).to.be.an('object');
        expect(config.service).to.equal('auth');
        expect(config.port).to.equal(8080);
        done();
      } catch (e) {
        done(e);
      }
    });
  });
  it('returns parse error for bad.json', function(done) {
    readConfig('bad.json', function(err, config) {
      try {
        expect(err).to.be.an('error');
        expect(err.message).to.match(/Unexpected token|Unexpected end/);
        expect(config).to.be.undefined;
        done();
      } catch (e) {
        done(e);
      }
    });
  });
  it('returns file not found for unknown file', function(done) {
    readConfig('missing.json', function(err, config) {
      try {
        expect(err).to.be.an('error');
        expect(err.message).to.equal('Config file not found');
        expect(config).to.be.undefined;
        done();
      } catch (e) {
        done(e);
      }
    });
  });
});

