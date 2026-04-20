# Electron Boilerplate

Electron + Vite + React + TypeScript starter.

## Development

```bash
npm install
npm run dev
```

## Build for macOS

```bash
# Produces .dmg and .zip in the release/ folder
npm run package

# Build without packaging (just the .app bundle for quick testing)
npm run package:dir
```

The build is configured with `identity: null` and `CSC_IDENTITY_AUTO_DISCOVERY=false` so it skips code signing entirely — no Apple Developer certificate needed.

### Installing on another Mac

Since the app is unsigned, macOS Gatekeeper will block it on first launch. To open it:

1. Right-click (or Control-click) the app
2. Select **Open** from the context menu
3. Click **Open** in the dialog

You only need to do this once — subsequent launches work normally.

## Adding code signing later

If you get an Apple Developer certificate and want to sign + notarize:

1. Remove `identity: null` from `electron-builder.yml`
2. Remove the `CSC_IDENTITY_AUTO_DISCOVERY=false` prefix from the package scripts in `package.json`
3. Set `CSC_LINK` and `CSC_KEY_PASSWORD` environment variables, or let electron-builder auto-discover your Keychain certificate
4. Add notarization config to `electron-builder.yml`
