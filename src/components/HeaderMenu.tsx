"use client";

import {
  IconBook,
  IconChartPie3,
  IconChevronDown,
  IconCode,
  IconCoin,
  IconFingerprint,
  IconNotification,
  IconShoppingCart,
  IconPlus,
  IconMinus,
  IconTrash,
  IconShoppingBag,
} from "@tabler/icons-react";
import {
  Box,
  Burger,
  Button,
  Center,
  Divider,
  Drawer,
  Group,
  HoverCard,
  ScrollArea,
  SimpleGrid,
  Text,
  ThemeIcon,
  UnstyledButton,
  useMantineTheme,
} from "@mantine/core";

import { useDisclosure } from "@mantine/hooks";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { MantineLogo } from "@mantinex/mantine-logo";
import ReactCountryFlag from "react-country-flag";

import classes from "@/styled/HeaderMegaMenu.module.css";
import {
  useOrder,
  useRemoveFromCart,
  useUpdateQuantity,
} from "@/store/useCart";
import Link from "next/link";

const mockdata = [
  { icon: IconCode, title: "Open source", description: "Very loud cry" },
  {
    icon: IconCoin,
    title: "Free for everyone",
    description: "Tail secretions",
  },
  { icon: IconBook, title: "Documentation", description: "360 vision" },
  { icon: IconFingerprint, title: "Security", description: "Shell grooves" },
  { icon: IconChartPie3, title: "Analytics", description: "Flying ability" },
  { icon: IconNotification, title: "Notifications", description: "Hot flames" },
];

export function HeaderMenu() {
  const theme = useMantineTheme();
  const router = useRouter();

  const [drawerOpened, { toggle: toggleDrawer }] = useDisclosure(false);

  const [cartOpened, { open: openCart, close: closeCart }] =
    useDisclosure(false);

  const { data: order } = useOrder();
  const { mutate: removeItem } = useRemoveFromCart();
  const { mutate: updateQty } = useUpdateQuantity();

  const totalItems =
    order?.items.reduce((acc, item) => acc + item.quantity, 0) || 0;

  useEffect(() => {
    const handleOpenCart = () => openCart();
    window.addEventListener("open-cart", handleOpenCart);
    return () => {
      window.removeEventListener("open-cart", handleOpenCart);
    };
  }, []);

  const links = mockdata.map((item) => (
    <UnstyledButton className={classes.subLink} key={item.title}>
      <Group wrap="nowrap" align="flex-start">
        <ThemeIcon size={34} variant="default" radius="md">
          <item.icon size={22} color={theme.colors.blue[6]} />
        </ThemeIcon>
        <div>
          <Text size="sm" fw={500}>
            {item.title}
          </Text>
          <Text size="xs" c="dimmed">
            {item.description}
          </Text>
        </div>
      </Group>
    </UnstyledButton>
  ));

  return (
    <Box pb={20}>
      <header className={classes.header}>
        <Group justify="space-between" h="100%">
          <MantineLogo size={30} />

          <Group h="100%" gap={0} visibleFrom="sm">
            <a href="/" className={classes.link}>
              Home
            </a>

            <HoverCard width={600} position="bottom" radius="md" shadow="md">
              <HoverCard.Target>
                <a href="#" className={classes.link}>
                  <Center inline>
                    <Box mr={5}>Features</Box>
                    <IconChevronDown size={16} color={theme.colors.blue[6]} />
                  </Center>
                </a>
              </HoverCard.Target>

              <HoverCard.Dropdown>
                <SimpleGrid cols={2}>{links}</SimpleGrid>
              </HoverCard.Dropdown>
            </HoverCard>
          </Group>

          <Group visibleFrom="sm">
            <Button component={Link} variant="subtle" href="/orders">
              <IconShoppingBag size={22} />
            </Button>
            <UnstyledButton onClick={openCart} style={{ position: "relative" }}>
              <IconShoppingCart size={24} />
              {totalItems > 0 && (
                <Box
                  style={{
                    position: "absolute",
                    top: -6,
                    right: -8,
                    background: "red",
                    color: "white",
                    borderRadius: "50%",
                    fontSize: 12,
                    padding: "2px 6px",
                  }}
                >
                  {totalItems}
                </Box>
              )}
            </UnstyledButton>

            <Button variant="default">Log in</Button>
            <Button>Sign up</Button>
          </Group>

          <Burger
            opened={drawerOpened}
            onClick={toggleDrawer}
            hiddenFrom="sm"
          />
        </Group>
      </header>

      <Drawer
        opened={cartOpened}
        onClose={closeCart}
        position="right"
        title="Your Cart"
        padding="md"
        size="md"
      >
        {order?.items.length === 0 ? (
          <Text c="dimmed">Cart is empty</Text>
        ) : (
          <>
            <ScrollArea h={400}>
              {order?.items.map((item) => (
                <Box key={item.productId} mb="md">
                  {/* 🔥 FLAG + NAME */}
                  <Group justify="space-between">
                    <Group gap={10}>
                      <ReactCountryFlag
                        countryCode={item.countryCode}
                        svg
                        style={{
                          width: "24px",
                          height: "24px",
                          borderRadius: "50%",
                        }}
                      />

                      <div>
                        <Text fw={500}>{item.productName}</Text>
                        <Text size="xs" c="dimmed">
                          {item.countryCode}
                        </Text>
                      </div>
                    </Group>

                    <UnstyledButton onClick={() => removeItem(item.productId)}>
                      <IconTrash size={16} color="red" />
                    </UnstyledButton>
                  </Group>

                  <Group justify="space-between" mt={8}>
                    <Group gap={6}>
                      <UnstyledButton
                        onClick={() =>
                          updateQty({
                            productId: item.productId,
                            quantity: Math.max(1, item.quantity - 1),
                          })
                        }
                      >
                        <IconMinus size={14} />
                      </UnstyledButton>

                      <Text>{item.quantity}</Text>

                      <UnstyledButton
                        onClick={() =>
                          updateQty({
                            productId: item.productId,
                            quantity: item.quantity + 1,
                          })
                        }
                      >
                        <IconPlus size={14} />
                      </UnstyledButton>
                    </Group>

                    <Text fw={500}>${item.totalPrice.toFixed(2)}</Text>
                  </Group>

                  <Divider mt="sm" />
                </Box>
              ))}
            </ScrollArea>

            <Group justify="space-between" mt="md">
              <Text fw={600}>Subtotal</Text>
              <Text fw={600}>${order?.subtotal.toFixed(2)}</Text>
            </Group>

            <Button
              fullWidth
              mt="md"
              onClick={() => {
                if (!order) return;

                const encoded = encodeURIComponent(btoa(JSON.stringify(order)));

                closeCart();
                router.push(`/checkout?enc=${encoded}`);
              }}
            >
              Checkout
            </Button>
          </>
        )}
      </Drawer>

      <Box
        hiddenFrom="sm"
        style={{
          position: "fixed",
          bottom: 20,
          right: 20,
          zIndex: 999,
          display: "flex",
          flexDirection: "column",
          gap: 12,
        }}
      >
        <UnstyledButton
          onClick={openCart}
          style={{
            background: "#228be6",
            color: "white",
            padding: 14,
            borderRadius: "50%",
            boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <IconShoppingCart size={22} />

          {totalItems > 0 && (
            <Box
              style={{
                position: "absolute",
                top: -6,
                right: -6,
                background: "red",
                color: "white",
                borderRadius: "50%",
                fontSize: 11,
                padding: "2px 6px",
              }}
            >
              {totalItems}
            </Box>
          )}
        </UnstyledButton>
      </Box>
    </Box>
  );
}
