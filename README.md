# astro home control

* Home Automation MQTT Client running on Astro as SSR
* Client page update with Server Sent Events
* Custom switches with feedback and custom sliders with animated SVG

<img src="./media/astro-home-control.png" width="400">

## credits
- https://www.svgrepo.com/svg/194922/bathtub-bathroom
- https://www.svgrepo.com/svg/338007/accommodation-hotel-bed-sleeping
- https://www.svgrepo.com/svg/242592/kitchen-pack-steam
- https://www.svgrepo.com/svg/19017/laptop
- https://www.svgrepo.com/svg/131063/sofa
- https://www.svgrepo.com/vectors/signal/

## Shared light and heating API

[Home Console](https://github.com/HomeSmartMesh/home-console/tree/main/specification) owns the shared contract. [Home Automation](https://github.com/HomeSmartMesh/home-automation/tree/main/home-api) serves `/api/home/v1/` and owns the state for Poster Light and the living-room thermostat after cutover.

Build with Node 20 and the existing pnpm v8 lockfile. Set `SERVER_PORT=4000` and `MQTT_HOST` explicitly or copy `.env.example` for local work, then run `corepack pnpm@8.15.9 install --frozen-lockfile` and `corepack pnpm@8.15.9 run build`. Start the output with `node server/server.js`.

The default `HOME_AUTOMATION_SHARED=0` keeps the deployed controls in legacy mode. After the reverse proxy and backend are ready, set `HOME_AUTOMATION_SHARED=1` in the Astro runtime environment. For these two controls, Astro then uses the shared API from the browser, omits their MQTT subscriptions, and rejects legacy writes with HTTP 410. Other controls retain their existing handlers. Set `HOME_CONTROL_BIND_HOST=127.0.0.1` when the HTTPS proxy serves all web traffic.

Both migrated views use same-origin relative URLs. Route `/api/home/v1/` directly to the new backend and the UI routes to Astro. The Android app uses that same API path over HTTPS. To roll back, first disable writes at the shared backend, then unset `HOME_AUTOMATION_SHARED` and restart Astro.
