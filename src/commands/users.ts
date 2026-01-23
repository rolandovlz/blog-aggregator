import { createUser, getUserByName } from "../lib/db/queries/users";
import { setUser } from "../config";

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
  console.log(`User set successfuly to ${user}`);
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
