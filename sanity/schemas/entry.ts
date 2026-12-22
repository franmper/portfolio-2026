import { defineType, defineField } from "sanity";

// A driver with the car they raced. Created once and picked in as many photos as needed.
// When a driver changes team, number or car, create a new one so older photos stay correct.
export default defineType({
  name: "entry",
  title: "Driver / car",
  type: "document",
  fields: [
    defineField({ name: "driver", title: "Driver", type: "string", description: "Leave empty for photos of a car alone." }),
    defineField({ name: "number", title: "Number", type: "string" }),
    defineField({ name: "team", title: "Team", type: "string" }),
    defineField({ name: "car", title: "Car brand", type: "string", description: "Brand, or brand and model." }),
    defineField({
      name: "season",
      title: "Season",
      type: "string",
      description: "Optional, e.g. 2026. Only shown here, to tell apart the same driver in different years.",
    }),
  ],
  validation: (Rule) =>
    Rule.custom((doc) => Boolean(doc?.driver || doc?.team || doc?.car) || "Fill in at least the driver, the team or the car"),
  orderings: [{ title: "Driver", name: "driver", by: [{ field: "driver", direction: "asc" }] }],
  preview: {
    select: { driver: "driver", number: "number", team: "team", car: "car", season: "season" },
    prepare({ driver, number, team, car, season }) {
      const title = driver || team || car || "Untitled";
      return {
        title: number ? `${title} #${number}` : title,
        subtitle: [team, car, season].filter((v) => v && v !== title).join(" · "),
      };
    },
  },
});
