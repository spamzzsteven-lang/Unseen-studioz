import React, { useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

const COMBOS = [
  { id: "couple", label: "Couple", emoji: "💑" },
  { id: "two-dogs", label: "Two Dogs", emoji: "🐶🐶" },
  { id: "two-cats", label: "Two Cats", emoji: "🐱🐱" },
  { id: "dog-cat", label: "Dog + Cat", emoji: "🐶🐱" },
  { id: "full-family", label: "Full Family", emoji: "✨" },
];

const MOODS = [
  { id: "fun", label: "Fun Party", emoji: "🎉" },
  { id: "sad", label: "Sad", emoji: "🌧️" },
  { id: "romantic", label: "Romantic", emoji: "💛" },
  { id: "attitude", label: "Attitude", emoji: "🕶️" },
];

const ATTIRES = [
  { id: "wedding", label: "Wedding", emoji: "👑" },
  { id: "college", label: "College", emoji: "🎒" },
  { id: "party", label: "Party", emoji: "🥳" },
  { id: "sad-rainy", label: "Sad Rainy", emoji: "☔" },
  { id: "romantic-pastel", label: "Romantic Pastel", emoji: "🌸" },
  { id: "street", label: "Street", emoji: "🔥" },
];

export default function CreateReelScreen({ onBack, onPreview }) {
  const [combo, setCombo] = useState(COMBOS[0]);
  const [mood, setMood] = useState(MOODS[0]);
  const [attire, setAttire] = useState(ATTIRES[2]);
  const [lyrics, setLyrics] = useState("");
  const [message, setMessage] = useState("Pick combo, mood and attire");

  function renderOptions(options, selected, setSelected) {
    return (
      <View style={styles.optionGrid}>
        {options.map((option) => {
          const isSelected = selected.id === option.id;
          return (
            <Pressable
              key={option.id}
              style={[styles.optionCard, isSelected && styles.optionSelected]}
              onPress={() => setSelected(option)}
            >
              <Text style={styles.optionEmoji}>{option.emoji}</Text>
              <Text
                style={[
                  styles.optionText,
                  isSelected && styles.optionTextSelected,
                ]}
              >
                {option.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    );
  }

  function handlePreview() {
    const reelIdea = {
      combo: combo.label,
      mood: mood.label,
      attire: attire.label,
      lyrics: lyrics.trim(),
    };

    if (onPreview) {
      onPreview(reelIdea);
      return;
    }

    setMessage("Preview screen is coming next");
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.container}>
      <Pressable style={styles.backButton} onPress={onBack}>
        <Text style={styles.backButtonText}>‹ Back</Text>
      </Pressable>

      <Text style={styles.badge}>CREATE REEL</Text>
      <Text style={styles.title}>Build Your Scene</Text>
      <Text style={styles.subtitle}>
        One hero combo, one mood, one attire. Song upload comes later.
      </Text>

      <Text style={styles.sectionTitle}>1. Hero Combo</Text>
      {renderOptions(COMBOS, combo, setCombo)}

      <Text style={styles.sectionTitle}>2. Song Mood</Text>
      {renderOptions(MOODS, mood, setMood)}

      <Text style={styles.sectionTitle}>3. Attire</Text>
      {renderOptions(ATTIRES, attire, setAttire)}

      <Text style={styles.sectionTitle}>4. Hitter Lyric Lines</Text>
      <TextInput
        style={styles.lyricInput}
        value={lyrics}
        onChangeText={setLyrics}
        placeholder={"Type main lines only\nOne line per row"}
        placeholderTextColor="#6F6F84"
        multiline
        textAlignVertical="top"
      />

      <View style={styles.summaryCard}>
        <Text style={styles.summaryTitle}>Your Reel Idea</Text>
        <Text style={styles.summaryText}>Combo: {combo.label}</Text>
        <Text style={styles.summaryText}>Mood: {mood.label}</Text>
        <Text style={styles.summaryText}>Attire: {attire.label}</Text>
        <Text style={styles.summaryText}>
          Lyrics: {lyrics.trim() ? "Added" : "Not added yet"}
        </Text>
      </View>

      <Pressable style={styles.previewButton} onPress={handlePreview}>
        <Text style={styles.previewButtonText}>Preview Reel</Text>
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
  },
  sectionTitle: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "800",
    marginTop: 32,
    marginBottom: 14,
  },
  optionGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  optionCard: {
    width: "48%",
    backgroundColor: "#15151F",
    borderColor: "#262635",
    borderWidth: 1,
    borderRadius: 18,
    paddingVertical: 18,
    paddingHorizontal: 12,
    alignItems: "center",
    marginBottom: 14,
  },
  optionSelected: {
    backgroundColor: "#2A2114",
    borderColor: "#E8B86D",
    borderWidth: 2,
  },
  optionEmoji: {
    fontSize: 26,
  },
  optionText: {
    color: "#B8B8C7",
    fontSize: 15,
    fontWeight: "700",
    textAlign: "center",
    marginTop: 9,
  },
  optionTextSelected: {
    color: "#FFFFFF",
  },
  lyricInput: {
    minHeight: 130,
    backgroundColor: "#15151F",
    borderColor: "#2C2C3D",
    borderWidth: 1,
    borderRadius: 18,
    color: "#FFFFFF",
    fontSize: 16,
    lineHeight: 23,
    padding: 16,
  },
  summaryCard: {
    backgroundColor: "#15151F",
    borderColor: "#262635",
    borderWidth: 1,
    borderRadius: 18,
    padding: 20,
    marginTop: 28,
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
  previewButton: {
    backgroundColor: "#E8B86D",
    borderRadius: 18,
    paddingVertical: 18,
    alignItems: "center",
    marginTop: 24,
  },
  previewButtonText: {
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
});
