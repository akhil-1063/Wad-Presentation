# Asynchronous Programming in Node.js with Mocha + Chai

A comprehensive Node.js project demonstrating all four fundamental asynchronous programming patterns: callbacks, error-first callbacks, promises, and async/await, with complete test coverage using Mocha and Chai.

---

## Prerequisites

- **Node.js**: Version 14.0.0 or higher
- **npm**: Version 6.0.0 or higher (comes bundled with Node.js)

### Checking Your Versions

To verify your Node.js and npm installations, run:

```bash
node --version
npm --version
```

If these commands return version numbers, you're ready to proceed.

---

## Installation

1. **Install dependencies** (Mocha and Chai):

```bash
npm install
```

2. **Run tests**:

```bash
npm test
```

### Expected Output

When all tests pass, you should see output similar to:

```
  callbacks: sendEmail
    ✓ sends an email and returns status object via callback

  error-first callbacks: readConfig
    ✓ returns parsed config for good.json
    ✓ returns parse error for bad.json
    ✓ returns file not found for unknown file

  promises: fetchUser & fetchOrders
    ✓ fetches user then fetches orders using chaining (return promise)
    ✓ rejects when userId is invalid

  async/await: generateUserReport
    ✓ creates a report for a valid user using async/await
    ✓ throws when userId is missing

  8 passing
```

---

## Project Structure

```
.
├── callbacks/
│   ├── sendEmail.js          # Demonstrates basic callback pattern (non-error-first)
│   └── readConfig.js          # Demonstrates Node.js error-first callback convention
├── promises/
│   └── api.js                 # Simulated API functions returning Promises
├── asyncAwait/
│   └── report.js              # Async/await implementation combining multiple async operations
├── test/
│   ├── sendEmail.test.js      # Tests for basic callback pattern
│   ├── readConfig.test.js     # Tests for error-first callback handling
│   ├── promises.api.test.js   # Tests for Promise chaining and error handling
│   └── asyncAwait.report.test.js  # Tests for async/await syntax
├── package.json               # Project configuration and test script
└── README.md                  # This documentation file
```

---

## Detailed Explanation of All Four Topics

### A. Callbacks

**What are Callbacks?**

A callback is a function passed as an argument to another function, which is then invoked ("called back") at a later time when an asynchronous operation completes. In JavaScript, callbacks are the foundational mechanism for handling asynchronous operations.

**Real-World Meaning:**

In real-world applications, callbacks are used extensively for I/O operations like reading files, making HTTP requests, querying databases, or sending emails. These operations take time to complete, and callbacks allow your program to continue executing other code while waiting for the result, rather than blocking the entire application.

**Implementation: `callbacks/sendEmail.js`**

The `sendEmail()` function demonstrates a simple callback pattern. It accepts four parameters: `to`, `subject`, `body`, and a callback function `cb`. The function simulates an asynchronous email sending operation using `setTimeout()` to mimic network latency. After 40 milliseconds, it creates a result object containing the recipient, subject, acceptance status, and a unique message ID, then invokes the callback with this result.

This is a **non-error-first callback** pattern, meaning the callback receives only the result data, not an error parameter. This pattern is simpler but less standardized than Node.js's error-first convention.

**Test: `test/sendEmail.test.js`**

The test verifies that `sendEmail()` correctly invokes the callback with a properly structured result object. It checks that:
- The result is an object
- The `to` field matches the input
- The `accepted` field is `true`
- The `id` field is a string

The test uses Mocha's `done` callback to signal completion of the asynchronous test. If `done()` is not called, Mocha will timeout, indicating the test failed.

**How to Talk About It in a Seminar:**

"Callbacks are the most basic form of asynchronous programming in JavaScript. When you call `sendEmail()`, you don't wait for it to finish—you pass a function that will be executed later when the email is sent. This allows your program to remain responsive. However, this simple pattern can lead to 'callback hell' when you have multiple nested asynchronous operations."

---

### B. Error-First Callbacks

**What is the Error-First Callback Pattern?**

The error-first callback pattern is Node.js's standardized convention for handling errors in asynchronous callbacks. The callback function always receives an error as the first parameter, followed by the result data. If the operation succeeds, the error parameter is `null` or `undefined`; if it fails, an Error object is passed.

**Implementation: `callbacks/readConfig.js`**

The `readConfig()` function demonstrates the error-first callback pattern. It accepts a filename and a callback with the signature `cb(err, configObject)`. The function simulates reading and parsing a configuration file asynchronously.

The function handles three scenarios:
1. **No filename provided**: Calls the callback with an Error object
2. **Valid file (`good.json`)**: Parses valid JSON and calls the callback with `null` as the error and the parsed config object
3. **Invalid JSON (`bad.json`)**: Attempts to parse malformed JSON, catches the parse error, and passes it to the callback
4. **File not found**: Calls the callback with a "Config file not found" error

**Success vs Error Paths:**

- **Success path**: `cb(null, parsedConfig)` — error is `null`, data is the second parameter
- **Error path**: `cb(errorObject)` — error object is passed, data parameter is `undefined`

This consistent pattern allows developers to always check the first parameter to determine if an operation succeeded or failed.

**Test: `test/readConfig.test.js`**

The test suite validates three scenarios:

1. **Success case (`good.json`)**: Verifies that `err` is `null`, `config` is an object, and contains expected properties (`service: 'auth'`, `port: 8080`)

2. **Parse error (`bad.json`)**: Verifies that `err` is an Error object with a message matching JSON parse errors, and `config` is `undefined`

3. **File not found (`missing.json`)**: Verifies that `err` is an Error object with the message "Config file not found", and `config` is `undefined`

Each test uses `done()` to properly signal completion of the asynchronous callback.

---

### C. Promises

**What is a Promise?**

A Promise is an object representing the eventual completion (or failure) of an asynchronous operation. It provides a cleaner alternative to callbacks by allowing you to chain operations and handle errors more elegantly. A Promise can be in one of three states: pending, fulfilled (resolved), or rejected.

**Promise Chaining with `.then()`**

The `.then()` method allows you to chain multiple asynchronous operations sequentially. Each `.then()` returns a new Promise, enabling you to pass data from one operation to the next. If a Promise rejects, you can handle it with `.catch()` or a second parameter to `.then()`.

**Implementation: `promises/api.js`**

The file contains two Promise-based functions:

1. **`fetchUser(userId)`**: Returns a Promise that resolves with user data after 30ms, or rejects with an error if `userId` is invalid. The resolved value is an object containing `id`, `name`, and `email`.

2. **`fetchOrders(userId)`**: Returns a Promise that resolves with an array of order objects after 30ms. Each order contains `id`, `userId`, and `total` properties.

Both functions simulate API calls using `setTimeout()` wrapped in a Promise constructor. The Promise constructor takes an executor function with `resolve` and `reject` parameters.

**Test: `test/promises.api.test.js`**

The test suite demonstrates two key Promise concepts:

1. **Promise Chaining**: The first test calls `fetchUser(42)`, then chains `.then()` to call `fetchOrders()` with the user's ID, and verifies the orders array structure. The test returns the Promise chain so Mocha waits for it to complete.

2. **Error Handling**: The second test verifies that `fetchUser(null)` rejects correctly. It uses `.then()` with two parameters: the first for the success handler (which should not execute), and the second for the error handler, which validates the error message.

These tests prove that Promises provide a more readable way to handle sequential asynchronous operations compared to nested callbacks.

---

### D. Async/Await

**How Async/Await Simplifies Promises**

Async/await is syntactic sugar built on top of Promises that makes asynchronous code look and behave more like synchronous code. The `async` keyword marks a function as asynchronous, and `await` pauses execution until the Promise resolves, making the code easier to read and maintain.

**Implementation: `asyncAwait/report.js`**

The `generateUserReport()` function demonstrates async/await by aggregating user and order information. It:

1. Validates the `userId` parameter, throwing an error if missing
2. Uses `await` to fetch user data from `fetchUser()`
3. Uses `await` to fetch orders from `fetchOrders()`
4. Computes derived data (total spent) synchronously
5. Returns a comprehensive report object containing user, orders, and summary

The function reads sequentially, as if each operation were synchronous, but it's actually non-blocking and returns a Promise under the hood.

**What `generateUserReport()` Returns:**

The function returns a Promise that resolves to an object with:
- `user`: The user object from `fetchUser()`
- `orders`: An array of order objects from `fetchOrders()`
- `summary`: An object containing `totalOrders` (count) and `totalSpent` (sum of all order totals)

**Test: `test/asyncAwait.report.test.js`**

The test suite validates two scenarios:

1. **Success case**: Verifies that `generateUserReport(7)` returns a properly structured report with correct user ID, orders array, and computed summary values. The test function is marked with `async`, allowing the use of `await`.

2. **Error case**: Verifies that calling `generateUserReport(null)` throws an error with the message "userId required". The test uses a try-catch block to handle the rejected Promise, demonstrating that async/await allows traditional error handling with try-catch.

These tests prove that async/await provides the cleanest, most readable syntax for handling asynchronous operations, especially when multiple operations depend on each other.

---

## Example Outputs

When you run `npm test`, you should see output similar to the following:

```
  callbacks: sendEmail
    ✓ sends an email and returns status object via callback (45ms)

  error-first callbacks: readConfig
    ✓ returns parsed config for good.json (45ms)
    ✓ returns parse error for bad.json (45ms)
    ✓ returns file not found for unknown file (45ms)

  promises: fetchUser & fetchOrders
    ✓ fetches user then fetches orders using chaining (return promise) (65ms)
    ✓ rejects when userId is invalid (35ms)

  async/await: generateUserReport
    ✓ creates a report for a valid user using async/await (65ms)
    ✓ throws when userId is missing (35ms)

  8 passing (350ms)
```

The output shows:
- Test suite names (describe blocks)
- Individual test descriptions (it blocks)
- Checkmarks (✓) indicating passed tests
- Execution time for each test
- Total number of passing tests
- Total execution time

---

## How to Demo in a Seminar

Follow this step-by-step guide for an effective presentation:

### 1. Introduction: Synchronous vs Asynchronous

**Explain**: "In synchronous code, operations execute one after another, blocking until each completes. In asynchronous code, operations can start and complete independently, allowing the program to remain responsive."

**Show**: Compare a blocking operation (like `fs.readFileSync`) with a non-blocking one (like `fs.readFile`).

### 2. Demonstrate Callbacks

**Open**: `callbacks/sendEmail.js`

**Explain**: "This function takes a callback and invokes it when the email is sent. Notice how the callback receives only the result—no error parameter."

**Show**: Walk through the code, explaining how `setTimeout` simulates network latency and how the callback is invoked with the result object.

**Run**: Point out the test in `test/sendEmail.test.js` and explain how `done()` signals test completion.

### 3. Demonstrate Error-First Callbacks

**Open**: `callbacks/readConfig.js`

**Explain**: "Node.js standardizes error handling with the error-first pattern. The first parameter is always an error—null on success, an Error object on failure."

**Show**: Demonstrate the three scenarios:
- Success: `cb(null, config)`
- Parse error: `cb(parseErr)`
- File not found: `cb(new Error('...'))`

**Run**: Show how the tests validate each error scenario.

### 4. Demonstrate Promise Chaining

**Open**: `promises/api.js`

**Explain**: "Promises eliminate callback nesting. Each `.then()` returns a new Promise, allowing sequential chaining."

**Show**: Demonstrate how `fetchUser()` and `fetchOrders()` return Promises, and how they can be chained.

**Open**: `test/promises.api.test.js`

**Show**: Walk through the chaining example: `fetchUser(42).then(user => fetchOrders(user.id)).then(orders => ...)`

**Explain**: "Notice how readable this is compared to nested callbacks."

### 5. Demonstrate Async/Await

**Open**: `asyncAwait/report.js`

**Explain**: "Async/await makes Promises look like synchronous code. The `await` keyword pauses execution until the Promise resolves."

**Show**: Point out how `const user = await fetchUser(userId)` reads like a normal assignment, but it's actually asynchronous.

**Explain**: "This function combines multiple async operations sequentially, computes derived data, and returns a comprehensive report."

**Open**: `test/asyncAwait.report.test.js`

**Show**: Demonstrate how the test uses `async` and `await`, and how errors are handled with try-catch.

### 6. Run Tests Live

**Execute**: `npm test`

**Explain**: "All 8 tests pass, demonstrating that each pattern works correctly. The tests validate both success and error scenarios for each pattern."

**Highlight**: Point out the execution times and explain that these are simulated delays, but in real applications, these would be actual network or I/O operations.

### 7. Comparison Summary

**Create a visual comparison**:
- Callbacks: Simple but can lead to callback hell
- Error-first callbacks: Standardized but still nested
- Promises: Chainable but requires `.then()` syntax
- Async/await: Cleanest syntax, most readable

**Conclude**: "Each pattern builds on the previous one, solving readability and maintainability issues while maintaining the same underlying asynchronous behavior."

---

## Viva Questions + Answers

### 1. What is asynchronous programming?

**Answer**: Asynchronous programming allows operations to execute independently without blocking the main execution thread. Instead of waiting for an operation to complete, the program continues executing other code and handles the result when it becomes available, typically through callbacks, Promises, or async/await.

### 2. Why does Node.js use async I/O?

**Answer**: Node.js uses async I/O to handle high concurrency efficiently. Since Node.js is single-threaded, blocking I/O would freeze the entire application. Async I/O allows Node.js to handle thousands of concurrent connections by starting I/O operations and processing other requests while waiting for I/O to complete, maximizing throughput and responsiveness.

### 3. What is a callback?

**Answer**: A callback is a function passed as an argument to another function, which is invoked ("called back") when an asynchronous operation completes. Callbacks allow you to define what happens after an async operation finishes without blocking the execution of other code.

### 4. What is an error-first callback?

**Answer**: An error-first callback is Node.js's standardized callback pattern where the first parameter is always an error object (or `null`/`undefined` on success), and subsequent parameters contain the result data. This convention ensures consistent error handling across Node.js APIs and libraries.

### 5. What problem do Promises solve?

**Answer**: Promises solve callback hell (deeply nested callbacks) and provide better error handling. They allow sequential chaining of asynchronous operations with `.then()`, making code more readable and maintainable. Promises also standardize error handling through `.catch()` and prevent common mistakes like calling callbacks multiple times.

### 6. What does async/await improve?

**Answer**: Async/await improves code readability by making asynchronous code look like synchronous code. It eliminates the need for `.then()` chains and allows traditional try-catch error handling. Async/await reduces cognitive load and makes complex asynchronous workflows easier to understand and maintain.

### 7. How does Mocha test async callbacks?

**Answer**: Mocha tests async callbacks by accepting a `done` parameter in the test function. The test calls `done()` when the callback completes successfully, or `done(error)` if an error occurs. If `done()` is never called, Mocha times out, indicating the test failed or the callback was never invoked.

### 8. Why must you return a Promise in tests?

**Answer**: When testing Promises, you must return the Promise so Mocha knows to wait for it to resolve or reject. Without returning the Promise, Mocha will complete the test immediately before the async operation finishes, leading to false positives or timeouts.

### 9. Why does forgetting `done()` cause timeouts?

**Answer**: Mocha waits for `done()` to be called to know when an async test completes. If `done()` is never called, Mocha waits until the timeout limit (default 2000ms) expires, then reports a timeout error. This ensures tests don't pass prematurely when callbacks fail to execute.

### 10. How do microtasks differ from macrotasks?

**Answer**: Microtasks (like Promise callbacks) are executed before macrotasks (like `setTimeout` callbacks) in the event loop. Microtasks are queued in a separate queue and processed after the current execution context completes but before the next macrotask runs, ensuring Promises resolve as quickly as possible.

### 11. What happens if you don't handle a rejected Promise?

**Answer**: If a rejected Promise is not handled with `.catch()` or a try-catch block, it becomes an "unhandled promise rejection." In Node.js, this may trigger warnings or errors, and the error is silently swallowed, making debugging difficult. Always handle Promise rejections explicitly.

### 12. Can you use `await` without `async`?

**Answer**: No, `await` can only be used inside functions marked with the `async` keyword. The `async` keyword transforms the function to return a Promise, and `await` can only pause execution within such functions. Using `await` in a non-async function causes a syntax error.

---

## Troubleshooting Guide

### Forgetting `done()` in Callback Tests

**Problem**: Test times out with "Error: Timeout of 2000ms exceeded"

**Solution**: Ensure you call `done()` (or `done(error)`) in your callback. Wrap assertions in try-catch and call `done(err)` if an assertion fails.

**Example Fix**:
```javascript
it('test callback', function(done) {
  asyncFunction((err, result) => {
    try {
      expect(result).to.equal('expected');
      done(); // Don't forget this!
    } catch (e) {
      done(e);
    }
  });
});
```

### Not Returning a Promise in Tests

**Problem**: Test passes immediately without waiting for Promise resolution

**Solution**: Always return the Promise chain from your test function.

**Example Fix**:
```javascript
it('test promise', function() {
  return fetchData()  // Return the Promise!
    .then(data => {
      expect(data).to.exist;
    });
});
```

### Missing `async` Keyword

**Problem**: SyntaxError: `await` is only valid in async functions

**Solution**: Add the `async` keyword to the function declaration.

**Example Fix**:
```javascript
it('test async', async function() {  // Add async here
  const result = await fetchData();
  expect(result).to.exist;
});
```

### Silent Failures from Unhandled Rejections

**Problem**: Tests pass even when Promises reject unexpectedly

**Solution**: Always handle Promise rejections explicitly with `.catch()` or try-catch blocks. In tests, return the Promise so Mocha can catch rejections.

**Example Fix**:
```javascript
it('handles rejection', function() {
  return failingPromise()
    .then(() => {
      throw new Error('Should not succeed');
    })
    .catch(err => {  // Handle rejection
      expect(err).to.exist;
    });
});
```

### Mocha Timeout Errors

**Problem**: "Error: Timeout of 2000ms exceeded"

**Solutions**:
1. Increase timeout: `it('test', function(done) { ... }).timeout(5000);`
2. Check that `done()` is being called
3. Verify async operations are completing
4. Ensure Promises are being returned in Promise tests

**Example Fix**:
```javascript
it('slow test', function(done) {
  this.timeout(5000);  // Increase timeout
  slowAsyncOperation(() => {
    done();
  });
});
```

---

## License

This project is free for academic use. Feel free to use, modify, and distribute for educational purposes.

---

## Summary

This project comprehensively demonstrates the evolution of asynchronous programming in Node.js:

1. **Callbacks**: The foundational pattern for async operations
2. **Error-First Callbacks**: Node.js's standardized error handling convention
3. **Promises**: Chainable, more maintainable async operations
4. **Async/Await**: The modern, most readable syntax for async code

Each pattern is implemented with working code and comprehensive tests, making this an ideal resource for understanding asynchronous programming in Node.js.

