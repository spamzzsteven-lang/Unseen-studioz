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

import * as ideaStorage from "../services/ideaStorage";

const FILTERS = [
  "All",
  "With Pets",
  "Couple",
  "Ready",
  "Draft",
];

function normalizeIdeas(value) {
  if (Array.isArray(value)) {
    return value;
  }

  if (value && Array.isArray(value.ideas)) {
    return value.ideas;
  }

  if (value && Array.isArray(value.savedIdeas)) {
    return value.savedIdeas;
  }

  return [];
}

function getComboText(idea) {
  if (!idea) {
    return "Song Reel Idea";
  }

  if (typeof idea.comboLabel === "string") {
    return idea.comboLabel;
  }

  if (typeof idea.combo === "string") {
    return idea.combo;
  }

  if (idea.combo && typeof idea.combo.label === "string") {
    return idea.combo.label;
  }

  if (idea.combo && typeof idea.combo.name === "string") {
    return idea.combo.name;
  }

  return "Song Reel Idea";
}

function getSongText(idea) {
  if (!idea) {
    return "Song not selected";
  }

  if (typeof idea.songName === "string" && idea.songName) {
    return idea.songName;
  }

  if (typeof idea.song === "string" && idea.song) {
    return idea.song;
  }

  if (idea.song && typeof idea.song.name === "string") {
    return idea.song.name;
  }

  if (idea.song && typeof idea.song.fileName === "string") {
    return idea.song.fileName;
  }

  return "Song not selected";
}

function getMoodText(idea) {
  if (!idea) {
    return "Mood not selected";
  }

  if (typeof idea.mood === "string" && idea.mood) {
    return idea.mood;
  }

  if (idea.mood && typeof idea.mood.label === "string") {
    return idea.mood.label;
  }

  if (idea.mood && typeof idea.mood.name === "string") {
    return idea.mood.name;
  }

  return "Mood not selected";
}

function getAttireText(idea) {
  if (!idea) {
    return "Attire not selected";
  }

  if (typeof idea.attire === "string" && idea.attire) {
    return idea.attire;
  }

  if (typeof idea.outfit === "string" && idea.outfit) {
    return idea.outfit;
  }

  if (idea.attire && typeof idea.attire.label === "string") {
    return idea.attire.label;
  }

  if (idea.attire && typeof idea.attire.name === "string") {
    return idea.attire.name;
  }

  return "Attire not selected";
}

function getDurationText(idea) {
  const duration =
    idea?.durationSeconds ||
    idea?.duration ||
    idea?.reelDuration ||
    45;

  return `${duration} sec`;
}

function getStatusText(idea) {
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
  if (!value) {
    return "";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "";
  }

  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function ideaMatchesFilter(idea, filter) {
  if (filter === "All") {
    return true;
  }

  const comboText = getComboText(idea).toLowerCase();
  const statusText = getStatusText(idea);

  if (filter === "With Pets") {
    return (
      (Array.isArray(idea?.pets) && idea.pets.length > 0) ||
      comboText.includes("pet") ||
      comboText.includes("cat") ||
      comboText.includes("dog")
    );
  }

  if (filter === "Couple") {
    return (
      comboText.includes("couple") ||
      (Array.isArray(idea?.characters) &&
        idea.characters.length >= 2)
    );
  }

  if (filter === "Ready") {
    return statusText === "Ready";
  }

  if (filter === "Draft") {
    return statusText === "Draft";
  }

  return true;
}

async function loadIdeasFromService() {
  const functionNames = [
    "loadIdeas",
    "getIdeas",
    "getSavedIdeas",
    "loadSavedIdeas",
    "fetchIdeas",
    "readIdeas",
    "getAllIdeas",
  ];

  for (const functionName of functionNames) {
    const loadFunction = ideaStorage[functionName];

    if (typeof loadFunction === "function") {
      const result = await loadFunction();
      const ideas = normalizeIdeas(result);

      if (ideas.length > 0) {
        return ideas;
      }
    }
  }

  return [];
}

async function loadIdeasFromAsyncStorage() {
  const keys = await AsyncStorage.getAllKeys();

  const ideaKeys = keys.filter((key) =>
    /idea|reel|draft|studio/i.test(key)
  );

  if (ideaKeys.length === 0) {
    return [];
  }

  const pairs = await AsyncStorage.multiGet(ideaKeys);

  for (const pair of pairs) {
    const value = pair[1];

    if (!value) {
      continue;
    }

    try {
      const parsed = JSON.parse(value);
      const ideas = normalizeIdeas(parsed);

      if (ideas.length > 0) {
        return ideas;
      }
    } catch (error) {
      console.log("Could not read saved ideas", error);
    }
  }

  return [];
}

async function removeIdeaFromAsyncStorage(ideaId) {
  if (!ideaId) {
    return;
  }

  const keys = await AsyncStorage.getAllKeys();

  const ideaKeys = keys.filter((key) =>
    /idea|reel|draft|studio/i.test(key)
  );

  const pairs = await AsyncStorage.multiGet(ideaKeys);

  for (const pair of pairs) {
    const key = pair[0];
    const value = pair[1];

    if (!value) {
      continue;
    }

    try {
      const parsed = JSON.parse(value);
      const ideas = normalizeIdeas(parsed);

      const hasIdea = ideas.some(
        (idea) => String(idea?.id) === String(ideaId)
      );

      if (hasIdea && Array.isArray(parsed)) {
        const nextIdeas = parsed.filter(
          (idea) => String(idea?.id) !== String(ideaId)
        );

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
      let ideas = await loadIdeasFromService();

      if (ideas.length === 0) {
        ideas = await loadIdeasFromAsyncStorage();
      }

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
      ideaMatchesFilter(idea, selectedFilter)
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
      const deleteFunctionNames = [
        "deleteIdea",
        "removeIdea",
        "deleteSavedIdea",
        "removeSavedIdea",
      ];

      for (const functionName of deleteFunctionNames) {
        const deleteFunction = ideaStorage[functionName];

        if (typeof deleteFunction === "function") {
          await deleteFunction(idea?.id);
          break;
        }
      }

      await removeIdeaFromAsyncStorage(idea?.id);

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
        {
          text: "Cancel",
          style: "cancel",
        },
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

          <View style={styles.heroPetRow}>
            <Text style={styles.heroPetEmoji}>💑</Text>
            <Text style={styles.heroPetEmoji}>🐶</Text>
            <Text style={styles.heroPetEmoji}>🐱</Text>
          </View>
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

            return (
              <View key={ideaKey} style={styles.ideaCard}>
                <TouchableOpacity
                  onPress={() => handleOpenIdea(idea)}
                  activeOpacity={0.88}
                >
                  <View style={styles.ideaHeaderRow}>
                    <Text style={styles.ideaTitle}>
                      {getComboText(idea)}
                    </Text>

                    <View style={styles.statusBadge}>
                      <Text style={styles.statusBadgeText}>
                        {getStatusText(idea)}
                      </Text>
                    </View>
                  </View>

                  <Text style={styles.ideaLine}>
                    🎵 {getSongText(idea)}
                  </Text>
                  <Text style={styles.ideaLine}>
                    💭 {getMoodText(idea)}
                  </Text>
                  <Text style={styles.ideaLine}>
                    👕 {getAttireText(idea)}
                  </Text>
                  <Text style={styles.ideaLine}>
                    ⏱️ {getDurationText(idea)}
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
  heroPetRow: {
    marginTop: 18,
    flexDirection: "row",
    gap: 14,
  },
  heroPetEmoji: {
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
  filterChipTextSelected
