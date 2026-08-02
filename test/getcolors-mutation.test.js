import { ms, std2525c } from "../index.mjs";
ms.reset();
ms.addIcons(std2525c);

function createSymbol(sidc, options = {}) {
  return new ms.Symbol(sidc, Object.assign({ size: 40 }, options));
}

// Custom colorMode/frameColor/iconColor object reused across two renders.
// Neither render should leave visible marks on the caller's object.
const custom = {
  Civilian: "#123456",
  Friend: "#abcdef",
  Hostile: "#ff0000",
  Suspect: "#00ff00",
  Neutral: "#0000ff",
  Unknown: "#999999"
};
const before = JSON.stringify(custom);

const civilianSymbol = createSymbol("SFGPEVC-----", { frameColor: custom });
const civilianFrameColor = civilianSymbol.colors.frameColor.Friend;

const jokerSymbol = createSymbol("SJG-UCI----D", { frameColor: custom });
const jokerFrameColor = jokerSymbol.colors.frameColor.Friend;

const after = JSON.stringify(custom);

export default {
  "getColors caller-object safety": {
    "does not mutate the caller-provided frameColor object": [after, before],
    "still applies the civilian color override": [
      civilianFrameColor,
      custom.Civilian
    ],
    "still applies the joker color override": [jokerFrameColor, custom.Hostile]
  }
};
