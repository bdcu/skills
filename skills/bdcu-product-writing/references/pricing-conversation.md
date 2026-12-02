# Talking about the price

The price is the person's decision, and it touches money. A new course is free until a price is entered, so a course opened without this conversation goes on sale free. Have it before the sale opens.

## How to talk

1. **Ask where they stand.** "Bạn đã có mức giá chưa, hay muốn mình gợi ý các cách đặt giá?" Do not open with a number.
2. **If they have a price,** repeat it back with the access period ("500.000đ, truy cập không giới hạn thời gian") and ask for a yes.
3. **If they do not,** ask two things: what the course gives the learner and who the learner is, then offer at most three options with a reason each:
   - **Free:** good to build an audience or when the course is a gift to members. Say it clearly: free means anyone who joins pays nothing.
   - **One price:** the simplest. They name the amount; do not suggest a figure from nowhere.
   - **A price with a list price:** a higher list price crossed out beside the real price. Only when the higher price is real, for example a launch price against the regular one.
4. **Explain the tier discount in one sentence.** The course can allow membership tiers to discount it; how much is set on each tier in the Portal, not here. Ask whether to switch it on. It means nothing for a free course.
5. **Access days.** Ask whether learners keep access for a limited time or without limit.
6. **Wait for their choice.** Send `priceVnd` (and `compareAtVnd`, `accessDays`, `allowTierDiscount`) only after they chose, then show the lines the API returns and call again with `confirm: true` only after they agree.

## Facts to keep straight

- Free is `priceVnd: 0`.
- A list price must be higher than the price, or removed (`null`).
- A course with a price needs a payment account, connected in the Portal; the API says so when it is missing.
- Only the owner and the deputy may open or close the sale.
