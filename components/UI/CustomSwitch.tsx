import React, { useState } from "react";
import {
    Animated,
    StyleSheet,
    Text,
    TouchableWithoutFeedback,
    View,
} from "react-native";

interface CustomSwitchProps {
  value?: boolean;
  onValueChange?: (value: boolean) => void;
  activeColor?: string;
  inactiveColor?: string;
  thumbColor?: string;
  disabled?: boolean;
  width?: number;
  height?: number;
}

const CustomSwitch: React.FC<CustomSwitchProps> = ({
  value = false,
  onValueChange,
  activeColor = "#0e5219ff",
  inactiveColor = "#E5E5EA",
  thumbColor = "#FFFFFF",
  disabled = false,
  width = 62,
  height = 31,
}) => {
  const [isEnabled, setIsEnabled] = useState(value);
  const translateX = React.useRef(
    new Animated.Value(value ? width - height : 0),
  ).current;

  React.useEffect(() => {
    Animated.spring(translateX, {
      toValue: isEnabled ? width - height : 0,
      useNativeDriver: true,
      tension: 150,
      friction: 15,
    }).start();
  }, [isEnabled]);

  React.useEffect(() => {
    setIsEnabled(value);
  }, [value]);

  const toggleSwitch = () => {
    if (disabled) return;

    const newValue = !isEnabled;
    setIsEnabled(newValue);

    if (onValueChange) {
      onValueChange(newValue);
    }
  };

  const trackColor = isEnabled ? activeColor : inactiveColor;
  const borderRadius = height / 2;
  const thumbSize = height - 4;

  return (
    <TouchableWithoutFeedback onPress={toggleSwitch} disabled={disabled}>
      <View
        style={[
          styles.container,
          {
            width,
            height,
            borderRadius,
            backgroundColor: trackColor,
            opacity: disabled ? 0.6 : 1,
          },
        ]}
      >
        {/* Текст ON/OFF */}
        <View style={styles.textContainer}>
          <Text
            style={[
              styles.text,
              styles.onText,
              { opacity: isEnabled ? 1 : 0.3 },
            ]}
          >
            ON
          </Text>
          <Text
            style={[
              styles.text,
              styles.offText,
              { opacity: isEnabled ? 0.5 : 1 },
            ]}
          >
            OFF
          </Text>
        </View>

        {/* Ползунок */}
        <Animated.View
          style={[
            styles.thumb,
            {
              width: thumbSize,
              height: thumbSize,
              borderRadius: thumbSize / 2,
              backgroundColor: thumbColor,
              transform: [{ translateX }],
            },
          ]}
        >
          {/* Внутренняя тень/эффект на ползунке */}
          <View style={styles.thumbInner} />
        </Animated.View>

        {/* Внешняя тень/обводка */}
        <View style={[styles.border, { borderRadius }]} />
      </View>
    </TouchableWithoutFeedback>
  );
};

const styles = StyleSheet.create({
  container: {
    position: "relative",
    justifyContent: "center",
  },
  textContainer: {
    position: "absolute",
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    paddingHorizontal: 8,
  },
  text: {
    fontSize: 10,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  onText: {
    marginLeft: 2,
  },
  offText: {
    marginRight: 2,
  },
  thumb: {
    position: "absolute",
    top: 2,
    left: 2,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 3,
  },
  thumbInner: {
    width: "60%",
    height: "60%",
    borderRadius: 50,
    backgroundColor: "rgba(0, 0, 0, 0.05)",
  },
  border: {
    ...StyleSheet.absoluteFillObject,
    borderWidth: 1,
    borderColor: "rgba(0, 0, 0, 0.1)",
  },
});

export default CustomSwitch;
