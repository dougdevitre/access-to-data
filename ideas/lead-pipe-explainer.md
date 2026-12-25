# Lead pipe explainer

What "lead", "not lead" and "unknown" mean for a water line, with counts by neighborhood.

<!-- BEGIN GENERATED: facts (npm run build) -->
**Size:** Medium · **Fits:** [Access to Health](https://github.com/dougdevitre/access-to-health)

**Main caution:** Show area counts only. Send people to the City's own tool for one address.

| Source | Access | Commercial use | Personal details |
|---|---|---|---|
| [Lead and other water service lines, City of St. Louis](../catalog/sources/stl-water-service-lines.json) | No key | Not confirmed | **Yes: names, homes or addresses** |
| [Neighborhoods and 2020 census counts, City of St. Louis](../catalog/sources/stl-neighborhoods.json) | No key | Not confirmed | None |

**Ask first:** we could not confirm the reuse terms for Lead and other water service lines, City of St. Louis; Neighborhoods and 2020 census counts, City of St. Louis. Read each entry and ask the publisher before you republish the data.
<!-- END GENERATED: facts -->

## The problem

"Unknown" on a water line list scares some people and calms others. Both can be wrong.

## Who it helps

Families with young children, renters, and health workers who get questions.

## Steps

1. Read the [water service line list](../catalog/sources/stl-water-service-lines.json) on your server, and count the lines in each [neighborhood](../catalog/sources/stl-neighborhoods.json): lead, not lead, unknown and other groups the City uses.
2. Keep only the counts, and throw the rows away.
3. Write three short explainers: what lead means, what unknown means, and what to do next.
4. Send people to the City's own tool to look up one address.

## Protect people

- Each row is one home or building. Never show single homes, and do not build your own address lookup.
- "Unknown" does not mean lead, and it does not mean safe.
- List neighborhoods from A to Z, not from worst to best.
- Do not give medical advice. Send questions about a child's health to a doctor.

## A small first version

It is ready when:

- A person can read what "unknown" means in under a minute.
- The page has counts by neighborhood, the date and a link to the City's tool.
- The City has been asked about reuse.

[All ideas](README.md) · [The catalog](../README.md#the-catalog)
