import React, {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  ActivityIndicator,
  Alert,
  RefreshControl,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "unseen_studioz_saved_ideas";
const FILTERS = ["All", "With Pets", "Couple", "Ready", "Draft"];

function getText(value, fallback) {
  if (typeof value === "string" && value) return value;
  if (value && typeof value.label === "string") return value.label;
  if (value && typeof value.name === "string") return value.name;
  if (value && typeof value.fileName === "string") {
    return value.fileName;
  }
  return fallback;
}

function getCombo(idea) {
  return getText(
    idea?.comboLabel || idea?.combo,
    "Song Reel Idea"
  );
}

function getSong(idea) {
  return getText(
    idea?.songName || idea?.song,
    "Song not selected"
  );
}

function getMood(idea) {
  return getText(idea?.mood, "Mood not selected");
}

function getAttire(idea) {
  return getText(
    idea?.attire || idea?.outfit,
    "Attire not selected"
  );
}

function getStatus(idea) {
  const status = String(idea?.status || "").toLowerCase();
  if (
    status.includes("ready") ||
    status.includes("preview") ||
    status.includes("export")
  ) {
    return "Ready";
  }
  return "Draft";
}

function formatDate(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function matchesFilter(idea, filter) {
  if (filter === "All") return true;

  const combo = getCombo(idea).toLowerCase();
  const status = getStatus(idea);

  if (filter === "With Pets") {
    return (
      (Array.isArray(idea?.pets) && idea.pets.length > 0) ||
      combo.includes("pet") ||
      combo.includes("cat") ||
      combo.includes("dog")
    );
  }

  if (filter === "Couple") {
    return (
      combo.includes("couple") ||
      (Array.isArray(idea?.characters) &&
        idea.characters.length >= 2)
    );
  }

  if (filter === "Ready") return status === "Ready";
  if (filter === "Draft") return status === "Draft";
  return true;
}

async function readSavedIdeas() {
  const mainValue = await AsyncStorage.getItem(STORAGE_KEY);

  if (mainValue !== null) {
    try {
      const parsed = JSON.parse(mainValue);
      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      console.log("Could not read saved ideas", error);
      return [];
    }
  }

  const keys = await AsyncStorage.getAllKeys();
  const ideaKeys = keys.filter((key) =>
    /idea|reel|draft|studio/i.test(key)
  );
  const pairs = await AsyncStorage.multiGet(ideaKeys);

  for (const pair of pairs) {
    if (!pair[1]) continue;
    try {
      const parsed = JSON.parse(pair[1]);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    } catch (error) {
      console.log("Could not read old saved ideas", error);
    }
  }

  return [];
}

async function removeSavedIdea(ideaId) {
  const keys = await AsyncStorage.getAllKeys();
  const ideaKeys = keys.filter((key) =>
    /idea|reel|draft|studio/i.test(key)
  );
  const pairs = await AsyncStorage.multiGet(ideaKeys);

  for (const pair of pairs) {
    const key = pair[0];
    const value = pair[1];
    if (!value) continue;

    try {
      const parsed = JSON.parse(value);
      if (!Array.isArray(parsed)) continue;

      const nextIdeas = parsed.filter(
        (idea) => String(idea?.id) !== String(ideaId)
      );

      if (nextIdeas.length !== parsed.length) {
        await AsyncStorage.setItem(
          key,
          JSON.stringify(nextIdeas)
        );
      }
    } catch (error) {
      console.log("Could not remove saved idea", error);
    }
  }
}

export default function HomeScreen(props) {
  const [savedIdeas, setSavedIdeas] = useState([]);
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const loadSavedIdeas = useCallback(async () => {
    try {
      const ideas = await readSavedIdeas();
      setSavedIdeas(ideas);
    } catch (error) {
      console.log("Could not load saved ideas", error);
      setSavedIdeas([]);
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadSavedIdeas();
  }, [loadSavedIdeas]);

  const filteredIdeas = useMemo(() => {
    return savedIdeas.filter((idea) =>
      matchesFilter(idea, selectedFilter)
    );
  }, [savedIdeas, selectedFilter]);

  const handleRefresh = () => {
    setIsRefreshing(true);
    loadSavedIdeas();
  };

  const handleCreate = () => {
    const createFunction =
      props.onCreate ||
      props.onCreateReel ||
      props.goCreate ||
      props.onNewReel ||
      props.onOpenCreate;

    if (createFunction) {
      createFunction();
      return;
    }

    if (props.navigation?.navigate) {
      props.navigation.navigate("CreateReel");
    }
  };

  const handleOpenIdea = (idea) => {
    const openFunction =
      props.onOpenIdea ||
      props.onSelectIdea ||
      props.onPreview ||
      props.onOpenPreview;

    if (openFunction) {
      openFunction(idea);
      return;
    }

    if (props.navigation?.navigate) {
      props.navigation.navigate("Preview", { idea });
    }
  };

  const performDelete = async (idea) => {
    try {
      await removeSavedIdea(idea?.id);
      setSavedIdeas((currentIdeas) =>
        currentIdeas.filter(
          (currentIdea) =>
            String(currentIdea?.id) !== String(idea?.id)
        )
      );
    } catch (error) {
      console.log("Could not delete idea", error);
      Alert.alert("Could not delete", "Please try again.");
    }
  };

  const handleDelete = (idea) => {
    Alert.alert(
      "Delete idea?",
      "This saved reel idea will be removed from this phone.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => performDelete(idea),
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.container}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={handleRefresh}
            tintColor="#173F35"
          />
        }
      >
        <View style={styles.heroCard}>
          <Text style={styles.heroEmoji}>🎬</Text>
          <Text style={styles.heroTitle}>Private Studio</Text>
          <Text style={styles.heroSubTitle}>
            Same faces. New song. New story.
          </Text>
          <Text style={styles.heroPets}>💑  🐶  🐱</Text>
        </View>

        <TouchableOpacity
          style={styles.createButton}
          onPress={handleCreate}
          activeOpacity={0.88}
        >
          <Text style={styles.createButtonText}>
            + Create Song Reel
          </Text>
        </TouchableOpacity>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>
              {savedIdeas.length}
            </Text>
            <Text style={styles.statLabel}>Saved ideas</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>45-60</Text>
            <Text style={styles.statLabel}>Seconds</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>9:16</Text>
            <Text style={styles.statLabel}>Vertical</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Saved Ideas</Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterRow}
        >
          {FILTERS.map((filter) => {
            const isSelected = selectedFilter === filter;
            return (
              <TouchableOpacity
                key={filter}
                style={[
                  styles.filterChip,
                  isSelected && styles.filterChipSelected,
                ]}
                onPress={() => setSelectedFilter(filter)}
                activeOpacity={0.85}
              >
                <Text
                  style={[
                    styles.filterChipText,
                    isSelected &&
                      styles.filterChipTextSelected,
                  ]}
                >
                  {filter}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {isLoading ? (
          <View style={styles.loadingBox}>
            <ActivityIndicator size="large" color="#173F35" />
            <Text style={styles.loadingText}>
              Loading saved ideas...
            </Text>
          </View>
        ) : filteredIdeas.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyEmoji}>🎵</Text>
            <Text style={styles.emptyTitle}>
              No saved idea here
            </Text>
            <Text style={styles.emptyText}>
              Create first song reel idea. Combo, mood, attire
              and song hitter part will save on this phone.
            </Text>
          </View>
        ) : (
          filteredIdeas.map((idea, index) => {
            const ideaKey = String(
              idea?.id || idea?.createdAt || index
            );
            const dateText = formatDate(
              idea?.createdAt || idea?.updatedAt
            );
            const duration =
              idea?.durationSeconds || idea?.duration || 45;

            return (
              <View key={ideaKey} style={styles.ideaCard}>
                <TouchableOpacity
                  onPress={() => handleOpenIdea(idea)}
                  activeOpacity={0.88}
                >
                  <View style={styles.ideaHeaderRow}>
                    <Text style={styles.ideaTitle}>
                      {getCombo(idea)}
                    </Text>
                    <View style={styles.statusBadge}>
                      <Text style={styles.statusBadgeText}>
                        {getStatus(idea)}
                      </Text>
                    </View>
                  </View>

                  <Text style={styles.ideaLine}>
                    🎵 {getSong(idea)}
                  </Text>
                  <Text style={styles.ideaLine}>
                    💭 {getMood(idea)}
                  </Text>
                  <Text style={styles.ideaLine}>
                    👕 {getAttire(idea)}
                  </Text>
                  <Text style={styles.ideaLine}>
                    ⏱️ {duration} sec
                    {dateText ? ` • ${dateText}` : ""}
                  </Text>
                </TouchableOpacity>

                <View style={styles.ideaActionRow}>
                  <TouchableOpacity
                    style={styles.openButton}
                    onPress={() => handleOpenIdea(idea)}
                    activeOpacity={0.85}
                  >
                    <Text style={styles.openButtonText}>
                      Open Preview
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.deleteButton}
                    onPress={() => handleDelete(idea)}
                    activeOpacity={0.85}
                  >
                    <Text style={styles.deleteButtonText}>
                      Delete
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            );
          })
        )}

        <View style={styles.rulesCard}>
          <Text style={styles.ruleText}>
            🔒 Private by default
          </Text>
          <Text style={styles.ruleText}>
            🚫 No creator names in reels
          </Text>
          <Text style={styles.ruleText}>
            🏷️ No watermark until you decide
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFF7EA",
  },
  container: {
    padding: 20,
    paddingBottom: 38,
  },
  heroCard: {
    borderRadius: 28,
    backgroundColor: "#173F35",
    padding: 26,
    alignItems: "center",
  },
  heroEmoji: {
    fontSize: 50,
  },
  heroTitle: {
    marginTop: 12,
    fontSize: 31,
    fontWeight: "800",
    color: "#FFF7EA",
    textAlign: "center",
  },
  heroSubTitle: {
    marginTop: 8,
    fontSize: 15,
    fontWeight: "700",
    color: "#F3C969",
    textAlign: "center",
  },
  heroPets: {
    marginTop: 18,
    fontSize: 29,
  },
  createButton: {
    marginTop: 20,
    borderRadius: 18,
    backgroundColor: "#C96F4A",
    paddingVertical: 17,
    alignItems: "center",
  },
  createButtonText: {
    fontSize: 17,
    fontWeight: "800",
    color: "#FFFFFF",
  },
  statsRow: {
    marginTop: 16,
    flexDirection: "row",
    gap: 10,
  },
  statCard: {
    flex: 1,
    borderRadius: 18,
    backgroundColor: "#FFFFFF",
    paddingVertical: 15,
    alignItems: "center",
  },
  statNumber: {
    fontSize: 19,
    fontWeight: "800",
    color: "#173F35",
  },
  statLabel: {
    marginTop: 4,
    fontSize: 12,
    fontWeight: "700",
    color: "#6B5D4F",
    textAlign: "center",
  },
  sectionTitle: {
    marginTop: 26,
    fontSize: 23,
    fontWeight: "800",
    color: "#173F35",
  },
  filterRow: {
    paddingTop: 14,
    paddingBottom: 4,
    gap: 9,
  },
  filterChip: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "#E0D2BC",
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 15,
    paddingVertical: 9,
  },
  filterChipSelected: {
    borderColor: "#173F35",
    backgroundColor: "#173F35",
  },
  filterChipText: {
    fontSize: 13,
    fontWeight: "800",
    color: "#173F35",
  },
  filterChipTextSelected: {
    color: "#FFF7EA",
  },
  loadingBox: {
    marginTop: 28,
    alignItems: "center",
  },
  loadingText: {
    marginTop: 12,
    fontSize: 14,
    fontWeight: "700",
    color: "#6B5D4F",
  },
  emptyCard: {
    marginTop: 16,
    borderRadius: 22,
    backgroundColor: "#FFFFFF",
    padding: 24,
    alignItems: "center",
  },
  emptyEmoji: {
    fontSize: 42,
  },
  emptyTitle: {
    marginTop: 12,
    fontSize: 19,
    fontWeight: "800",
    color: "#173F35",
    textAlign: "center",
  },
  emptyText: {
    marginTop: 8,
    fontSize: 14,
    lineHeight: 20,
    color: "#6B5D4F",
    textAlign: "center",
  },
  ideaCard: {
    marginTop: 14,
    borderRadius: 22,
    backgroundColor: "#FFFFFF",
    padding: 18,
  },
  ideaHeaderRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 12,
  },
  ideaTitle: {
    flex: 1,
    fontSize: 18,
    fontWeight: "800",
    color: "#173F35",
  },
  statusBadge: {
    borderRadius: 999,
    backgroundColor: "#F3C969",
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  statusBadgeText: {
    fontSize: 11,
    fontWeight: "800",
    color: "#173F35",
  },
  ideaLine: {
    marginTop: 8,
    fontSize: 14,
    lineHeight: 20,
    color: "#6B5D4F",
  },
  ideaActionRow: {
    marginTop: 16,
    flexDirection: "row",
    gap: 10,
  },
  openButton: {
    flex: 1,
    borderRadius: 14,
    backgroundColor: "#173F35",
    paddingVertical: 12,
    alignItems: "center",
  },
  openButtonText: {
    fontSize: 14,
    fontWeight: "800",
    color: "#FFF7EA",
  },
  deleteButton: {
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#E5B4A2",
    backgroundColor: "#FFF1EA",
    paddingHorizontal: 16,
    paddingVertical: 12,
    alignItems: "center",
  },
  deleteButtonText: {
    fontSize: 14,
    fontWeight: "800",
    color: "#B14E2E",
  },
  rulesCard: {
    marginTop: 24,
    borderRadius: 20,
    backgroundColor: "#FFFFFF",
    padding: 18,
    gap: 11,
  },
  ruleText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#173F35",
  },
});
