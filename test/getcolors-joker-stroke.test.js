import { ms, std2525d } from "../index.mjs";
ms.reset();
ms.addIcons(std2525d);

// standardIdentity1=1, standardIdentity2=5 -> Joker (see numbersidc/metadata.js)
const jokerSidc = "10154000001101000000";

function createSymbol(options = {}) {
  return new ms.Symbol(jokerSidc, Object.assign({ size: 40 }, options));
}

const orangeMode = { ...ms.getColorMode("Light"), Hostile: "#FF6600" };
const frameColor = { ...ms.getColorMode("FrameColor") }; // Hostile stays red

const symbol = createSymbol({
  fill: false,
  colorMode: orangeMode,
  frameColor
});

export default {
  "Joker/faker stroke color": {
    "matches the fill color's Hostile mapping, not the raw frameColor object": [
      symbol.colors.frameColor.Friend,
      orangeMode.Hostile
    ]
  }
};
