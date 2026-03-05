import CategoryTabs from "@/blocks/CategoryTabs";
import { EmailBanner } from "@/components/EmailBanner";
import { HeroBullets } from "@/components/HeroBullets";
import { Card } from "@mantine/core";
export default function Home() {
  return (
    <Card padding="lg" h="100%">
      <HeroBullets />
      <CategoryTabs />
      <EmailBanner />
    </Card>
  );
}
