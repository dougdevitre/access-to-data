# Where to plant trees

Tree cover and City trees by area, to help a group choose where to look first.

<!-- BEGIN GENERATED: facts (npm run build) -->
**Size:** Medium · **Fits:** [Access to Health](https://github.com/dougdevitre/access-to-health), [Block Crew](https://github.com/dougdevitre/access-to-crew)

**Main caution:** Tree height and cover are computer estimates from older pictures. Go and look.

| Source | Access | Commercial use | Personal details |
|---|---|---|---|
| [City trees, City of St. Louis](../catalog/sources/stl-city-trees.json) | No key | Not confirmed | None |
| [EnviroAtlas: trees, parks and green space](../catalog/sources/epa-enviroatlas.json) | No key | Yes | None |
| [Tree height maps (Meta and World Resources Institute)](../catalog/sources/meta-canopy-height.json) | No key | Yes | None |

**Ask first:** we could not confirm the reuse terms for City trees, City of St. Louis. Read each entry and ask the publisher before you republish the data.
<!-- END GENERATED: facts -->

## The problem

Volunteers have trees and a free Saturday, but they often plant where it is easy, not where shade is missing.

## Who it helps

Tree planting groups, block groups and city foresters.

## Steps

1. Load tree cover by small area from [EnviroAtlas](../catalog/sources/epa-enviroatlas.json). Treat -99999 as "no data".
2. Add [City trees](../catalog/sources/stl-city-trees.json). Count living trees and empty planting spots separately.
3. Use [tree height maps](../catalog/sources/meta-canopy-height.json) to check for tall trees that the City does not look after, such as trees in yards.
4. Show areas with little cover and many empty City spots as places to look first.

## Protect people

- The cover data for St. Louis came out in 2019, and the height pictures are several years old. Go and look before you plan.
- Ask the City before you plant on City land, and ask people who live there what they want.
- Call 8-1-1 before you dig.
- Do not label an area "bad". Say "less tree cover".

## A small first version

It is ready when:

- A map shows tree cover and empty spots, with the year of each source.
- A volunteer can print a list of streets to walk and check.

[All ideas](README.md) · [The catalog](../README.md#the-catalog)
