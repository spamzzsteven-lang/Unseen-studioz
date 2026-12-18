import React, { useState } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

export default function LoginScreen({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("Authorised access only");

  function handleLogin() {
    const cleanEmail = email.trim();

    if (!cleanEmail || !password) {
      setMessage("Enter email and password");
      return;
    }

    if (!cleanEmail.includes("@")) {
      setMessage("Enter a valid email");
      return;
    }

    if (password.length < 6) {
      setMessage("Password must be at least 6 characters");
      return;
    }

    setMessage("Login connection will be added later");
    if (onLogin) {
      onLogin(cleanEmail);
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.badge}>PRIVATE</Text>
        <Text style={styles.title}>Welcome Back</Text>
        <Text style={styles.subtitle}>
          Login to open your private reel studio.
        </Text>

        <Text style={styles.label}>Email</Text>
        <TextInput
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          placeholder="Enter your email"
          placeholderTextColor="#6F6F84"
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="email"
        />

        <Text style={styles.label}>Password</Text>
        <TextInput
          style={styles.input}
          value={password}
          onChangeText={setPassword}
          placeholder="Enter your password"
          placeholderTextColor="#6F6F84"
          secureTextEntry={!showPassword}
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="password"
        />

        <Pressable
          style={styles.showButton}
          onPress={() => setShowPassword(!showPassword)}
        >
          <Text style={styles.showButtonText}>
            {showPassword ? "Hide password" : "Show password"}
          </Text>
        </Pressable>

        <Pressable style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>Login</Text>
        </Pressable>

        <Text style={styles.message}>{message}</Text>
        <Text style={styles.note}>No public signup</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0B0B10",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  card: {
    width: "100%",
    backgroundColor: "#15151F",
    borderColor: "#262635",
    borderWidth: 1,
    borderRadius: 24,
    padding: 28,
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
    fontSize: 34,
    fontWeight: "800",
    marginTop: 20,
  },
  subtitle: {
    color: "#B8B8C7",
    fontSize: 16,
    lineHeight: 23,
    marginTop: 10,
    marginBottom: 24,
  },
  label: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "700",
    marginBottom: 8,
    marginTop: 14,
  },
  input: {
    backgroundColor: "#0B0B10",
    borderColor: "#2C2C3D",
    borderWidth: 1,
    borderRadius: 14,
    color: "#FFFFFF",
    fontSize: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  showButton: {
    alignSelf: "flex-end",
    paddingVertical: 10,
  },
  showButtonText: {
    color: "#E8B86D",
    fontSize: 14,
    fontWeight: "700",
  },
  button: {
    backgroundColor: "#E8B86D",
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: "center",
    marginTop: 8,
  },
  buttonText: {
    color: "#0B0B10",
    fontSize: 17,
    fontWeight: "800",
  },
  message: {
    color: "#B8B8C7",
    fontSize: 14,
    textAlign: "center",
    marginTop: 16,
  },
  note: {
    color: "#6F6F84",
    fontSize: 13,
    textAlign: "center",
    marginTop: 8,
  },
});
