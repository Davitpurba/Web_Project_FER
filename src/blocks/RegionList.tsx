"use client";

import { useState, useMemo } from "react";
import { Region } from "@/types/plan";
import {
  Card,
  Text,
  Group,
  Badge,
  Grid,
  Pagination,
  Stack,
  Center,
  TextInput,
} from "@mantine/core";
import { IconChevronRight, IconSearch } from "@tabler/icons-react";
import Link from "next/link";
import ReactCountryFlag from "react-country-flag";

export default function RegionList({ regions }: { regions: Region[] }) {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");

  const PAGE_SIZE = 9;

  const filteredRegions = useMemo(() => {
    return regions.filter((region) =>
      region.name.toLowerCase().includes(search.toLowerCase()),
    );
  }, [regions, search]);

  const start = (page - 1) * PAGE_SIZE;
  const end = start + PAGE_SIZE;

  const paginatedRegions = filteredRegions.slice(start, end);

  return (
    <Stack>
      <Center>
        <TextInput
          placeholder="Search country..."
          leftSection={<IconSearch size={16} />}
          value={search}
          w={320}
          onChange={(e) => {
            setSearch(e.currentTarget.value);
            setPage(1);
          }}
        />
      </Center>

      <Grid gutter="lg">
        {paginatedRegions.map((region, idx) => (
          <Grid.Col key={idx} span={{ base: 12, sm: 6, md: 4 }}>
            <Card
              component={Link}
              href={`/e-sim/${region.slug}`}
              shadow="sm"
              padding="lg"
              radius="sm"
              withBorder
              style={{ textDecoration: "none" }}
            >
              <Group justify="space-between" align="center">
                <Group>
                  <ReactCountryFlag
                    countryCode={region.flag.toUpperCase()}
                    svg
                    style={{ width: "3em", height: "3em" }}
                  />

                  <div>
                    <Text fw={600} size="lg">
                      {region.name}
                    </Text>
                    <Badge variant="light" mt={4}>
                      E-SIM
                    </Badge>
                  </div>
                </Group>

                <IconChevronRight size={22} />
              </Group>
            </Card>
          </Grid.Col>
        ))}
      </Grid>

      <Center mt="lg">
        <Pagination
          value={page}
          onChange={setPage}
          total={Math.ceil(filteredRegions.length / PAGE_SIZE)}
        />
      </Center>
    </Stack>
  );
}
