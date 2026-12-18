import React, { useEffect, useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

const COMBO_EMOJI = {
  Couple: "💑",
  "Two Dogs": "🐶🐶",
  "Two Cats": "🐱🐱",
  "Dog + Cat": "🐶🐱",
  "Full Family": "✨",
};

const MOOD_BACKGROUND = {
  "Fun Party": "#3B1D5A",
  Sad: "#1D2A3A",
  Romantic: "#4A2430",
  Attitude: "#111118",
};

export default function PreviewScreen({ idea, onBack, onSaveIdea, onExport }) {
  const reelIdea = idea || {
    combo: "Couple",
    mood: "Fun Party",
    attire: "Party",
    lyrics: "",
  };

  const lyricLines = reelIdea.lyrics
    ? reelIdea.lyrics.split("\n").map((line) => line.trim()).filter(Boolean)
    : [];

  const [isPlaying, setIsPlaying] = useState(false);
  const [tick, setTick] = useState(0);
  const [message, setMessage] = useState("Preview only, no export yet");

  useEffect(() => {
    if (!isPlaying) {
      return undefined;
    }

    const timer = setInterval(() => {
      setTick((oldTick) => oldTick + 1);
    }, 650);

    return () => clearInterval(timer);
  }, [isPlaying]);

  const beatIndex = tick % 4;
  const lyricIndex = lyricLines.length
    ? Math.floor(tick / 2) % lyricLines.length
    : 0;
  const currentLyric = lyricLines.length
    ? lyricLines[lyricIndex]
    : "Your hitter line will pop here";

  function handleSaveIdea() {
    if (onSaveIdea) {
      onSaveIdea(reelIdea);
      return;
    }
    setMessage("Save idea connection is coming later");
  }

  function handleExport() {
    if (onExport) {
      onExport(reelIdea);
      return;
    }
    setMessage("Export engine is coming later");
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.container}>
      <Pressable style={styles.backButton} onPress={onBack}>
        <Text style={styles.backButtonText}>‹ Back to Edit</Text>
      </Pressable>

      <Text style={styles.badge}>PREVIEW</Text>
      <Text style={styles.title}>Reel Preview</Text>
      <Text style={styles.subtitle}>
        Vertical 9:16 frame. Song, BPM and real animation come later.
      </Text>

      <View
        style={[
          styles.reelFrame,
          {
            backgroundColor:
              MOOD_BACKGROUND[reelIdea.mood] || MOOD_BACKGROUND["Fun Party"],
          },
        ]}
      >
        <View style={styles.frameTopRow}>
          <Text style={styles.frameBadge}>{reelIdea.mood}</Text>
          <Text style={styles.frameBadge}>{reelIdea.attire}</Text>
        </View>

        <View style={styles.frameCenter}>
          <Text style={styles.comboEmoji}>
            {COMBO_EMOJI[reelIdea.combo] || "✨"}
          </Text>
          <Text style={styles.comboLabel}>{reelIdea.combo}</Text>
          <Text style={styles.frameNote}>Same faces, animated on beat</Text>
        </View>

        <View>
          <Text style={styles.lyricText}>{currentLyric}</Text>
          <View style={styles.beatRow}>
            {[0, 1, 2, 3].map((dot) => (
              <View
                key={dot}
                style={[
                  styles.beatDot,
                  isPlaying && beatIndex === dot && styles.beatDotActive,
                ]}
              />
            ))}
          </View>
        </View>
      </View>

      <Pressable
        style={styles.playButton}
        onPress={() => setIsPlaying(!isPlaying)}
      >
        <Text style={styles.playButtonText}>
          {isPlaying ? "Pause Preview" : "Play Preview"}
        </Text>
      </Pressable>

      <View style={styles.summaryCard}>
        <Text style={styles.summaryTitle}>Reel Summary</Text>
        <Text style={styles.summaryText}>Combo: {reelIdea.combo}</Text>
        <Text style={styles.summaryText}>Mood: {reelIdea.mood}</Text>
        <Text style={styles.summaryText}>Attire: {reelIdea.attire}</Text>
        <Text style={styles.summaryText}>Length: 45-60 seconds</Text>
        <Text style={styles.summaryText}>BPM: Waiting for song upload</Text>
        <Text style={styles.summaryText}>Names in reel: None</Text>
        <Text style={styles.summaryText}>Watermark: Off</Text>
      </View>

      <Pressable style={styles.secondaryButton} onPress={handleSaveIdea}>
        <Text style={styles.secondaryButtonText}>Save Idea</Text>
      </Pressable>

      <Pressable style={styles.secondaryButton} onPress={handleExport}>
        <Text style={styles.secondaryButtonText}>Export Reel</Text>
      </Pressable>

      <Text style={styles.message}>{message}</Text>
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
    paddingTop: 52,
    paddingBottom: 40,
  },
  backButton: {
    alignSelf: "flex-start",
    paddingVertical: 8,
    paddingRight: 16,
    marginBottom: 18,
  },
  backButtonText: {
    color: "#E8B86D",
    fontSize: 17,
    fontWeight: "800",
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
    fontWeight: "800",
    marginTop: 20,
  },
  subtitle: {
    color: "#B8B8C7",
    fontSize: 16,
    lineHeight: 23,
    marginTop: 10,
    marginBottom: 24,
  },
  reelFrame: {
    width: "100%",
    aspectRatio: 9 / 16,
    borderColor: "#2C2C3D",
    borderWidth: 1,
    borderRadius: 28,
    padding: 22,
    justifyContent: "space-between",
    overflow: "hidden",
  },
  frameTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  frameBadge: {
    color: "#FFFFFF",
    backgroundColor: "rgba(0,0,0,0.35)",
    fontSize: 13,
    fontWeight: "800",
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
    overflow: "hidden",
  },
  frameCenter: {
    alignItems: "center",
  },
  comboEmoji: {
    fontSize: 72,
  },
  comboLabel: {
    color: "#FFFFFF",
    fontSize: 30,
    fontWeight: "800",
    marginTop: 18,
  },
  frameNote: {
    color: "#E8E8F2",
    fontSize: 15,
    marginTop: 8,
  },
  lyricText: {
    color: "#FFFFFF",
    fontSize: 26,
    lineHeight: 34,
    fontWeight: "800",
    textAlign: "center",
    marginBottom: 18,
  },
  beatRow: {
    flexDirection: "row",
    justifyContent: "center",
  },
  beatDot: {
    width: 12,
    height: 12,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.35)",
    marginHorizontal: 6,
  },
  beatDotActive: {
    backgroundColor: "#E8B86D",
    transform: [{ scale: 1.35 }],
  },
  playButton: {
    backgroundColor: "#E8B86D",
    borderRadius: 18,
    paddingVertical: 18,
    alignItems: "center",
    marginTop: 24,
  },
  playButtonText: {
    color: "#0B0B10",
    fontSize: 18,
    fontWeight: "800",
  },
  summaryCard: {
    backgroundColor: "#15151F",
    borderColor: "#262635",
    borderWidth: 1,
    borderRadius: 18,
    padding: 20,
    marginTop: 24,
  },
  summaryTitle: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "800",
    marginBottom: 12,
  },
  summaryText: {
    color: "#B8B8C7",
    fontSize: 15,
    lineHeight: 22,
  },
  secondaryButton: {
    borderColor: "#2C2C3D",
    borderWidth: 1,
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: "center",
    marginTop: 14,
  },
  secondaryButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
  },
  message: {
    color: "#8E8EA3",
    fontSize: 14,
    textAlign: "center",
    marginTop: 16,
  },
});
