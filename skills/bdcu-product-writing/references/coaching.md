# Coach 1:1 package

A package is a number of one-to-one sessions a person buys from a coach. It is not a course: there is no outline, the value is the time with the coach and a clear result.

## Questions for the brief

1. Who it is for and what they can do after the sessions (the result, one sentence).
2. How many sessions, and how long each one is (45 or 60 minutes are usual; the system accepts 15 to 480).
3. Online or in person. Online: on which platform (`MEET`, `ZOOM`, `TEAMS`, `ZALO`, `OTHER`), and the meeting link only if the person gives one. In person: the address.
4. How sessions are booked: `SELF` (the coach arranges the time outside the system and records the session) or `BDCU` (the buyer picks a time from the coach's free hours, set by the coach in the Portal). `SELF` is the simpler start; `BDCU` needs the coach to set their hours before the sale opens.
5. Who coaches. By default the person who makes the package. To choose someone else, use a `userId` from `candidates` of `bdcu_get_product`.

## Details (`details`)

`sessions`, `topics` (one line per session, optional), `durationMinutes`, `format`, `location`, `meetingPlatform`, `meetingUrl`, `bookingMode`, `minNoticeHours` (book at least this long before), `maxAdvanceDays` (book at most this far ahead), `bufferMinutes` (rest between sessions), `changeWindowHours` (change or cancel without losing the session if earlier than this), `coach` (`userId`, `title`).

Leave the booking rules at their defaults unless the person says otherwise. Do not make up limits.

## Example

```json
{
  "kind": "COACHING",
  "name": "Kèm chạy 10km",
  "summary": "Bốn buổi kèm riêng để chạy 10km đầu tiên.",
  "description": "## Dành cho ai

Người mới chạy muốn hoàn thành 10km đầu tiên...",
  "details": {
    "sessions": 4,
    "durationMinutes": 45,
    "format": "ONLINE",
    "meetingPlatform": "ZOOM",
    "bookingMode": "SELF"
  }
}
```

Use exactly these names in `details`: `sessions`, `durationMinutes`, `format` (`ONLINE` or `IN_PERSON`), `meetingPlatform` (`MEET`, `ZOOM`, `TEAMS`, `ZALO`, `OTHER`), `bookingMode` (`SELF` or `BDCU`). There are no fields named `sessionMinutes`, `onlinePlatform` or `booking`. Send no `priceVnd` until the person has chosen the price.

## Sales page

Write it with [sales-page.md](sales-page.md): who it is for, the result, how the sessions go (length, format, number), what the buyer needs to bring, who the coach is (only facts the person gave), the price after they chose it.

## Before the sale

`issues` says what is missing: `COACH_MISSING`, `SCHEDULE_MISSING` (booked on BDCU but the coach has no free hours: the coach sets them in the Portal, or switch to `SELF`), `IN_PERSON_NO_LOCATION`, the price and the payment account. Changing the coach or the number of sessions of a package that has buyers needs the person's agreement: buyers keep the sessions they bought and sessions already booked move to the new coach.
