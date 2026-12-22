import { defineType, defineField, defineArrayMember } from "sanity";

export default defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  groups: [
    { name: "hero", title: "Hero", default: true },
    { name: "info", title: "Info" },
  ],
  fields: [
    defineField({
      name: "hero",
      title: "Hero photos",
      type: "array",
      group: "hero",
      description: "Up to 6 photos, shown full screen one after another. The first one appears first. Set the hotspot so phones crop around the subject.",
      validation: (Rule) => Rule.max(6),
      of: [
        defineArrayMember({
          name: "heroItem",
          type: "object",
          fields: [
            defineField({
              name: "image",
              title: "Image",
              type: "photo",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "category",
              title: "Category",
              type: "reference",
              to: [{ type: "category" }],
              description: "Label shown on the photo; clicking it filters the gallery.",
              validation: (Rule) => Rule.required(),
            }),
          ],
          preview: {
            select: { title: "category.name", media: "image" },
          },
        }),
      ],
    }),
    defineField({
      name: "name",
      title: "Name",
      type: "string",
      group: "info",
      initialValue: "Francisco Peralta",
    }),
    defineField({
      name: "tagline",
      title: "Tagline (Spanish)",
      type: "string",
      group: "info",
      initialValue: "Portfolio 2026",
    }),
    defineField({
      name: "taglineEn",
      title: "Tagline (English)",
      type: "string",
      group: "info",
      description: "Optional. Falls back to the tagline above.",
    }),
    defineField({
      name: "email",
      title: "Email",
      type: "string",
      group: "info",
      initialValue: "hello@franciscoperalta.com",
    }),
    defineField({
      name: "instagram",
      title: "Instagram Handle",
      type: "string",
      group: "info",
      initialValue: "@franmper",
    }),
    defineField({
      name: "instagramUrl",
      title: "Instagram URL",
      type: "url",
      group: "info",
      initialValue: "https://instagram.com/franmper",
    }),
    defineField({
      name: "behanceUrl",
      title: "Behance URL",
      type: "url",
      group: "info",
    }),
    defineField({
      name: "seoDescriptionEn",
      title: "SEO Description (English)",
      type: "text",
      rows: 3,
      group: "info",
      description: "Optional. Falls back to the description above.",
    }),
    defineField({
      name: "whatsapp",
      title: "WhatsApp",
      type: "string",
      group: "info",
      description: "Number that receives photo enquiries, with country code: 54 9 351 123 4567. It is public on the site. Leave empty to receive them by email.",
      validation: (Rule) =>
        Rule.custom((value?: string) => !value || /^\d{10,15}$/.test(value.replace(/[\s()+-]/g, "")) || "Use the full number with country code, e.g. 54 9 351 123 4567"),
    }),
    defineField({
      name: "shopUrl",
      title: "Shop URL",
      type: "url",
      group: "info",
      description: "Tienda Nube link. Shows the TIENDA link in the header and the framed-prints block on the home. Leave empty to hide both.",
    }),
    defineField({
      name: "seoDescription",
      title: "SEO Description (Spanish)",
      type: "text",
      rows: 3,
      group: "info",
      initialValue: "Photography portfolio featuring motorsports, shows, travel, nature, and people.",
    }),
  ],
  preview: {
    prepare: () => ({ title: "Site Settings" }),
  },
});
