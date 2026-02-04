import { useState, useCallback } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  useColorScheme,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { SymbolView } from "expo-symbols";
import AC from "@bacons/apple-colors";
import StrudelRepl from "@/components/strudel-repl";
import PresetCard from "@/components/preset-card";
import { patternPresets, PatternPreset } from "@/components/pattern-presets";

export default function MusicMakerScreen() {
  const insets = useSafeAreaInsets();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  const [selectedPreset, setSelectedPreset] = useState<PatternPreset | null>(
    null
  );
  const [currentCode, setCurrentCode] = useState<string>("");
  const [showRepl, setShowRepl] = useState(false);

  const handlePresetSelect = useCallback((preset: PatternPreset) => {
    setSelectedPreset(preset);
    setCurrentCode(preset.code);
    setShowRepl(true);
  }, []);

  const handleOpenBlank = useCallback(() => {
    setSelectedPreset(null);
    setCurrentCode("");
    setShowRepl(true);
  }, []);

  if (showRepl) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: isDark ? AC.systemBackground : "#f5f5f7",
        }}
      >
        <View
          style={{
            paddingTop: insets.top + 60,
            paddingHorizontal: 16,
            paddingBottom: 12,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Pressable
            onPress={() => setShowRepl(false)}
            style={({ pressed }) => ({
              flexDirection: "row",
              alignItems: "center",
              gap: 6,
              opacity: pressed ? 0.6 : 1,
            })}
          >
            <SymbolView
              name="chevron.left"
              size={18}
              tintColor={AC.systemBlue}
            />
            <Text style={{ color: AC.systemBlue, fontSize: 17 }}>Presets</Text>
          </Pressable>
          {selectedPreset && (
            <Text
              style={{
                color: AC.label,
                fontSize: 17,
                fontWeight: "600",
              }}
            >
              {selectedPreset.name}
            </Text>
          )}
          <View style={{ width: 70 }} />
        </View>

        <View
          style={{
            flex: 1,
            paddingHorizontal: 16,
            paddingBottom: insets.bottom + 16,
          }}
        >
          <View
            style={{
              flex: 1,
              borderRadius: 16,
              borderCurve: "continuous",
              overflow: "hidden",
              boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.15)",
            }}
          >
            <StrudelRepl code={currentCode} onCodeChange={setCurrentCode} />
          </View>
        </View>

        <View
          style={{
            paddingHorizontal: 16,
            paddingBottom: insets.bottom + 16,
            gap: 12,
          }}
        >
          <View
            style={{
              backgroundColor: AC.secondarySystemBackground,
              borderRadius: 12,
              borderCurve: "continuous",
              padding: 16,
              gap: 8,
            }}
          >
            <View
              style={{ flexDirection: "row", alignItems: "center", gap: 8 }}
            >
              <SymbolView
                name="info.circle"
                size={16}
                tintColor={AC.secondaryLabel}
              />
              <Text style={{ color: AC.secondaryLabel, fontSize: 13 }}>
                Tip: Press ▶️ or Ctrl+Enter to play
              </Text>
            </View>
          </View>
        </View>
      </View>
    );
  }

  return (
    <ScrollView
      style={{
        flex: 1,
        backgroundColor: isDark ? AC.systemBackground : "#f5f5f7",
      }}
      contentContainerStyle={{
        paddingTop: insets.top + 100,
        paddingBottom: insets.bottom + 20,
      }}
      contentInsetAdjustmentBehavior="automatic"
    >
      <View style={{ paddingHorizontal: 20, gap: 24 }}>
        <View style={{ gap: 8 }}>
          <Text
            style={{
              fontSize: 28,
              fontWeight: "700",
              color: AC.label,
            }}
          >
            Create Music
          </Text>
          <Text
            style={{
              fontSize: 17,
              color: AC.secondaryLabel,
              lineHeight: 24,
            }}
          >
            Live code music patterns with Strudel. Select a preset or start from
            scratch.
          </Text>
        </View>

        <Pressable
          onPress={handleOpenBlank}
          style={({ pressed }) => ({
            backgroundColor: pressed
              ? AC.tertiarySystemBackground
              : AC.secondarySystemBackground,
            borderRadius: 20,
            borderCurve: "continuous",
            padding: 20,
            flexDirection: "row",
            alignItems: "center",
            gap: 16,
            boxShadow: "0px 2px 12px rgba(0, 0, 0, 0.08)",
          })}
        >
          <View
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              borderCurve: "continuous",
              backgroundColor: AC.systemBlue,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <SymbolView name="plus" size={28} tintColor="white" />
          </View>
          <View style={{ flex: 1, gap: 4 }}>
            <Text
              style={{
                fontSize: 18,
                fontWeight: "600",
                color: AC.label,
              }}
            >
              Blank Canvas
            </Text>
            <Text
              style={{
                fontSize: 14,
                color: AC.secondaryLabel,
              }}
            >
              Start with an empty editor
            </Text>
          </View>
          <SymbolView
            name="chevron.right"
            size={16}
            tintColor={AC.tertiaryLabel}
          />
        </Pressable>

        <View style={{ gap: 12 }}>
          <Text
            style={{
              fontSize: 20,
              fontWeight: "600",
              color: AC.label,
            }}
          >
            Presets
          </Text>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: 12, paddingRight: 20 }}
            style={{ marginHorizontal: -20, paddingHorizontal: 20 }}
          >
            {patternPresets.map((preset) => (
              <PresetCard
                key={preset.id}
                preset={preset}
                isSelected={selectedPreset?.id === preset.id}
                onPress={() => handlePresetSelect(preset)}
              />
            ))}
          </ScrollView>
        </View>

        <View
          style={{
            backgroundColor: AC.secondarySystemBackground,
            borderRadius: 16,
            borderCurve: "continuous",
            padding: 20,
            gap: 16,
          }}
        >
          <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
            <View
              style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                borderCurve: "continuous",
                backgroundColor: AC.systemPurple,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <SymbolView name="waveform" size={22} tintColor="white" />
            </View>
            <View style={{ flex: 1 }}>
              <Text
                style={{
                  fontSize: 17,
                  fontWeight: "600",
                  color: AC.label,
                }}
              >
                What is Strudel?
              </Text>
            </View>
          </View>
          <Text
            style={{
              fontSize: 15,
              color: AC.secondaryLabel,
              lineHeight: 22,
            }}
            selectable
          >
            Strudel is a live coding music environment. Write code to create
            beats, melodies, and soundscapes in real-time. Use patterns like
            "bd sd hh" for drums, notes like "c4 e4 g4" for melodies, and
            effects like .delay() and .room() for atmosphere.
          </Text>
        </View>

        <View style={{ gap: 12 }}>
          <Text
            style={{
              fontSize: 20,
              fontWeight: "600",
              color: AC.label,
            }}
          >
            Quick Reference
          </Text>

          <View
            style={{
              backgroundColor: AC.secondarySystemBackground,
              borderRadius: 16,
              borderCurve: "continuous",
              overflow: "hidden",
            }}
          >
            {[
              { cmd: 's("bd sd")', desc: "Play samples" },
              { cmd: 'note("c4 e4 g4")', desc: "Play notes" },
              { cmd: ".speed(2)", desc: "Change playback speed" },
              { cmd: ".delay(0.5)", desc: "Add delay effect" },
              { cmd: ".room(0.8)", desc: "Add reverb" },
              { cmd: ".lpf(800)", desc: "Low-pass filter" },
            ].map((item, index) => (
              <View
                key={item.cmd}
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  padding: 14,
                  borderBottomWidth: index < 5 ? 0.5 : 0,
                  borderBottomColor: AC.separator,
                }}
              >
                <Text
                  style={{
                    fontSize: 14,
                    fontFamily:
                      process.env.EXPO_OS === "ios" ? "Menlo" : "monospace",
                    color: AC.systemBlue,
                    flex: 1,
                  }}
                  selectable
                >
                  {item.cmd}
                </Text>
                <Text
                  style={{
                    fontSize: 14,
                    color: AC.secondaryLabel,
                  }}
                >
                  {item.desc}
                </Text>
              </View>
            ))}
          </View>
        </View>
      </View>
    </ScrollView>
  );
}
