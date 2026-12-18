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
         
