import { Ionicons } from "@expo/vector-icons";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { Tabs } from "expo-router";
import { StyleSheet, Text } from "react-native";
import CustomTabBar from "../../components/CustomTabBar";

export default function TabLayout() {
  return (
    <Tabs
      tabBar={(props) => <CustomTabBar {...props} />}
      screenOptions={{
        tabBarActiveTintColor: "#00ccff",
        tabBarInactiveTintColor: "#b0c4cc",
        headerShown: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Главная",
          tabBarIcon: ({ focused, color, size }) => (
            <>
              <Ionicons
                name={focused ? "home" : "home-outline"}
                size={size}
                color={color}
              />
              <Text style={focused ? styles.titletextFocus : styles.titletext}>
                Главная
              </Text>
            </>
          ),
        }}
      />

      <Tabs.Screen
        name="agent"
        options={{
          title: "Поиск",
          tabBarIcon: ({ focused, color, size }) => (
            <>
              <MaterialCommunityIcons
                name={focused ? "robot-confused" : "robot-confused-outline"}
                size={size}
                color={color}
              />
              <Text style={focused ? styles.titletextFocus : styles.titletext}>
                ИИ-агент
              </Text>
            </>
          ),
        }}
      />

      <Tabs.Screen
        name="tasks"
        options={{
          title: "Задачи",
          tabBarIcon: ({ focused, color, size }) => (
            <>
              <Ionicons
                name={focused ? "calendar-sharp" : "calendar-outline"}
                size={size}
                color={color}
              />
              <Text style={focused ? styles.titletextFocus : styles.titletext}>
                Журнал
              </Text>
            </>
          ),
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: "Профиль",
          tabBarIcon: ({ focused, color, size }) => (
            <>
              <Ionicons
                name={focused ? "person" : "person-outline"}
                size={size}
                color={color}
              />
              <Text style={focused ? styles.titletextFocus : styles.titletext}>
                Профиль
              </Text>
            </>
          ),
        }}
      />

      <Tabs.Screen
        name="settings"
        options={{
          title: "Настройки",
          tabBarIcon: ({ focused, color, size }) => (
            <>
              <Ionicons
                name={focused ? "settings" : "settings-outline"}
                size={size}
                color={color}
              />
              <Text style={focused ? styles.titletextFocus : styles.titletext}>
                Настройки
              </Text>
            </>
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  titletext: {
    fontSize: 11,
    color: "#b0c4cc",
  },
  titletextFocus: {
    fontSize: 11,
    color: "#00ccff",
  },
});
