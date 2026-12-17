import { Link, router } from "expo-router";
import { useTranslation } from "react-i18next";
import { StyleSheet, Text, View, useWindowDimensions } from "react-native";

import { OnboardingLayout } from "@/features/onboarding/components/onboarding-layout";
import { GoldButton } from "@/shared/components/gold-button";
import { Logo } from "@/shared/components/logo";
import { Ornament } from "@/shared/components/ornament";
import { fontSizes, fontWeights, fonts, lineHeights, palette, spacing, withOpacity } from "@/shared/theme";

// The emblem is a fraction of the screen width, capped by a fraction of its height so it shrinks on short screens.
const EMBLEM_WIDTH_RATIO = 0.7;
const EMBLEM_HEIGHT_RATIO = 0.3;

// The logo's share of the emblem's size.
const LOGO_RATIO = 0.4;

function Emblem() {
  const { width, height } = useWindowDimensions();
  const size = Math.min(width * EMBLEM_WIDTH_RATIO, height * EMBLEM_HEIGHT_RATIO);
  const dimensions = { width: size, height: size };
  const emblemStyle = [styles.emblem, dimensions];

  return (
    <View style={emblemStyle}>
      <Ornament size={size} opacity={0.25} style={styles.ornament} />
      <View style={styles.glow} />
      <Logo size={size * LOGO_RATIO} />
    </View>
  );
}

function Welcome() {
  const { t } = useTranslation();
  return <Text style={styles.welcome}>{t("onboarding.welcome.welcome")}</Text>;
}

function AlreadyHaveAnAccount() {
  const { t } = useTranslation();

  return (
    <Text style={styles.alreadyHaveAnAccount}>
      {t("onboarding.welcome.alreadyHaveAccount")}{" "}
      <Link href={"/sign-in"} style={styles.signIn}>
        {t("onboarding.welcome.signIn")}
      </Link>
    </Text>
  );
}

export function WelcomeScreen() {
  const { t } = useTranslation();

  return (
    <OnboardingLayout>
      <View style={styles.topContent}>
        <Emblem />
        <Welcome />
      </View>

      <View style={styles.bottomContent}>
        <GoldButton label={t("onboarding.welcome.getStarted")} onPress={() => router.push("/interests")} />
        <AlreadyHaveAnAccount />
      </View>
    </OnboardingLayout>
  );
}

const styles = StyleSheet.create({
  emblem: {
    alignItems: "center",
    justifyContent: "center",
  },
  ornament: {
    position: "absolute",
  },
  glow: {
    ...StyleSheet.absoluteFill,
    backgroundImage: `radial-gradient(circle closest-side, ${withOpacity(palette.gold400, 0.2)}, ${withOpacity(palette.gold400, 0)})`,
  },
  welcome: {
    marginTop: spacing.xl,
    textAlign: "center",
    fontFamily: fonts.serif,
    fontSize: fontSizes["6xl"],
    lineHeight: lineHeights["6xl"],
    color: palette.cream50,
  },
  topContent: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  bottomContent: {
    gap: spacing.lg,
  },
  alreadyHaveAnAccount: {
    fontSize: fontSizes.base,
    textAlign: "center",
    color: withOpacity(palette.cream50, 0.75),
  },
  signIn: {
    fontWeight: fontWeights.semibold,
    color: palette.gold300,
  },
});
