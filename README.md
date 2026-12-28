# AQIMap: World Air Quality Map

**Explore air quality readings around the world.** Select a country to see its AQI and check whether the value comes from current readings, historical data or a fallback.

**[Open aqimap.fun](https://aqimap.fun)**

![India selected on the map, showing its AQI and cigarettes per day](docs/screenshots/india.jpg)

## Features

- World map you can zoom and drag
- Live AQI for 76 mapped countries, from the [World Air Quality Index project](https://waqi.info/)
- Historical data and a labelled estimate when live readings are missing
- Cigarettes per day for every reading
- Light and dark mode
- Works on phone and laptop

![The full world map](docs/screenshots/world-map.jpg)

## How the numbers work

- **AQI:** the app searches monitoring stations for the country and its big cities, then combines their readings.
- **Display formula** — The map divides the AQI number by 22. That calculation uses an index value directly. It does not measure PM2.5 concentration or personal exposure. The separate [calculator](https://github.com/bhavishyasingla1/AQI-to-Cigarette-calculator) first estimates a PM2.5 concentration from a US PM2.5 AQI input.

## How to read a country result

Check the source label before comparing countries. [The lookup](js/app.js) first tries current readings. If those are missing, it looks for [historical data](js/fallback-aqi-data.js) and includes the years used. If neither source is available, the final fallback assigns **AQI 60**. Treat that value as a placeholder and exclude it from comparisons of current conditions.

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
| `js/fallback-aqi-data.js` | Historical fallback values and their source years |
| `css/style.css` | Design, with light and dark mode |

Built with plain JavaScript, [D3.js](https://d3js.org/) and TopoJSON. No build step.

## License

[MIT](LICENSE)

---

Made by [Bhavishya Singla](https://bhavishyasingla.com). I build things with AI and show you how. [GitHub](https://github.com/bhavishyasingla1) · [LinkedIn](https://www.linkedin.com/in/bhavishyasingla1/)
