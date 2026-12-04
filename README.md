# 🌊 Ocean Adventure — Web 3D V100
A browser 3D farming RPG prototype inspired by anime sea adventure games. Original code/assets; not an exact Blox Fruits copy.
## V100
- 3D island, ocean, trees and buildings
- Third-person camera: mouse drag / iPad touch drag
- WASD + iPad virtual joystick
- M1 sword combat
- Enemy HP, respawn and damage
- EXP, level-up and Beli
- Quest: defeat 5 enemies for reward
- Energy + dash
- Responsive HUD and iPad touch controls
## Run
`npm install` then `npm run dev`.
For static hosting, serve the repository root over HTTPS.

## Google sign-in (Firebase Authentication)

1. Create a Firebase project and register a Web app.
2. In Firebase Console, open **Authentication → Sign-in method** and enable **Google**.
3. In **Authentication → Settings → Authorized domains**, add your Render domain (for example, `blox-fruit-web.onrender.com`).
4. In Render, open the web service's **Environment** settings and add:
   - `VITE_FIREBASE_API_KEY`
   - `VITE_FIREBASE_AUTH_DOMAIN`
   - `VITE_FIREBASE_PROJECT_ID`
   - `VITE_FIREBASE_APP_ID`
5. Copy the corresponding values from Firebase Console → Project settings → Your apps → SDK setup and configuration. Save the environment variables and redeploy.

The Google sign-in UI is included, but sign-in stays disabled until all four Firebase values are configured. Firebase web config is public client configuration; never put service-account private keys in Vite environment variables.
