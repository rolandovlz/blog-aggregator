import fs from "fs";
import os from "os";
import path from "path";

type Config = {
  dbUrl: string;
  currentUserName: string;
};

export function setUser(username: string) {
  const cfg = readConfig();
  cfg.currentUserName = username;
  writeConfig(cfg);
}

export function readConfig(): Config {
  try {
    const configPath = getConfigFilePath();
    const buffer = fs.readFileSync(configPath, { encoding: "utf-8" });
    const rawConfig = JSON.parse(buffer);
    return validateConfig(rawConfig);
  } catch (err) {
    console.error("Error reading file:", err);
    throw err;
  }
}

function getConfigFilePath(): string {
  return path.join(os.homedir(), ".gatorconfig.json");
}

function writeConfig(cfg: Config): void {
  try {
    const configPath = getConfigFilePath();
    const rawConfig = {
      db_url: cfg.dbUrl,
      current_user_name: cfg.currentUserName,
    };

    fs.writeFileSync(configPath, JSON.stringify(rawConfig, null, 2), {
      encoding: "utf-8",
    });
  } catch (err) {
    console.error("Error writing file:", err);
  }
}

function validateConfig(rawConfig: any): Config {
  if (!rawConfig.db_url || typeof rawConfig.db_url !== "string") {
    throw new Error("db_url is required in config file");
  }

  if (
    !rawConfig.current_user_name ||
    typeof rawConfig.current_user_name !== "string"
  ) {
    throw new Error("current_user_name is required in config file");
  }

  const cfg: Config = {
    dbUrl: rawConfig.db_url,
    currentUserName: rawConfig.current_user_name,
  };

  return cfg;
}
