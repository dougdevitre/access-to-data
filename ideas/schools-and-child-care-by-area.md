# Schools and child care by area

How many schools and child care programs are in each area, with links to the official search tools.

<!-- BEGIN GENERATED: facts (npm run build) -->
**Size:** Medium · **Fits:** [Access to Education](https://github.com/dougdevitre/access-to-education)

**Main caution:** Some child care is in private homes. Show counts by area, never those homes.

| Source | Access | Commercial use | Personal details |
|---|---|---|---|
| [Public schools](../catalog/sources/nces-public-schools.json) | No key | Yes | Places and addresses |
| [Private schools](../catalog/sources/nces-private-schools.json) | No key | Yes | Places and addresses |
| [Licensed child care, Missouri](../catalog/sources/mo-child-care-providers.json) | No key | Not confirmed | **Yes: names, homes or addresses** |
| [ZIP Code areas for maps (ZCTAs)](../catalog/sources/census-zip-code-areas.json) | No key | Not confirmed | None |

**Ask first:** we could not confirm the reuse terms for Licensed child care, Missouri; ZIP Code areas for maps (ZCTAs). Read each entry and ask the publisher before you republish the data.
<!-- END GENERATED: facts -->

## The problem

Planners and family helpers need to know what is in an area. A list of single homes that care for children is not a safe way to show it.

## Who it helps

School districts, child care planners, libraries and family helpers.

## Steps

1. Load [public schools](../catalog/sources/nces-public-schools.json) and [private schools](../catalog/sources/nces-private-schools.json). Leave out rows that are offices.
2. Count [licensed child care](../catalog/sources/mo-child-care-providers.json) by [ZIP Code area](../catalog/sources/census-zip-code-areas.json) on your server, and keep only the counts.
3. Show the counts by area, with links to the official search tools.
4. For one family looking for care, link to the State's Show Me Child Care Provider Search.

## Protect people

- Many providers work in their own homes. Never map or copy those homes, names or phones.
- Combine areas when a count is very small, so no one can work out which home it is.
- These are places with children. Do not add photos, schedules or staff names.
- Do not turn counts into a rating of a school or an area, and do not use them in home sales or rental tools.

## A small first version

It is ready when:

- Each area shows three counts and the year of each source.
- No child care address is in your files.

[All ideas](README.md) · [The catalog](../README.md#the-catalog)
