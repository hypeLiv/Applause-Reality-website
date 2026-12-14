import { HomeIcon } from "@sanity/icons/Home";
import { defineArrayMember, defineField, defineType } from "sanity";
import { imageField } from "../shared/image-field";

/** Gallery sections, in display order. Keep in sync with GALLERY_GROUPS in src/content/projects.ts. */
const GALLERY_GROUPS = ["Exteriors", "Landscape", "Clubhouse", "Pool & podium", "Residences"];

/**
 * A current launch. Only its media, launch date and RERA details live here; the
 * project's name and text are in the website code, matched to this document by
 * its URL key. Name and URL key are hidden because editing them changes nothing
 * on the site (the name only labels the document in the list).
 */
export const project = defineType({
  name: "project",
  title: "Project",
  type: "document",
  icon: HomeIcon,
  fields: [
    defineField({
      name: "name",
      title: "Name",
      type: "string",
      readOnly: true,
      hidden: true,
    }),
    defineField({
      name: "slug",
      title: "URL key",
      description: "The last part of the project's page address, e.g. hero-homes for /projects/hero-homes.",
      type: "slug",
      options: { source: "name" },
      readOnly: true,
      hidden: true,
    }),
    defineField({
      name: "launchDate",
      title: "Launch date",
      description: "When the project was released. Shown as e.g. \"Launched Oct 2026\" on the home page card and the project page.",
      type: "date",
      options: { dateFormat: "DD MMM YYYY" },
    }),
    defineField({
      name: "reraApproved",
      title: "RERA approved",
      description: "Turn on once the project has its UP-RERA registration.",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "reraNumber",
      title: "RERA registration number",
      description: "e.g. UPRERAPRJ123456. Shown on the project page and the home page card.",
      type: "string",
      hidden: ({ parent }) => !parent?.reraApproved,
      validation: (rule) =>
        rule.custom((value, ctx) =>
          (ctx.parent as { reraApproved?: boolean } | undefined)?.reraApproved && !value?.trim()
            ? "Add the registration number, or turn off RERA approved"
            : true,
        ),
    }),
    defineField({
      name: "reraDate",
      title: "RERA registration date",
      description: "When UP-RERA registered the project. Shown as e.g. \"RERA registered 10 Dec 2026\".",
      type: "date",
      options: { dateFormat: "DD MMM YYYY" },
      hidden: ({ parent }) => !parent?.reraApproved,
    }),
    imageField({ name: "photo", title: "Main photo", description: "Hero image on the project page and cards.", required: true }),
    imageField({ name: "logo", title: "Logo", description: "Transparent PNG or SVG works best.", required: true }),
    imageField({ name: "highlights", title: "Highlights sheet", description: "The one-page amenities/highlights graphic.", alt: false }),
    defineField({
      name: "gallery",
      title: "Gallery",
      description:
        "Renders for the project page's gallery, shown in this order within each group. Leave empty to use the website's built-in set.",
      type: "array",
      options: { layout: "grid" },
      of: [
        defineArrayMember({
          type: "image",
          fields: [
            defineField({
              name: "caption",
              title: "Caption",
              description: "Names the space, e.g. Lap pool.",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "group",
              title: "Group",
              type: "string",
              options: { list: [...GALLERY_GROUPS], layout: "radio" },
              initialValue: "Exteriors",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "alt",
              title: "Alternative text",
              description: "What the image shows, for search engines and screen readers.",
              type: "string",
              validation: (rule) => rule.required().warning("Alt text helps SEO and accessibility"),
            }),
          ],
          preview: { select: { title: "caption", subtitle: "group", media: "asset" } },
        }),
      ],
    }),
    defineField({ name: "film", title: "Film", type: "film" }),
    defineField({
      name: "brochure",
      title: "Brochure",
      description: "PDF visitors can download.",
      type: "file",
      options: { accept: "application/pdf" },
    }),
  ],
  preview: {
    select: { title: "name", subtitle: "slug.current", media: "photo" },
  },
});
