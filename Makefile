.PHONY: start-db run-backend stop-db start-backend

start-db:
	docker compose up -d postgres

stop-db:
	docker compose down

start-backend:
	npm run start

run-backend: start-db start-backend
