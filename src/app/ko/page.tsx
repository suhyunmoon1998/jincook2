import LocalizedLanding, { localizedMetadata } from "@/components/LocalizedLanding";

export const metadata = localizedMetadata("ko");

export default function Page() {
  return <LocalizedLanding lang="ko" />;
}
