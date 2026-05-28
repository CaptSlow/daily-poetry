// Replace with your machine's local IP when testing on a physical device.
// Run `ipconfig getifaddr en0` (Mac) or `ip route` (Linux) to find it.
const DEV_API_HOST = 'http://10.0.2.2:8080'; // 10.0.2.2 routes to host machine from Android emulator

export const API_BASE_URL = `${DEV_API_HOST}/api/v1`;
