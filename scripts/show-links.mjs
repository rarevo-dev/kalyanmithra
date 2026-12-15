// Prints the links other devices on the same WiFi can open.
import os from "node:os";

const port = 3000;
const skip = /vEthernet|WSL|Hyper-V|VirtualBox|VMware|Loopback|Bluetooth|docker/i;
const ips = Object.entries(os.networkInterfaces())
  .filter(([name]) => !skip.test(name))
  .flatMap(([, addrs]) => addrs ?? [])
  .filter((a) => a.family === "IPv4" && !a.internal)
  .map((a) => a.address);

console.log("\n  KalyanMithra — open on any phone/laptop on the same WiFi:");
for (const ip of ips) console.log(`    http://${ip}:${port}`);
console.log(`    http://${os.hostname().toLowerCase()}.local:${port}   (name link — works even if the IP changes)\n`);
