import "@fontsource-variable/rethink-sans";

import { renderHeader } from "./components/layout/header.js";
import { renderFooter } from "./components/layout/footer.js";

const page = document.body.dataset.page;

renderHeader(document.getElementById("header"), page);
renderFooter(document.getElementById("footer"));
