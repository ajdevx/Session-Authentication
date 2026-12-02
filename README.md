# Session-Based Authentication

A Node.js and Express project demonstrating authentication with server-side sessions. After signing in, a user’s session is maintained across requests using a browser cookie.

## Features

- User authentication with server-side sessions
- Session-aware access to protected routes
- Session termination when a user signs out

## Requirements

- Node.js
- npm

## Getting Started

1. Install dependencies:

	```bash
	npm install
	```

2. Set the session secret required by the application in your environment. Do not commit secrets to source control.

3. Run the start script defined in `package.json`:

	```bash
	npm start
	```

## How It Works

After successful sign-in, the server creates a session and sends its identifier in a cookie. The browser includes that cookie with subsequent requests so the application can identify the signed-in user. Signing out ends the session.

For route names, additional configuration, and available scripts, refer to the application source and `package.json`.

## Security

- Use a unique, strong session secret stored outside the repository.
- Serve the application over HTTPS in production and configure cookies securely.
- Configure a persistent session store for production deployments; in-memory stores are intended for development only.
