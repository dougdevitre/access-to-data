# Find a housing counselor

HUD-approved agencies that help with rent, buying a home and missed payments, by place and language.

<!-- BEGIN GENERATED: facts (npm run build) -->
**Size:** Small · **Fits:** [Access to Housing](https://github.com/dougdevitre/access-to-housing)

**Main caution:** Housing with federal help is not a list of open apartments.

| Source | Access | Commercial use | Personal details |
|---|---|---|---|
| [HUD-approved housing counselors](../catalog/sources/hud-housing-counselors.json) | No key | Not confirmed | Places and addresses |
| [Rental housing with HUD support](../catalog/sources/hud-assisted-housing.json) | No key | Not confirmed | Places and addresses |

**Ask first:** we could not confirm the reuse terms for HUD-approved housing counselors; Rental housing with HUD support. Read each entry and ask the publisher before you republish the data.
<!-- END GENERATED: facts -->

## The problem

People who fall behind on rent or a house payment often look for help online. They can land on a page that charges a fee or tries to trick them. HUD keeps a list of approved agencies, but many people do not know about it.

## Who it helps

Renters, home buyers, home owners who are behind, and the helpers who answer their calls.

## Steps

1. **Ask HUD.** The [counselor service](../catalog/sources/hud-housing-counselors.json) takes a two-letter state code and sends back that state's agencies. Ask from your own small server, and keep the answer for a day so you do not ask too often.
2. **Read the languages and services.** HUD sends short codes. Turn the ones you know into words, and leave out the ones you do not. Do not guess.
3. **Let people filter.** By town, by language and by the kind of help: renting, buying, or missed payments.
4. **Show each agency.** Name, town, phone, languages and services, exactly as HUD lists them. Link to HUD's page.
5. **Add housing carefully, if you need it.** The [assisted housing list](../catalog/sources/hud-assisted-housing.json) shows buildings with federal rent help. Put it on its own page with a clear line: "This is not a list of open apartments."

## Protect people

- Never add an agency yourself. Only HUD can approve one.
- Many agencies charge little or nothing, but not every service is free. Say "ask about the cost first".
- Warn people that some scams pretend to be housing help.
- Do not save who looked for help with missed payments.
- Do not use the housing list to steer people toward or away from an area. It also holds group figures about tenants. Leave those out.

## A small first version

It is ready when:

- A person picks a state and a language, and sees agencies with phone numbers.
- The page shows when the list was last loaded from HUD.
- When HUD does not answer, the page says so and links to HUD.
- HUD has been asked about reuse, because its page states no terms.

## Leave out for now

- Booking a visit.
- Advice about a person's own case.
- A score for agencies.

[All ideas](README.md) · [The catalog](../README.md#the-catalog)
