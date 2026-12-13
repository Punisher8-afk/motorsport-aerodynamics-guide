# Lift & Drag

A standalone, beginner-friendly guide to motorsport aerodynamics, built as a static website.

The site explains drag, downforce, wake, and the different aerodynamic goals of Formula 1 cars and passenger cars. Its interactive demo updates illustrative drag, power, and vertical-force estimates as the selected vehicle and speed change.

The visual design uses a dark race-weekend palette, animated airflow details, consistent vehicle cutouts, responsive navigation, and reduced-motion support.

The demo is an educational model, not CFD or engineering-grade prediction. Vehicle inputs and assumptions are explained beside the comparison table.

The guide also includes a clickable F1 aero-parts diagram, a qualitative Monaco-versus-Monza setup comparison, an underfloor-pressure cutaway, a two-car wake demonstration, a setup-priority challenge, an interactive CFD-to-wind-tunnel-to-track development loop, an air-density control in the simulator, a safe paper-strip airflow activity, a plain-language glossary, and a short knowledge-check quiz. These are beginner learning aids, not engineering or lap-time predictions.

The main page adds a four-stop learning route, a qualitative F1-versus-road-car priority comparison, challenge result badges, and active-section highlighting in the navigation. The comparison communicates design priorities only; it does not present measured vehicle data.

The live simulator uses three short instructions, plain-language result labels, a quick guide to the displayed units, and an optional expandable explanation of the simple maths.

## Photo credits

The site includes locally hosted, transparent cutouts of the user-supplied Red Bull Racing Formula 1 and BMW road-car photos. Their original sources and reuse-license details were not included with the files.

- Formula 1: Red Bull Racing image supplied by the site owner.
- Road car: BMW image supplied by the site owner.

## Run locally

Serve this directory with any static web server, for example:

```sh
python -m http.server 8000
```

Then open `http://localhost:8000`.


## Wind tunnel and guide pages

The F1 and passenger-car photos are provided as transparent cutouts over a locally hosted, illustrative black wind-tunnel scene. Both supplied car photos face into the left-to-right airflow. Their source and reuse-license details were not included. The animated flow paths are educational visuals, not measured airflow or CFD. The companion `uses.html` page adapts the supplied Lift & Drag beginner-guide content and brand assets; the existing interactive motorsport simulator remains the home page.
