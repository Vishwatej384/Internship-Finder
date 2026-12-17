# Internship Finder

Browse internships by company, title, location or description. A trusted editor can publish, revise and remove listings. React and Express share one origin.

## Run locally

Use Node 24 and MongoDB 8. With MongoDB listening locally, run the following commands.

```sh
npm ci
cp .env.example .env
openssl rand -hex 32
```

Paste the generated value into EDITOR_TOKEN in .env. Run `npm run build` and `npm start`. Open http://localhost:5000 and select New position. Enter the token when saving. Expand a listing and select Manage to edit or delete it. Rebuild after UI changes.

## API

GET /api/internships accepts optional q (MongoDB text search) and page (1–9999). It returns items and more, with up to 20 rows per page. GET /api/internships/:id retrieves one record.

Send Authorization with the value `Bearer <EDITOR_TOKEN>` on POST to the collection or PUT and DELETE to a record URL. POST and PUT require JSON strings for title, company, location (120 characters each) and description (5000 characters). DELETE returns the removed record. The API limits each client IP to 120 requests per minute per process.

## Verification

Run `npm test`. To include integration coverage use `TEST_MONGO_URI=mongodb://127.0.0.1:27017 npm test` with a local test server. The suite creates and drops a uniquely named database.

## Deployment

Build with `docker build -t finder .` and supply MONGO_URI and EDITOR_TOKEN through your host's secret manager. Use authenticated MongoDB with TLS, index permissions and backups. Terminate HTTPS before port 5000. Probe /ready for database connectivity. A reverse proxy shares the per-IP quota across visitors by default. Configure trusted proxies for your exact topology before scaling. Rotate the shared token by replacing the secret and restarting. This design assumes one trusted editor and provides no per-user auditing.

## License

MIT
