import LocalizedLanding, { localizedMetadata } from "@/components/LocalizedLanding";

export const metadata = localizedMetadata("es");

export default function Page() {
  return <LocalizedLanding lang="es" />;
}
