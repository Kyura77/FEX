import { execSync } from "child_process";

execSync("zip -r fex-framework-v1.zip fex-framework-v1", { stdio: "inherit" });
