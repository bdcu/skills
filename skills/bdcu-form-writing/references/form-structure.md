# Form structure

Goal: a form a person finishes in a minute or two and that gives the community exactly what it needs. Write in Vietnamese, plain and specific.

## Choose the kind of form from the purpose

- **Sign-up or registration** (a class, a trip, a team): name, contact, the choice that matters (distance, size, session), anything the organisers must know (health, allergies). Short.
- **Survey or feedback:** a few closed questions first (a choice), then one or two open ones. Say how long it takes in the description.
- **Application** (join a team, be a volunteer): who they are, why, availability. A few open questions are worth it here.
- **Order or payment form:** the choice that sets the price comes before the charge; the charge sits after it. See charges.md.

## Order and length

1. Start with the easiest question and the one the person came for.
2. Group related questions; ask contact details last, or leave them out when the member profile has them.
3. Keep it to what you will use. Every question that nobody reads costs answers.
4. More than about twelve questions: split into pages (see logic-and-pages.md).
5. Few questions are required: only those without which the answer is useless.

## The registration form of an event

The registration form of an event is one form per event, filled when a person registers (the `registrationForm` field of `bdcu_save_event`). It has no charge (the price is on the registration option), no file question and no thanks or closing page. A question can appear only for one registration option: a condition on `@tier` with the option id as value; use ids of options that already exist, so save the event and its options first, then the form in a second call.
