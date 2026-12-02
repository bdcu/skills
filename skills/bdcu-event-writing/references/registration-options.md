# Registration options and price

A registration option is a way to join the event: a name, a price (0 is free), a number of places (0 is no limit), when registration for it opens and closes, and whether the organisers approve each registration. The price and the places are the person's decision and touch money. Have this conversation before the event goes public.

## How to talk

1. **Ask how people join.** "Mọi người tham gia cùng một cách, hay có nhiều nhóm (ví dụ có huấn luyện viên, có giới hạn chỗ)?" Do not open with a number.
2. **One way, free.** One option, `priceVnd: 0`, no limit unless the person names one. This is also what a new event gets when you send no options.
3. **One way, with a price.** They name the amount; repeat it back ("200.000đ mỗi người") and ask for a yes. Do not suggest a figure from nowhere.
4. **Several ways.** One option for each: a clear name that tells the difference ("Tự chạy", "Có huấn luyện viên"), its own price, its own places. Offer a limit only when the person has a real limit (venue, coaches, buses).
5. **Approval.** `requiresApproval: true` when the organisers want to review each registration. Ask only if the event is selective.
6. **Open and close times.** `availableFrom` and `availableUntil` when an option has its own window (early registration). Otherwise leave them out; the event deadline applies.
7. **Wait for their choice.** Send `priceVnd` and `maxSlots` only after they chose, then show the lines the API returns and call again with `confirm: true` only after they agree.

## Changing options later

- Always send the ids from `bdcu_get_event`. An option left out is deleted; the API refuses it when people registered or are paying. Use `isPaused: true` to stop taking registrations for now, `isClosed: true` to close for good.
- Places cannot go below the people already holding one; the API says how many.
- A new price does not change what people already paid.
- Never delete the last option: an event needs at least one.

## Facts to keep straight

- Free is `priceVnd: 0`; no limit is `maxSlots: 0`.
- An event with a price needs a payment account, connected by the person in the Portal (Tài chính). Until then the review shows `PAID_NO_ACCOUNT` and the event cannot go public.
- Discounts for members of a tier are set on the tier in the Portal, not here.
- Never write "vé", "suất" or "đơn": say "lựa chọn tham gia", "chỗ", "đăng ký".
