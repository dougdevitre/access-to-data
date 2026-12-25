# Family help finder

WIC offices, Head Start programs and health centers near a place, on one page.

<!-- BEGIN GENERATED: facts (npm run build) -->
**Size:** Small · **Fits:** [Access to Services](https://github.com/dougdevitre/access-to-services), [Access to Health](https://github.com/dougdevitre/access-to-health)

**Main caution:** Never tell a family that they do or do not qualify.

| Source | Access | Commercial use | Personal details |
|---|---|---|---|
| [WIC offices and stores, Missouri](../catalog/sources/mo-wic-offices.json) | No key | Not confirmed | Places and addresses |
| [Head Start locations](../catalog/sources/ohs-head-start-locations.json) | No key | Not confirmed | Places and addresses |
| [Federally funded health centers](../catalog/sources/hrsa-health-centers.json) | No key | Yes | Places and addresses |

**Ask first:** we could not confirm the reuse terms for WIC offices and stores, Missouri; Head Start locations. Read each entry and ask the publisher before you republish the data.
<!-- END GENERATED: facts -->

## The problem

A family with a new baby may need food help, child care and a doctor in the same week. Each one has its own website and its own map.

## Who it helps

Parents of young children, home visitors, school staff and caseworkers.

## Steps

1. **Load WIC offices.** The [Missouri WIC map](../catalog/sources/mo-wic-offices.json) has offices in layer 0 and stores in layer 1. The office layer gives `FACILITY`, `AGENCY_NAME`, `HOURS` and a map point. For another state, link to that state's WIC page.
2. **Load Head Start.** The [national file](../catalog/sources/ohs-head-start-locations.json) has one row for each place, program type and grant. Keep the rows marked open, and join rows for the same building so it shows once.
3. **Load health centers.** Ask the [health center service](../catalog/sources/hrsa-health-centers.json) for one county by its `STATE_COUNTY_FIPS_CD`. Keep the active sites, and mark the ones that are open only part of the year.
4. **Let people choose a place.** A ZIP Code, a town or a tap on a map is enough. Do not ask for a street address.
5. **Show three short lists.** WIC, Head Start and health centers, with the closest first. Put "call first" on each one.
6. **Say what you do not know.** The data does not say if a program has space, or if a family qualifies.

## Protect people

- Never say that a family does or does not qualify. Say "ask them if you qualify".
- Looking up WIC can show that someone is pregnant or has a young child. Do not save searches, and do not add ad or visitor trackers.
- Keep the chosen place out of the part of the web address that your server sees. For example, put it after a `#`.
- Head Start sites are places with young children. Do not add photos, schedules or staff names.
- This is not for emergencies. Keep 911 and 988 on the page.
- We could not confirm the license of the Head Start list. Ask the Office of Head Start before you publish a changed copy.

## A small first version

It is ready when:

- One place gives three lists, with the closest first.
- Each item has a name, a distance and "call first".
- The page works on a phone and with a screen reader.
- Nothing about the search is saved, on the phone or on your server.

## Leave out for now

- Questions about income or family size.
- Online sign-up.
- Ratings or reviews.

[All ideas](README.md) · [The catalog](../README.md#the-catalog)
