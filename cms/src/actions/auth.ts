"use server";

import { redirect } from "next/navigation";
import { getSdk } from "@/graphql/generated/graphql";
import { createGraphqlClient } from "@/lib/graphql-server";
import {
  clearSessionToken,
  setSessionToken,
} from "@/lib/session";

export interface LoginFormValues {
  email: string;
  password: string;
}

export async function loginAction(values: LoginFormValues): Promise<void> {
  const sdk = getSdk(createGraphqlClient());
  const result = await sdk.LoginAdmin({
    input: {
      email: values.email,
      password: values.password,
    },
  });

  await setSessionToken(
    result.loginAdmin.token,
    new Date(result.loginAdmin.expiresAt),
  );
  redirect("/");
}

export async function logoutAction(): Promise<void> {
  try {
    const { createAdminSdk } = await import("@/lib/graphql-server");
    const sdk = await createAdminSdk();
    await sdk.LogoutAdmin();
  } finally {
    await clearSessionToken();
  }

  redirect("/login");
}
