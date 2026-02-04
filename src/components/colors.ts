import AC from "@bacons/apple-colors";

// Provide fallbacks for platforms where apple-colors might not be fully available
export const colors = {
  label: AC?.label ?? "#000000",
  secondaryLabel: AC?.secondaryLabel ?? "#3c3c4399",
  tertiaryLabel: AC?.tertiaryLabel ?? "#3c3c434d",
  quaternaryLabel: AC?.quaternaryLabel ?? "#3c3c432e",
  systemBackground: AC?.systemBackground ?? "#ffffff",
  secondarySystemBackground: AC?.secondarySystemBackground ?? "#f2f2f7",
  tertiarySystemBackground: AC?.tertiarySystemBackground ?? "#ffffff",
  systemGroupedBackground: AC?.systemGroupedBackground ?? "#f2f2f7",
  systemBlue: AC?.systemBlue ?? "#007aff",
  systemGreen: AC?.systemGreen ?? "#34c759",
  systemRed: AC?.systemRed ?? "#ff3b30",
  systemOrange: AC?.systemOrange ?? "#ff9500",
  systemYellow: AC?.systemYellow ?? "#ffcc00",
  systemPurple: AC?.systemPurple ?? "#af52de",
  systemPink: AC?.systemPink ?? "#ff2d55",
  systemTeal: AC?.systemTeal ?? "#5ac8fa",
  separator: AC?.separator ?? "#3c3c4349",
};

export default colors;
