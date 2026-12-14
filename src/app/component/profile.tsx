"use client";

import {
  Stack,
  Box,
  Button,
  Paper,
  Typography,
  Container,
} from "@mui/material";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import EmailIcon from "@mui/icons-material/Email";
import { Reveal } from "./reveal";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import PlaceOutlinedIcon from "@mui/icons-material/PlaceOutlined";
import Link from "@mui/material/Link";
import { useTranslation } from "react-i18next";

// Indexes must match SECTIONS in lib/constants/sections.ts.
const TAB_WORK = 2;
const TAB_RESUME = 3;

interface ProfileProps {
  onNavigate?: (tabIndex: number) => void;
}

const Profile = ({ onNavigate }: ProfileProps) => {
  const { t } = useTranslation();

  const goTo = (sectionIndex: number) => {
    onNavigate?.(sectionIndex);
  };

  return (
    <Box
      sx={{
        width: "100%",
        py: { xs: 6, md: 8 },
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* Hero: who I am and what I do, readable in the first seconds */}
          <Box
            component="section"
            aria-label={t("profile.name")}
            sx={{
              position: "relative",
              width: "100%",
              minHeight: { xs: "auto", md: "56vh" },
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: { xs: "flex-start", md: "center" },
              textAlign: { xs: "left", md: "center" },
              mb: { xs: 8, md: 10 },
              "&::before": {
                content: '""',
                position: "absolute",
                inset: "-10% 10% auto",
                height: "70%",
                background:
                  "radial-gradient(ellipse at center, rgba(var(--pf-accent-rgb), 0.14) 0%, transparent 65%)",
                filter: "blur(20px)",
                zIndex: -1,
                pointerEvents: "none",
              },
              // Faint engineering-grid texture, faded out toward the edges.
              "&::after": {
                content: '""',
                position: "absolute",
                inset: { xs: "-40px -16px", md: "-60px -10%" },
                backgroundImage:
                  "linear-gradient(var(--pf-border) 1px, transparent 1px), linear-gradient(90deg, var(--pf-border) 1px, transparent 1px)",
                backgroundSize: "48px 48px",
                maskImage:
                  "radial-gradient(ellipse 60% 55% at 50% 45%, #000 20%, transparent 75%)",
                WebkitMaskImage:
                  "radial-gradient(ellipse 60% 55% at 50% 45%, #000 20%, transparent 75%)",
                opacity: 0.55,
                zIndex: -2,
                pointerEvents: "none",
              },
              // Staggered entrance for the hero lines.
              "@keyframes heroIn": {
                from: { opacity: 0, transform: "translateY(14px)" },
                to: { opacity: 1, transform: "none" },
              },
              "& > *": {
                animation: "heroIn 0.7s cubic-bezier(0.22, 1, 0.36, 1) both",
              },
              "& > *:nth-child(2)": { animationDelay: "0.08s" },
              "& > *:nth-child(3)": { animationDelay: "0.16s" },
              "& > *:nth-child(4)": { animationDelay: "0.24s" },
              "& > *:nth-child(5)": { animationDelay: "0.32s" },
              "@media (prefers-reduced-motion: reduce)": {
                "& > *": { animation: "none" },
              },
            }}
          >
            <Typography
              variant="overline"
              sx={{
                color: "var(--pf-accent)",
                letterSpacing: "0.3em",
                fontWeight: 600,
                fontSize: "0.75rem",
                mb: 2,
              }}
            >
              {t("profile.role")}
            </Typography>
            <Typography
              variant="h1"
              sx={{
                color: "var(--pf-text-primary)",
                fontWeight: 800,
                letterSpacing: "-0.035em",
                lineHeight: 1.05,
                fontSize: { xs: "3rem", sm: "4rem", md: "5.5rem" },
                mb: 3,
              }}
            >
              {t("profile.name")}
            </Typography>
            <Typography
              variant="h5"
              component="p"
              sx={{
                color: "var(--pf-text-secondary)",
                fontWeight: 500,
                lineHeight: 1.6,
                maxWidth: 680,
                fontSize: { xs: "1.1rem", md: "1.3rem" },
              }}
            >
              {t("profile.headline")}
            </Typography>
            <Box
              sx={{
                mt: 3,
                display: "inline-flex",
                alignItems: "center",
                gap: 1,
                px: 1.75,
                py: 0.75,
                borderRadius: "999px",
                border: "1px solid var(--pf-border)",
                background: "var(--pf-surface)",
                color: "var(--pf-text-muted)",
                fontSize: "0.85rem",
                fontWeight: 500,
              }}
            >
              <PlaceOutlinedIcon sx={{ fontSize: "1rem", color: "var(--pf-accent)" }} />
              {t("profile.location")}
            </Box>
            <Stack
              direction="row"
              spacing={1.5}
              useFlexGap
              flexWrap="wrap"
              sx={{ mt: 5, justifyContent: { xs: "flex-start", md: "center" } }}
            >
              <Button
                variant="contained"
                disableElevation
                endIcon={<ArrowForwardIcon />}
                onClick={() => goTo(TAB_WORK)}
                sx={{
                  borderRadius: "999px",
                  px: 3,
                  py: 1.25,
                  fontWeight: 700,
                  textTransform: "none",
                }}
              >
                {t("profile.ctaWork")}
              </Button>
              <Button
                variant="outlined"
                onClick={() => goTo(TAB_RESUME)}
                sx={{
                  borderRadius: "999px",
                  px: 3,
                  py: 1.25,
                  fontWeight: 600,
                  textTransform: "none",
                  color: "var(--pf-text-primary)",
                  borderColor: "var(--pf-border-strong)",
                  "&:hover": {
                    borderColor: "var(--pf-accent)",
                    background: "rgba(var(--pf-accent-rgb), 0.08)",
                  },
                }}
              >
                {t("profile.ctaResume")}
              </Button>
            </Stack>
          </Box>
          <Reveal sx={{ width: "100%", display: "flex", justifyContent: "center" }}>
            <Paper
              elevation={0}
              sx={{
                p: { md: 8, xs: 5 },
                width: "100%",
                maxWidth: { md: 760, xs: "100%" },
                mx: "auto",
                borderRadius: "8px",
                background: "var(--pf-surface)",
                border: "1px solid var(--pf-border)",
                transition: "all 0.4s ease",
                backdropFilter: "blur(8px)",
                "&:hover": {
                  background: "var(--pf-surface-hover)",
                  borderColor: "var(--pf-border-strong)",
                  boxShadow: "0 8px 32px rgba(0, 0, 0, 0.2)",
                },
              }}
            >
              <Stack alignItems={{ xs: "center", md: "flex-start" }}>
                {/* Text Area */}
                <Box sx={{ flex: 1, maxWidth: { xs: "100%", md: 600 } }}>
                  <Typography
                    variant="h4"
                    fontWeight={700}
                    mb={2}
                    sx={{
                      color: "var(--pf-text-primary)",
                    }}
                  >
                    {t("aboutMe")}
                  </Typography>

                  <Typography
                    variant="body1"
                    sx={{
                      mb: 3,
                      color: "var(--pf-text-secondary)",
                      lineHeight: 1.9,
                      letterSpacing: "0px",
                    }}
                  >
                    {t("profile.bio1")}
                  </Typography>

                  <Typography
                    variant="body1"
                    sx={{
                      mb: 3,
                      color: "var(--pf-text-secondary)",
                      lineHeight: 1.9,
                      letterSpacing: "0px",
                      fontWeight: 400,
                    }}
                  >
                    {t("profile.bio2")}
                  </Typography>

                  <Typography
                    variant="body2"
                    sx={{
                      mb: 2,
                      color: "var(--pf-text-muted)",
                      lineHeight: 1.7,
                    }}
                  >
                    {t("profile.focusAreas")}
                  </Typography>

                  <Typography
                    variant="body2"
                    sx={{
                      mb: 3,
                      color: "var(--pf-text-secondary)",
                      fontWeight: 600,
                      lineHeight: 1.7,
                    }}
                  >
                    {t("profile.closing")}
                  </Typography>

                  {/* Contact Links */}
                  <Stack
                    direction={{ xs: "column", md: "row" }}
                    spacing={3}
                    alignItems={{ xs: "flex-start", md: "center" }}
                    flexWrap="wrap"
                    useFlexGap
                  >
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1.5,
                        px: 3,
                        py: 2,
                        borderRadius: "8px",
                        background: "var(--pf-surface)",
                        border: "1px solid var(--pf-border)",
                        transition: "all 0.4s ease",
                        backdropFilter: "blur(6px)",
                        "&:hover": {
                          background: "rgba(var(--pf-accent-rgb), 0.08)",
                          borderColor: "rgba(var(--pf-accent-rgb), 0.3)",
                          transform: "translateY(-1px)",
                        },
                      }}
                    >
                      <GitHubIcon sx={{ color: "var(--pf-text-secondary)" }} />
                      <Link
                        href="https://github.com/Shishimai1996"
                        target="_blank"
                        rel="noopener noreferrer"
                        underline="none"
                        sx={{
                          color: "var(--pf-text-primary)",
                          fontWeight: 500,
                          "&:hover": { color: "var(--pf-accent)" },
                        }}
                      >
                        GitHub
                      </Link>
                    </Box>

                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1.5,
                        px: 3,
                        py: 2,
                        borderRadius: "8px",
                        background: "var(--pf-surface)",
                        border: "1px solid var(--pf-border)",
                        transition: "all 0.4s ease",
                        backdropFilter: "blur(6px)",
                        "&:hover": {
                          background: "rgba(var(--pf-accent-rgb), 0.08)",
                          borderColor: "rgba(var(--pf-accent-rgb), 0.3)",
                          transform: "translateY(-1px)",
                        },
                      }}
                    >
                      <LinkedInIcon sx={{ color: "var(--pf-text-secondary)" }} />
                      <Link
                        href="https://www.linkedin.com/in/mai-shimizu-73b2892a8/"
                        target="_blank"
                        rel="noopener noreferrer"
                        underline="none"
                        sx={{
                          color: "var(--pf-text-primary)",
                          fontWeight: 500,
                          "&:hover": { color: "var(--pf-accent)" },
                        }}
                      >
                        LinkedIn
                      </Link>
                    </Box>

                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1.5,
                        px: 3,
                        py: 2,
                        borderRadius: "8px",
                        background: "var(--pf-surface)",
                        border: "1px solid var(--pf-border)",
                        transition: "all 0.4s ease",
                        backdropFilter: "blur(6px)",
                        "&:hover": {
                          background: "rgba(var(--pf-accent-rgb), 0.08)",
                          borderColor: "rgba(var(--pf-accent-rgb), 0.3)",
                          transform: "translateY(-1px)",
                        },
                      }}
                    >
                      <EmailIcon sx={{ color: "var(--pf-text-secondary)" }} />
                      <Link
                        href="mailto:maishimizu75@gmail.com"
                        underline="none"
                        sx={{
                          color: "var(--pf-text-primary)",
                          fontWeight: 500,
                          "&:hover": { color: "var(--pf-accent)" },
                        }}
                      >
                        {t("profile.emailLabel")}
                      </Link>
                    </Box>
                  </Stack>
                </Box>
              </Stack>
            </Paper>
          </Reveal>
        </Box>
      </Container>
    </Box>
  );
};

export default Profile;
