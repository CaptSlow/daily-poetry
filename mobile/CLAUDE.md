# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm install
npm run android  # start with Android emulator (recommended)
npm start        # start Expo dev server — scan QR with Expo Go on a physical device
```

## API connection

The API base URL is in `constants/config.ts`. The default `DEV_API_HOST` uses `10.0.2.2:8080`, which the Android emulator maps to the host machine automatically.

For a physical device, replace it with your machine's local IP:
```bash
ipconfig getifaddr en0  # Mac
```
