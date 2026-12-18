import React, { useEffect, useRef, useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useAudioPlayer, useAudioPlayerStatus } from "expo-audio";
import * as Clipboard from "expo-clipboard";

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
  const [captionCopied, setCaptionCopied] = useState(false);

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

    if (selectedDuration === 60) {
      return [
        {
          start: 0,
          end: 5,
          title: "Hook",
          description: `Close-up of ${subject} in ${attire} look. Strong first expression to stop the scroll.`,
        },
        {
          start: 5,
          end: 18,
          title: "Entry",
          description: `${subject} enters the scene with ${mood} mood. Slow camera push-in.`,
        },
        {
          start: 18,
          end: 35,
          title: "Build",
          description:
            "Emotion builds with small movements, eye contact and background motion.",
        },
        {
          start: 35,
          end: 50,
          title: "Hitter Moment",
          description: `Main line moment: "${hitterLine}". Biggest expression and camera move here.`,
        },
        {
          start: 50,
          end: 60,
          title: "Loop Ending",
          description:
            "Soft ending pose that connects back to the first frame for replay loop.",
        },
      ];
    }

    return [
      {
        start: 0,
        end: 5,
        title: "Hook",
        description: `Close-up of ${subject} in ${attire} look. Strong first expression to stop the scroll.`,
      },
      {
        start: 5,
        end: 15,
        title: "Entry",
        description: `${subject} enters the scene with ${mood} mood. Slow camera push-in.`,
      },
      {
        start: 15,
        end: 28,
        title: "Build",
        description:
          "Emotion builds with small movements, eye contact and background motion.",
      },
      {
        start: 28,
        end: 40,
        title: "Hitter Moment",
        description: `Main line moment: "${hitterLine}". Biggest expression and camera move here.`,
      },
      {
        start: 40,
        end: 45,
        title: "Loop Ending",
        description:
          "Soft ending pose that connects back to the first frame for replay loop.",
      },
    ];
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

  const getCaptionOptions = () => [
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

  const captionOptions = getCaptionOptions();
  const selectedCaption =
    captionOptions[selectedCaptionIndex] || captionOptions[0];
  const fullCaption = `${selectedCaption.text}\n\n${hashtags.join(" ")}`;

  useEffect(() => {
    setCaptionCopied(false);
  }, [fullCaption]);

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

  const handleCopyCaption = async () => {
    await Clipboard.setStringAsync(fullCaption);
    setCaptionCopied(true);

    setTimeout(() => {
      setCaptionCopied(false);
    }, 2000);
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
            <Text style={styles.hitterStart}>
              Starts at: {hitterStart}
            </Text>
          </View>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoLabel}>Song</Text>
          <Text style={styles.infoValue}>{songTitle}</Text>

          <Text style={styles.infoLabel}>BPM</Text>
          <Text style={styles.infoValue}>{bpm}</Text>

          <Text style={styles.infoLabel}>Song File</Text>
          <Text style={styles.infoValue}>{songName}</Text>
        </View>

        <Text style={styles.sectionLabel}>Reel Length</Text>

        <View style={styles.durationRow}>
          {[45, 60].map((duration) => {
            const isSelected = selectedDuration === duration;

            return (
              <TouchableOpacity
                key={duration}
                style={[
                  styles.durationButton,
                  isSelected && styles.durationButtonSelected,
                ]}
                onPress={() => setSelectedDuration(duration)}
              >
                <Text
                  style={[
                    styles.durationButtonText,
                    isSelected && styles.durationButtonTextSelected,
                  ]}
                >
                  {duration} sec
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <TouchableOpacity
          style={[
            styles.playButton,
            !songUri && styles.disabledButton,
          ]}
          onPress={handlePlayPreview}
          disabled={!songUri}
        >
          <Text style={styles.playButtonText}>
            {!songUri
              ? "No Song Selected"
              : status.playing
              ? "Pause Preview"
              : "Play Preview"}
          </Text>
        </TouchableOpacity>

        <View style={styles.progressTrack}>
          <View
            style={[
              styles.progressFill,
              { width: `${progressPercent}%` },
            ]}
          />
        </View>

        <View style={styles.timeRow}>
          <Text style={styles.timeText}>
            {formatTime(elapsedSeconds)}
          </Text>
          <Text style={styles.timeText}>
            {formatTime(selectedDuration)}
          </Text>
        </View>

        <Text style={styles.sectionLabel}>Scene Plan</Text>
        <Text style={styles.sectionHint}>
          Tap a scene to play from there.
        </Text>

        {scenePlan.map((scene, index) => {
          const isActive = index === activeSceneIndex;

          return (
            <TouchableOpacity
              key={`${scene.title}-${scene.start}`}
              style={[
                styles.sceneCard,
                isActive && styles.sceneCardActive,
                !songUri && styles.disabledButton,
              ]}
              onPress={() => handleScenePress(scene)}
              disabled={!songUri}
            >
              <View style={styles.sceneHeader}>
                <Text
                  style={[
                    styles.sceneTitle,
                    isActive && styles.sceneTitleActive,
                  ]}
                >
                  {index + 1}. {scene.title}
                </Text>
                <Text
                  style={[
                    styles.sceneTime,
                    isActive && styles.sceneTimeActive,
                  ]}
                >
                  {formatTime(scene.start)} - {formatTime(scene.end)}
                </Text>
              </View>

              <Text
                style={[
                  styles.sceneDescription,
                  isActive && styles.sceneDescriptionActive,
                ]}
              >
                {scene.description}
              </Text>
            </TouchableOpacity>
          );
        })}

        <Text style={styles.sectionLabel}>Caption Options</Text>

        {captionOptions.map((caption, index) => {
          const isSelected = index === selectedCaptionIndex;

          return (
            <TouchableOpacity
              key={caption.title}
              style={[
                styles.captionCard,
                isSelected && styles.captionCardSelected,
              ]}
              onPress={() => setSelectedCaptionIndex(index)}
            >
              <Text
                style={[
                  styles.captionTitle,
                  isSelected && styles.captionTitleSelected,
                ]}
              >
                {caption.title}
              </Text>
              <Text
                style={[
                  styles.captionText,
                  isSelected && styles.captionTextSelected,
                ]}
              >
                {caption.text}
              </Text>
            </TouchableOpacity>
          );
        })}

        <View style={styles.fullCaptionBox}>
          <Text style={styles.fullCaptionLabel}>Selected Caption</Text>
          <Text style={styles.fullCaptionText}>{fullCaption}</Text>
        </View>

        <TouchableOpacity
          style={styles.copyButton}
          onPress={handleCopyCaption}
        >
          <Text style={styles.copyButtonText}>
            {captionCopied ? "Copied ✓" : "Copy Caption"}
          </Text>
        </TouchableOpacity>

        <Text style={styles.sectionLabel}>Export Plan</Text>

        <View style={styles.exportCard}>
          {exportRows.map(([label, value]) => (
            <View key={label} style={styles.exportRow}>
              <Text style={styles.exportLabel}>{label}</Text>
              <Text style={styles.exportValue}>{value}</Text>
            </View>
          ))}
        </View>

        {onSave ? (
          <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
            <Text style={styles.saveButtonText}>Save Idea</Text>
          </TouchableOpacity>
        ) : null}

        {onBack ? (
          <TouchableOpacity style={styles.backButton} onPress={onBack}>
            <Text style={styles.backButtonText}>Back</Text>
          </TouchableOpacity>
        ) : null}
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
    paddingBottom: 36,
  },
  heading: {
    fontSize: 30,
    fontWeight: "800",
    color: "#173F35",
  },
  subHeading: {
    marginTop: 6,
    marginBottom: 20,
    fontSize: 15,
    color: "#6B5D4F",
  },
  previewCard: {
    minHeight: 430,
    borderRadius: 28,
    backgroundColor: "#173F35",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  previewEmoji: {
    fontSize: 74,
    marginBottom: 18,
  },
  previewCombo: {
    fontSize: 28,
    fontWeight: "800",
    color: "#FFF7EA",
    textAlign: "center",
  },
  previewMeta: {
    marginTop: 8,
    fontSize: 16,
    color: "#F3C969",
    textAlign: "center",
  },
  hitterBox: {
    width: "100%",
    marginTop: 28,
    borderRadius: 18,
    backgroundColor: "rgba(255, 247, 234, 0.12)",
    padding: 16,
  },
  hitterLabel: {
    fontSize: 12,
    fontWeight: "800",
    color: "#F3C969",
    textTransform: "uppercase",
  },
  hitterText: {
    marginTop: 8,
    fontSize: 20,
    fontWeight: "700",
    color: "#FFFFFF",
    lineHeight: 27,
  },
  hitterStart: {
    marginTop: 10,
    fontSize: 14,
    color: "#E8DCC8",
  },
  infoCard: {
    marginTop: 18,
    borderRadius: 22,
    backgroundColor: "#FFFFFF",
    padding: 18,
  },
  infoLabel: {
    marginTop: 12,
    fontSize: 12,
    fontWeight: "800",
    color: "#C96F4A",
    textTransform: "uppercase",
  },
  infoValue: {
    marginTop: 4,
    fontSize: 17,
    fontWeight: "700",
    color: "#173F35",
  },
  sectionLabel: {
    marginTop: 22,
    marginBottom: 10,
    fontSize: 13,
    fontWeight: "800",
    color: "#173F35",
    textTransform: "uppercase",
  },
  sectionHint: {
    marginTop: -4,
    marginBottom: 12,
    fontSize: 14,
    color: "#6B5D4F",
  },
  durationRow: {
    flexDirection: "row",
    gap: 12,
  },
  durationButton: {
    flex: 1,
    borderRadius: 16,
    borderWi
