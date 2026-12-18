import React, { useEffect, useState } from "react";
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
import * as SecureStore from "expo-secure-store";

const PIN_KEY = "unseen_studioz_private_pin";

export default function LoginScreen(props) {
  const onLogin =
    props.onLogin ||
    props.onContinue ||
    props.onSignIn ||
    props.goHome;

  const [mode, setMode] = useState("loading");
  const [pin, setPin] = useState("");
  const [firstPin, setFirstPin] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function checkPin() {
      try {
        const isAvailable = await SecureStore.isAvailableAsync();

        if (!isAvailable) {
          if (isMounted) {
            setMode("unavailable");
          }
          return;
        }

        const savedPin = await SecureStore.getItemAsync(PIN_KEY);

        if (isMounted) {
          setMode(savedPin ? "unlock" : "setup");
        }
      } catch (error) {
        console.log("Could not check private PIN", error);

        if (isMounted) {
          setMode("unavailable");
        }
      }
    }

    checkPin();

    return () => {
      isMounted = false;
    };
  }, []);

  const handlePinChange = (value) => {
    const onlyNumbers = value.replace(/[^0-9]/g, "").slice(0, 4);
    setPin(onlyNumbers);
  };

  const enterStudio = () => {
    if (onLogin) {
      onLogin();
    }
  };

  const handleSubmit = async () => {
    if (mode === "unavailable") {
      enterStudio();
      return;
    }

    if (pin.length !== 4) {
      Alert.alert("PIN incomplete", "Enter 4 digit PIN.");
      return;
    }

    if (mode === "setup") {
      setFirstPin(pin);
      setPin("");
      setMode("confirm");
      return;
    }

    if (mode === "confirm") {
      if (pin !== firstPin) {
        Alert.alert(
          "PIN not matching",
          "Create PIN again carefully."
        );
        setPin("");
        setFirstPin("");
        setMode("setup");
        return;
      }

      try {
        setIsSubmitting(true);
        await SecureStore.setItemAsync(PIN_KEY, pin);
        enterStudio();
      } catch (error) {
        console.log("Could not save private PIN", error);
        Alert.alert(
          "Could not save PIN",
          "Please try again."
        );
      } finally {
        setIsSubmitting(false);
      }

      return;
    }

    if (mode === "unlock") {
      try {
        setIsSubmitting(true);

        const savedPin = await SecureStore.getItemAsync(PIN_KEY);

        if (pin === savedPin) {
          enterStudio();
        } else {
          Alert.alert("Wrong PIN", "Try again bro.");
          setPin("");
        }
      } catch (error) {
        console.log("Could not unlock studio", error);
        Alert.alert("Could not unlock", "Please try again.");
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  const getTitle = () => {
    if (mode === "setup") return "Create Private PIN";
    if (mode === "confirm") return "Confirm PIN";
    if (mode === "unlock") return "Welcome Back";
    if (mode === "unavailable") return "Private Studio";
    return "Private Studio";
  };

  const getSubTitle = () => {
    if (mode === "setup") {
      return "Create 4 digit PIN for this phone only.";
    }

    if (mode === "confirm") {
      return "Enter same PIN one more time.";
    }

    if (mode === "unlock") {
      return "Enter PIN to open your studio.";
    }

    if (mode === "unavailable") {
      return "PIN lock will work in Android app build.";
    }

    return "Checking private lock...";
  };

  const getButtonText = () => {
    if (mode === "setup") return "Continue";
    if (mode === "confirm") return "Save PIN and Enter";
    if (mode === "unlock") return "Unlock Studio";
    return "Enter Studio";
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.heroCard}>
          <Text style={styles.heroEmoji}>🎬</Text>
          <Text style={styles.heroTitle}>Private Studio</Text>
          <Text style={styles.heroSubTitle}>
            Same faces. New song. New story.
          </Text>

          <View style={styles.heroPetRow}>
            <Text style={styles.heroPetEmoji}>💑</Text>
            <Text style={styles.heroPetEmoji}>🐶</Text>
            <Text style={styles.heroPetEmoji}>🐱</Text>
          </View>
        </View>

        <Text style={styles.heading}>{getTitle()}</Text>
        <Text style={styles.subHeading}>{getSubTitle()}</Text>

        {mode === "loading" ? (
          <View style={styles.loadingBox}>
            <ActivityIndicator size="large" color="#173F35" />
          </View>
        ) : (
          <>
            {mode !== "unavailable" ? (
              <>
                <View style={styles.pinDotsRow}>
                  {[0, 1, 2, 3].map((index) => (
                    <View
                      key={index}
                      style={[
                        styles.pinDot,
                        pin.length > index && styles.pinDotFilled,
                      ]}
                    />
                  ))}
                </View>

                <TextInput
                  style={styles.pinInput}
                  value={pin}
                  onChangeText={handlePinChange}
                  placeholder="Enter 4 digit PIN"
                  placeholderTextColor="#9A8B7A"
                  keyboardType="number-pad"
                  secureTextEntry
                  maxLength={4}
                  textAlign="center"
                />
              </>
            ) : null}

            <TouchableOpacity
              style={[
                styles.enterButton,
                isSubmitting && styles.disabledButton,
              ]}
              onPress={handleSubmit}
              disabled={isSubmitting}
              activeOpacity={0.88}
            >
              <Text style={styles.enterButtonText}>
                {isSubmitting ? "Please wait..." : getButtonText()}
              </Text>
            </TouchableOpacity>
          </>
        )}

        <View style={styles.rulesCard}>
          <Text style={styles.ruleText}>🔒 Private by default</Text>
          <Text style={styles.ruleText}>
            🚫 No creator names in reels
          </Text>
          <Text style={styles.ruleText}>
            🏷️ No watermark until you decide
          </Text>
          <Text style={styles.ruleText}>
            📱 Saved ideas stay on this phone for now
          </Text>
        </View>

        <Text style={styles.noteText}>
          Remember your PIN. Do not use bank PIN.
        </Text>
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
    paddingBottom: 38,
  },
  heroCard: {
    borderRadius: 28,
    backgroundColor: "#173F35",
    padding: 26,
    alignItems: "center",
  },
  heroEmoji: {
    fontSize: 52,
  },
  heroTitle: {
    marginTop: 14,
    fontSize: 32,
    fontWeight: "800",
    color: "#FFF7EA",
    textAlign: "center",
  },
  heroSubTitle: {
    marginTop: 8,
    fontSize: 16,
    fontWeight: "700",
    color: "#F3C969",
    textAlign: "center",
  },
  heroPetRow: {
    marginTop: 20,
    flexDirection: "row",
    gap: 14,
  },
  heroPetEmoji: {
    fontSize: 30,
  },
  heading: {
    marginTop: 28,
    fontSize: 28,
    fontWeight: "800",
    color: "#173F35",
    textAlign: "center",
  },
  subHeading: {
    marginTop: 8,
    fontSize: 15,
    lineHeight: 21,
    color: "#6B5D4F",
    textAlign: "center",
  },
  loadingBox: {
    marginTop: 34,
    alignItems: "center",
  },
  pinDotsRow: {
    marginTop: 28,
    flexDirection: "row",
    justifyContent: "center",
    gap: 14,
  },
  pinDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: "#173F35",
    backgroundColor: "transparent",
  },
  pinDotFilled: {
    backgroundColor: "#C96F4A",
    borderColor: "#C96F4A",
  },
  pinInput: {
    marginTop: 20,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#E0D2BC",
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 16,
    paddingVertical: 16,
    fontSize: 20,
    fontWeight: "800",
    letterSpacing: 6,
    color: "#173F35",
  },
  enterButton: {
    marginTop: 18,
    borderRadius: 18,
    backgroundColor: "#C96F4A",
    paddingVertical: 17,
    alignItems: "center",
  },
  disabledButton: {
    opacity: 0.55,
  },
  enterButtonText: {
    fontSize: 17,
    fontWeight: "800",
    color: "#FFFFFF",
  },
  rulesCard: {
    marginTop: 26,
    borderRadius: 20,
    backgroundColor: "#FFFFFF",
    padding: 18,
    gap: 12,
  },
  ruleText: {
    fontSize: 15,
    fontWeight: "700",
    color: "#173F35",
  },
  noteText: {
    marginTop: 16,
    fontSize: 13,
    lineHeight: 19,
    color: "#6B5D4F",
    textAlign: "center",
  },
});
