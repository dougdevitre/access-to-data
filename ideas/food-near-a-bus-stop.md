# Food near a bus stop

Stores that accept SNAP and farmers markets, listed by how close they are to a bus or MetroLink stop.

<!-- BEGIN GENERATED: facts (npm run build) -->
**Size:** Small · **Fits:** [Access to Food](https://github.com/dougdevitre/access-to-food)

**Main caution:** Lists can be out of date. Say "call first" and point to 2-1-1.

| Source | Access | Commercial use | Personal details |
|---|---|---|---|
| [Stores that accept SNAP](../catalog/sources/usda-snap-retailers.json) | No key | Yes | Places and addresses |
| [Farmers markets](../catalog/sources/usda-farmers-markets.json) | Free key | Not confirmed | **Yes: names, homes or addresses** |
| [Metro Transit schedules and live feeds, St. Louis](../catalog/sources/metro-stl-transit-feeds.json) | No key | With conditions | None |

**Ask first:** we could not confirm the reuse terms for Farmers markets. Read each entry and ask the publisher before you republish the data.
<!-- END GENERATED: facts -->

## The problem

A list of food stores is not much help to someone without a car. They need to know which stores are close to a stop, and whether a bus really comes there.

## Who it helps

People who use SNAP and ride the bus, and the helpers who plan trips with them.

## Steps

1. **Load the stops.** Download the [Metro Transit schedule file](../catalog/sources/metro-stl-transit-feeds.json). It is a zip of plain tables. `stops.txt` holds each stop's name and point (`stop_lat`, `stop_lon`). For another city, look for its own GTFS file.
2. **Load the stores.** Ask the [SNAP store service](../catalog/sources/usda-snap-retailers.json) for one state or county at a time. Use layer 0 with `where=State='MO'`. It sends up to 1,000 stores at once, so ask for the next page by `ObjectId` until none are left. Add `?f=json` to the layer's address to see its field names.
3. **Add farmers markets.** The [farmers market service](../catalog/sources/usda-farmers-markets.json) needs a free key. Keep the key on your server, never in the web page.
4. **Match them.** For each store, find the closest stop. Use straight-line distance and say so. A real walk is longer, and a highway or river can be in the way.
5. **Count the buses.** Use `stop_times.txt`, `trips.txt` and the calendar files to count how many trips serve the stop on a weekday, a Saturday and a Sunday. Show that number.
6. **Show a short list.** Store name, kind of store, closest stop, distance, buses a day, and the date of each file.

## Protect people

- A store on the list is allowed to take SNAP. That does not mean it is open today or sells fresh food. Say "call first", and tell people they can call 2-1-1 for other food help.
- Market listings can hold a manager's name, phone and email. Leave those out.
- Market managers write their own listings, and some are years old. Show each listing's date.
- Do not save which stop or place someone looked up.
- Do not call a place "easy to reach" when only a few buses stop there.

## A small first version

It is ready when:

- A person can pick one stop and see the five closest stores.
- Every row shows a distance, buses a day and "call first".
- The page shows the date of the store list and the schedule.
- When a source does not answer, the page says so. It does not show an empty list.

## Leave out for now

- Turn-by-turn directions.
- Prices or stock.
- Accounts and saved places.

[All ideas](README.md) · [The catalog](../README.md#the-catalog)
