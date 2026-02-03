# Blog Aggregator

Short guide to configure and run the blog-aggregator.

## Installation

From the project root, install dependencies:

```bash
npm install
```

## Configuration

Place a JSON file named `.gatorconfig.json` in your home directory (`~/.gatorconfig.json`). It must contain the keys `db_url` and `current_user_name`.

Example (`~/.gatorconfig.json`):

```json
{
  "db_url": "postgres://user:password@localhost:5432/blogdb",
  "current_user_name": "alice"
}
```

- `db_url`: connection string for your database.
- `current_user_name`: default username for operations that require an identity.

## Running commands

Commands are invoked via npm with the following format:

```
npm run start <command> [args...]
```

Available commands (as registered in index.ts):

- `login` — authenticate / set current user.
- `register` — create a new user.
- `reset` — reset users (development/testing utility).
- `users` — list users.
- `agg` — run aggregation/fetching of posts.
- `addfeed` — add a new feed/source (requires login).
- `feeds` — list configured feeds/sources.
- `follow` — follow a feed (requires login).
- `following` — list feeds the current user is following (requires login).
- `unfollow` — unfollow a feed (requires login).
- `browse` — browse aggregated content (requires login).

Commands marked "(requires login)" are protected by the middleware and need a configured/current user.

Examples:

```
npm run start register bob
npm run start addfeed https://example.com/feed.xml
npm run start agg
npm run start browse
```

If a command accepts additional arguments, append them after the command.
