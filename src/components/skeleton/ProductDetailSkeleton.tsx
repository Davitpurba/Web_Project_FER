import {
  Card,
  Container,
  Grid,
  Skeleton,
  Stack,
  Group,
  Divider,
  Paper,
} from "@mantine/core";

export default function ProductDetailSkeleton() {
  return (
    <Container size="lg" py="xl">
      <Card p="xl" radius="lg" shadow="sm">
        <Grid gutter="xl">
          <Grid.Col span={{ base: 12, md: 5 }}>
            <Skeleton height={300} radius="lg" />
          </Grid.Col>

          <Grid.Col span={{ base: 12, md: 7 }}>
            <Stack gap="lg">
              <Stack gap={6}>
                <Skeleton height={28} width="60%" />
                <Skeleton height={16} width="80%" />
              </Stack>

              <Divider />

              <Grid>
                {[1, 2, 3, 4].map((i) => (
                  <Grid.Col span={6} key={i}>
                    <Group>
                      <Skeleton height={32} width={32} radius="md" />
                      <Stack gap={4}>
                        <Skeleton height={10} width={60} />
                        <Skeleton height={14} width={100} />
                      </Stack>
                    </Group>
                  </Grid.Col>
                ))}
              </Grid>

              <Divider />

              <Group justify="space-between">
                <Skeleton height={14} width={100} />
                <Skeleton height={18} width={80} />
              </Group>

              <Skeleton height={40} radius="md" />

              <Stack>
                <Skeleton height={18} width={120} />

                <Skeleton height={20} width="70%" />
                <Skeleton height={20} width="60%" />
              </Stack>

              <Paper p="md" withBorder>
                <Stack>
                  <Group justify="space-between">
                    <Skeleton height={14} width={100} />
                    <Skeleton height={14} width={40} />
                  </Group>

                  <Group justify="space-between">
                    <Skeleton height={14} width={100} />
                    <Skeleton height={18} width={80} />
                  </Group>

                  <Skeleton height={36} radius="md" />
                </Stack>
              </Paper>

              <Stack>
                <Skeleton height={12} width="70%" />
                <Skeleton height={12} width="60%" />
                <Skeleton height={12} width="65%" />
                <Skeleton height={12} width="55%" />
              </Stack>
            </Stack>
          </Grid.Col>
        </Grid>
      </Card>
    </Container>
  );
}
