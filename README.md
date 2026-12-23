# AQIMap: World Air Quality Map

**See how clean the air is in any country, and how many cigarettes a day it equals.** Click a country and you get its air quality index (AQI) and the cigarette number in one second.

**[Open aqimap.fun](https://aqimap.fun)**

![India selected on the map, showing its AQI and cigarettes per day](docs/screenshots/india.jpg)

## Features

- World map you can zoom and drag
- Live AQI for 76 mapped countries, from the [World Air Quality Index project](https://waqi.info/)
- When there is no live reading, it shows a yearly average instead and says so
- Cigarettes per day for every reading
- Light and dark mode
- Works on phone and laptop

![The full world map](docs/screenshots/world-map.jpg)

## How the numbers work

- **AQI:** the app searches monitoring stations for the country and its big cities, then combines their readings.
- **Cigarettes:** `AQI / 22`. This is a rough picture to help you feel the number. It is not medical advice. The original idea, from Berkeley Earth, is that 22 µg/m³ of PM2.5 for a day is about one cigarette. It is based on PM2.5, not on AQI itself, so treat this as an estimate. My [AQI to cigarettes calculator](https://github.com/bhavishyasingla1/AQI-to-Cigarette-calculator) converts AQI to PM2.5 first.

## Run it on your computer

```bash
git clone https://github.com/bhavishyasingla1/aqimap.git
cd aqimap
python3 -m http.server 8000
```

Open `http://localhost:8000`. To use your own data token, get one free from [aqicn.org](https://aqicn.org/data-platform/token/) and set it in `js/app.js`.

## Where things are

| File | Job |
|---|---|
| `js/app.js` | Draws the map with D3, fetches AQI, handles clicks |
| `js/fallback-aqi-data.js` | Yearly averages used when there is no live reading |
| `css/style.css` | Design, with light and dark mode |

Built with plain JavaScript, [D3.js](https://d3js.org/) and TopoJSON. No build step.

## License

[MIT](LICENSE)

---

Made by [Bhavishya Singla](https://bhavishyasingla.com). I build things with AI and show you how. [GitHub](https://github.com/bhavishyasingla1) · [LinkedIn](https://www.linkedin.com/in/bhavishyasingla1/)
