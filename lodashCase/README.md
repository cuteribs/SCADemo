# LodashCase: Demonstrating Prototype Pollution in Lodash 4.17.11

This project demonstrates a prototype pollution vulnerability in Lodash version 4.17.11. Prototype pollution is a security issue where an attacker can inject properties into the prototype of built-in JavaScript objects, potentially altering the behavior of all objects in the application.

## What is Prototype Pollution?

Prototype pollution occurs when an attacker manipulates the `__proto__` property or `constructor.prototype` to add or modify properties on the Object prototype. This can lead to unexpected behavior, privilege escalation, or other security issues.

In this demo, we show how Lodash's `_.merge` and `_.defaultsDeep` functions can be exploited to pollute the prototype, allowing an attacker to set properties like `isAdmin` on all objects.

## Project Structure

- `server.js`: An Express.js server with endpoints that use `_.defaultsDeep` to merge user input, vulnerable to prototype pollution.
- `test.http`: HTTP requests to test the server endpoints.
- `package.json`: Project dependencies including the vulnerable Lodash version.

## Setup and Running the Demo

1. Install dependencies:
   ```bash
   npm install
   ```

3. Start the server:
   ```bash
   node server.js
   ```

4. Use the test.http file or tools like REST Client in VS Code to send requests.

   - Check user status: `GET http://localhost:3000/users/check/user123`
   - Update profile with malicious payload: `POST http://localhost:3000/users/update/user123` with the JSON payload from test.http.

After the malicious update, checking the user will show `isAdmin: true` due to prototype pollution.

## The Vulnerability

The issue lies in Lodash's deep merge functions not properly sanitizing the `__proto__` or `constructor.prototype` keys. When merging user-controlled data, these keys can be used to modify the Object prototype.

This vulnerability was fixed in later versions of Lodash. Always use the latest version and validate user input to prevent such attacks.

## Mitigation

- Update to Lodash 4.17.12 or later.
- Avoid merging user input directly into objects.
- Use libraries that handle prototype pollution safely.
- Implement input validation and sanitization.