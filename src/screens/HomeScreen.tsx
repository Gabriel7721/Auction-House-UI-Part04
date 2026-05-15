import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { Alert, StyleSheet, Text, View } from "react-native";
import { auctionApi } from "../api/auctionApi";
import { authApi } from "../api/authApi";
import { getApiErrorMessage } from "../api/client";
import { AppButton } from "../components/AppButton";
import { AuctionCard } from "../components/AuctionCard";
import { EmptyState } from "../components/EmptyState";
import { LoadingState } from "../components/LoadingState";
import { Screen } from "../components/Screen";
import { darkColors } from "../constants/darkColors";
import { spacing } from "../constants/spacing";
import { typography } from "../constants/typography";
import { Auction } from "../types/auction";
import { removeAuthTokens } from "../utils/auth";

export default function HomeScreen() {
  const router = useRouter();
  // const [user, setUser] = useState<User | null>(null);
  const [auctions, setAuctions] = useState<Auction[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchAuctions = async () => {
    try {
      setLoading(true);

      const data = await auctionApi.getLatestAuctions(5);

      setAuctions(Array.isArray(data) ? data : []);
    } catch (error: unknown) {
      Alert.alert(
        "Lỗi",
        getApiErrorMessage(error, "Không thể tải danh sách auction."),
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void fetchAuctions();
  }, []);

  const handleLogout = async () => {
    try {
      await authApi.logout();
    } catch {
    } finally {
      await removeAuthTokens();
      router.replace("/login");
    }
  };

  if (loading) {
    return (
      <Screen>
        <LoadingState message="Đang tải phiên đấu giá..." />
      </Screen>
    );
  }

  return (
    <Screen scroll>
      <View style={styles.header}>
        <Text style={styles.eyebrow}>Premium Mobile Auction</Text>
        <Text style={styles.title}>Auction House</Text>
        <Text style={styles.subtitle}>
          Discover live auctions, place secure bids, and track your favorite
          items.
        </Text>
      </View>

      {/* <View style={styles.quickActions}>
        <Card style={styles.quickCard}>
          <Text style={styles.quickNumber}>24</Text>
          <Text style={styles.quickLabel}>Live Auctions</Text>
        </Card>

        <Card style={styles.quickCard}>
          <Text style={styles.quickNumber}>08</Text>
          <Text style={styles.quickLabel}>Ending Soon</Text>
        </Card>
      </View> */}

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Latest Auctions</Text>
        <Text style={styles.sectionLink}>View All</Text>
      </View>

      {auctions.length === 0 ? (
        <EmptyState
          title="No auctions yet"
          message="Create your first auction from Postman or 
          from the create auction screen later."
        />
      ) : (
        auctions.map((auction) => (
          <AuctionCard
            key={auction.id}
            auction={auction}
            // onPress={() => router.push(`/auctions/${auction.ID}`)}
            onPress={() =>
              Alert.alert(
                "This action will be redirect to auction details screen.",
              )
            }
          />
        ))
      )}

      <AppButton title="Reload" onPress={fetchAuctions} variant="secondary" />
      <AppButton
        title="Logout"
        onPress={handleLogout}
        variant="danger"
        style={styles.logoutButton}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  logoutButton: {
    marginTop: spacing.md,
  },

  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: spacing.md,
  },
  sectionTitle: {
    color: darkColors.text,
    fontSize: typography.subheading,
    fontWeight: "900",
  },
  sectionLink: {
    color: darkColors.primary,
    fontSize: typography.caption,
    fontWeight: "900",
  },

  quickActions: {
    flexDirection: "row",
    gap: spacing.md,
    marginBottom: spacing.xl,
  },
  quickCard: {
    flex: 1,
  },
  quickNumber: {
    color: darkColors.text,
    fontSize: typography.heading,
    fontWeight: "900",
  },
  quickLabel: {
    color: darkColors.muted,
    fontSize: typography.caption,
    marginTop: spacing.xs,
  },
  eyebrow: {
    color: darkColors.primary,
    fontSize: typography.caption,
    fontWeight: "900",
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: spacing.sm,
  },

  content: {
    justifyContent: "center",
  },
  header: {
    marginBottom: spacing.xl,
  },
  title: {
    color: darkColors.text,
    fontSize: typography.title,
    fontWeight: "900",
  },
  subtitle: {
    color: darkColors.muted,
    fontSize: typography.body,
    marginTop: spacing.sm,
  },
  card: {
    marginBottom: spacing.lg,
  },
  cardTitle: {
    color: darkColors.text,
    fontSize: typography.subheading,
    fontWeight: "800",
    marginBottom: spacing.sm,
  },
  text: {
    color: darkColors.muted,
    fontSize: typography.body,
    lineHeight: 24,
  },
});
