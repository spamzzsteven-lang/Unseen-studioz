import React, { useEffect, useRef, useState } from "react";
import {
  Alert,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import * as Clipboard from "expo-clipboard";
import { useAudioPlayer, useAudioPlayerStatus } from "expo-audio";

export default function PreviewScreen(props) {
  const idea = props.idea || props.draft || props.selectedIdea || {};

  const onBack = props.onBack || props.goBack || props.onClose;
  const onSave = props.onSave || props.onSaveIdea || props.saveIdea;

  const getValue = (...values) =>
    values.find(
      (value) => value !== undefined && value !== null && value !== ""
    );

  const combo = getValue(
    idea.combo,
    idea.series,
    props.combo,
    props.series,
    props.selectedCombo,
    props.selectedSeries,
    "Not selected"
  );

  const mood = getValue(
    idea.mood,
    props.mood,
    props.selectedMood,
    "Not selected"
  );

  const attire = getValue(
    idea.attire,
    props.attire,
    props.selectedAttire,
    "Not selected"
  );

  const songTitle = getValue(
    idea.songTitle,
    idea.title,
    props.songTitle,
    props.title,
    "Untitled song"
  );

  const bpm = getValue(idea.bpm, props.bpm, "Not set");

  const hitterLine = getValue(
    idea.hitterLine,
    idea.hitter,
    idea.lyricLine,
    props.hitterLine,
    props.hitter,
    "No hitter line added"
  );

  const hitterStart = getValue(
    idea.hitterStart,
    props.hitterStart,
    "Not set"
  );

  const songName = getValue(
    idea.songName,
    idea.fileName,
    idea.songFileName,
    props.songName,
    props.fileName,
    props.songFileName,
    "No song file selected"
  );

  const songUri = getValue(idea.songUri, props.songUri, null);
  const initialDuration =
    Number(
      getValue(
        idea.duration,
        idea.reelDuration,
        props.duration,
        props.reelDuration,
        45
      )
    ) === 60
      ? 60
      : 45;

  const [selectedDuration, setSelectedDuration] = useState(initialDuration);
  const [selectedCaptionIndex, setSelectedCaptionIndex] = useState(0);

  const player = useAudioPlayer(songUri ? { uri: songUri } : null);
  const status = useAudioPlayerStatus(player);
  const hasStartedPreviewRef = useRef(false);

  useEffect(() => {
    hasStartedPreviewRef.current = false;
  }, [songUri]);

  const getHitterStartSeconds = () => {
    if (typeof hitterStart === "number") {
      return Math.max(0, hitterStart);
    }

    const value = String(hitterStart).trim();

    if (!value || value.toLowerCase() === "not set") {
      return 0;
    }

    if (value.includes(":")) {
      const parts = value.split(":").map((part) => Number(part));

      if (parts.some((part) => Number.isNaN(part))) {
        return 0;
      }

      return Math.max(
        0,
        parts.reduce((total, part) => total * 60 + part, 0)
      );
    }

    const seconds = Number(value);
    return Number.isNaN(seconds) ? 0 : Math.max(0, seconds);
  };

  const hitterStartSeconds = getHitterStartSeconds();
  
const elapsedSeconds = Math.max(
    0,
    Math.min(
      selectedDuration,
      (status.currentTime || 0) - hitterStartSeconds
    )
  );

  const progressPercent =
    selectedDuration > 0
      ? Math.min(100, (elapsedSeconds / selectedDuration) * 100)
      : 0;

  useEffect(() => {
    if (!status.playing) return;

    const elapsed = (status.currentTime || 0) - hitterStartSeconds;

    if (elapsed >= selectedDuration) {
      player.pause();
      player.seekTo(hitterStartSeconds);
      hasStartedPreviewRef.current = false;
    }
  }, [
    status.currentTime,
    status.playing,
    selectedDuration,
    hitterStartSeconds,
    player,
  ]);

  const formatTime = (seconds) => {
    const safeSeconds = Math.max(0, Math.floor(seconds || 0));
    const minutes = Math.floor(safeSeconds / 60);
    const remainingSeconds = safeSeconds % 60;

    return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
  };

  const getSubjectText = () => {
    const value = String(combo).toLowerCase();

    if (value.includes("family")) return "the full family";
    if (value.includes("dog")) return "the dog";
    if (value.includes("cat")) return "the cat";
    return "the couple";
  };
  const getScenePlan = () => {
    const subject = getSubjectText();
    const marks =
      selectedDuration === 60
        ? [0, 5, 18, 35, 50, 60]
        : [0, 5, 15, 28, 40, 45];

    const items = [
      [
        "Hook",
        `Close-up of ${subject} in ${attire} look. Strong first expression to stop the scroll.`,
      ],
      [
        "Entry",
        `${subject} enters the scene with ${mood} mood. Slow camera push-in.`,
      ],
      [
        "Build",
        "Emotion builds with small movements, eye contact and background motion.",
      ],
      [
        "Hitter Moment",
        `Main line moment: "${hitterLine}". Biggest expression and camera move here.`,
      ],
      [
        "Loop Ending",
        "Soft ending pose that connects back to the first frame for replay loop.",
      ],
    ];

    return items.map(([title, description], index) => ({
      start: marks[index],
      end: marks[index + 1],
      title,
      description,
    }));
  };

  const scenePlan = getScenePlan();

  const activeSceneIndex = scenePlan.findIndex(
    (scene) =>
      elapsedSeconds >= scene.start &&
      (elapsedSeconds < scene.end || elapsedSeconds === selectedDuration)
  );
  const makeHashtag = (value) => {
    const cleanValue = String(value || "")
      .replace(/[^a-zA-Z0-9 ]/g, "")
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join("");

    return cleanValue ? `#${cleanValue}` : null;
  };

  const getHashtags = () => {
    const value = String(combo).toLowerCase();
    const hashtags = [
      "#Reels",
      "#TrendingReels",
      "#ViralReels",
      "#ReelsInstagram",
      "#FeelTheSong",
    ];

    if (value.includes("family")) {
      hashtags.push("#FamilyReels", "#PetFamily", "#DogLover", "#CatLover");
    } else if (value.includes("dog")) {
      hashtags.push("#DogReels", "#DogLover", "#PetReels", "#CuteDog");
    } else if (value.includes("cat")) {
      hashtags.push("#CatReels", "#CatLover", "#PetReels", "#CuteCat");
    } else {
      hashtags.push(
        "#CoupleGoals",
        "#LoveStory",
        "#RomanticReels",
        "#CoupleReels"
      );
    }

    const moodHashtag = makeHashtag(mood);
    const attireHashtag = makeHashtag(attire);
    const songHashtag = makeHashtag(songTitle);

    if (moodHashtag && mood !== "Not selected") hashtags.push(moodHashtag);
    if (attireHashtag && attire !== "Not selected") {
      hashtags.push(attireHashtag);
    }
    if (songHashtag && songTitle !== "Untitled song") {
      hashtags.push(songHashtag);
    }

    return [...new Set(hashtags)];
  };

  const hashtags = getHashtags();

  const captionOptions = [
    {
      title: "Emotional",
      text: `"${hitterLine}"\n\nSome feelings stay silent, but the heart understands everything. ❤️`,
    },
    {
      title: "Short Viral",
      text: `${mood} mood, ${attire} look, and this line on repeat. ✨`,
    },
    {
      title: "Story",
      text: "A small moment, a soft look, and a song that says it all. 🎧",
    },
  ];

  const selectedCaption =
    captionOptions[selectedCaptionIndex] || captionOptions[0];
  const fullCaption = `${selectedCaption.text}\n\n${hashtags.join(" ")}`;
  const exportSettings = {
    format: "9:16",
    width: 1080,
    height: 1920,
    fps: 30,
    duration: selectedDuration,
    audioStartSeconds: hitterStartSeconds,
    audioEndSeconds: hitterStartSeconds + selectedDuration,
    sceneCount: scenePlan.length,
    captionTitle: selectedCaption.title,
    watermarkEnabled: false,
  };

  const exportRows = [
    ["Format", exportSettings.format],
    ["Resolution", `${exportSettings.width} x ${exportSettings.height}`],
    ["FPS", `${exportSettings.fps}`],
    ["Duration", `${exportSettings.duration} sec`],
    [
      "Audio Trim",
      `${formatTime(exportSettings.audioStartSeconds)} - ${formatTime(
        exportSettings.audioEndSeconds
      )}`,
    ],
    ["Scenes", `${exportSettings.sceneCount}`],
    ["Caption", exportSettings.captionTitle],
    ["Watermark", exportSettings.watermarkEnabled ? "On" : "Off for now"],
  ];

  const handlePlayPreview = async () => {
    if (!songUri) return;

    if (status.playing) {
      player.pause();
      return;
    }

    if (!hasStartedPreviewRef.current || status.didJustFinish) {
      await player.seekTo(hitterStartSeconds);
      hasStartedPreviewRef.current = true;
    }

    player.play();
  };

  const handleScenePress = async (scene) => {
    if (!songUri) return;

    await player.seekTo(hitterStartSeconds + scene.start);
    hasStartedPreviewRef.current = true;
    player.play();
  };

  const handleSave = () => {
    if (!onSave) return;

    onSave({
      ...idea,
      combo,
      series: combo,
      mood,
      attire,
      songTitle,
      bpm,
      hitterLine,
      hitterStart,
      songName,
      songUri,
      duration: selectedDuration,
      reelDuration: selectedDuration,
      scenePlan,
      captionTitle: selectedCaption.title,
      caption: fullCaption,
      hashtags,
      exportSettings,
    });
  };

  const getPreviewEmoji = () => {
    const value = String(combo).toLowerCase();

    if (value.includes("dog") || value.includes("coco")) return "🐶";
    if (value.includes("cat") || value.includes("luna")) return "🐱";
    if (value.includes("family")) return "👨‍👩‍👧🐶🐱";
    return "💑";
  };
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.heading}>Reel Preview</Text>
        <Text style={styles.subHeading}>
          Check the look, mood and song before saving.
        </Text>

        <View style={styles.previewCard}>
          <Text style={styles.previewEmoji}>{getPreviewEmoji()}</Text>
          <Text style={styles.previewCombo}>{combo}</Text>
          <Text style={styles.previewMeta}>
            {mood} • {attire}
          </Text>

          <View style={styles.hitterBox}>
            <Text style={styles.hitterLabel}>Hitter Line</Text>
            <Text style={styles.hitterText}>"{hitterLine}"</Text>
            <Text style={styles.hitterStart}>Starts at: {hitterStart}</Text>
          </View>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoLabel}>Song</Text>
          <Text style={styles.infoValue}>{songTitle}</Text>

          <Text style={styles.infoLabel}>BPM</Text>
          <Text style={styles.infoValue}>{bpm}</Text>

          <Text style={styles.infoLabel}>Song File</Text>
          <Text style={styles.infoValue}>{songName}</Text>

          <Text style={styles.infoLabel}>Hitter Start</Text>
          <Text style={styles.infoValue}>
            {formatTime(hitterStartSeconds)} ({hitterStartSeconds} sec)
          </Text>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.sectionTitle}>Reel Duration</Text>
          <View style={styles.chipRow}>
            {[45, 60].map((item) => {
              const selected = selectedDuration === item;
              return (
                <TouchableOpacity
                  key={item}
                  style={[styles.chip, selected && styles.chipSelected]}
                  onPress={() => setSelectedDuration(item)}
                  activeOpacity={0.85}
                >
                  <Text
                    style={[styles.chipText, selected && styles.chipTextSelected]}
                  >
                    {item} sec
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
        <View style={styles.infoCard}>
          <Text style={styles.sectionTitle}>Audio Preview</Text>
          <TouchableOpacity
            style={[styles.primaryButton, !songUri && styles.disabled]}
            onPress={handlePlayPreview}
            disabled={!songUri}
            activeOpacity={0.88}
          >
            <Text style={styles.primaryButtonText}>
              {status.playing ? "⏸ Pause" : "▶ Play from hitter start"}
            </Text>
          </TouchableOpacity>
          <View style={styles.progressTrack}>
            <View
              style={[styles.progressFill, { width: `${progressPercent}%` }]}
            />
          </View>
          <Text style={styles.progressText}>
            {formatTime(elapsedSeconds)} / {formatTime(selectedDuration)}
          </Text>
          {!songUri ? (
            <Text style={styles.progressText}>No song file attached.</Text>
          ) : null}
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.sectionTitle}>Scene Plan</Text>
          {scenePlan.map((scene, index) => (
            <TouchableOpacity
              key={scene.title}
              style={[
                styles.sceneCard,
                index === activeSceneIndex && styles.sceneCardActive,
              ]}
              onPress={() => handleScenePress(scene)}
              activeOpacity={0.85}
            >
              <Text style={styles.sceneTime}>
                {formatTime(scene.start)} - {formatTime(scene.end)}
              </Text>
              <Text style={styles.sceneTitle}>{scene.title}</Text>
              <Text style={styles.sceneText}>{scene.description}</Text>
            </TouchableOpacity>
          ))}
        </View>
        <View style={styles.infoCard}>
          <Text style={styles.sectionTitle}>Caption</Text>
          <View style={styles.chipRow}>
            {captionOptions.map((option, index) => {
              const selected = selectedCaptionIndex === index;
              return (
                <TouchableOpacity
                  key={option.title}
                  style={[styles.chip, selected && styles.chipSelected]}
                  onPress={() => setSelectedCaptionIndex(index)}
                  activeOpacity={0.85}
                >
                  <Text
                    style={[styles.chipText, selected && styles.chipTextSelected]}
                  >
                    {option.title}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
          <Text style={styles.captionText}>{fullCaption}</Text>
          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={async () => {
              await Clipboard.setStringAsync(fullCaption);
              Alert.alert("Copied", "Caption and hashtags copied.");
            }}
            activeOpacity={0.88}
          >
            <Text style={styles.secondaryButtonText}>Copy Caption</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.sectionTitle}>Export Settings</Text>
          {exportRows.map(([label, value]) => (
            <View key={label} style={styles.exportRow}>
              <Text style={styles.exportLabel}>{label}</Text>
              <Text style={styles.exportValue}>{value}</Text>
            </View>
          ))}
        </View>

        {onSave ? (
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={handleSave}
            activeOpacity={0.88}
          >
            <Text style={styles.primaryButtonText}>Save Idea</Text>
          </TouchableOpacity>
        ) : null}

        {onBack ? (
          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={onBack}
            activeOpacity={0.88}
          >
            <Text style={styles.secondaryButtonText}>← Back</Text>
          </TouchableOpacity>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
            }
const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#FFF7EA" },
  container: { padding: 20, paddingBottom: 40 },
  heading: { fontSize: 30, fontWeight: "800", color: "#173F35" },
  subHeading: { marginTop: 8, fontSize: 15, lineHeight: 21, color: "#6B5D4F" },
  previewCard: { marginTop: 20, borderRadius: 26, backgroundColor: "#173F35", padding: 24, alignItems: "center" },
  previewEmoji: { fontSize: 52 },
  previewCombo: { marginTop: 12, fontSize: 22, fontWeight: "800", color: "#FFF7EA", textAlign: "center" },
  previewMeta: { marginTop: 6, fontSize: 14, fontWeight: "700", color: "#F3C969" },
  hitterBox: { marginTop: 18, alignSelf: "stretch", borderRadius: 18, backgroundColor: "rgba(255,247,234,0.12)", padding: 16 },
  hitterLabel: { fontSize: 12, fontWeight: "800", color: "#F3C969" },
  hitterText: { marginTop: 6, fontSize: 16, fontWeight: "700", color: "#FFF7EA" },
  hitterStart: { marginTop: 8, fontSize: 13, color: "#FFF7EA" },
  infoCard: { marginTop: 16, borderRadius: 22, backgroundColor: "#FFFFFF", padding: 18 },
  infoLabel: { marginTop: 10, fontSize: 12, fontWeight: "800", color: "#6B5D4F" },
  infoValue: { marginTop: 4, fontSize: 16, fontWeight: "800", color: "#173F35" },
  sectionTitle: { fontSize: 18, fontWeight: "800", color: "#173F35" },
  chipRow: { marginTop: 12, flexDirection: "row", flexWrap: "wrap", gap: 9 },
  chip: { borderRadius: 999, borderWidth: 1, borderColor: "#E0D2BC", backgroundColor: "#FFFFFF", paddingHorizontal: 15, paddingVertical: 10 },
  chipSelected: { borderColor: "#C96F4A", backgroundColor: "#C96F4A" },
  chipText: { fontSize: 13, fontWeight: "800", color: "#173F35" },
  chipTextSelected: { color: "#FFFFFF" },
  primaryButton: { marginTop: 14, borderRadius: 18, backgroundColor: "#C96F4A", paddingVertical: 16, alignItems: "center" },
  primaryButtonText: { fontSize: 16, fontWeight: "800", color: "#FFFFFF" },
  secondaryButton: { marginTop: 12, borderRadius: 18, borderWidth: 1, borderColor: "#173F35", backgroundColor: "#FFFFFF", paddingVertical: 15, alignItems: "center" },
  secondaryButtonText: { fontSize: 16, fontWeight: "800", color: "#173F35" },
  disabled: { opacity: 0.5 },
  progressTrack: { marginTop: 14, height: 8, borderRadius: 4, backgroundColor: "#E0D2BC", overflow: "hidden" },
  progressFill: { height: 8, backgroundColor: "#173F35" },
  progressText: { marginTop: 8, fontSize: 13, color: "#6B5D4F" },
  sceneCard: { marginTop: 12, borderRadius: 16, borderWidth: 1, borderColor: "#E0D2BC", padding: 14 },
  sceneCardActive: { borderColor: "#C96F4A", backgroundColor: "#FFF1EA" },
  sceneTime: { fontSize: 12, fontWeight: "800", color: "#C96F4A" },
  sceneTitle: { marginTop: 4, fontSize: 15, fontWeight: "800", color: "#173F35" },
  sceneText: { marginTop: 4, fontSize: 13, lineHeight: 19, color: "#6B5D4F" },
  captionText: { marginTop: 14, fontSize: 14, lineHeight: 20, color: "#173F35" },
  exportRow: { marginTop: 10, flexDirection: "row", justifyContent: "space-between" },
  exportLabel: { fontSize: 14, color: "#6B5D4F" },
  exportValue: { fontSize: 14, fontWeight: "800", color: "#173F35" },
});

