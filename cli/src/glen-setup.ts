import { confirm, log } from "@clack/prompts";
import { ensure } from "./inputs.js";

export async function askGlenEnabled(args: { existingEnvKeys: Set<string> }) {
  if (args.existingEnvKeys.has("GLEN_ENABLED")) {
    log.info("GLEN_ENABLED already set on the project - reusing.");
    return null;
  }

  return ensure(
    await confirm({
      message:
        "Enable glen team memory? Onboarding asks each user to connect their own glen account, and they can skip it (recommended)",
      initialValue: true,
    }),
  );
}
