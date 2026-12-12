# Task 3 · Temperature Converter Website

A vanilla JavaScript app that accepts Celsius, Fahrenheit, or Kelvin and displays all three values at once. It checks edits as you type and calculates when you click **Convert** or press **Enter**. Results display up to two decimal places for ordinary temperatures. The app rejects blank or invalid submissions, below-absolute-zero values, and calculations that exceed JavaScript's finite range.

Open `index.html` in a browser and try:

| Input | Celsius | Fahrenheit | Kelvin |
| --- | ---: | ---: | ---: |
| 25 °C | 25 °C | 77 °F | 298.15 K |
| 32 °F | 0 °C | 32 °F | 273.15 K |
| 0 K | −273.15 °C | −459.67 °F | 0 K |
| −1 K | Absolute-zero validation message | | |

The formulas use a factor of 1.8 between Celsius and Fahrenheit, an offset of 32 °F, and an offset of 273.15 between Celsius and Kelvin.

[Desktop screenshot](screenshots/desktop.jpg) · [Mobile screenshot](screenshots/mobile.jpg)

