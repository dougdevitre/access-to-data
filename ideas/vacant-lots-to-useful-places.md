# Vacant lots to useful places

Land bank lots that are for sale, with the zoning and the nearest stop, for groups that want to start a garden or a small project.

<!-- BEGIN GENERATED: facts (npm run build) -->
**Size:** Large · **Fits:** [Block Crew](https://github.com/dougdevitre/access-to-crew), [Access to Business](https://github.com/dougdevitre/access-to-business)

**Main caution:** Never show owner names, and never map single vacant buildings.

| Source | Access | Commercial use | Personal details |
|---|---|---|---|
| [Land bank property (LRA), City of St. Louis](../catalog/sources/stl-land-bank.json) | No key | Not confirmed | Places and addresses |
| [Vacant buildings, City of St. Louis](../catalog/sources/stl-vacant-buildings.json) | No key | Not confirmed | **Yes: names, homes or addresses** |
| [Property parcels, City of St. Louis](../catalog/sources/stl-parcels.json) | No key | Not confirmed | **Yes: names, homes or addresses** |
| [Neighborhoods and 2020 census counts, City of St. Louis](../catalog/sources/stl-neighborhoods.json) | No key | Not confirmed | None |
| [Metro Transit schedules and live feeds, St. Louis](../catalog/sources/metro-stl-transit-feeds.json) | No key | With conditions | None |

**Ask first:** we could not confirm the reuse terms for Land bank property (LRA), City of St. Louis; Vacant buildings, City of St. Louis; Property parcels, City of St. Louis; Neighborhoods and 2020 census counts, City of St. Louis. Read each entry and ask the publisher before you republish the data.
<!-- END GENERATED: facts -->

## The problem

Groups that want a garden, a play space or a small shop often do not know which lots are for sale or what the zoning allows.

## Who it helps

Neighborhood groups, small developers and new businesses.

## Steps

1. Load the [land bank list](../catalog/sources/stl-land-bank.json), and keep only rows with the status "Available".
2. Look up the use and zoning of those lots from [parcels](../catalog/sources/stl-parcels.json). Ask only for the fields you need. Zoning is a letter code, and a lot can have more than one. The lot size is blank on many rows.
3. Add the closest stop from the [transit schedule](../catalog/sources/metro-stl-transit-feeds.json).
4. For background, count [vacant buildings](../catalog/sources/stl-vacant-buildings.json) by [neighborhood](../catalog/sources/stl-neighborhoods.json). Do not show single buildings.
5. Link each lot to the land bank's own page for the price and the rules.

## Protect people

- Parcel records can name owners. Do not download, show or search by names.
- A map of single vacant buildings can draw thieves, fires and harm. Someone may also be living in one.
- Being on the list does not mean a lot is safe to enter. Say so.
- Talk with people who live nearby before you suggest a use. This tool cannot tell you what they want.

## A small first version

It is ready when:

- A person can filter available lots by zoning, and a missing lot size says "not listed".
- No owner names are in your files.
- The City has been asked about reuse.

[All ideas](README.md) · [The catalog](../README.md#the-catalog)
