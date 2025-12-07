// Screens/Home.js
import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { BlurView } from "expo-blur";
import { Feather, Octicons, Ionicons } from "@expo/vector-icons";

const Tab = createBottomTabNavigator();

// ----------- TAB SCREENS -----------
function HomeTab() {
  return (
    <View style={styles.screen}>
      <Text style={styles.text}>Home</Text>
    </View>
  );
}

function CoursesTab() {
  return (
    <View style={styles.screen}>
      <Text style={styles.text}>Courses</Text>
    </View>
  );
}

function ResourcesTab() {
  return (
    <View style={styles.screen}>
      <Text style={styles.text}>Resources</Text>
    </View>
  );
}

function ProfileTab() {
  return (
    <View style={styles.screen}>
      <Text style={styles.text}>Profile</Text>
    </View>
  );
}

// ----------- MAIN HOME SCREEN (WITH TABS) -----------
export default function Home() {
  return (
    <Tab.Navigator
      id="HomeTabs" // ✅ fixes TS issues
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: false,

        tabBarIcon: ({ color }) => {
          if (route.name === "HomeTab") {
            return <Feather name="home" size={24} color={color} />;
          }
          if (route.name === "CoursesTab") {
            return <Feather name="book-open" size={24} color={color} />;
          }
          if (route.name === "ResourcesTab") {
            return (
              <Ionicons
                name="document-text-outline"
                size={24}
                color={color}
              />
            );
          }
          if (route.name === "ProfileTab") {
            return <Octicons name="person" size={24} color={color} />;
          }
          return null;
        },

        tabBarActiveTintColor: "#4A90E2",
        tabBarInactiveTintColor: "#8e8e93",

        tabBarStyle: {
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 60,
          borderTopLeftRadius: 30,
          borderTopRightRadius: 30,
          borderTopWidth: 0,
          backgroundColor: "transparent",
        },

        tabBarBackground: () => (
          <BlurView intensity={90} tint="light" style={styles.blurBg} />
        ),
      })}
    >
      <Tab.Screen name="HomeTab" component={HomeTab} />
      <Tab.Screen name="CoursesTab" component={CoursesTab} />
      <Tab.Screen name="ResourcesTab" component={ResourcesTab} />
      <Tab.Screen name="ProfileTab" component={ProfileTab} />
    </Tab.Navigator>
  );
}

// ----------- STYLES -----------
const styles = StyleSheet.create({
  blurBg: {
    ...StyleSheet.absoluteFillObject,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    overflow: "hidden",
  },
  screen: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    fontSize: 22,
    fontWeight: "600",
  },
});
