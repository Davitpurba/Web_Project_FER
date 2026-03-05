"use client";

import {
  Container,
  Title,
  Text,
  Group,
  Divider,
  Button,
  Card,
  Radio,
  Stack,
  Box,
  TextInput,
  Select,
  Grid,
} from "@mantine/core";
import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { IconCreditCard, IconDeviceMobile } from "@tabler/icons-react";
import ReactCountryFlag from "react-country-flag";
import { useState } from "react";
import { useRouter } from "next/navigation";

import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

import { useClearCart, OrderItem } from "@/store/useCart";
import { useCreateOrder } from "@/store/useOrder";
import { toast } from "react-toastify";

const checkoutSchema = yup.object({
  fullName: yup.string().min(3).required(),
  country: yup.string().required(),
  city: yup.string().min(2).required(),
  zipCode: yup.string().min(3).required(),
  address: yup.string().min(5).required(),
  phone: yup.string().min(8).required(),
});

type CheckoutForm = yup.InferType<typeof checkoutSchema>;

export default function CheckoutPage() {
  const { mutate: clearCart } = useClearCart();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [order, setOrder] = useState<any>(null);
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [success, setSuccess] = useState(false);
  const { mutate: createOrder } = useCreateOrder();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutForm>({
    resolver: yupResolver(checkoutSchema),
  });

  useEffect(() => {
    const encoded = searchParams.get("enc");

    if (encoded) {
      try {
        const decoded = JSON.parse(atob(decodeURIComponent(encoded)));

        setOrder(decoded);
      } catch (error) {
        console.error("Invalid checkout data", error);
      }
    }
  }, [searchParams]);

  if (!order || order.items.length === 0) {
    return (
      <Container py="xl">
        <Title order={2}>Checkout</Title>
        <Text mt="md">Your cart is empty</Text>
      </Container>
    );
  }

  const onSubmit = (data: CheckoutForm) => {
    const payload = {
      customer: data,
      paymentMethod,
      items: order.items,
      totalAmount: order.totalAmount,
    };

    createOrder(payload, {
      onSuccess: (res) => {
        const orders = JSON.parse(localStorage.getItem("orders") || "[]");

        orders.push(res);

        localStorage.setItem("orders", JSON.stringify(orders));

        setSuccess(true);

        toast.success("Payment successful! Redirecting...");

        setTimeout(() => {
          clearCart();
          router.push(`/orders/${res.id}`);
        }, 1500);
      },
    });
  };

  return (
    <Container size="lg" py="xl">
      <Title order={2} mb="lg">
        Checkout
      </Title>

      <form onSubmit={handleSubmit(onSubmit)}>
        <Grid gutter="xl">
          <Grid.Col span={{ base: 12, md: 7 }}>
            <Card>
              <Stack>
                <Title order={5}>Customer Information</Title>

                <Controller
                  name="fullName"
                  control={control}
                  render={({ field }) => (
                    <TextInput
                      label="Full Name"
                      placeholder="John Doe"
                      {...field}
                      error={errors.fullName?.message}
                    />
                  )}
                />

                <Controller
                  name="country"
                  control={control}
                  render={({ field }) => (
                    <Select
                      label="Country"
                      placeholder="Select country"
                      data={[
                        { value: "ID", label: "Indonesia" },
                        { value: "JP", label: "Japan" },
                        { value: "FR", label: "France" },
                        { value: "DE", label: "Germany" },
                        { value: "IT", label: "Italy" },
                        { value: "ES", label: "Spain" },
                        { value: "NL", label: "Netherlands" },
                      ]}
                      {...field}
                      error={errors.country?.message}
                    />
                  )}
                />

                <Controller
                  name="city"
                  control={control}
                  render={({ field }) => (
                    <TextInput
                      label="City"
                      {...field}
                      error={errors.city?.message}
                    />
                  )}
                />

                <Controller
                  name="zipCode"
                  control={control}
                  render={({ field }) => (
                    <TextInput
                      label="Zip Code"
                      {...field}
                      error={errors.zipCode?.message}
                    />
                  )}
                />

                <Controller
                  name="address"
                  control={control}
                  render={({ field }) => (
                    <TextInput
                      label="Address"
                      {...field}
                      error={errors.address?.message}
                    />
                  )}
                />

                <Controller
                  name="phone"
                  control={control}
                  render={({ field }) => (
                    <TextInput
                      label="Phone Number"
                      {...field}
                      error={errors.phone?.message}
                    />
                  )}
                />
              </Stack>
            </Card>
          </Grid.Col>

          <Grid.Col span={{ base: 12, md: 5 }}>
            <Stack>
              <Card withBorder shadow="sm">
                <Stack>
                  <Title order={5}>Order Summary</Title>

                  {order.items.map((item: OrderItem) => (
                    <Box key={item.productId}>
                      <Group justify="space-between">
                        <Group gap={10}>
                          <ReactCountryFlag
                            countryCode={item.countryCode}
                            svg
                            style={{ width: 22, height: 22 }}
                          />

                          <div>
                            <Text fw={500}>{item.productName}</Text>
                            <Text size="xs" c="dimmed">
                              Qty: {item.quantity}
                            </Text>
                          </div>
                        </Group>

                        <Text fw={500}>${item.totalPrice.toFixed(2)}</Text>
                      </Group>

                      <Divider my="sm" />
                    </Box>
                  ))}

                  <Group justify="space-between">
                    <Text fw={600}>Total</Text>
                    <Text fw={600}>${order.totalAmount.toFixed(2)}</Text>
                  </Group>
                </Stack>
              </Card>

              <Card withBorder shadow="sm">
                <Stack>
                  <Title order={5}>Payment Method</Title>

                  <Radio.Group
                    value={paymentMethod}
                    onChange={setPaymentMethod}
                  >
                    <Stack>
                      <Radio
                        value="card"
                        label={
                          <Group>
                            <IconCreditCard size={18} />
                            Credit / Debit Card
                          </Group>
                        }
                      />

                      <Radio
                        value="ewallet"
                        label={
                          <Group>
                            <IconDeviceMobile size={18} />
                            E-Wallet
                          </Group>
                        }
                      />
                    </Stack>
                  </Radio.Group>
                  <Button type="submit" size="lg" disabled={success}>
                    Pay ${order.totalAmount.toFixed(2)}
                  </Button>
                </Stack>
              </Card>
            </Stack>
          </Grid.Col>
        </Grid>
      </form>
    </Container>
  );
}
