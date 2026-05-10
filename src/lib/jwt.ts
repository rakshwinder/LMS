// import jwt from 'jsonwebtoken';

// const JWT_SECRET = process.env.JWT_SECRET || 'encore-dev-secret-change-in-production';
// const JWT_EXPIRES_IN = '7d';

// export interface JWTPayload {
//   id: string;
//   email: string;
//   name: string;
//   role: string;
// }

// export function signToken(payload: JWTPayload): string {
//   return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
// }

// export function verifyToken(token: string): JWTPayload {
//   return jwt.verify(token, JWT_SECRET) as JWTPayload;
// }

// export function decodeToken(token: string): JWTPayload | null {
//   try {
//     return jwt.decode(token) as JWTPayload;
//   } catch {
//     return null;
//   }
// }

import { SignJWT, jwtVerify, decodeJwt } from 'jose';

const JWT_SECRET = process.env.JWT_SECRET || 'encore-dev-secret-change-in-production';
const JWT_EXPIRES_IN = '7d';

export interface JWTPayload {
  id: string;
  email: string;
  name: string;
  role: string;
}

function getSecretKey(): Uint8Array {
  return new TextEncoder().encode(JWT_SECRET);
}

export async function signToken(payload: JWTPayload): Promise<string> {
  return new SignJWT({ ...payload })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime(JWT_EXPIRES_IN)
    .sign(getSecretKey());
}

export async function verifyToken(token: string): Promise<JWTPayload> {
  const { payload } = await jwtVerify(token, getSecretKey());
  return payload as unknown as JWTPayload;
}

export function decodeToken(token: string): JWTPayload | null {
  try {
    return decodeJwt(token) as unknown as JWTPayload;
  } catch {
    return null;
  }
}
