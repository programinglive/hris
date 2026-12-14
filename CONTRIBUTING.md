# Contributing to HRIS

Thanks for contributing to the HRIS open-source project. The [README](./README.md) explains the product and the public demo — read the **"What this demo is, and is not"** section before reporting bugs, because it changes what counts as a defect.

## Local Development

Prerequisites: PHP 8.3+, Composer 2, Node.js 20+, and SQLite for development (PostgreSQL or MySQL for production).

1. Fork or clone the repository. The default branch is `main`.
2. Install PHP dependencies: `composer install`.
3. Install JavaScript dependencies: `npm ci --legacy-peer-deps` (the lockfile carries a known React 19 peer conflict).
4. Configure the environment: `cp .env.example .env` then `php artisan key:generate`.
5. Make sure `database/database.sqlite` exists and `.env` contains `DB_CONNECTION=sqlite`.
6. Prepare the schema: `php artisan migrate`, and optionally `php artisan db:seed` for the demo accounts.
7. Build the frontend once with `npm run build`, then run `php artisan serve` (add `npm run dev` while editing frontend assets).

## Tests

- Run the suite with `php artisan test`; it covers employees, organization structure, attendance, and imports.
- The `SkipsViteWhenUnbuilt` trait keeps the suite green on a fresh clone — keep new tests compatible with it.
- Skipped tests carry their reason inline; do not un-skip them blindly.
- Format PHP code with Laravel Pint: `vendor/bin/pint`.

## Coding Standards

- Follow the existing Laravel 12 + Inertia.js + React + TypeScript patterns.
- Multi-tenancy is core: company registration keeps each tenant's data separate — never leak data across companies.
- On the demo host, a 502 means the shared PHP-FPM pool was busy; only a 500 with a `storage/logs/laravel.log` entry is a real defect.

## Branch Strategy

- Branch from `main` using `feature/short-description`, `fix/issue-id`, or `docs/short-description`.
- Rebase (`git pull --rebase origin main`) before opening a pull request.

## Commit Messages

- Follow [Conventional Commits](https://www.conventionalcommits.org/), enforced by commitlint.
- Examples: `feat: add attendance export`, `fix: correct payroll rounding`.
- Releases are cut by maintainers with release-it (see `.release-it.json`) from `main`.

## Pull Requests

- Run `php artisan test` before requesting review.
- Reference related issues; explain changes that affect multiple tenants.
- Beginner-friendly work is tracked with the `good first issue` label — attendance module validation, payroll test coverage expansion, and multi-tenant permission fixtures are good starting points.

## License

By contributing, you agree that your contributions will be licensed under the [MIT License](./LICENSE).