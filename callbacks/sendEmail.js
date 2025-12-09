
// callbacks/sendEmail.js

// Simulated async email sender using a callback (non-error-style).

// In real apps sending email is I/O; here we simulate with setTimeout.

function sendEmail(to, subject, body, cb) {

  // simulate network latency and sending

  setTimeout(() => {

    // create a predictable "send result" object

    const result = {

      to,

      subject,

      accepted: true,

      id: `msg_${Date.now()}` // message id

    };

    cb(result); // non error-first callback: caller receives only result

  }, 40);

}

module.exports = { sendEmail };

