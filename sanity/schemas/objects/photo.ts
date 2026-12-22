import { defineArrayMember, defineType, defineField } from "sanity";
import { FORMATS } from "../../../src/lib/formats";

// A single photo inside a category or project. Camera data (EXIF), blur
// placeholder (lqip) and dimensions are extracted automatically on upload.
export default defineType({
  name: "photo",
  title: "Photo",
  type: "image",
  options: {
    hotspot: true,
    metadata: ["exif", "lqip", "palette"],
  },
  fields: [
    defineField({
      name: "alt",
      title: "Alt text",
      type: "string",
      description: "Optional. Short description for accessibility and SEO.",
    }),
    defineField({
      name: "caption",
      title: "Caption",
      type: "string",
      description: "Optional. Shown in the lightbox.",
    }),
    defineField({
      name: "entries",
      title: "Drivers & cars",
      type: "array",
      of: [defineArrayMember({ type: "reference", to: [{ type: "entry" }] })],
      description: "Who is in the photo (event photos only). Pick from the list or create a new one.",
      validation: (Rule) => Rule.unique(),
    }),
    defineField({
      name: "formats",
      title: "Available sizes",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      options: { list: FORMATS.map((f) => ({ title: f.es, value: f.id })) },
      description: "Sizes people can ask for on the photo's page (event photos only). Leave all unchecked to offer every size; the landscape original is then offered only for landscape photos.",
    }),
  ],
});
