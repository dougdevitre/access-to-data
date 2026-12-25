# Weather and air banner for caregivers

A small banner that shows active weather alerts and today's air quality for one place.

<!-- BEGIN GENERATED: facts (npm run build) -->
**Size:** Small · **Fits:** [Access for Seniors](https://github.com/dougdevitre/access-for-seniors)

**Main caution:** It is not an emergency service. A failed check must never look like "all clear".

| Source | Access | Commercial use | Personal details |
|---|---|---|---|
| [National Weather Service alerts and forecasts](../catalog/sources/nws-weather-api.json) | No key | Yes | None |
| [AirNow air quality](../catalog/sources/epa-airnow.json) | Free key | With conditions | None |
<!-- END GENERATED: facts -->

## The problem

Heat, storms and smoke are harder on older adults and on people who are sick. A caregiver who looks after someone in another town may not know about an alert there.

## Who it helps

Family caregivers, senior center staff and home care teams.

## Steps

1. **Choose a place.** Let the caregiver pick a town. Round the map point to two decimals, which keeps it within about half a mile, so it does not mark one home.
2. **Ask for alerts.** The [Weather Service](../catalog/sources/nws-weather-api.json) answers at `https://api.weather.gov/alerts/active?point=38.627,-90.1994`. Each alert has an `event`, a `headline`, a `severity` and an `expires` time. Every request must name your app and how to reach you in the `User-Agent` header, so ask from a small server.
3. **Ask for air quality.** [AirNow](../catalog/sources/epa-airnow.json) needs a free key. Keep the key in a secret store or an environment variable on the server, never in the web page.
4. **Show one of three messages.** The chart below shows them. "We could not check" matters most.
5. **Show the time.** Put "checked at 3:15 PM" on every message, and check again every few minutes while the page is open.

```mermaid
flowchart TD
    A[Ask for alerts] --> B{Did the service answer?}
    B -- No --> C[We could not check. Link to weather.gov]
    B -- Yes --> D{Any active alerts?}
    D -- Yes --> E[Show each alert and when it ends]
    D -- No --> F[No active alerts, checked at this time]
```

## Protect people

- This is not an emergency service. Keep "In danger now? Call 911" next to the banner.
- A failed check must never look like good news. Never show "no alerts" unless the Weather Service answered.
- Use the Weather Service's own words for an alert, and AirNow's own name for the air level. Do not add health advice.
- Say that air readings are preliminary, give credit, and do not change the numbers. AirNow's rules ask for this.
- Do not save the place. It can show where a person who needs care lives.

## A small first version

It is ready when:

- The banner shows an active alert with its end time.
- With the network off, it says "We could not check". It does not say "no alerts".
- The air key is not in anything the browser downloads.
- A screen reader reads a new alert once, not again and again.

## Leave out for now

- Text messages or phone alerts. People would start to rely on them.
- Maps and radar.
- Advice about medicine or when to leave home.

[All ideas](README.md) · [The catalog](../README.md#the-catalog)
