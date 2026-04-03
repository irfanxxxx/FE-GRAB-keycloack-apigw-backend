import type { Preview } from "@storybook/react";
import "../src/index.css";

const preview: Preview = {
  parameters: {
    docs: {
      canvas: { sourceState: "shown" },
    },
  },
};

export default preview;

