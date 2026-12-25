# Jobs you can reach by bus

How many jobs sit near the stops a person can reach without a car.

<!-- BEGIN GENERATED: facts (npm run build) -->
**Size:** Large · **Fits:** [Access to Jobs](https://github.com/dougdevitre/access-to-jobs)

**Main caution:** Job counts are estimates about two years old, not openings.

| Source | Access | Commercial use | Personal details |
|---|---|---|---|
| [Jobs by where people work and live (LODES)](../catalog/sources/census-lodes.json) | No key | Not confirmed | None |
| [Metro Transit schedules and live feeds, St. Louis](../catalog/sources/metro-stl-transit-feeds.json) | No key | With conditions | None |

**Ask first:** we could not confirm the reuse terms for Jobs by where people work and live (LODES). Read each entry and ask the publisher before you republish the data.
<!-- END GENERATED: facts -->

## The problem

A job across town can be out of reach when the bus stops at 6 PM. Job lists do not show that.

## Who it helps

Job seekers without a car, job center staff and transit planners.

## Steps

1. Load [job counts by block](../catalog/sources/census-lodes.json), and add them up into larger areas.
2. Load the [Metro Transit schedule](../catalog/sources/metro-stl-transit-feeds.json) and find which stops a person can reach in 30, 45 and 60 minutes, by time of day.
3. Add up the jobs near those stops. Show the total for a weekday morning, an evening and a Sunday.
4. Work the travel times out ahead of time. They are too heavy for a phone.

## Protect people

- The job numbers run about two years behind, and the Census Bureau adds small random changes to protect privacy. Say "about", and never call them openings.
- The files also hold age, race and pay columns. Do not use them to steer people.
- Do not save where a person starts from.

## A small first version

It is ready when:

- One starting stop shows three job totals: weekday morning, evening and Sunday.
- The page shows the year of the job data and the date of the schedule.

[All ideas](README.md) · [The catalog](../README.md#the-catalog)
