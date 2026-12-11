# The Aero Lab

A standalone, beginner-friendly guide to motorsport aerodynamics, built as a static website.

The site explains drag, downforce, wake, and the different aerodynamic goals of Formula 1 cars, passenger cars, and commercial trucks. Its interactive demo updates illustrative drag, power, and vertical-force estimates as the selected vehicle and speed change.

The demo is an educational model, not CFD or engineering-grade prediction. Vehicle inputs and assumptions are explained beside the comparison table.

## Photo credits

The site includes locally hosted vehicle photographs, credited in the page footer and reproduced under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/):

- Formula 1: Lukas Raich, [2023 Austrian Grand Prix](https://commons.wikimedia.org/wiki/File:FIA_F1_Austria_2023_Nr._44_(2).jpg)
- Road car: Alexander-93, [2023 Tesla Model S](https://commons.wikimedia.org/wiki/File:Tesla_Model_S_(2023)_Motorworld_Munich_1X7A0025.jpg)
- Commercial truck: Lars Ardarve, [2024 Volvo FH Aero](https://commons.wikimedia.org/wiki/File:Volvo_FH_Aero_(2024).jpg)

## Run locally

Serve this directory with any static web server, for example:

```sh
python -m http.server 8000
```

Then open `http://localhost:8000`.
