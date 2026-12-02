# Event description

Goal: a reader understands the event in ten seconds and knows whether to register. Write in Vietnamese, plain and specific.

## Title

Short and clear about what it is: "Chạy sáng Hồ Tây 14/12", "Workshop chụp ảnh điện thoại". No capital letters throughout, no emoji.

## Description (Markdown)

1. An opening paragraph of two sentences: what the event is and what a person gets from it.
2. `## Chương trình`: times and activities as a list (`- 5:30 xuất phát`). The same times go in `schedule`.
3. `## Ai nên tham gia`: two to four points.
4. `## Cần chuẩn bị`: a short list.
5. `## Lưu ý`: only when there is a real condition (age, health, cancelling).

Write every fact from the person or from `bdcu_get_club_context`. If a fact is missing, ask or leave the line out; never fill it with a guess.

## Data

- Time with a time zone (+07:00). Give the end time when known: without it `issues` warns `END_MISSING`.
- Place: a name people recognise (`locationName`) and the address (`locationAddress`). Online: `isOnline: true` and `meetingUrl` with the link the person gave; the platform (`meetingPlatform`) when known.
- A landscape cover on the topic, from `bdcu_list_images`, else `bdcu_search_stock_images`.
- Category: `MEETUP` by default, `WORKSHOP` for a class, `RACE` for a competition, `TRIP` for a trip, `WORKOUT` for a session of exercise.
- Do not write a price or "còn X chỗ" into the description: prices and places live in the options and change there.
