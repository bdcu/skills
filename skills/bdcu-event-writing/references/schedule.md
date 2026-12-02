# Program of the day

The program (`schedule`) is a list of times and activities that people see on the event page. Use it when the event has more than one step: a workshop, a race day, a trip.

## How to write it

- One item per step: a time in HH:mm (local time) and a short label ("5:30 Check-in", "6:00 Xuất phát"). Items go in time order.
- Use only times the person gave or that follow from what they gave. Do not invent a timetable; propose one and ask when the person has none.
- The first item is not before the start time and the last is not after the end time of a one-day event. `issues` warns `SCHEDULE_OUTSIDE_EVENT` otherwise.
- Keep it to what a person needs: when to arrive, when it starts, breaks, when it ends. Details of an activity belong in the description.
- The same times appear in the description under `## Chương trình`; keep both the same.

## Not for

- A multi-day event with different days: write the days in the description instead.
- Prices, places and sponsors.
