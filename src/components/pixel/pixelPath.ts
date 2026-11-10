// One SVG path of unit squares for every run of `chars` in the rows, one unit per character.
export const pixelPath = (rows: readonly string[], chars = "#") =>
  rows
    .flatMap((row, y) =>
      [...row.matchAll(new RegExp(`[${chars}]+`, "g"))].map(
        ({ index, 0: run }) => `M${index} ${y}h${run.length}v1h-${run.length}z`,
      ),
    )
    .join("");
