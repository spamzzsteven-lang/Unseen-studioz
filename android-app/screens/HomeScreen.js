import React, { useMemo, useState } from "react";
import {
  Alert,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const FILTERS = [
  { id: "all", label: "All" },
  { id: "couple", label: "Couple" },
  { id: "dogs", label: "Dogs" },
  { id: "cats", label: "Cats" },
  { id: "family", label: "Family" },
];

export default function HomeScreen(props) {
  const savedIdeas = props.savedIdeas || props.ideas || [];

  const onCreate =
    props.onCreateReel || props.onCreate || props.onNewReel;

  const onOpenIdea =
    props.onOpenIdea || props.onSelectIdea || props.onPreviewIdea;

  const onDeleteIdea = props.onDeleteIdea || props.onRemoveIdea;
  const onLogout = props.onLogout;

  const [selectedFilter, setSelectedFilter] = useState("all");

  const getCombo = (idea) =>
    idea.combo || idea.series || "Reel Idea";

  const getEmoji = (idea) => {
    const value = getCombo(idea).toLowerCase();

    if (value.includes("family")) return "🏡";
    if (value.includes("dog") && value.includes("cat")) return "🐶🐱";
    if (
      value.includes("dog") ||
      value.includes("husky") ||
      value.includes("golden")
    ) {
      return "🐶";
    }
    if (value.includes("cat")) return "🐱";
    return "💑";
  };

  const matchesFilter = (idea, filterId) => {
    if (filterId === "all") return true;

    const value = getCombo(idea).toLowerCase();

    if (filterId === "family") {
      return value.includes("family");
    }

    if (filterId === "dogs") {
      return (
        value.includes("dog") ||
        value.includes("husky") ||
        value.includes("golden") ||
        value.includes("family")
      );
    }

    if (filterId === "cats") {
      return value.includes("cat") || value.includes("family");
    }

    if (filterId === "couple") {
      return (
        value.includes("couple") ||
        (!value.includes("dog") &&
          !value.includes("cat") &&
          !value.includes("family"))
      );
    }

    return true;
  };

  const filteredIdeas = useMemo(
    () =>
      savedIdeas.filter((idea) =>
        matchesFilter(idea, selectedFilter)
      ),
    [savedIdeas, selectedFilter]
 
