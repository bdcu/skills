# Before making an event public

Go through this with `bdcu_get_event` open. Making it public opens registration to everyone the event is visible to.

## Must be true (the API and `issues` refuse otherwise)

- A title, a start time, and an end after the start.
- Registration has not closed already: the event deadline (or its end) is in the future.
- On site: a place name. Online: the meeting link the person gave.
- At least one option is open (not paused, not closed).
- An option with a price needs a payment account connected in the Portal (Tài chính); `PAID_NO_ACCOUNT` otherwise.

## Check with the person

- The options, their prices and places, read back exactly as the confirmation lines will show them.
- Who sees the event: `PUBLIC` or `CLUB_ONLY`.
- Whether the list of attendees is shown (`showAttendeeList`).
- The cover is a stock photo? Say it is temporary and to replace it in the Portal.

## After

- Send `publicUrl`.
- Tell the person that taking the event back to draft stops new registrations but does not tell the people who already registered, and that a new time or place of a public event notifies them, while a new meeting link, code or passcode does not (the person sends it themselves).
- Cancelling an event and check-in are done in the Portal (`adminUrl`). The registration form is set with `registrationForm`; its answers are read in the Portal.
