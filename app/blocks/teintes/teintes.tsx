import { headers } from "next/headers";
import { feuilleTeintes } from "@/content/club-ligne/catalogue";

export async function Teintes() {
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  return <style nonce={nonce} dangerouslySetInnerHTML={{ __html: feuilleTeintes() }} />;
}
