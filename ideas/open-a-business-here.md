# Opening a business here

Kinds of businesses, jobs and recent permits around a place someone is thinking about.

<!-- BEGIN GENERATED: facts (npm run build) -->
**Size:** Medium · **Fits:** [Access to Business](https://github.com/dougdevitre/access-to-business)

**Main caution:** A permit does not prove that a business is open.

| Source | Access | Commercial use | Personal details |
|---|---|---|---|
| [Occupancy permits, City of St. Louis](../catalog/sources/stl-occupancy-permits.json) | No key | Not confirmed | **Yes: names, homes or addresses** |
| [Jobs by where people work and live (LODES)](../catalog/sources/census-lodes.json) | No key | Not confirmed | None |
| [Places (Overture Maps)](../catalog/sources/overture-places.json) | No key | Yes | Places and addresses |
| [Neighborhoods and 2020 census counts, City of St. Louis](../catalog/sources/stl-neighborhoods.json) | No key | Not confirmed | None |

**Ask first:** we could not confirm the reuse terms for Occupancy permits, City of St. Louis; Jobs by where people work and live (LODES); Neighborhoods and 2020 census counts, City of St. Louis. Read each entry and ask the publisher before you republish the data.
<!-- END GENERATED: facts -->

## The problem

Someone who wants to open a small shop has to guess what is already there and who works nearby.

## Who it helps

New owners, business coaches and commercial district groups.

## Steps

1. Count new business permits by month and [neighborhood](../catalog/sources/stl-neighborhoods.json) from [occupancy permits](../catalog/sources/stl-occupancy-permits.json). Leave out canceled permits and homes.
2. Add job counts from [LODES](../catalog/sources/census-lodes.json) to show how many people work nearby.
3. List kinds of businesses from [Overture places](../catalog/sources/overture-places.json). Leave out places with a low score.
4. Put the three on one page with dates, and link to local business help.

## Protect people

- The permit file names owners and occupants, including renters. Keep only counts.
- A permit does not prove that a business is open. A place on the map may have closed.
- Do not predict success, and do not rank neighborhoods.
- This is general information, not financial or legal advice.

## A small first version

It is ready when:

- One neighborhood shows permits by month, jobs nearby and kinds of businesses.
- No names are in your files.

[All ideas](README.md) · [The catalog](../README.md#the-catalog)
