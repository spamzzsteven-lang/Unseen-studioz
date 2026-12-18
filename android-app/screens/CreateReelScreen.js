import React, { useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { CHARACTER_COMBOS as COMBOS } from "../data/characters";
import { ATTIRES, MOODS } from "../data/options";

function findOption(options, label, fallbackIndex) {
  return options.find((option) => option.label === label) || options[fallbackIndex];
}

export default function CreateReelScreen({ initialIdea, onBack, onPreview }) {
  const [combo, setCombo] = useState(() =>
    findOption(COMBOS, initialIdea?.combo, 0)
  );
  const [mood, setMood] = useState(() =>
    findOption(MOODS, initialIdea?.mood, 0)
  );
  const [attire, setAttire] = useState(() =>
    findOption(ATTIRES, initialIdea?.attire, 2)
  );
  const [lyrics, setLyrics] = useState(initialIdea?.lyrics || "");
  const [message, setMessage] = useState(
    initialIdea ? "Editing your reel idea" : "Pick combo, mood and attire"
  );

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
      comboId: combo.id,
      characterIds: combo.characterIds,
      mood: mood.label,
      moodId: mood.id,
      attire: attire.label,
      attireId: attire.id,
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
    marginBottom: 
