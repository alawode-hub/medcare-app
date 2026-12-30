
import { cookies } from "next/headers";
import { SignJWT, jwtVerify } from "jose";

export type Role = "patient" | "doctor" | "admin";

export type CurrentUser = {
  id: string;
  name: string;
  email: string;
  role: Role;
  doctorId: string | null;
};

const getSecret = () => {
  const secret = process.env.SESSION_SECRET;

  if (!secret) {
    throw new Error("SESSION_SECRET is missing");
  }

  return new TextEncoder().encode(secret);
};

export async function createSessionToken(user: CurrentUser) {
  return new SignJWT({
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    doctorId: user.doctorId,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .setIssuer("medcare")
    .setAudience("medcare-users")
    .sign(getSecret());
}

export async function getCurrentUser(): Promise<CurrentUser | null> {
  const cookieStore = await cookies();
  const cookie = cookieStore.get("medcare_user");

  if (!cookie) return null;

  try {
    const { payload } = await jwtVerify(
      cookie.value,
      getSecret(),
      {
        issuer: "medcare",
        audience: "medcare-users",
        algorithms: ["HS256"],
      }
    );

    if (
      typeof payload.id !== "string" ||
      typeof payload.name !== "string" ||
      typeof payload.email !== "string" ||
      !["patient", "doctor", "admin"].includes(
        payload.role as string
      )
    ) {
      return null;
    }

    return {
      id: payload.id,
      name: payload.name,
      email: payload.email,
      role: payload.role as Role,
      doctorId:
        typeof payload.doctorId === "string"
          ? payload.doctorId
          : null,
    };

  } catch {
    return null;
  }
}
