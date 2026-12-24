import { Tabs } from "expo-router";
import {
  House,
  CalendarDays,
  BookHeart,
  ChartNoAxesColumn,
  Sparkles,
} from "lucide-react-native";
import { muted, rose } from "../../ui";
const screens = [
  ["index", "Início", House],
  ["calendar", "Calendário", CalendarDays],
  ["diary", "Diário", BookHeart],
  ["data", "Dados", ChartNoAxesColumn],
  ["guide", "Guia", Sparkles],
] as const;
export default function Layout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: rose,
        tabBarInactiveTintColor: muted,
        tabBarStyle: { borderTopColor: "#F0E4EB", paddingTop: 5 },
        tabBarLabelStyle: { fontFamily: "Body", fontSize: 11 },
      }}
    >
      {screens.map(([name, title, Icon]) => (
        <Tabs.Screen
          key={name}
          name={name}
          options={{
            title,
            tabBarIcon: ({ color, focused }) => (
              <Icon size={23} strokeWidth={focused ? 2.5 : 1.8} color={color} />
            ),
          }}
        />
      ))}
    </Tabs>
  );
}
