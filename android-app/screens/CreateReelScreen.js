import React, { useState } from "react";
import {
  Alert,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import * as DocumentPicker from "expo-document-picker";

const COMBOS = [
  "Couple Only",
  "Girl Only",
  "Guy Only",
  "Couple + Golden Dog",
  "Couple + Husky Dog",
  "Couple + Two Dogs",
  "Couple + Grey Cat",
  "Couple + Black Cat",
  "Couple + Two Cats",
  "Couple + Dog + Cat",
  "Two Dogs Only",
  "Two Cats Only",
  "Dog + Cat Only",
  "Full Family Special",
];

const MOODS = [
  "Romantic",
  "Happy",
  "Cute",
  "Emotional",
  "Sad",
  "Missing You",
  "Dreamy",
  "Attitude",
  "Rainy",
  "Festive",
];

const ATTIRES = [
  "Casual",
  "Traditional",
  "Party",
  "Formal",
  "Street Style",
  "Winter",
  "Rainy Day",
  "Beach",
  "Home Cozy",
  "Festival",
];

function ChipGroup({ title, options, selectedValue, onSelect }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>

      <View style={styles.chipWrap}>
        {options.map((option) => {
          const isSelected = selectedValue === option;

          return (
            <TouchableOpacity
              key={option}
              style={[
                styles.chip,
                isSelected && styles.chipSelected,
              ]}
              onPress={() => onSelect(option)}
              activeOpacity={0.85}
            >
              <Text
                style={[
                  styles.chipText,
                  isSelected && styles.chipTextSelected,
                ]}
              >
                {option}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

export default function CreateReelScreen(props) {
  const initialIdea =
    props.initialIdea || props.draft || props.idea || {};

  const onBack = props.onBack || props.goBack;
  const onPreview =
    props.onPreview || props.onCreatePreview || props.onContinue;

  const [combo, setCombo] = useState(
    initialIdea.combo || initialIdea.series || "Couple Only"
  );
  const [mood, setMood] = useState(initialIdea.mood || "Romantic");
  const [attire, setAttire] =
