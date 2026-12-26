# Phone test

About 20 minutes. You need your Windows PC, a USB data cable and a phone with Android 10 or newer.

## 1. Get the phone ready
1. Open **Settings → About phone** and tap **Build number** seven times. On some phones it is under **Software information**.
2. Open **Developer options** and switch on **USB debugging**. On Xiaomi, Redmi and POCO phones, also switch on **Install via USB**.
3. Connect the cable, unlock the phone and tap **Allow** when it asks about USB debugging.

## 2. Build and install
Open PowerShell in the `game` folder. Run these one at a time.

```powershell
npm ci
```
```powershell
.\build.ps1
```
```powershell
& "$env:LOCALAPPDATA\Android\Sdk\platform-tools\adb.exe" devices
```
Your phone must be in the list with the word `device`. If it says `unauthorized`, look at the phone screen and tap **Allow**.
```powershell
& "$env:LOCALAPPDATA\Android\Sdk\platform-tools\adb.exe" -d install -r Nainital.apk
```

If it says `INSTALL_FAILED_UPDATE_INCOMPATIBLE`, an older copy with another key is on the phone. Uninstall that copy, then install again. This version has no saved game to lose.

## 3. Measure
Charge the phone above 50%, unplug it, switch off battery saver and close other apps.

1. Close the game fully. Tap its icon and time how long it takes until you can move. Write it down as **cold start**.
2. Tap **pause**, then **Debug · Off** so that it says **On**, then **Resume**.
3. For each place in the table: open the map, tap the place, tap **Travel here**, then stand still for 15 seconds. Take a screenshot.
4. Tap **pause → Graphics · HD** to change to Lite. The game reloads. Do step 3 again.
5. Go back to HD and drive around the lake for 10 minutes. Write down the fps at the end and if the phone is cool, warm or hot.

Zoom in on the map to tap closer. The panel shows x and z; being within 20 metres is fine.

## 4. Play check
Tick what works: walk ☐ swim ☐ jump ☐ shoot and reload ☐ drive car ☐ ride bike ☐ crash ☐ map travel ☐ pause and return from another app ☐

## Results
**Status: pending. No real phone has been tested yet.**

Phone model: ______ · Android version: ______ · RAM: ______ · Cold start: ______ s

| Place | x, z | HD fps (10 s avg) | HD worst ms | HD draw calls | Lite fps (10 s avg) | Lite worst ms | Lite draw calls |
|---|---|---|---|---|---|---|---|
| Tallital | -71, -43 | | | | | | |
| Mall Road | -155, -687 | | | | | | |
| Bada Bazar | -1041, -1390 | | | | | | |
| Snow View road | -287, -1651 | | | | | | |

After 10 minutes in HD: fps ______ · phone is cool / warm / hot

You can simply send the screenshots, and I will fill in the table.

## Quick look without installing
With the PC and phone on the same Wi-Fi, run this in `game` and open the address it prints in Chrome on the phone:

```powershell
npm run dev -- --lan
```

Windows may ask to allow Node.js through the firewall; allow private networks. Use this for quick looks only. The real numbers must come from the installed app.
