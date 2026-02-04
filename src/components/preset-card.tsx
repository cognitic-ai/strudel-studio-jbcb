import { Pressable, Text, View } from "react-native";
import { SymbolView } from "expo-symbols";
import colors from "./colors";
import { PatternPreset } from "./pattern-presets";

interface PresetCardProps {
  preset: PatternPreset;
  isSelected: boolean;
  onPress: () => void;
}

export default function PresetCard({
  preset,
  isSelected,
  onPress,
}: PresetCardProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => ({
        backgroundColor: isSelected
          ? colors.systemBlue
          : pressed
          ? colors.tertiarySystemBackground
          : colors.secondarySystemBackground,
        borderRadius: 16,
        borderCurve: "continuous",
        padding: 16,
        width: 140,
        gap: 8,
        boxShadow: isSelected
          ? "0px 4px 12px rgba(0, 122, 255, 0.3)"
          : "0px 2px 8px rgba(0, 0, 0, 0.1)",
      })}
    >
      <View
        style={{
          width: 40,
          height: 40,
          borderRadius: 10,
          borderCurve: "continuous",
          backgroundColor: isSelected
            ? "rgba(255, 255, 255, 0.2)"
            : colors.tertiarySystemBackground,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <SymbolView
          name={preset.icon as any}
          size={22}
          tintColor={isSelected ? "white" : colors.systemBlue}
        />
      </View>
      <Text
        style={{
          fontSize: 15,
          fontWeight: "600",
          color: isSelected ? "white" : colors.label,
        }}
        numberOfLines={1}
      >
        {preset.name}
      </Text>
      <Text
        style={{
          fontSize: 12,
          color: isSelected ? "rgba(255, 255, 255, 0.8)" : colors.secondaryLabel,
        }}
        numberOfLines={2}
      >
        {preset.description}
      </Text>
    </Pressable>
  );
}
