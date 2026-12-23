"use client";

import { Reveal } from "./reveal";
import { SectionHeading } from "./sectionHeading";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import Image from "next/image";
import { useTranslation } from "react-i18next";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

const images = [
  {
    id: "rag",
    url: `${BASE_PATH}/assets/image/rag.png`,
    titleKey: "work.rag.title",
    descriptionKey: "work.rag.description",
    tech: "React · TypeScript · Node.js · OpenAI API",
    link: "https://rag-two-brown.vercel.app/",
  },
  {
    id: "todo",
    url: `${BASE_PATH}/assets/image/todoapp.png`,
    titleKey: "work.todo.title",
    descriptionKey: "work.todo.description",
    tech: "Next.js · TypeScript · PostgreSQL · REST API",
    link: "https://todo-list-nu-seven-44.vercel.app",
  },
  {
    id: "ecommerce",
    url: `${BASE_PATH}/assets/image/reactTypescript.png`,
    titleKey: "work.ecommerce.title",
    descriptionKey: "work.ecommerce.description",
    tech: "React · TypeScript · Redux · Tailwind CSS",
    link: "https://shishimai1996.github.io/eCommerce-Website/",
  },
  {
    id: "unsplash",
    url: `${BASE_PATH}/assets/image/next-JS-framework.png`,
    titleKey: "work.unsplash.title",
    descriptionKey: "work.unsplash.description",
    tech: "Next.js · TypeScript · Unsplash API",
    link: "https://unsplash-fe.vercel.app/",
  },
  {
    id: "chart",
    url: `${BASE_PATH}/assets/image/chartJs.png`,
    titleKey: "work.chart.title",
    descriptionKey: "work.chart.description",
    tech: "React · Chart.js · TypeScript",
    link: "https://shishimai1996.github.io/chartJs/",
  },
  {
    id: "weather",
    url: `${BASE_PATH}/assets/image/weatherapp.png`,
    titleKey: "work.weather.title",
    descriptionKey: "work.weather.description",
    tech: "JavaScript · OpenWeather API · CSS",
    link: "https://shishimai1996.github.io/weatherApp/",
  },
];

export default function Work() {
  const { t } = useTranslation();

  return (
    <Box
      sx={{
        width: "100%",
        py: { xs: 8, md: 11 },
      }}
    >
      <Box
        sx={{
          px: { xs: 2, md: 4 },
          maxWidth: "100%",
          mx: "auto",
        }}
      >
        <SectionHeading
          index={2}
          overline={t("work.overline")}
          headline={t("work.headline")}
        />
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, 1fr)",
              md: "repeat(3, 1fr)",
            },
            gap: { xs: 2.5, md: 3 },
            maxWidth: 1200,
            mx: "auto",
          }}
        >
          {images.map((image, i) => (
            <Reveal
              key={image.id}
              delay={(i % 3) * 90}
              sx={{ display: "flex" }}
            >
              <Box
                component="a"
                href={image.link}
                target="_blank"
                rel="noopener noreferrer"
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  width: "100%",
                  overflow: "hidden",
                  borderRadius: "14px",
                  border: "1px solid var(--pf-border)",
                  background: "var(--pf-surface)",
                  color: "inherit",
                  textDecoration: "none",
                  transition:
                    "transform 0.5s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.3s ease, background 0.3s ease, box-shadow 0.5s cubic-bezier(0.22, 1, 0.36, 1)",
                  "&:hover, &:focus-visible": {
                    transform: "translateY(-6px)",
                    boxShadow: "0 18px 40px -12px rgba(0, 0, 0, 0.55)",
                    borderColor: "rgba(var(--pf-accent-rgb), 0.45)",
                    background: "var(--pf-surface-hover)",
                  },
                  "&:hover img, &:focus-visible img": {
                    transform: "scale(1.04)",
                  },
                  "&:hover .work-cta, &:focus-visible .work-cta": {
                    color: "var(--pf-accent)",
                  },
                  "&:focus-visible": {
                    outline: "2px solid var(--pf-accent)",
                    outlineOffset: "2px",
                  },
                }}
              >
                <Box
                  sx={{
                    position: "relative",
                    aspectRatio: "16 / 10",
                    overflow: "hidden",
                    borderBottom: "1px solid var(--pf-border)",
                    "& img": {
                      transition:
                        "transform 0.8s cubic-bezier(0.22, 1, 0.36, 1)",
                    },
                  }}
                >
                  <Image
                    src={image.url}
                    alt=""
                    fill
                    sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 400px"
                    style={{ objectFit: "cover" }}
                  />
                </Box>
                <Box
                  sx={{
                    p: 2.5,
                    display: "flex",
                    flexDirection: "column",
                    gap: 1.5,
                    flex: 1,
                  }}
                >
                  <Typography
                    component="h3"
                    sx={{
                      color: "var(--pf-text-primary)",
                      fontWeight: 700,
                      fontSize: "1.1rem",
                      lineHeight: 1.3,
                    }}
                  >
                    {t(image.titleKey)}
                  </Typography>
                  <Typography
                    sx={{
                      color: "var(--pf-text-secondary)",
                      fontSize: "0.9rem",
                      lineHeight: 1.65,
                      display: "-webkit-box",
                      WebkitLineClamp: 3,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden",
                    }}
                  >
                    {t(image.descriptionKey)}
                  </Typography>
                  <Box
                    component="ul"
                    aria-label="Tech stack"
                    sx={{
                      listStyle: "none",
                      p: 0,
                      m: 0,
                      display: "flex",
                      flexWrap: "wrap",
                      gap: 0.75,
                    }}
                  >
                    {image.tech.split(" · ").map((tech) => (
                      <Box
                        component="li"
                        key={tech}
                        sx={{
                          px: 1.1,
                          py: 0.35,
                          borderRadius: "999px",
                          fontSize: "0.72rem",
                          fontWeight: 600,
                          color: "var(--pf-accent)",
                          background: "rgba(var(--pf-accent-rgb), 0.1)",
                          border: "1px solid rgba(var(--pf-accent-rgb), 0.22)",
                        }}
                      >
                        {tech}
                      </Box>
                    ))}
                  </Box>
                  <Box
                    className="work-cta"
                    sx={{
                      mt: "auto",
                      pt: 0.5,
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 0.5,
                      color: "var(--pf-text-muted)",
                      fontSize: "0.85rem",
                      fontWeight: 600,
                      transition: "color 0.2s ease",
                    }}
                  >
                    {t("work.viewLive")}
                    <ArrowOutwardIcon sx={{ fontSize: "1rem" }} aria-hidden />
                  </Box>
                </Box>
              </Box>
            </Reveal>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
