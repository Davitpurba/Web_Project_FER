import {
  Container,
  Card,
  Stack,
  Group,
  Skeleton,
  Divider,
  Grid,
  Paper,
  Box,
} from "@mantine/core";

export default function OrderDetailSkeleton() {
  return (
    <Container size="lg" py="xl">
      <Stack gap="lg">
        <Card shadow="sm" radius="md" withBorder>
          <Group justify="space-between">
            <Stack gap={4}>
              <Skeleton height={18} width={160} />
              <Skeleton height={12} width={140} />
            </Stack>

            <Skeleton height={26} width={90} radius="xl" />
          </Group>
        </Card>

        <Card shadow="sm" radius="md" withBorder>
          <Stack>
            <Group>
              <Skeleton height={36} width={36} radius="md" />
              <Skeleton height={18} width={180} />
            </Group>

            <Divider />

            <Grid>
              <Grid.Col span={6}>
                <Skeleton height={10} width={80} mb={6} />
                <Skeleton height={14} width={160} />
              </Grid.Col>

              <Grid.Col span={6}>
                <Skeleton height={14} width={140} />
              </Grid.Col>

              <Grid.Col span={6}>
                <Skeleton height={10} width={60} mb={6} />
                <Skeleton height={14} width={120} />
              </Grid.Col>

              <Grid.Col span={6}>
                <Skeleton height={10} width={40} mb={6} />
                <Skeleton height={14} width={100} />
              </Grid.Col>

              <Grid.Col span={12}>
                <Skeleton height={14} width="80%" />
              </Grid.Col>
            </Grid>
          </Stack>
        </Card>

        <Card shadow="sm" radius="md" withBorder>
          <Group>
            <Skeleton height={36} width={36} radius="md" />

            <Box>
              <Skeleton height={10} width={100} mb={6} />
              <Skeleton height={14} width={120} />
            </Box>
          </Group>
        </Card>

        <Card shadow="sm" radius="md" withBorder>
          <Stack>
            <Skeleton height={18} width={120} />

            {[1, 2].map((i) => (
              <Paper key={i} withBorder p="md" radius="md">
                <Group justify="space-between">
                  <Group>
                    <Skeleton height={32} width={32} radius="xl" />

                    <Stack gap={4}>
                      <Skeleton height={14} width={160} />
                      <Skeleton height={10} width={80} />
                      <Skeleton height={10} width={120} />
                    </Stack>
                  </Group>

                  <Skeleton height={16} width={80} />
                </Group>
              </Paper>
            ))}
          </Stack>
        </Card>

        <Paper p="lg" radius="md" withBorder>
          <Group justify="space-between">
            <Skeleton height={18} width={140} />
            <Skeleton height={26} width={120} />
          </Group>
        </Paper>
      </Stack>
    </Container>
  );
}
