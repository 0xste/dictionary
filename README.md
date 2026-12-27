# dictionary

Reference data as an API, built on [Zuplo](https://zuplo.com/docs): blockchain chain IDs, ISO 3166-1 country codes and OFAC-sanctioned crypto addresses.

| Route | Returns |
|---|---|
| `GET /v1/chains` | chains; filter by `id`, `protocol` or `network` |
| `GET /v1/country-codes` | countries; filter by `alpha2_code`, `alpha3_code`, `numeric_code`, `full_name` or `short_name` |
| `POST /v1/sanctions/{address}/check` | the sanction for an address, or 404 |

Lists take `page_number` and `page_size`. Requests are limited to 60 a minute per IP.

**Do not rely on the sanctions check for compliance.** The data is a fixed copy, and an address with several entries returns only one of them. Capital letters are ignored.

## Running it
Node 24. `npm ci`, then `npm run dev` and open http://localhost:9000.

`npm run test:unit` and `npm run typecheck` run what CI runs. A merge to `main` deploys.

## Licence
[Apache-2.0](LICENSE)
