# Playbook: landing page for one event

Goal: the reader registers for the event. The main button links to the event's `url` in `bdcu_get_club_context.upcomingEvents`.

## Suggested structure

1. Hero with the event facts: `hr-event-card` (or `hr-full-image` when there is a good cover image). The headline is the event name or its promise; the supporting line has date, time and place.
2. Why take part: `fe-grid-3`, three concrete benefits.
3. Programme: `ev-agenda` when the person gives a programme; otherwise leave it out.
4. Venue: `ev-venue` for an in-person event; leave it out for an online event.
5. How to register: `ev-register-steps`, three short steps.
6. FAQ: `fq-center`, 3 to 5 common questions (arrival time, what to bring, how to cancel). Ask the person if you are unsure of an answer.
7. Closing call to action: `ca-strip` or `ca-countdown`, with the same link as the hero button.

Page path: `/<short-event-name>`, for example `/giai-chay-thang-12`.

The landing page of one event usually does not need to be in the menu: create it with `inMenu: false` unless the person wants it.
