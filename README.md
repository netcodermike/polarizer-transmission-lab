# Polarizer Transmission Lab

Rotate three ideal linear polarizers and see how each angle changes the transmitted intensity.

[Open the browser app](https://surfingcoder.com/apps/polarizer-transmission-lab/)

![Running app](docs/demo.webp)

Unpolarized input starts at 100%, and an ideal first polarizer passes half of it. Each subsequent polarizer transmits the previous intensity multiplied by the squared cosine of the difference between adjacent axes. The comparison uses the same angles with the middle filter bypassed or inserted.

[Model reference](https://openstax.org/books/university-physics-volume-3/pages/1-7-polarization)

Use **Use best middle angle** to insert the ideal middle filter and choose the midpoint along the shorter arc between the outer axes. With perpendicular outer axes, either midpoint transmits the same amount.

## Run and verify

From this directory, start the static server with `python -m http.server 8000` and open [localhost:8000](http://localhost:8000/).
Run `node --test` with Node.js 22 or later to check the numerical model.
