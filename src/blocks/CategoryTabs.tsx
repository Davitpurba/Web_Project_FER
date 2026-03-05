"use client";

import { Tabs, Card, Text } from "@mantine/core";
import { responses } from "@/data/statis";
import RegionList from "./RegionList";

export default function CategoryTabs() {
  return (
    <Tabs defaultValue="country">
      <Tabs.List justify="center">
        <Tabs.Tab value="country">Country</Tabs.Tab>
        <Tabs.Tab value="region">Region</Tabs.Tab>
        <Tabs.Tab value="plan">Plan</Tabs.Tab>
      </Tabs.List>

      <Tabs.Panel value="country" pt="md">
        <Card>
          <Text mb="md">Data e-SIM for country</Text>
          <RegionList regions={responses.data.region} />
        </Card>
      </Tabs.Panel>

      <Tabs.Panel value="region" pt="md">
        <Card withBorder>
          <Text>Data e-SIM for region</Text>
        </Card>
      </Tabs.Panel>

      <Tabs.Panel value="plan" pt="md">
        <Card withBorder>
          <Text>Global data plans</Text>
        </Card>
      </Tabs.Panel>
    </Tabs>
  );
}
