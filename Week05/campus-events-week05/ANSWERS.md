# Week 5 answers

## 1. Refresh on /events/2

In development, the Vite dev server answered the request. It returns `index.html` for any path that is not a real file (a history fallback), then the app starts and Vue Router reads `/events/2` from the address bar and shows the detail page. In production, the web server must do the same: return `index.html` for every path that is not an existing file or an API route (for example `try_files $uri /index.html;` in nginx). Otherwise a refresh or a shared link to `/events/2` gives a 404.

## 2. The guard and creating events

Yes, a student can still create an event. The guard only hides the page in the browser; the student can send `POST /events` themselves with curl, Postman, or `fetch` in the DevTools console. The server must stop them: it has to know who the caller is (authentication), check that their role is organiser (authorization), and reject everyone else with 403.

## 3. watch with immediate vs onMounted

When only the route param changes (`/events/2` to `/events/3`), Vue Router reuses the same component, so `onMounted` does not run again. If event 3 is not already in the store, the page would show "Loading..." forever, because nothing asks the API for it. `watch` runs `load` every time `eventId` changes, and `immediate: true` also runs it once at the start, so one piece of code covers both the first load and later changes.

## 4. storeToRefs

`const { events } = store` copies the array that is in the store at that moment. When `fetchAll` later puts a new array into the store, the page still holds the old copy and never updates. `storeToRefs(store)` returns refs that point to the store's state and getters, so `events.value` always follows the store and the template re-renders. Actions like `fetchAll` are plain functions, so they are taken directly from the store (`store.fetchAll()`).

## 5. Two requests when booking

The booking is saved, but the event's `booked` count stays the same, so the data disagrees: the seats still look free and the event can be overbooked. The user sees an error and may press Book again, creating a duplicate booking. The server can avoid this with one endpoint (for example `POST /events/:id/bookings`) that creates the booking and updates the seat count in a single database transaction, so both happen or neither does. It should also calculate the seats itself and reply 409 when there are not enough, instead of trusting the number sent by the browser.