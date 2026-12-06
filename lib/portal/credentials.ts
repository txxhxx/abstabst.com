import { randomBytes, randomInt, scrypt, timingSafeEqual, type ScryptOptions } from "node:crypto";

/** Client credentials: generated codenames and passwords, scrypt hashes. Server only. */

const scryptAsync = (password: string, salt: Buffer, keylen: number, opts: ScryptOptions) =>
  new Promise<Buffer>((resolve, reject) =>
    scrypt(password, salt, keylen, opts, (err, key) => (err ? reject(err) : resolve(key))),
  );

const N = 16384;
const KEYLEN = 32;

export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16);
  const key = await scryptAsync(password, salt, KEYLEN, { N, r: 8, p: 1 });
  return `scrypt$${N}$${salt.toString("base64url")}$${key.toString("base64url")}`;
}

export async function verifyPassword(password: string, stored: string): Promise<boolean> {
  const [algo, n, salt, hash] = stored.split("$");
  if (algo !== "scrypt" || !n || !salt || !hash) return false;
  const expected = Buffer.from(hash, "base64url");
  const key = await scryptAsync(password, Buffer.from(salt, "base64url"), expected.length, {
    N: Number(n),
    r: 8,
    p: 1,
  });
  return timingSafeEqual(key, expected);
}

/** A hash of a random password, for spending equal time on unknown codenames. */
export const DUMMY_HASH =
  "scrypt$16384$AAAAAAAAAAAAAAAAAAAAAA$AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA";

const WORDS = [
  "AURORA", "BOREAL", "CEDAR", "COMET", "DELTA", "EMBER", "FJORD", "GLACIER", "HARBOR",
  "HALO", "IRIS", "JUNIPER", "KESTREL", "LUMEN", "MAPLE", "MERIDIAN", "NOVA", "ORBIT",
  "PEBBLE", "PRISM", "QUARTZ", "RAVEN", "SIERRA", "SOLSTICE", "TIDE", "TUNDRA", "UMBRA",
  "VECTOR", "WILLOW", "ZENITH", "ATLAS", "BEACON", "CIRRUS", "DUNE", "ECHO", "FALCON",
];

/** e.g. "KESTREL-482". Uniqueness is checked by the caller against the database. */
export function generateCodename(): string {
  return `${WORDS[randomInt(WORDS.length)]}-${randomInt(100, 1000)}`;
}

// No 0/O, 1/l/I: easy to read aloud and type from an email.
const ALPHABET = "abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789";

/** e.g. "h7Kp-3xWq-Mn9d": 12 random characters, about 69 bits. */
export function generatePassword(): string {
  const chars = Array.from({ length: 12 }, () => ALPHABET[randomInt(ALPHABET.length)]);
  return [0, 4, 8].map((i) => chars.slice(i, i + 4).join("")).join("-");
}
