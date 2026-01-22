import {
    AudioModule,
    setAudioModeAsync
} from "expo-audio";
import React, { useRef, useState } from "react";
import {
    Alert,
    Animated,
    Easing,
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    Vibration,
    View,
} from "react-native";

export function MicroButton() {
  const [recOn, setRecOn] = useState<boolean>(false);
  const [isPressed, setIsPressed] = useState<boolean>(false);
  const [isHoldRecording, setIsHoldRecording] = useState<boolean>(false);
  const [lastTapTime, setLastTapTime] = useState<number>(0);

  const scaleAnim = useRef(new Animated.Value(1)).current;
  const pulseAnim = useRef(new Animated.Value(0)).current;
  const glowAnim = useRef(new Animated.Value(0)).current;
  const pressPulseAnim = useRef(new Animated.Value(0)).current;

  // Анимация нажатия
  const animatePressIn = () => {
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 0.9,
        useNativeDriver: true,
        friction: 3,
      }),
      Animated.timing(glowAnim, {
        toValue: 1,
        duration: 200,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }),
    ]).start();
  };

  const animatePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
      friction: 6,
    }).start();
  };

  // Мерцание при нажатии (когда просто нажали, но запись еще не идет)
  const startPressPulse = () => {
    pressPulseAnim.setValue(0);
    Animated.loop(
      Animated.sequence([
        Animated.timing(pressPulseAnim, {
          toValue: 0.6,
          duration: 800,
          easing: Easing.out(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(pressPulseAnim, {
          toValue: 0.2,
          duration: 800,
          easing: Easing.in(Easing.ease),
          useNativeDriver: true,
        }),
      ]),
    ).start();
  };

  const stopPressPulse = () => {
    Animated.timing(pressPulseAnim, {
      toValue: 0,
      duration: 200,
      easing: Easing.out(Easing.ease),
      useNativeDriver: true,
    }).start();
  };

  // Пульсация при записи
  React.useEffect(() => {
    if (recOn) {
      Vibration.vibrate(50);

      const pulseAnimation = Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 1000,
            easing: Easing.out(Easing.ease),
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 0,
            duration: 1000,
            easing: Easing.in(Easing.ease),
            useNativeDriver: true,
          }),
        ]),
      );
      pulseAnimation.start();

      return () => {
        pulseAnimation.stop();
        pulseAnim.setValue(0);
      };
    } else {
      glowAnim.setValue(0);
      pressPulseAnim.setValue(0);
    }
  }, [recOn]);

  React.useEffect(() => {
    (async () => {
      const status = await AudioModule.requestRecordingPermissionsAsync();
      if (!status.granted) {
        Alert.alert("Permission to access microphone was denied");
      }

      setAudioModeAsync({
        playsInSilentMode: true,
        allowsRecording: true,
      });
    })();
  }, []);

  // Обработчик нажатия (вход)
  const handlePressIn = () => {
    setIsPressed(true);
    animatePressIn();

    // Если запись еще не идет, запускаем мерцание
    if (!recOn) {
      startPressPulse();
    }
  };

  // Обработчик отпускания
  const handlePressOut = () => {
    setIsPressed(false);
    animatePressOut();
    stopPressPulse();

    // Если это была запись удержанием - останавливаем
    if (isHoldRecording) {
      setIsHoldRecording(false);
      setRecOn(false);
      Vibration.vibrate(100); // Вибрация остановки
    }
  };

  const handlePress = () => {
    const currentTime = Date.now();
    const timeDiff = currentTime - lastTapTime;

    if (timeDiff < 500 && recOn) {
      return;
    }

    setLastTapTime(currentTime);

    if (isHoldRecording) return;

    if (!recOn) {
      setRecOn(true);
      stopPressPulse();
    } else {
      setRecOn(false);
      Vibration.vibrate(100);
    }
  };

  // Обработчик долгого нажатия
  const handleLongPress = () => {
    setIsHoldRecording(true);
    setRecOn(true);
    stopPressPulse();
    // startRecording();
  };

  const getButtonColor = () => {
    if (recOn) return isHoldRecording ? "#FF6B6B" : "#FF3B30";
    if (isPressed) return "#FF9500";
    return "#2a2a41ff";
  };

  const getBorderColor = () => {
    if (recOn) return isHoldRecording ? "#FF8A80" : "#FF453A";
    if (isPressed) return "#FF9F0A";
    return "#1b2236ff";
  };

  const getHintText = () => {
    if (recOn) {
      return isHoldRecording
        ? "Идет запись... отпустите для остановки"
        : "Идет запись... нажмите еще раз для остановки";
    }

    if (isPressed) {
      return "Удерживайте для записи или отпустите для начала записи";
    }

    return "Нажмите для начала записи или удерживайте";
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        activeOpacity={1}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        onPress={handlePress}
        delayLongPress={400}
        onLongPress={handleLongPress}
      >
        <Animated.View
          style={[
            styles.buttonContainer,
            {
              backgroundColor: getButtonColor(),
              borderColor: getBorderColor(),
              transform: [{ scale: scaleAnim }],
              shadowColor: recOn ? "#FF3B30" : isPressed ? "#FF9500" : "#000",
              shadowOpacity: recOn ? 0.5 : isPressed ? 0.4 : 0.3,
            },
          ]}
        >
          {isPressed && !recOn && (
            <Animated.View
              style={[
                styles.pressGlow,
                {
                  opacity: pressPulseAnim,
                  backgroundColor: "#FF9500",
                },
              ]}
            />
          )}

          {/* Свечение при нажатии */}
          <Animated.View
            style={[
              styles.glowEffect,
              {
                opacity: glowAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0, 0.3],
                }),
                transform: [
                  {
                    scale: glowAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: [1, 1.2],
                    }),
                  },
                ],
              },
            ]}
          />

          {/* Внутренний круг */}
          <View style={styles.innerCircle}>
            <Image
              style={styles.microphoneImage}
              source={require("../../assets/images/mic.png")}
              resizeMode="contain"
            />
          </View>

          {/* Волны при записи */}
          {recOn && (
            <View style={styles.wavesContainer}>
              {[1, 2, 3].map((i) => (
                <Animated.View
                  key={i}
                  style={[
                    styles.wave,
                    {
                      backgroundColor: getBorderColor(),
                      transform: [
                        {
                          scale: pulseAnim.interpolate({
                            inputRange: [0, 1],
                            outputRange: [1, 1.5 + i * 0.1],
                          }),
                        },
                      ],
                      opacity: pulseAnim.interpolate({
                        inputRange: [0, 1],
                        outputRange: [0.3, 0],
                      }),
                    },
                  ]}
                />
              ))}
            </View>
          )}
        </Animated.View>
      </TouchableOpacity>

      {/* Подсказка */}
      <View style={styles.hintContainer}>
        <Text style={styles.hintText}>{getHintText()}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  buttonContainer: {
    width: 150,
    height: 150,
    borderRadius: 100,
    borderWidth: 3,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    overflow: "visible",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 8,
  },

  pressGlow: {
    position: "absolute",
    width: 180,
    height: 180,
    borderRadius: 90,
    opacity: 0,
  },

  glowEffect: {
    position: "absolute",
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: "#00CCFF",
  },

  innerCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "rgba(0, 0, 0, 0.2)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "rgba(255, 255, 255, 0.1)",
    position: "relative",
  },

  microphoneImage: {
    width: 60,
    height: 60,
  },

  wavesContainer: {
    position: "absolute",
    width: "100%",
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
  },

  wave: {
    position: "absolute",
    width: 150,
    height: 150,
    borderRadius: 75,
  },

  hintContainer: {
    marginTop: 30,
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: "rgba(42, 42, 65, 0.7)",
    borderRadius: 20,
    alignItems: "center",
    minWidth: 250,
  },

  hintText: {
    color: "#CCCCCC",
    fontSize: 14,
    textAlign: "center",
    fontWeight: "500",
    lineHeight: 20,
  },

  modeHint: {
    marginTop: 8,
    paddingHorizontal: 12,
    paddingVertical: 4,
    backgroundColor: "rgba(0, 0, 0, 0.3)",
    borderRadius: 10,
  },

  modeHintText: {
    color: "#AAAAAA",
    fontSize: 11,
    fontWeight: "500",
  },
});
