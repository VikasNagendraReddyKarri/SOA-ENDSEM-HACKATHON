# QuickBite backend

The backend contains the Eureka registry, API gateway, and auth, restaurant,
order, and payment services.

## Configuration

Set `JWT_SECRET` to the same randomly generated value of at least 32 bytes for
all four API services. Set `DB_USERNAME` and `DB_PASSWORD` to credentials for
the PostgreSQL `quickbite` database. `DB_USERNAME` defaults to the current
operating-system user and `DB_PASSWORD` defaults to an empty value.

For example, in a development shell:

```sh
export JWT_SECRET='replace-with-a-random-value-at-least-32-bytes-long'
export DB_USERNAME='your-postgres-user'
export DB_PASSWORD='your-postgres-password'
```

Do not commit real secrets. Start the Eureka server first, then the four API
services, and finally the API gateway. The frontend is in the sibling
`quickbite/` directory.
