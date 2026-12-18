import React, { useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function HomeScreen({
  email,
  savedIdeas = [],
  onCreateReel,
  onOpenIdea,
  onDeleteIdea,
  onLogout,
}) {
  const [message, setMessage] = useState("Private studio ready");

  function handleCreateReel() {
    if (onCreateReel) {
      onCreateReel();
      return;
    }
    setMessage("Create Reel screen is coming next");
  }

  function handleOpenIdea(idea) {
    if (onOpenIdea) {
      onOpenIdea(idea);
      return;
    }
    setMessage("Open idea connection is coming next");
  }

  function handleDeleteIdea(idea) {
    if (onDeleteIdea) {
      onDeleteIdea(idea);
      return;
    }
    setMessage("Delete connection is coming next");
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.container}>
      <Text style={styles.badge}>PRIVATE STUDIO</Text>
      <Text style={styles.title}>Create Your Next Reel</Text>
      <Text style={styles.subtitle}>
        Same faces. New mood, new attire, new story.
      </Text>
      {email ? <Text style={styles.email}>{email}</Text> : null}

      <Pressable style={styles.createButton} onPress={handleCreateReel}>
        <Text style={styles.createButtonText}>+ Create New Reel</Text>
      </Pressable>
      <Text style={styles.message}>{message}</Text>

      <Text style={styles.sectionTitle}>Hero Combos</Text>
      <View style={styles.comboGrid}>
        <View style={styles.comboCard}>
          <Text style={styles.comboEmoji}>💑</Text>
          <Text style={styles.comboText}>Couple</Text>
        </View>
        <View style={styles.comboCard}>
          <Text style={styles.comboEmoji}>🐶🐶</Text>
          <Text style={styles.comboText}>Two Dogs</Text>
        </View>
        <View style={styles.comboCard}>
          <Text style={styles.comboEmoji}>🐱🐱</Text>
          <Text style={styles.comboText}>Two Cats</Text>
        </View>
        <View style={styles.comboCard}>
          <Text style={styles.comboEmoji}>🐶🐱</Text>
          <Text style={styles.comboText}>Dog + Cat</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Saved Reel Ideas</Text>
      {savedIdeas.length === 0 ? (
        <View style={styles.emptyCard}>
          <Text style={styles.emptyTitle}>No saved ideas yet</Text>
          <Text style={styles.emptyText}>
            Your private combos, moods and lyric ideas will show here.
          </Text>
        </View>
      ) : (
        savedIdeas.map((idea, index) => (
          <View key={idea.id || index} style={styles.ideaCard}>
            <Pressable onPress={() => handleOpenIdea(idea)}>
              <Text style={styles.ideaTitle}>
                {idea.combo} • {idea.mood}
              </Text>
              <Text style={styles.ideaText}>Attire: {idea.attire}</Text>
              <Text style={styles.ideaText}>
                {idea.lyrics
                  ? idea.lyrics.split("\n")[0]
                  : "No lyric lines yet"}
              </Text>
              <Text style={styles.openText}>Tap to open preview ›</Text>
            </Pressable>

            <Pressable
              style={styles.deleteButton}
              onPress={() => handleDeleteIdea(idea)}
            >
              <Text style={styles.deleteButtonText}>Delete Idea</Text>
            </Pressable>
          </View>
        ))
      )}

      <Text style={styles.sectionTitle}>Recent Renders</Text>
      <View style={styles.emptyCard}>
        <Text style={styles.emptyTitle}>No renders yet</Text>
        <Text style={styles.emptyText}>
          Exported vertical reels will show here after rendering.
        </Text>
      </View>

      <Pressable style={styles.logoutButton} onPress={onLogout}>
        <Text style={styles.logoutButtonText}>Logout</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#0B0B10",
  },
  container: {
    padding: 24,
    paddingTop: 56,
    paddingBottom: 40,
  },
  badge: {
    alignSelf: "flex-start",
    color: "#0B0B10",
    backgroundColor: "#E8B86D",
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 2,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    overflow: "hidden",
  },
  title: {
    color: "#FFFFFF",
    fontSize: 36,
    lineHeight: 42,
    fontWeight: "800",
    marginTop: 20,
  },
  subtitle: {
    color: "#B8B8C7",
    fontSize: 16,
    lineHeight: 23,
    marginTop: 10,
  },
  email: {
    color: "#E8B86D",
    fontSize: 14,
    fontWeight: "700",
    marginTop: 14,
  },
  createButton: {
    backgroundColor: "#E8B86D",
    borderRadius: 18,
    paddingVertical: 18,
    alignItems: "center",
    marginTop: 28,
  },
  createButtonText: {
    color: "#0B0B10",
    fontSize: 18,
    fontWeight: "800",
  },
  message: {
    color: "#8E8EA3",
    fontSize: 14,
    textAlign: "center",
    marginTop: 12,
  },
  sectionTitle: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "800",
    marginTop: 32,
    marginBottom: 14,
  },
  comboGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  comboCard: {
    width: "48%",
    backgroundColor: "#15151F",
    borderColor: "#262635",
    borderWidth: 1,
    borderRadius: 18,
    paddingVertical: 20,
    alignItems: "center",
    marginBottom: 14,
  },
  comboEmoji: {
    fontSize: 28,
  },
  comboText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
    marginTop: 10,
  },
  emptyCard: {
    backgroundColor: "#15151F",
    borderColor: "#262635",
    borderWidth: 1,
    borderRadius: 18,
    padding: 20,
  },
  emptyTitle: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
  },
  emptyText: {
    color: "#8E8EA3",
    fontSize: 14,
    lineHeight: 20,
    marginTop: 8,
  },
  ideaCard: {
    backgroundColor: "#15151F",
    borderColor: "#E8B86D",
    borderWidth: 1,
    borderRadius: 18,
    padding: 20,
    marginBottom: 14,
  },
  ideaTitle: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "800",
  },
  ideaText: {
    color: "#B8B8C7",
    fontSize: 14,
    lineHeight: 20,
    marginTop: 8,
  },
  openText: {
    color: "#E8B86D",
    fontSize: 14,
    fontWeight: "800",
    marginTop: 12,
  },
  deleteButton: {
    borderColor: "#5A2A35",
    borderWidth: 1,
    borderRadius: 12,
    paddingVertical: 11,
    alignItems: "center",
    marginTop: 16,
  },
  deleteButtonText: {
    color: "#FF8FA3",
    fontSize: 14,
    fontWeight: "800",
  },
  logoutButton: {
    borderColor: "#2C2C3D",
    borderWidth: 1,
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: "center",
    marginTop: 36,
  },
  logoutButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
  },
});
