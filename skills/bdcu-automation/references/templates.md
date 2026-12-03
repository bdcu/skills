# Choosing a template

The library has one ready automation per trigger. Read `library` in `bdcu_list_automations`: each has a `key`, a `name`, a `trigger` (what makes it fire), `timing` (when, for triggers on a schedule) and `used` (how many the community already has of that trigger).

## How to match

| The person says | Look for a trigger like |
|---|---|
| "nhắc người đã đăng ký trước sự kiện" | A trigger before an event starts, with a time such as "1 ngày trước" |
| "cảm ơn người đã tham gia sau sự kiện" | A trigger after an event ends |
| "chào thành viên mới" | A trigger when a member joins |
| "nhắn khi có người điền form" | A trigger when a form is submitted |
| "báo khi sự kiện bị hủy" | A trigger when an event is cancelled |
| "chào người vừa mua hoặc ghi danh sản phẩm" | "Mua hoặc ghi danh thành công" |
| "báo khi giao dịch mua bị từ chối" | "Mua bị từ chối" |
| "báo khi hoàn tiền sản phẩm" | "Hoàn tiền sản phẩm" |
| "báo khi thu hồi quyền truy cập" | "Thu hồi quyền truy cập" |
| "báo người đã mua có bản cập nhật" | "Sản phẩm có bản cập nhật" |

Say in one line which template you chose and why, with its `timing`. If two fit, say both and ask. If none fits (a rule with conditions, a delay of several days, several emails in a row), say it cannot be built here and point to the Portal (`adminUrl`).

Product triggers (the five above) are shared by every kind of product: a course, a coaching pack, a bundle and a digital product. Choosing "only courses" is a condition on the kind of product, which is set in the Portal; say so, never promise it here. The email can still use `{{product.name}}` and `{{product.kind}}`.

## What the template already decides

The trigger, who is reached and the time are the template's. You write the email; you do not change those. If the time is wrong for the person, they change it in the Portal.

## Do not duplicate

If `used` is above zero for that trigger, or `overlaps` is true on an automation that is on, tell the person: a second automation on the same trigger may send two emails to the same people. Ask whether to change the existing one instead.
