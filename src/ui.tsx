import type { ReactNode } from "react";
import {
  Pressable,
  Text,
  View,
  ScrollView,
  StyleSheet,
  type TextStyle,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Svg, {
  Circle,
  Ellipse,
  G,
  Path,
  Defs,
  RadialGradient,
  Stop,
} from "react-native-svg";
import { groups } from "./model";
export const ink = "#39263f",
  rose = "#C23861",
  blush = "#FFE6ED",
  muted = "#76657A",
  base = "#FFF9FB",
  purple = "#805AA8";
export const s = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: 9 },
  between: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  wrap: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  card: {
    backgroundColor: "white",
    padding: 17,
    borderRadius: 24,
    gap: 12,
    borderWidth: 1,
    borderColor: "#F3E6ED",
  },
  center: { alignItems: "center", justifyContent: "center" },
  circle: {
    width: 43,
    height: 43,
    borderRadius: 24,
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#F1DFEA",
    justifyContent: "center",
    alignItems: "center",
  },
});
export function T({
  children,
  size = 15,
  color = ink,
  bold = false,
  style,
}: {
  children: ReactNode;
  size?: number;
  color?: string;
  bold?: boolean;
  style?: TextStyle;
}) {
  return (
    <Text
      style={[
        {
          fontFamily: bold ? "Heavy" : "Body",
          fontSize: size,
          color,
          letterSpacing: size > 20 ? -0.8 : 0,
        },
        style,
      ]}
    >
      {children}
    </Text>
  );
}
export function Page({
  title,
  children,
}: {
  title?: string;
  children: ReactNode;
}) {
  return (
    <SafeAreaView
      edges={["top", "left", "right"]}
      style={{ flex: 1, backgroundColor: base }}
    >
      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingTop: 12,
          paddingBottom: 40,
          gap: 16,
          width: "100%",
          maxWidth: 530,
          alignSelf: "center",
        }}
        showsVerticalScrollIndicator={false}
      >
        {title && (
          <T size={29} bold>
            {title}
          </T>
        )}
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}
export function Button({
  children,
  onPress,
  soft = false,
  disabled = false,
}: {
  children: ReactNode;
  onPress: () => void;
  soft?: boolean;
  disabled?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        s.row,
        s.center,
        {
          padding: 14,
          minHeight: 52,
          borderRadius: 28,
          backgroundColor: soft ? blush : rose,
          opacity: disabled ? 0.45 : pressed ? 0.75 : 1,
        },
      ]}
    >
      <T color={soft ? rose : "white"} size={16} bold>
        {children}
      </T>
    </Pressable>
  );
}
export function Chip({
  name,
  active,
  onPress,
}: {
  name: string;
  active: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: active }}
      onPress={onPress}
      style={[
        s.center,
        {
          minHeight: 43,
          paddingHorizontal: 15,
          backgroundColor: active ? rose : "#F8F2F8",
          borderRadius: 24,
        },
      ]}
    >
      <T size={14} bold={active} color={active ? "white" : ink}>
        {name}
      </T>
    </Pressable>
  );
}
export function Bloom({ size = 36 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 40 40">
      {["#F66788", "#FF98A9", "#E65485", "#B592DF", "#F98CA4", "#DA3767"].map(
        (c, i) => (
          <Ellipse
            key={c}
            cx={20}
            cy={10}
            rx={6.7}
            ry={9.5}
            fill={c}
            transform={"rotate(" + i * 60 + " 20 20)"}
          />
        ),
      )}
      <Circle cx={20} cy={20} r={5} fill="#FFF1CD" />
    </Svg>
  );
}
export function Moods({
  value,
  choose,
}: {
  value?: string;
  choose: (v: string) => void;
}) {
  return (
    <View style={s.between}>
      {groups.mood.map((v, i) => (
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ selected: v === value }}
          onPress={() => choose(v)}
          key={v}
          style={[
            s.center,
            {
              flex: 1,
              gap: 5,
              paddingVertical: 6,
              borderRadius: 18,
              backgroundColor: v === value ? blush : "transparent",
            },
          ]}
        >
          <Svg width={43} height={43} viewBox="0 0 44 44">
            <Circle
              cx="22"
              cy="22"
              r="21"
              fill={["#FFD57B", "#9BDECC", "#CAB7F3", "#9CCFF7", "#FF9C99"][i]}
            />
            <G fill="#EA777F" opacity=".5">
              <Ellipse cx="10" cy="26" rx="4" ry="2.6" />
              <Ellipse cx="34" cy="26" rx="4" ry="2.6" />
            </G>
            <G
              stroke="#4C3546"
              fill="none"
              strokeLinecap="round"
              strokeWidth={2.2}
            >
              <Path
                d={
                  [
                    "M11 20q3-6 6 0 M27 20q3-6 6 0",
                    "M11 18q3 5 6 0 M27 18q3 5 6 0",
                    "M11 20h6 M27 20h6",
                    "M14 18v3 M30 18v3",
                    "M11 15l6 3 M33 15l-6 3 M15 20v1 M29 20v1",
                  ][i]
                }
              />
              <Path
                d={
                  [
                    "M16 26q6 10 12 0",
                    "M18 26q4 5 8 0",
                    "M20 28h4",
                    "M18 30q4-6 8 0",
                    "M18 29q4-4 8 0",
                  ][i]
                }
              />
            </G>
          </Svg>
          <T size={12} bold={v === value}>
            {v}
          </T>
        </Pressable>
      ))}
    </View>
  );
}
export function Dial({
  day,
  length,
  children,
}: {
  day: number;
  length: number;
  children: ReactNode;
}) {
  const angle = 360 * Math.min(Math.max(day - 1, 0) / length, 0.997);
  return (
    <View style={[s.center, { height: 270, marginHorizontal: -18 }]}>
      <Svg width="100%" height="100%" viewBox="0 0 380 280">
        <Defs>
          <RadialGradient id="a">
            <Stop offset="0" stopColor="#fff" />
            <Stop offset="1" stopColor="#FFE9F1" />
          </RadialGradient>
        </Defs>
        {["translate(1 12)", "translate(379 -5) scale(-1 1)"].map((t, i) => (
          <G key={t} transform={t} fill={i ? "#DCD0F3" : "#FFD2DA"}>
            <Path
              d="M90 242 Q26 196 30 105"
              stroke={i ? "#BEA9D9" : "#F6B1C3"}
              strokeWidth="2"
              fill="none"
            />
            <Path d="M31 130Q-5 100 24 60Q44 98 31 130M33 146Q35 100 67 103Q67 135 33 146M41 177Q5 168 3 132Q34 137 41 177M51 195Q39 156 69 142Q81 169 51 195M77 230Q26 228 17 192Q52 190 77 230" />
            <Circle cx="52" cy="58" r="4" />
            <Circle cx="18" cy="181" r="3" />
            <Path d="M70 28q0 12 11 12q-11 0-11 12q0-12-11-12q11 0 11-12" />
          </G>
        ))}
        <Circle cx={190} cy={140} r={126} fill="url(#a)" />
        {["#FA7799", "#FBB8CA", "#9ADACE", "#C6ADF0"].map((color, i) => {
          const start = [0, 67, 141, 208, 360];
          const arc = ((start[i + 1] - start[i] - 10) * Math.PI) / 180;
          return (
            <Path
              key={i}
              d={
                "M190 22 A118 118 0 0 1 " +
                (190 + 118 * Math.sin(arc)) +
                " " +
                (140 - 118 * Math.cos(arc))
              }
              transform={"rotate(" + (start[i] + 5) + " 190 140)"}
              stroke={color}
              strokeWidth={15}
              fill="none"
              strokeLinecap="round"
            />
          );
        })}
        {Array.from({ length: Math.min(length, 60) }, (_, i) => (
          <Circle
            key={i}
            cx={190}
            cy={40}
            r={i % 7 === 0 ? 2.6 : 1.6}
            fill="#C59BB4"
            transform={
              "rotate(" + (360 * i) / Math.min(length, 60) + " 190 140)"
            }
          />
        ))}
        {day > 0 && (
          <Circle
            cx={190}
            cy={22}
            r={10}
            fill={rose}
            stroke="white"
            strokeWidth={4}
            transform={"rotate(" + angle + " 190 140)"}
          />
        )}
      </Svg>
      <View style={[StyleSheet.absoluteFill, s.center, { gap: 2 }]}>
        {children}
      </View>
    </View>
  );
}
