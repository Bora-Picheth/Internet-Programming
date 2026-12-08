# Week 6 — Explain It

## 1. Is `DELETE` still idempotent if the first call returns `204` and the second returns `404`?

Yes, `DELETE` is still idempotent. Idempotency means that repeating the exact same request multiple times leaves the server's resource state identical to making it just once, regardless of whether the returned HTTP status code changes. Whether `DELETE /events/2` is called once (`204 No Content`) or multiple times (`404 Not Found`), event 2 remains deleted on the server.

## 2. Which program blocks the response when CORS is not configured, and why can `curl` read it anyway?

The **web browser** blocks the Vue app from reading the response when CORS is not configured. Browsers enforce the Same-Origin Policy to prevent scripts on one origin (`http://localhost:5173`) from reading responses from another origin (`http://localhost:3000`) unless the server explicitly sends `Access-Control-Allow-Origin` headers. `curl` is a command-line HTTP client rather than a browser, so it does not enforce CORS rules and prints the response directly.

## 3. Who creates `EventsService`, when, and how many are created?

NestJS's **Dependency Injection (DI) container** instantiates `EventsService` automatically when the application bootstraps (starts up). Because NestJS providers are singletons by default, only **one** instance of `EventsService` is created. That single shared instance is then injected into `EventsController`, `BookingsService`, and any other class that declares it in its constructor.

## 4. Which line refuses `"booked": 50`, and what would happen to `booked` without it?

The option `forbidNonWhitelisted: true` inside `ValidationPipe` in `src/setup.ts` refuses the request with a `400 Bad Request` error because `booked` is not a property on `CreateEventDto`. Without `forbidNonWhitelisted: true` (while `whitelist: true` remains active), `ValidationPipe` would silently strip `booked` from the payload and create the event with `booked: 0`. If both options were removed, `booked: 50` would pass through and let clients forge seat counts.

## 5. Why is the "not enough seats" rule in `BookingsService` and not in `BookingsController` or only in the Vue form?

Enforcing the rule only in the Vue form is unsafe because anyone can bypass the browser UI and send raw HTTP requests directly using `curl` or REST Client. Placing the rule in `BookingsService` rather than `BookingsController` keeps the controller thin and focused solely on HTTP routing, parameter parsing, and status codes. Keeping business logic inside the service also makes it reusable across other modules and easy to verify with fast unit tests (`bookings.service.spec.ts`) without starting an HTTP server.