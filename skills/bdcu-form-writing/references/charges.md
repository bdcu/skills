# Charges

A charge is money the person pays when they send the form. It is the person's decision and it touches money: have this conversation before the form goes online. A form without a charge is free.

## How to talk

1. **Ask whether the form collects money.** "Form này có thu phí không?" Do not open with a number.
2. **A fixed amount:** they name it; repeat it back ("200.000đ mỗi lượt điền") and ask for a yes. Do not suggest a figure from nowhere.
3. **An amount that depends on a choice** (a distance, a size): a choice question comes first, then the `charge` block with `priceFrom` and the price of each option. Ask the price of every option.
4. **Several charges** add up (a fee plus an extra): one block each, with a clear label.
5. **Wait for their choice.** Send the amounts only after they chose, then show the lines the API returns and call again with `confirm: true` only after they agree.

## Facts to keep straight

- The charge block sits after the question it depends on.
- The system works out the total itself from the answers.
- Money goes to a payment account the person connected in the Portal (Tài chính); the confirmation line names it. Without one the form cannot go online and `issues` shows `CHARGE_NO_ACCOUNT`.
- Marking an answer as paid, refunds and the list of who paid are done in the Portal.
- Never write "vé", "suất" or "đơn": say "phí", "đăng ký".
