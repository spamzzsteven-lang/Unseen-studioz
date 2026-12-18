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
  const [songTitle, setSongTitle] = useState(initialIdea?.songTitle || "");
  const [bpm, setBpm] = useState(
    initialIdea?.bpm ? String(initialIdea.bpm) : ""
  );
  const [hitterStart, setHitterStart] = useState(
    initialIdea?.hitterStart !== null && initialIdea?.hitterStart !== undefined
      ? String(initialIdea.hitterStart)
      : ""
  );
  const [hitterEnd, setHitterEnd] = useState(
    initialIdea?.hitterEnd !== null && initialIdea?.hitterEnd !== undefined
      ? String(initialIdea.hitterEnd)
      : ""
  );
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
    const bpmNumber = bpm.trim() ? Number(bpm) : null;
    const startNumber = hitterStart.trim() ? Number(hitterStart) : null;
    const endNumber = hitterEnd.trim() ? Number(hitterEnd) : null;

    if (bpmNumber !== null && (Number.isNaN(bpmNumber) || bpmNumber < 40 || bpmNumber > 220)) {
      setMessage("BPM must be between 40 and 220");
      return;
    }

    if ((startNumber === null) !== (endNumber === null)) {
      setMessage("Enter both hitter start and end seconds");
      return;
    }

    if (startNumber !== null && endNumber !== null) {
      const duration = endNumber - startNumber;
      if (Number.isNaN(duration) || duration < 45 || duration > 60) {
        setMessage("Hitter section must be 45 to 60 seconds");
        return;
      }
    }

    const reelIdea = {
      combo: combo.label,
      comboId: combo.id,
      characterIds: combo.characterIds,
      mood: mood.label,
      moodId: mood.id,
      attire: attire.label,
      attireId: attire.id,
      lyrics: lyrics.trim(),
      songTitle: songTitle.trim(),
      bpm: bpmNumber,
      hitterStart: startNumber,
      hitterEnd: endNumber,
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
        One hero combo, one mood, one attire, one hitter song section.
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

      <Text style={styles.sectionTitle}>5. Song</Text>
      <Pressable
        style={styles.uploadButton}
        onPress={() =>
          setMessage("Song upload connection is coming next, type title for now")
        }
      >
        <Text style={styles.uploadButtonText}>Upload Song</Text>
      </Pressable>

      <Text style={styles.label}>Song Title</Text>
      <TextInput
        style={styles.input}
        value={songTitle}
        onChangeText={setSongTitle}
        placeholder="Type song name"
        placeholderTextColor="#6F6F84"
      />

      <Text style={styles.label}>BPM</Text>
      <TextInput
        style={styles.input}
        value={bpm}
        onChangeText={setBpm}
        placeholder="Example: 96"
        placeholderTextColor="#6F6F84"
        keyboardType="numeric"
      />

      <View style={styles.row}>
        <View style={styles.halfWrap}>
          <Text style={styles.label}>Hitter Start Sec</Text>
          <TextInput
            style={styles.input}
            value={hitterStart}
            onChangeText={setHitterStart}
            placeholder="Example: 42"
            placeholderTextColor="#6F6F84"
            keyboardType="numeric"
          />
        </View>
        <View style={styles.halfWrap}>
          <Text style={styles.label}>Hitter End Sec</Text>
          <TextInput
            style={styles.input}
            value={hitterEnd}
            onChangeText={setHitterEnd}
            placeholder="Example: 97"
            placeholderTextColor="#6F6F84"
            keyboardType="numeric"
          />
        </View>
      </View>

      <View style={styles.summaryCard}>
        <Text style={styles.summaryTitle}>Your Reel Idea</Text>
        <Text style={styles.summaryText}>Combo: {combo.label}</Text>
        <Text style={styles.summaryText}>Mood: {mood.label}</Text>
        <Text style={styles.summaryText}>
