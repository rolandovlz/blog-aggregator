import { readConfig, setUser } from "./config";

function main() {
  setUser("bootdev");
  const cfg = readConfig();
  console.log(cfg);
}

main();
