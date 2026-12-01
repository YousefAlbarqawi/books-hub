# Books Hub

A full stack app where people sign up, publish short books, and save other people's books to their favorites. The Express API serves the React build in production, so it deploys as one app.

Built in 2022.

## Stack

- Node.js, Express, MongoDB with Mongoose
- Passport with `passport-local-mongoose` for auth, and sessions stored in Mongo with `connect-mongo`
- Helmet for security headers
- React 17, React Router 6 and Axios on the front end, in `client/`

## Data model

`User` has an email, an array of the books they wrote and an array of favorites, both as references to `Book`. `passport-local-mongoose` adds the username, salted hash and the login helpers. `Book` has a unique name, the content and an `auth` field pointing at the user who wrote it.

## API

| Method | Route | Auth | What it does |
|---|---|---|---|
| GET | `/api/books` | no | all books |
| GET | `/api/book/:id` | no | one book |
| POST | `/api/book/new` | yes | create a book |
| POST | `/api/book/edit/:id` | yes | edit a book |
| GET | `/api/book/delete/:id` | yes, owner | delete a book |
| GET | `/api/book/addToFav/:id` | yes | add to favorites |
| GET | `/api/book/removeFromFav/:id` | yes | remove from favorites |
| GET | `/api/mybooks` | yes | books you wrote |
| GET | `/api/isAuth/:id` | yes | whether you own a book, so the UI can show edit and delete |
| POST | `/api/register`, `/api/login` | no | sign up and log in |
| GET | `/api/logout` | yes | log out |

`isLoggedIn` is a small middleware that checks `req.isAuthenticated()`. Errors go through a custom `ExpressError` class and one error handler that redirects to the error page in the client.

## Running locally

```bash
npm install
cd client && npm install && cd ..
# .env needs your MongoDB URL and a session secret
node index.js          # API on :5000
cd client && npm start # React on :3000
```

In production, set `NODE_ENV=production` and the API serves `client/build`.

## What i would change today

- The edit route only checks that you're logged in, not that you own the book, so any user can edit anyone's book. It needs the same owner check the delete route has.
- Delete and the favorite routes change data over `GET`. They should be `DELETE` and `POST`, so a link or an image tag can't trigger them.
- Return JSON errors from the API instead of redirecting, and let the client decide what to show.
