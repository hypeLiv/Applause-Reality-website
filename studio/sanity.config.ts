import { visionTool } from "@sanity/vision";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { schemaTypes, SINGLETONS } from "./schemaTypes";
import { structure } from "./structure";

/** Types whose documents are a fixed set listed in the website code: a new one would never show, a deleted one breaks its link. */
const FIXED_SET = ["project", "partner"];

export default defineConfig({
  name: "default",
  title: "Applause Reality",
  projectId: process.env.SANITY_STUDIO_PROJECT_ID || "",
  dataset: process.env.SANITY_STUDIO_DATASET || "production",
  plugins: [structureTool({ structure }), visionTool()],
  schema: {
    types: schemaTypes,
    // Singletons can't be created from the "new document" menu.
    // Fixed-set types can't either: the site only shows the ones its code lists.
    templates: (templates) =>
      templates.filter(({ schemaType }) => !SINGLETONS.includes(schemaType) && !FIXED_SET.includes(schemaType)),
  },
  document: {
    // ...nor duplicated or deleted.
    actions: (actions, { schemaType }) =>
      SINGLETONS.includes(schemaType) || FIXED_SET.includes(schemaType)
        ? actions.filter(({ action }) => action && ["publish", "discardChanges", "restore"].includes(action))
        : actions,
  },
});
