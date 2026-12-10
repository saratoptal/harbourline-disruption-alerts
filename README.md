# Harbourline: disruption alerts prototype

A clickable prototype. The operator, places, lines and times are invented.

## Run it
The folder is self-contained: no build and no packages. Serve it with any static web server, or upload it as it is.

From the repository root:

```bash
node scripts/serve.mjs
```

Then open http://127.0.0.1:5173/

The typeface is Inter if it is installed on your machine, otherwise a system fallback.

## Prototype controls
The panel beside the phone is not part of the design.

| Control | What it does |
|---|---|
| **Scenario: No disruption** | The saved trip is on time. |
| **Affected, alternatives ready** | The trip is disrupted and alternatives are offered. |
| **Affected, no alternative yet** | The trip is disrupted and no alternative has been found. |
| **Switched to an alternative** | The rider is already on another departure. |
| **Disruption ended** | Service is back and the rider never switched (08:55). |
| **Service restored, before departure** | Service is back while the rider can still switch back (07:35). |
| **Service restored, after departure** | Service is back after both trips have left (08:55). |
| **Disruption alerts setting** | Push, in-app only or off. |
| **Phone notifications denied** | Simulates a refused phone permission. |
| **Original trip status** | Cancelled, or delayed but still running. |
| **Colour theme** | Light or dark, each at standard, medium or high contrast. |
| **Start on the lock screen** | Shows the lock screen; the push arrives after 3 seconds. Unavailable when there is no push to send. |

Changing a scenario or setting resets any open message or dialog.

## Engineering notes
Behaviour, rules and design decisions are in the [engineering notes](../docs/engineering-notes-log.md) (in the repository, not in this folder).
