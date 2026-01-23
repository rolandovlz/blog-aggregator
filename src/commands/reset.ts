import { resetUsers } from "../lib/db/queries/users";

export async function handlerResetUsers(_: string) {
  await resetUsers();
  console.log("All rows in the users table have been deleted.");
}
