"use client";

import { Box, Typography } from "@mui/material";
import { Reveal } from "./reveal";

interface SectionHeadingProps {
  /** Section number shown before the overline, e.g. 1 → "01". */
  index: number;
  overline: string;
  headline: string;
}

/** Shared heading so every section opens with the same rhythm. */
export const SectionHeading = ({ index, overline, headline }: SectionHeadingProps) => (
  <Reveal
    sx={{
      mb: { xs: 6, md: 8 },
      textAlign: { xs: "left", md: "center" },
      maxWidth: 780,
      mx: "auto",
    }}
  >
    <Box
      sx={{
        display: "inline-flex",
        alignItems: "center",
        gap: 1.5,
        mb: 2.5,
        fontSize: "0.75rem",
        fontWeight: 600,
        letterSpacing: "0.28em",
        textTransform: "uppercase",
        color: "var(--pf-accent)",
      }}
    >
      <Box
        component="span"
        sx={{
          fontVariantNumeric: "tabular-nums",
          letterSpacing: "0.08em",
          color: "var(--pf-text-muted)",
        }}
      >
        {String(index).padStart(2, "0")}
      </Box>
      <Box
        component="span"
        aria-hidden
        sx={{ width: 28, height: "1px", background: "rgba(var(--pf-accent-rgb), 0.5)" }}
      />
      <span>{overline}</span>
    </Box>
    <Typography
      variant="h2"
      sx={{
        color: "var(--pf-text-primary)",
        fontWeight: 700,
        letterSpacing: "-0.025em",
        lineHeight: 1.25,
        fontSize: { xs: "1.75rem", md: "2.25rem" },
      }}
    >
      {headline}
    </Typography>
  </Reveal>
);
