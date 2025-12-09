
// callbacks/readConfig.js

// Simulated async config reader following Node's error-first callback pattern.

// callback signature: cb(err, configObject)

function readConfig(filename, cb) {

  setTimeout(() => {

    // Simulate two error modes:

    if (!filename) {

      cb(new Error('No filename provided'));

      return;

    }

    // Pretend filenames map to content:

    if (filename === 'good.json') {

      // valid JSON string

      const json = '{"service":"auth","port":8080,"debug":false}';

      try {

        const parsed = JSON.parse(json);

        cb(null, parsed); // success: err = null

      } catch (parseErr) {

        cb(parseErr);

      }

      return;

    }

    if (filename === 'bad.json') {

      // invalid JSON to simulate parse error

      const json = '{"service":"auth","port":8080,"debug":}';

      try {

        const parsed = JSON.parse(json);

        cb(null, parsed);

      } catch (parseErr) {

        cb(parseErr);

      }

      return;

    }

    // file not found

    cb(new Error('Config file not found'));

  }, 40);

}

module.exports = { readConfig };

