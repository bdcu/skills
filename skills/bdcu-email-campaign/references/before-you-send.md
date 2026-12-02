# Before you send

Go through this with the person. An email that goes out cannot be taken back.

## The list

1. **The job and the reader.** One job, one button. The audience fits the job.
2. **The facts.** Every date, time, place, figure and link was given by the person. Nothing is invented.
3. **The number.** `check.willSend` is the real number of people. Say it aloud to the person: "email này sẽ tới N người". If `check.excluded` is not empty, say how many are left out and why (unsubscribed, wrong address, and so on) in plain words. If the number is 0 or far from what the person expects, change the audience first.
4. **The quota.** The confirmation says what the quota or the credit has left. If it is too little, the API refuses to start the send and nothing is held: tell the person and do not retry in a loop.
5. **The test.** Send `action: "test"`, ask the person to read it in their inbox (the subject, the first lines, the button, how it looks on the phone) and to say it is right. Fix and test again if not.
6. **The time.** For `schedule`, repeat the date and the hour in Vietnam time and check it is in the future. The people it reaches are counted again at the time of sending, so the number can differ a little.
7. **The agreement.** Show the lines of the confirmation and wait for the person's answer in the chat.

## After

- Sent: say it is going out in the background and that the numbers (sent, opened, clicked) can be read later with `bdcu_get_campaign`.
- Scheduled: say when, and that it can be taken off before then.
- Something wrong after a send cannot be recalled by the assistant; if the person needs to stop a send in progress, they pause or cancel it in the Portal (`adminUrl`).
