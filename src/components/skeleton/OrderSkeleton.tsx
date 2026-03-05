import {
  Container,
  Title,
  Card,
  Stack,
  Group,
  Skeleton,
  Divider,
  Box,
} from "@mantine/core";

export default function OrdersSkeleton() {
  return (
    <Container size="lg" py="xl">
      <Title order={2} mb="lg">
        My Orders
      </Title>

      <Stack>
        {[1].map((order) => (
          <Card key={order} shadow="sm" withBorder>
            <Stack>
              <Group justify="space-between">
                <Stack gap={4}>
                  <Skeleton height={16} width={140} />
                  <Skeleton height={12} width={120} />
                </Stack>

                <Skeleton height={22} width={80} radius="xl" />
              </Group>

              <Divider />

              {[1].map((item) => (
                <Box key={item}>
                  <Group justify="space-between">
                    <Group>
                      <Skeleton height={22} width={22} radius="xl" />

                      <Stack gap={4}>
                        <Skeleton height={14} width={160} />
                        <Skeleton height={12} width={80} />
                      </Stack>
                    </Group>

                    <Skeleton height={14} width={70} />
                  </Group>

                  <Divider my="sm" />
                </Box>
              ))}

              <Group justify="space-between">
                <Stack gap={4}>
                  <Skeleton height={14} width={60} />
                  <Skeleton height={16} width={90} />
                </Stack>

                <Group>
                  <Skeleton height={34} width={110} radius="md" />
                  <Skeleton height={34} width={120} radius="md" />
                </Group>
              </Group>
            </Stack>
          </Card>
        ))}
      </Stack>
    </Container>
  );
}
