import { createRoot } from "react-dom/client";

import "./a";

const mods = import.meta.glob("./b.ts", { eager: true });

console.log(mods);

createRoot(document.getElementById("root")!).render(<div>hello</div>);
