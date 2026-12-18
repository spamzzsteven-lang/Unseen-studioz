import React, { useMemo, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as DocumentPicker from "expo-document-picker";

const STORAGE_KEY = "unseen_studioz_saved_ideas";

const COMBOS = [
  { label: "Couple Only", emoji: "💑", characters: ["girl", "guy"], pets: [] },
  { label: "Couple + Black Cat", emoji: "💑🐱", characters: ["girl", "guy"], pets: ["black-cat"] },
  { label: "Couple + Golden Dog", emoji: "💑🐶", characters: ["girl", "guy"], pets: ["golden-dog"] },
  { label: "Couple + Husky", emoji: "💑🐺", characters: ["girl", "guy"], pets: ["husky"] },
  { label: "Couple + Two Cats", emoji: "💑🐱🐱", characters: ["girl", "guy"], pets: ["black-cat", "second-cat"] },
  { label: "Couple + Two Dogs", emoji: "💑🐶🐺", characters: ["girl", "guy"], pets: ["golden-dog", "husky"] },
  { label: "Girl + Black Cat", emoji: "👩🐱", characters: ["girl"], pets: ["black-cat"] },
  { label: "Guy + Golden Dog", emoji: "👨🐶", characters: ["guy"], pets: ["golden-dog"] },
  { label: "Pets Only", emoji: "🐶🐱", characters: [], pets: ["golden-dog", "black-cat"] },
];

const MOODS = ["Romantic", "Happy", "Sad", "Dreamy", "Playful", "Emotional"];
const ATTIRES = ["Casual", "Festive", "Traditional", "Winter", "Beach", "Party"];
const DURATIONS = [45, 60];

function getText(value, fallback) {
  if (typeof value === "string" && value) return value;
  if (value && typeof value.label === "string") return value.label;
  if (value && typeof value.name === "string") return value.name;
  if (value && typeof value.fileName === "string") return value.fileName;
  return fallback;
}

function formatFileSize(size) {
  if (!size || Number.isNaN(Number(size))) return "";
  return `${(Number(size) / 1024 / 1024).toFixed(2)} MB`;
}

async function saveIdea(idea) {
  let savedIdeas = [];
  const existingValue = await AsyncStorage.getItem(STORAGE_KEY);

  if (existingValue) {
    try {
      const parsed = JSON.parse(existingValue);
      if (Array.isArray(parsed)) savedIdeas = parsed;
    } catch (error) {
      console.log("Could not read saved ideas", error);
    }
  }

  const index = savedIdeas.findIndex(
    (savedIdea) => String(savedIdea?.id) === String(idea.id)
  );

  const nextIdeas =
    index >= 0
      ? savedIdeas.map((savedIdea, itemIndex) =>
          itemIndex === index ? idea : savedIdea
        )
      : [idea, ...savedIdeas];

  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(nextIdeas));
  return idea;
}

function ChipSection({ title, options, value, onSelect }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <View style={styles.chipWrap}>
        {options.map((option) => {
          const selected = value === option;
          return (
            <TouchableOpacity
              key={option}
              style={[styles.chip, selected && styles.chipSelected]}
              onPress={() => onSelect(option)}
              activeOpacity={0.85}
            >
              <Text style={[styles.chipText, selected && styles.chipTextSelected]}>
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
    props.initialIdea ||
    props.idea ||
    props.draft ||
    props.selectedIdea ||
    props.reelIdea ||
    null;

  const [combo, setCombo] = useState(
    getText(initialIdea?.comboLabel || initialIdea?.combo, "Couple + Black Cat")
  );
  const [mood, setMood] = useState(getText(initialIdea?.mood, "Romantic"));
  const [attire, setAttire] = useState(
    getText(initialIdea?.attire || initialIdea?.outfit, "Casual")
  );
  const [duration, setDuration] = useState(
    Number(initialIdea?.durationSeconds || initialIdea?.duration || 45) === 60
      ? 60
      : 45
  );
  const [songName, setSongName] = useState(
    getText(initialIdea?.songName || initialIdea?.song, "")
  );
  const [songUri, setSongUri] = useState(
    initialIdea?.songUri ||
      initialIdea?.audioUri ||
      initialIdea?.song?.uri ||
      ""
  );
  const [songSize, setSongSize] = useState(
    initialIdea?.song?.size || initialIdea?.songSize || null
  );
  const [hitterStart, setHitterStart] = useState(
    String(
      initialIdea?.hitterStartSeconds ??
        initialIdea?.hitterStart ??
        initialIdea?.startSeconds ??
        0
    )
  );
  const [isPickingSong, setIsPickingSong] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [savedMessage, setSavedMessage] = useState("");

  const selectedCombo = useMemo(() => {
    return COMBOS.find((item) => item.label === combo) || COMBOS[1];
  }, [combo]);

  const hitterStartSeconds = useMemo(() => {
    const parsed = Number.parseInt(hitterStart, 10);
    if (Number.isNaN(parsed) || parsed < 0) return 0;
    return parsed;
  }, [hitterStart]);

  const handleBack = () => {
    const backFunction =
      props.onBack || props.goBack || props.onHome || props.goHome;
    if (backFunction) {
      backFunction();
      return;
    }
    if (props.navigation?.goBack) props.navigation.goBack();
  };

  const handlePickSong = async () => {
    try {
      setIsPickingSong(true);
      setSavedMessage("");

      const result = await DocumentPicker.getDocumentAsync({
        type: ["audio/*"],
        copyToCacheDirectory: true,
        multiple: false,
      });

      if (result.canceled) return;

      const asset = result.assets?.[0];
      if (!asset) {
        Alert.alert("Song not selected", "Please try again.");
        return;
      }

      setSongName(asset.name || "Selected song");
      setSongUri(asset.uri || "");
      setSongSize(asset.size || null);
    } catch (error) {
      console.log("Could not pick song", error);
      Alert.alert("Could not pick song", "Please try again.");
    } finally {
      setIsPickingSong(false);
    }
  };

  const buildIdea = (status) => {
    const now = new Date().toISOString();
    return {
      id: initialIdea?.id || String(Date.now()),
      combo,
      comboLabel: combo,
      characters: selectedCombo.characters,
      pets: selectedCombo.pets,
      mood,
      attire,
      outfit: attire,
      songName,
      songUri,
      audioUri: songUri,
      songSize,
      song: {
        name: songName,
        fileName: songName,
        uri: songUri,
        size: songSize,
      },
      hitterStart: hitterStartSeconds,
      hitterStartSeconds,
      startSeconds: hitterStartSeconds,
      duration,
      durationSeconds: duration,
      reelDuration: duration,
      status,
      caption: `${mood} ${combo} song reel`,
      hashtags: ["#SongReel", "#VerticalReel", "#PetReel", "#CoupleReel"],
      createdAt: initialIdea?.createdAt || now,
      updatedAt: now,
    };
  };

  const handleSaveDraft = async () => {
    try {
      setIsSaving(true);
      setSavedMessage("");
      await saveIdea(buildIdea("Draft"));
      setSavedMessage("Draft saved on this phone.");
    } catch (error) {
      console.log("Could not save draft", error);
      Alert.alert("Could not save", "Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  const handlePreview = async () => {
    if (!songUri) {
      Alert.alert(
        "Select song first",
        "Pick song file, then set hitter start second."
      );
      return;
    }

    try {
      setIsSaving(true);
      setSavedMessage("");

      const idea = buildIdea("Ready");
      await saveIdea(idea);

      const previewFunction =
        props.onPreview ||
        props.onOpenPreview ||
        props.onGenerate ||
        props.onCreatePreview ||
        props.onOpenIdea ||
        props.onSelectIdea;

      if (previewFunction) {
        previewFunction(idea);
        return;
      }

      if (props.navigation?.navigate) {
        props.navigation.navigate("Preview", { idea });
      }
    } catch (error) {
      console.log("Could not open preview", error);
      Alert.alert("Could not open preview", "Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={handleBack}
          activeOpacity={0.85}
        >
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>

        <Text style={styles.heading}>Create Song Reel</Text>
        <Text style={styles.subHeading}>
          Same faces. Mix-match pets. 45 to 60 second vertical reel.
        </Text>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Combo</Text>
          <View style={styles.comboGrid}>
            {COMBOS.map((item) => {
              const selected = combo === item.label;
              return (
                <TouchableOpacity
                  key={item.label}
                  style={[styles.comboCard, selected && styles.comboSelected]}
                  onPress={() => setCombo(item.label)}
                  activeOpacity={0.85}
                >
                  <Text style={styles.comboEmoji}>{item.emoji}</Text>
                  <Text
                    style={[
                      styles.comboLabel,
                      selected && styles.comboLabelSelected,
                    ]}
                  >
                    {item.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        <ChipSection title="Mood" options={MOODS} value={mood} onSelect={setMood} />
        <ChipSection
          title="Attire"
          options={ATTIRES}
          value={attire}
          onSelect={setAttire}
        />

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Song</Text>
          <TouchableOpacity
            style={styles.songButton}
            onPress={handlePickSong}
            disabled={isPickingSong}
            activeOpacity={0.88}
          >
            {isPickingSong ? (
              <ActivityIndicator color="#FFF7EA" />
            ) : (
              <Text style={styles.songButtonText}>
                {songName ? "🎵 Change Song" : "🎵 Pick Song File"}
              </Text>
            )}
          </TouchableOpacity>

          <View style={styles.songCard}>
            <Text style={styles.songName}>
              {songName || "No song selected"}
            </Text>
            <Text style={styles.songMeta}>
              {songName
                ? formatFileSize(songSize) || "Audio file ready"
                : "Pick MP3 or audio file from phone."}
            </Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Hitter Start</Text>
          <Text style={styles.helper}>
            Song ka best part kis second se start hota hai? Example chorus
            42 second par hai to 42 likho.
          </Text>
          <View style={styles.inputRow}>
            <TextInput
              style={styles.numberInput}
              value={hitterStart}
              onChangeText={(value) =>
                setHitterStart(value.replace(/[^0-9]/g, ""))
              }
              placeholder="0"
              placeholderTextColor="#9A8B7A"
              keyboardType="number-pad"
              maxLength={4}
              textAlign="center"
            />
            <Text style={styles.inputUnit}>seconds</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Reel Duration</Text>
          <View style={styles.chipWrap}>
            {DURATIONS.map((item) => {
              const selected = duration === item;
              return (
                <TouchableOpacity
                  key={item}
                  style={[styles.chip, selected && styles.chipSelected]}
                  onPress={() => setDuration(item)}
                  activeOpacity={0.85}
                >
                  <Text
                    style={[
                      styles.chipText,
                      selected && styles.chipTextSelected,
                    ]}
                  >
                    {item} sec
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        <View style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>Reel Plan</Text>
          <Text style={styles.summaryLine}>
            {selectedCombo.emoji} {combo}
          </Text>
          <Text style={styles.summaryLine}>
            💭 {mood} mood • 👕 {attire}
          </Text>
          <Text style={styles.summaryLine}>
            🎵 {songName || "Song not selected"}
          </Text>
          <Text style={styles.summaryLine}>
            🔥 Hitter start {hitterStartSeconds} sec • ⏱️ {duration} sec •
            9:16
          </Text>
          <Text style={styles.summaryLine}>
            🚫 No creator names in reel
          </Text>
        </View>

        {savedMessage ? (
          <Text style={styles.savedMessage}>{savedMessage}</Text>
        ) : null}

        <TouchableOpacity
          style={[styles.previewButton, isSaving && styles.disabled]}
          onPress={handlePreview}
          disabled={isSaving}
          activeOpacity={0.88}
        >
          <Text style={styles.previewText}>
            {isSaving ? "Please wait..." : "Save and Open Preview"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.draftButton, isSaving && styles.disabled]}
          onPress={handleSaveDraft}
          disabled={isSaving}
          activeOpacity={0.88}
        >
          <Text style={styles.draftText}>Save Draft</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#FFF7EA" },
  container: { padding: 20, paddingBottom: 40 },
  backButton: { alignSelf: "flex-start", borderRadius: 999, backgroundColor: "#FFFFFF", paddingHorizontal: 14, paddingVertical: 9 },
  backText: { fontSize: 14, fontWeight: "800", color: "#173F35" },
  heading: { marginTop: 20, fontSize: 30, fontWeight: "800", color: "#173F35" },
  subHeading: { marginTop: 8, fontSize: 15, lineHeight: 21, color: "#6B5D4F" },
  section: { marginTop: 26 },
  sectionTitle: { fontSize: 19, fontWeight: "800", color: "#173F35" },
  helper: { marginTop: 7, fontSize: 13, lineHeight: 19, color: "#6B5D4F" },
  comboGrid: { marginTop: 14, flexDirection: "row", flexWrap: "wrap", gap: 10 },
  comboCard: { width: "48%", minHeight: 96, borderRadius: 20, borderWidth: 1, borderColor: "#E0D2BC", backgroundColor: "#FFFFFF", padding: 14, alignItems: "center", justifyContent: "center" },
  comboSelected: { borderColor: "#173F35", backgroundColor: "#173F35" },
  comboEmoji: { fontSize: 27, textAlign: "center" },
  comboLabel: { marginTop: 9, fontSize: 13, fontWeight: "800", color: "#173F35", textAlign: "center" },
  comboLabelSelected: { color: "#FFF7EA" },
  chipWrap: { marginTop: 14, flexDirection: "row", flexWrap: "wrap", gap: 9 },
  chip: { borderRadius: 999, borderWidth: 1, borderColor: "#E0D2BC", backgroundColor: "#FFFFFF", paddingHorizontal: 15, paddingVertical: 10 },
  chipSelected: { borderColor: "#C96F4A", backgroundColor: "#C96F4A" },
  chipText: { fontSize: 13, fontWeight: "800", color: "#173F35" },
  chipTextSelected: { color: "#FFFFFF" },
  songButton: { marginTop: 14, borderRadius: 18, backgroundColor: "#173F35", paddingVertical: 16, alignItems: "center" },
  songButtonText: { fontSize: 16, fontWeight: "800", color: "#FFF7EA" },
  songCard: { marginTop: 12, borderRadius: 18, backgroundColor: "#FFFFFF", padding: 16 },
  songName: { fontSize: 15, fontWeight: "800", color: "#173F35" },
  songMeta: { marginTop: 6, fontSize: 13, color: "#6B5D4F" },
  inputRow: { marginTop: 14, flexDirection: "row", alignItems: "center", gap: 12 },
  numberInput: { width: 120, borderRadius: 16, borderWidth: 1, borderColor: "#E0D2BC", backgroundColor: "#FFFFFF", paddingHorizontal: 14, paddingVertical: 14, fontSize: 19, fontWeight: "800", color: "#173F35" },
  inputUnit: { fontSize: 15, fontWeight: "800", color: "#6B5D4F" },
  summaryCard: { marginTop: 28, borderRadius: 22, backgroundColor: "#173F35", padding: 19 },
  summaryTitle: { fontSize: 18, fontWeight: "800", color: "#F3C969" },
  summaryLine: { marginTop: 9, fontSize: 14, lineHeight: 20, fontWeight: "700", color: "#FFF7EA" },
  savedMessage: { marginTop: 16, fontSize: 14, fontWeight: "800", color: "#173F35", textAlign: "center" },
  previewButton: { marginTop: 20, borderRadius: 18, backgroundColor: "#C96F4A", paddingVertical: 17, alignItems: "center" },
  previewText: { fontSize: 16, fontWeight: "800", color: "#FFFFFF" },
  draftButton: { marginTop: 12, borderRadius: 18, borderWidth: 1, borderColor: "#173F35", backgroundColor: "#FFFFFF", paddingVertical: 16, alignItems: "center" },
  draftText: { fontSize: 16, fontWeight: "800", color: "#173F35" },
  disabled: { opacity: 0.55 },
});
