"use client";

import {
  Card,
  Text,
  Badge,
  Button,
  Group,
  Stack,
  Divider,
  Grid,
  Container,
  Title,
  Image,
  Modal,
  Paper,
  ThemeIcon,
  List,
  Radio,
} from "@mantine/core";

import { DatePicker, DatesRangeValue } from "@mantine/dates";

import {
  IconCalendar,
  IconDeviceMobile,
  IconBolt,
  IconWorld,
  IconShieldCheck,
} from "@tabler/icons-react";

import { useState } from "react";
import dayjs from "dayjs";

import { useAddToCart } from "@/store/useCart";

import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useProduct } from "@/store/useProduct";
import ProductDetailSkeleton from "@/components/skeleton/ProductDetailSkeleton";
import { toast } from "react-toastify";

const schema = yup.object({
  activationType: yup.mixed<"now" | "date">().oneOf(["now", "date"]).required(),

  activationDate: yup
    .date()
    .nullable()
    .optional()
    .when("activationType", {
      is: "date",
      then: (schema) => schema.required("Activation date required"),
    }),

  travelRange: yup
    .array()
    .of(yup.date().nullable())
    .optional()
    .test("min-days", "Minimum 1 day travel", (value) => {
      if (!value || !value[0] || !value[1]) return true;
      return dayjs(value[1]).diff(dayjs(value[0]), "day") >= 1;
    }),
});
type FormData = {
  activationType: "now" | "date";
  activationDate: Date | null;
  travelRange?: (Date | null)[];
};
export default function ProductDetailPage({ slug }: { slug: string }) {
  const [opened, setOpened] = useState(false);
  const [range, setRange] = useState<DatesRangeValue>([null, null]);
  const [activationModal, setActivationModal] = useState(false);
  const { mutate: addToCart } = useAddToCart();
  const { data: product, isLoading, isError } = useProduct(slug);

  const { control, watch, handleSubmit } = useForm<FormData>({
    resolver: yupResolver(schema) as any,
    defaultValues: {
      activationType: "now",
      activationDate: null,
      travelRange: [null, null],
    },
  });
  const activationType = watch("activationType");

  console.log("product", product);
  const totalDays =
    range[0] && range[1] ? dayjs(range[1]).diff(dayjs(range[0]), "day") + 1 : 0;

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
    }).format(value);

  const handleRangeChange = (value: DatesRangeValue) => {
    if (value[0] && value[1]) {
      const diff = dayjs(value[1]).diff(dayjs(value[0]), "day");

      if (diff < 1) {
        return;
      }
    }

    setRange(value);
  };

  if (isLoading) {
    return <ProductDetailSkeleton />;
  }

  if (isError || !product) {
    return (
      <Container size="lg" py="xl">
        <Text c="red">Failed to load product</Text>
      </Container>
    );
  }
  const onSubmit = (data: FormData) => {
    if (!range[0] || !range[1]) return;

    const activationDate =
      data.activationType === "now"
        ? new Date().toISOString()
        : dayjs(data.activationDate).toISOString();

    addToCart({
      productId: product.id,
      productName: product.name,
      quantity: 1,
      unitPrice: pricePerDay,
      totalPrice,
      countryCode: product.regionCode,
      activationDate,

      travelRange: {
        start: dayjs(range[0]).toISOString(),
        end: dayjs(range[1]).toISOString(),
        totalDays,
      },
    });

    window.dispatchEvent(new Event("open-cart"));

    toast.success("Product added to cart");
  };

  const pricePerDay = product.pricing.costPrice;
  const currency = product.pricing.currency || "USD";
  const country = product.name;
  const totalPrice = totalDays * pricePerDay;

  return (
    <Container size="lg" py="xl">
      <Card p="xl" radius="lg" shadow="sm">
        <Grid gutter="xl">
          <Grid.Col span={{ base: 12, md: 5 }}>
            <Image
              src={product.image}
              alt={`${country} eSIM`}
              fit="cover"
              radius="lg"
            />
          </Grid.Col>

          <Grid.Col span={{ base: 12, md: 7 }}>
            <Stack gap="lg">
              <Group justify="space-between">
                <div>
                  <Title order={2}>{product.name} eSIM</Title>
                  <Text size="sm" c="dimmed">
                    {product.description}
                  </Text>
                </div>

                <Badge size="lg" variant="light">
                  {product.dataPlan.planType}
                </Badge>
              </Group>

              <Divider />

              <Grid>
                <Grid.Col span={6}>
                  <Group gap="xs">
                    <ThemeIcon variant="light">
                      <IconWorld size={16} />
                    </ThemeIcon>
                    <div>
                      <Text size="xs" c="dimmed">
                        Coverage
                      </Text>
                      <Text fw={500}>{country}</Text>
                    </div>
                  </Group>
                </Grid.Col>

                <Grid.Col span={6}>
                  <Group gap="xs">
                    <ThemeIcon variant="light">
                      <IconBolt size={16} />
                    </ThemeIcon>
                    <div>
                      <Text size="xs" c="dimmed">
                        Network
                      </Text>
                      <Text fw={500}>{product.network}</Text>
                    </div>
                  </Group>
                </Grid.Col>

                <Grid.Col span={6}>
                  <Group gap="xs">
                    <ThemeIcon variant="light">
                      <IconDeviceMobile size={16} />
                    </ThemeIcon>
                    <div>
                      <Text size="xs" c="dimmed">
                        Activation
                      </Text>
                      <Text fw={500}>Instant via QR</Text>
                    </div>
                  </Group>
                </Grid.Col>

                <Grid.Col span={6}>
                  <Group gap="xs">
                    <ThemeIcon variant="light">
                      <IconShieldCheck size={16} />
                    </ThemeIcon>
                    <div>
                      <Text size="xs" c="dimmed">
                        Refund
                      </Text>
                      <Text fw={500}>7-day guarantee</Text>
                    </div>
                  </Group>
                </Grid.Col>
              </Grid>

              <Divider />

              <Group justify="space-between">
                <Text size="sm">Price per day</Text>
                <Text fw={600}>{formatCurrency(pricePerDay)}</Text>
              </Group>

              <Button
                leftSection={<IconCalendar size={16} />}
                variant="outline"
                onClick={() => setOpened(true)}
              >
                Select Travel Dates
              </Button>

              <form onSubmit={handleSubmit(onSubmit)}>
                <Stack>
                  <Title order={5}>Activation</Title>

                  <Controller
                    control={control}
                    name="activationType"
                    render={({ field }) => (
                      <Radio.Group {...field}>
                        <Stack>
                          <Radio value="now" label="Activate Now" />

                          <Radio
                            value="date"
                            label="Choose Activation Date"
                            onClick={() => setActivationModal(true)}
                          />
                          {activationType === "date" && (
                            <Text size="sm" c="dimmed">
                              Activation Date:{" "}
                              {watch("activationDate")
                                ? dayjs(watch("activationDate")).format(
                                    "DD MMM YYYY",
                                  )
                                : "Not selected"}
                            </Text>
                          )}
                        </Stack>
                      </Radio.Group>
                    )}
                  />

                  {totalDays > 0 && (
                    <Paper p="md" withBorder>
                      <Stack>
                        <Group justify="space-between">
                          <Text>Total Days</Text>
                          <Text fw={600}>{totalDays}</Text>
                        </Group>

                        <Group justify="space-between">
                          <Text>Total Price</Text>
                          <Text fw={700}>{formatCurrency(totalPrice)}</Text>
                        </Group>

                        <Button type="submit" fullWidth>
                          Add to Cart
                        </Button>
                      </Stack>
                    </Paper>
                  )}
                </Stack>
              </form>

              <List size="sm">
                <List.Item>No roaming charges</List.Item>
                <List.Item>Works with eSIM devices</List.Item>
                <List.Item>4G / 5G high speed</List.Item>
                <List.Item>24/7 support</List.Item>
              </List>
            </Stack>
          </Grid.Col>
        </Grid>
      </Card>

      <Modal
        opened={opened}
        onClose={() => setOpened(false)}
        title="Select Travel Dates"
        size="lg"
        centered
      >
        <Stack align="center">
          <DatePicker
            type="range"
            value={range}
            onChange={handleRangeChange}
            numberOfColumns={2}
            minDate={new Date()}
          />
        </Stack>

        <Divider my="md" />

        <Button
          fullWidth
          disabled={totalDays === 0}
          onClick={() => setOpened(false)}
        >
          Confirm Dates
        </Button>
      </Modal>
      <Modal
        opened={activationModal}
        onClose={() => setActivationModal(false)}
        title="Select Activation Date"
        centered
      >
        <Group justify="center">
          <Controller
            control={control}
            name="activationDate"
            render={({ field }) => (
              <DatePicker
                value={field.value}
                onChange={(value) => field.onChange(value)}
                minDate={new Date()}
              />
            )}
          />
        </Group>

        <Divider my="md" />

        <Button fullWidth onClick={() => setActivationModal(false)}>
          Confirm Activation Date
        </Button>
      </Modal>
    </Container>
  );
}
