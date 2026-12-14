"use client";

import { Box, Button, Container, Stack, Typography } from "@mui/material";
import EmailIcon from "@mui/icons-material/Email";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import { useTranslation } from "react-i18next";
import { Reveal } from "./reveal";

const EMAIL = "maishimizu75@gmail.com";
const GITHUB_URL = "https://github.com/Shishimai1996";
const LINKEDIN_URL = "https://www.linkedin.com/in/mai-shimizu-73b2892a8/";

const secondaryButtonSx = {
  borderRadius: "999px",
  px: 2.5,
  py: 1.1,
  fontWeight: 600,
  textTransform: "none",
  color: "var(--pf-text-primary)",
  borderColor: "var(--pf-border-strong)",
  "&:hover": {
    borderColor: "var(--pf-accent)",
    background: "rgba(var(--pf-accent-rgb), 0.08)",
  },
} as const;

/** Closing call-to-action and footer at the end of the page. */
export default function Contact() {
  const { t } = useTranslation();

  return (
    <Box component="footer" sx={{ borderTop: "1px solid var(--pf-border)" }}>
      <Container maxWidth="md" sx={{ py: { xs: 10, md: 14 }, textAlign: "center" }}>
        <Reveal
          sx={{
            position: "relative",
            px: { xs: 3, md: 8 },
            py: { xs: 6, md: 8 },
            borderRadius: "20px",
            border: "1px solid var(--pf-border)",
            background:
              "radial-gradient(ellipse at top, rgba(var(--pf-accent-rgb), 0.12), transparent 60%), var(--pf-surface)",
          }}
        >
          <Typography
            variant="overline"
            sx={{
              display: "block",
              color: "var(--pf-accent)",
              letterSpacing: "0.28em",
              fontWeight: 600,
              mb: 2,
            }}
          >
            {t("contact.overline")}
          </Typography>
          <Typography
            variant="h2"
            sx={{
              color: "var(--pf-text-primary)",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              lineHeight: 1.2,
              fontSize: { xs: "2rem", md: "2.75rem" },
              mb: 2,
            }}
          >
            {t("contact.headline")}
          </Typography>
          <Typography
            sx={{
              color: "var(--pf-text-secondary)",
              maxWidth: 520,
              mx: "auto",
              mb: 4.5,
            }}
          >
            {t("resume.openTo")}
          </Typography>
          <Stack
            direction="row"
            spacing={1.5}
            useFlexGap
            flexWrap="wrap"
            justifyContent="center"
          >
            <Button
              variant="contained"
              disableElevation
              href={`mailto:${EMAIL}`}
              startIcon={<EmailIcon />}
              sx={{
                borderRadius: "999px",
                px: 3,
                py: 1.1,
                fontWeight: 700,
                textTransform: "none",
              }}
            >
              {t("contact.cta")}
            </Button>
            <Button
              variant="outlined"
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              startIcon={<GitHubIcon />}
              sx={secondaryButtonSx}
            >
              GitHub
            </Button>
            <Button
              variant="outlined"
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              startIcon={<LinkedInIcon />}
              sx={secondaryButtonSx}
            >
              LinkedIn
            </Button>
          </Stack>
        </Reveal>
      </Container>
      <Box
        sx={{
          borderTop: "1px solid var(--pf-border)",
          py: 3,
          textAlign: "center",
          color: "var(--pf-text-muted)",
          fontSize: "0.8rem",
        }}
      >
        © {new Date().getFullYear()} {t("profile.name")}
      </Box>
    </Box>
  );
}
