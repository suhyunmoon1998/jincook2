import LocalizedLanding, { localizedMetadata } from "@/components/LocalizedLanding";

export const metadata = localizedMetadata("zh-tw");

export default function Page() {
  return <LocalizedLanding lang="zh-tw" />;
}
