import { createUser, getUserByName, getUsers } from "../lib/db/queries/users";
import { readConfig, setUser } from "../config";

export async function handlerLogin(cmdName: string, ...args: string[]) {
  if (args.length !== 1) {
    throw new Error(`usage: ${cmdName} <name>`);
  }

  const name = args[0];
  const user = await getUserByName(name);
  if (!user) {
    throw new Error(`User ${name} not found`);
  }

  setUser(user.name);
  console.log(`User set successfuly to ${user.name}`);
}

export async function handlerRegister(cmdName: string, ...args: string[]) {
  if (args.length !== 1) {
    throw new Error(`usage: ${cmdName} <name>`);
  }

  const name = args[0];
  const user = await createUser(name);
  if (!user) {
    throw new Error(`User ${name} not found`);
  }

  setUser(user.name);
  console.log(`User was successfully created: ${user.name}`);
}

export async function handlerUsers(_: string) {
  const users = await getUsers();
  const config = readConfig();

  if (!users) {
    throw new Error(`No users found`);
  }

  for (const u of users) {
    if (u.name === config.currentUserName) {
      console.log(`* ${u.name} (current)`);
      continue;
    }
    console.log(`* ${u.name}`);
  }
}
