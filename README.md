# Express API Assignment

## Description
Simple Express.js API server with a single endpoint for retrieving user profile data.

## Installation
```bash
npm install
```

## Usage
```bash
npm start
# or for development
npm run dev
```

## API Endpoint

### GET /profiles
Returns profile data for John.

**Response:**
```json
{
    "data": {
        "name": "john",
        "age": 20
    }
}
```

**Status Code:** 200

## Testing
```bash
curl http://localhost:3000/profiles
```

## Project Structure
- `server.js` - Main Express server
- `package.json` - Dependencies and scripts
- `ASSIGNMENT.MD` - Assignment requirements
- `ASSIGNMENT_PLAN.MD` - Development plan
