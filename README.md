# Dark Mode Date & Time Picker UI Upgrade

A runnable, responsive recreation of the supplied 14.2-second screen recording.

## Run locally
No framework or package installation required.

```bash
python3 -m http.server 8000
```
Open http://localhost:8000.

## Recreated from the video
- Dark near-black canvas with teal/cyan accents.
- Heading: “DARK MODE DATE & TIME PICKER UI UPGRADE”.
- Basic Date & Time Picker using the browser's native `datetime-local` input.
- Premium compact date/time field with separate calendar and clock indicators.
- Custom calendar popup with month navigation, year control, weekday labels, date grid, selected/today states, Clear and Today.
- Time controls for hour, 5-minute increments and AM/PM.
- Now, Cancel and Done actions.
- Responsive calendar/time layout for narrow screens.

## Values and source visibility
The screen recording visibly shows the sample premium date/time around `Aug 03, 2026` and `04:54 AM`; this is used as the initial premium selection. The Basic native field is initialized to `2026-10-16T09:00` as a visible example from the recording.

The code panels are too small to reliably transcribe every original source line. This package is a complete functional reconstruction of the demonstrated UI and interactions, not a byte-for-byte extraction of the original source. The basic control uses the browser-native date/time picker, so its popup appearance depends on the browser and operating system. No backend or external API is connected.
