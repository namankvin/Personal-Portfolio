# Backend API tests

Start the backend from the `server` folder before running these commands.

## B1 - Health check

```bash
curl -i http://localhost:5001/
```

Expected: HTTP 200 and `{"status":"ok"}`.

## B2 - List projects

```bash
curl -i http://localhost:5001/api/projects
```

Expected: HTTP 200 and an array containing at least three projects.

## B3 - Get one project

Valid ID:

```bash
curl -i http://localhost:5001/api/projects/filemind
```

Expected: HTTP 200 and the FileMind project.

Invalid ID failure case:

```bash
curl -i http://localhost:5001/api/projects/not-a-real-project
```

Expected: HTTP 404 and `{"error":"Project not found"}`.

## B4 - Submit contact messages

Valid submission:

```bash
curl -i -X POST http://localhost:5001/api/contact -H "Content-Type: application/json" -d '{"name":"Test User","email":"test@example.com","message":"Hello from curl."}'
```

Expected: HTTP 201 and a confirmation payload.

Missing-name failure case:

```bash
curl -i -X POST http://localhost:5001/api/contact -H "Content-Type: application/json" -d '{"name":"","email":"test@example.com","message":"Missing name test."}'
```

Expected: HTTP 400 and a name-specific error.

Invalid-email failure case:

```bash
curl -i -X POST http://localhost:5001/api/contact -H "Content-Type: application/json" -d '{"name":"Test User","email":"invalid-email","message":"Invalid email test."}'
```

Expected: HTTP 400 and an email-specific error.

Missing-message failure case:

```bash
curl -i -X POST http://localhost:5001/api/contact -H "Content-Type: application/json" -d '{"name":"Test User","email":"test@example.com"}'
```

Expected: HTTP 400 and a message-specific error.

## B5 - List stored submissions

```bash
curl -i http://localhost:5001/api/contact
```

Expected: HTTP 200 and an array containing the earlier valid submission.

## B6 - JSON 404 and global error handling

Undefined route:

```bash
curl -i http://localhost:5001/api/doesnotexist
```

Expected: HTTP 404 and `{"error":"Route not found"}`.

Malformed JSON failure case:

```bash
curl -i -X POST http://localhost:5001/api/contact -H "Content-Type: application/json" -d '{"name":"Broken JSON"'
```

Expected: HTTP 400 and a JSON error response. Run the health check afterward to confirm that the server is still running.

```bash
curl -i http://localhost:5001/
```

## B7 - CORS

```bash
curl -i http://localhost:5001/api/projects -H "Origin: http://localhost:5173"
```

Expected: HTTP 200 and the response header `Access-Control-Allow-Origin: http://localhost:5173`.
