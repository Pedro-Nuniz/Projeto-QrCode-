export default async function handle() {
  const chars = "abcdefghijklmnopqrstuvwxyz0123456789";
  let user = "";

  for (let i = 0; i < 10; i++) {
    user += chars.charAt(Math.floor(Math.random() * chars.length));
  }

  return `${user}@gmail.com`;
}