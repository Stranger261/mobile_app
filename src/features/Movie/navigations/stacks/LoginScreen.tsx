import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

const { width, height } = Dimensions.get("window");

const POSTER_URLS = [
  "https://image.tmdb.org/t/p/w500/1XDDXPXNn9fzdJGRJFAoXwMNJyF.jpg",
  "https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg",
  "https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg",
  "https://image.tmdb.org/t/p/w500/rktDFPbfHfUbArZ6OOOKsXcv0Bm.jpg",
  "https://image.tmdb.org/t/p/w500/d5NXSklXo0qyIYkgV94XAgMIckC.jpg",
  "https://image.tmdb.org/t/p/w500/iiZZdoQBEYBv6id8su7ImL0oCbD.jpg",
];

const PosterStrip = ({
  posters,
  offset,
  direction,
  animValue,
}: {
  posters: string[];
  offset: number;
  direction: 1 | -1;
  animValue: Animated.Value;
}) => {
  const translateY = animValue.interpolate({
    inputRange: [0, 1],
    outputRange: [0, direction * 80],
  });

  return (
    <Animated.View
      style={[
        styles.posterStrip,
        { left: offset },
        { transform: [{ translateY }] },
      ]}
    >
      {[...posters, ...posters].map((url, i) => (
        <View key={i} style={styles.posterCard}>
          <Image
            source={{ uri: url }}
            style={styles.posterImage}
            resizeMode="cover"
          />
        </View>
      ))}
    </Animated.View>
  );
};

const LoginScreen = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailFocused, setEmailFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);

  const scrollAnim = useRef(new Animated.Value(0)).current;
  const fadeIn = useRef(new Animated.Value(0)).current;
  const slideUp = useRef(new Animated.Value(40)).current;

  useEffect(() => {
    Animated.loop(
      Animated.timing(scrollAnim, {
        toValue: 1,
        duration: 18000,
        useNativeDriver: true,
      }),
    ).start();

    Animated.parallel([
      Animated.timing(fadeIn, {
        toValue: 1,
        duration: 900,
        delay: 300,
        useNativeDriver: true,
      }),
      Animated.timing(slideUp, {
        toValue: 0,
        duration: 800,
        delay: 300,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const strip1 = POSTER_URLS.slice(0, 3);
  const strip2 = POSTER_URLS.slice(3, 6);
  const strip3 = POSTER_URLS.slice(0, 3).reverse();

  return (
    <View style={styles.root}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="transparent"
        translucent
      />

      {/* Animated poster background */}
      <View style={styles.posterBg}>
        <PosterStrip
          posters={strip1}
          offset={0}
          direction={1}
          animValue={scrollAnim}
        />
        <PosterStrip
          posters={strip2}
          offset={width / 3}
          direction={-1}
          animValue={scrollAnim}
        />
        <PosterStrip
          posters={strip3}
          offset={(width / 3) * 2}
          direction={1}
          animValue={scrollAnim}
        />
      </View>

      {/* Dark cinematic overlay */}
      <View style={styles.overlay} />
      <View style={styles.overlayGradientTop} />
      <View style={styles.overlayGradientBottom} />

      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <Animated.View
          style={[
            styles.content,
            { opacity: fadeIn, transform: [{ translateY: slideUp }] },
          ]}
        >
          {/* Logo / Brand */}
          <View style={styles.brandContainer}>
            <View style={styles.logoMark}>
              <Text style={styles.logoSymbol}>▶</Text>
            </View>
            <Text style={styles.brandName}>SCENIX</Text>
            <Text style={styles.brandTagline}>Cinema Awaits</Text>
          </View>

          {/* Form */}
          <View style={styles.formCard}>
            <Text style={styles.formTitle}>Sign In</Text>

            <View
              style={[
                styles.inputWrapper,
                emailFocused && styles.inputWrapperFocused,
              ]}
            >
              <Text style={styles.inputIcon}>✉</Text>
              <TextInput
                style={styles.input}
                placeholder="Email address"
                placeholderTextColor="rgba(255,255,255,0.35)"
                value={email}
                onChangeText={setEmail}
                onFocus={() => setEmailFocused(true)}
                onBlur={() => setEmailFocused(false)}
                keyboardType="email-address"
                autoCapitalize="none"
                selectionColor="#E5C07B"
              />
            </View>

            <View
              style={[
                styles.inputWrapper,
                passwordFocused && styles.inputWrapperFocused,
              ]}
            >
              <Text style={styles.inputIcon}>🔒</Text>
              <TextInput
                style={styles.input}
                placeholder="Password"
                placeholderTextColor="rgba(255,255,255,0.35)"
                value={password}
                onChangeText={setPassword}
                onFocus={() => setPasswordFocused(true)}
                onBlur={() => setPasswordFocused(false)}
                secureTextEntry
                selectionColor="#E5C07B"
              />
            </View>

            <Pressable style={styles.forgotRow}>
              <Text style={styles.forgotText}>Forgot password?</Text>
            </Pressable>

            <Pressable
              style={({ pressed }) => [
                styles.loginBtn,
                pressed && styles.loginBtnPressed,
              ]}
            >
              <Text style={styles.loginBtnText}>Continue Watching</Text>
            </Pressable>

            <View style={styles.dividerRow}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>or</Text>
              <View style={styles.dividerLine} />
            </View>

            <Pressable
              style={({ pressed }) => [
                styles.socialBtn,
                pressed && styles.socialBtnPressed,
              ]}
            >
              <Text style={styles.socialBtnText}>G Continue with Google</Text>
            </Pressable>
          </View>

          {/* Sign up link */}
          <View style={styles.signupRow}>
            <Text style={styles.signupText}>New to Scenix? </Text>
            <Pressable>
              <Text style={styles.signupLink}>Create account</Text>
            </Pressable>
          </View>
        </Animated.View>
      </KeyboardAvoidingView>
    </View>
  );
};

const CARD_W = width / 3 - 12;
const CARD_H = CARD_W * 1.5;

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#0a0a0f",
  },
  posterBg: {
    ...StyleSheet.absoluteFillObject,
    flexDirection: "row",
  },
  posterStrip: {
    position: "absolute",
    top: -CARD_H,
    width: width / 3,
  },
  posterCard: {
    width: CARD_W,
    height: CARD_H,
    margin: 4,
    borderRadius: 8,
    overflow: "hidden",
    opacity: 0.75,
  },
  posterImage: {
    width: "100%",
    height: "100%",
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(8, 8, 16, 0.62)",
  },
  overlayGradientTop: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 220,
    backgroundColor: "rgba(8,8,16,0.7)",
  },
  overlayGradientBottom: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 300,
    backgroundColor: "rgba(8,8,16,0.85)",
  },
  keyboardView: {
    flex: 1,
    justifyContent: "flex-end",
  },
  content: {
    paddingHorizontal: 24,
    paddingBottom: Platform.OS === "ios" ? 48 : 32,
  },
  brandContainer: {
    alignItems: "center",
    marginBottom: 32,
  },
  logoMark: {
    width: 52,
    height: 52,
    borderRadius: 14,
    backgroundColor: "#E5C07B",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
    shadowColor: "#E5C07B",
    shadowOpacity: 0.5,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 4 },
    elevation: 10,
  },
  logoSymbol: {
    fontSize: 22,
    color: "#0a0a0f",
    marginLeft: 3,
  },
  brandName: {
    fontSize: 34,
    fontWeight: "900",
    color: "#FFFFFF",
    letterSpacing: 8,
    fontFamily: Platform.OS === "ios" ? "Georgia" : "serif",
  },
  brandTagline: {
    fontSize: 12,
    color: "#E5C07B",
    letterSpacing: 4,
    marginTop: 4,
    fontWeight: "500",
    textTransform: "uppercase",
  },
  formCard: {
    backgroundColor: "rgba(18, 18, 28, 0.82)",
    borderRadius: 20,
    padding: 24,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
  },
  formTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#FFFFFF",
    marginBottom: 20,
    fontFamily: Platform.OS === "ios" ? "Georgia" : "serif",
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.06)",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
    marginBottom: 12,
    paddingHorizontal: 14,
    height: 52,
  },
  inputWrapperFocused: {
    borderColor: "#E5C07B",
    backgroundColor: "rgba(229,192,123,0.07)",
  },
  inputIcon: {
    fontSize: 15,
    marginRight: 10,
    opacity: 0.6,
  },
  input: {
    flex: 1,
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "400",
  },
  forgotRow: {
    alignSelf: "flex-end",
    marginBottom: 20,
    marginTop: 4,
  },
  forgotText: {
    color: "#E5C07B",
    fontSize: 13,
    fontWeight: "500",
  },
  loginBtn: {
    backgroundColor: "#E5C07B",
    borderRadius: 12,
    height: 52,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#E5C07B",
    shadowOpacity: 0.35,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 4 },
    elevation: 8,
  },
  loginBtnPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.98 }],
  },
  loginBtnText: {
    color: "#0a0a0f",
    fontSize: 15,
    fontWeight: "800",
    letterSpacing: 0.5,
  },
  dividerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 18,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: "rgba(255,255,255,0.1)",
  },
  dividerText: {
    color: "rgba(255,255,255,0.3)",
    fontSize: 12,
    marginHorizontal: 12,
    fontWeight: "500",
  },
  socialBtn: {
    borderRadius: 12,
    height: 52,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.15)",
    backgroundColor: "rgba(255,255,255,0.04)",
  },
  socialBtnPressed: {
    opacity: 0.7,
  },
  socialBtnText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
    letterSpacing: 0.3,
  },
  signupRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 20,
  },
  signupText: {
    color: "rgba(255,255,255,0.45)",
    fontSize: 14,
  },
  signupLink: {
    color: "#E5C07B",
    fontSize: 14,
    fontWeight: "700",
  },
});

export default LoginScreen;
