"use client";

import { IconCheck } from "@tabler/icons-react";
import {
  Button,
  Container,
  Group,
  Image,
  List,
  Text,
  ThemeIcon,
  Title,
  Badge,
} from "@mantine/core";
import classes from "@/styled/HeroBullets.module.css";

export function HeroBullets() {
  return (
    <Container size="lg">
      <div className={classes.inner}>
        <div className={classes.content}>
          <Badge mb="md" variant="light" size="lg">
            Global eSIM Solution
          </Badge>

          <Title className={classes.title}>
            Stay Connected <span className={classes.highlight}>Anywhere</span>{" "}
            <br />
            Without Roaming Hassle
          </Title>

          <Text c="dimmed" mt="md">
            Activate your eSIM in minutes and enjoy seamless high-speed data
            across multiple countries. No physical SIM card. No contracts. Just
            instant connectivity for your travel needs.
          </Text>

          <List
            mt={30}
            spacing="sm"
            size="sm"
            icon={
              <ThemeIcon size={20} radius="xl" variant="light">
                <IconCheck size={12} stroke={1.5} />
              </ThemeIcon>
            }
          >
            <List.Item>
              <b>Instant QR Activation</b> – scan and connect in under 2 minutes
            </List.Item>
            <List.Item>
              <b>Flexible Data Plans</b> – daily, unlimited & regional packages
            </List.Item>
            <List.Item>
              <b>Reliable 4G/5G Network</b> – powered by top local carriers
            </List.Item>
            <List.Item>
              <b>No Roaming Charges</b> – transparent pricing, no hidden fees
            </List.Item>
          </List>

          <Group mt={30}>
            <Button radius="xl" size="md" className={classes.control}>
              Explore Plans
            </Button>
            <Button
              variant="default"
              radius="xl"
              size="md"
              className={classes.control}
            >
              How It Works
            </Button>
          </Group>
        </div>

        <Image
          src={
            "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          }
          className={classes.image}
          alt=""
        />
      </div>
    </Container>
  );
}
