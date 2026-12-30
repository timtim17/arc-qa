import { render } from "preact";
import { App } from "./App";
import { normalizeLegacyHashUrl } from "./router";

normalizeLegacyHashUrl();

const elem = document.getElementById("root")!;
render(<App />, elem);
