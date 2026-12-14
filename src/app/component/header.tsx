"use client";

import MenuIcon from "@mui/icons-material/Menu";

import {
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import ButtonBase from "@mui/material/ButtonBase";
import IconButton from "@mui/material/IconButton";
import Toolbar from "@mui/material/Toolbar";
import * as React from "react";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { menuButton } from "../lib/constants/menuButton";
import { findSearchPage } from "../lib/constants/searchWords";
import { Search } from "./search";
import { TranslationButton } from "./translationButton";

interface HeaderComponentProps {
  onValueChange: (value: number) => void;
}

export const Header: React.FC<HeaderComponentProps> = ({ onValueChange }) => {
  const { t } = useTranslation();
  const [openMenu, setOpenMenu] = useState(false);

  const { i18n } = useTranslation();

  const handleLanguageToggle = () => {
    const newLanguage = i18n.language === "en" ? "ja" : "en";
    i18n.changeLanguage(newLanguage).catch((error) => {
      console.error("Language change error:", error);
    });
  };

  // Fires when a suggestion is picked or Enter is pressed (Autocomplete onChange).
  const handleInputChange = (
    _event: React.SyntheticEvent<Element, Event>,
    value: string,
  ) => {
    const page = findSearchPage(value ?? "");
    if (page !== undefined) {
      onValueChange(page);
      setOpenMenu(false);
    }
  };

  const handleOpenMenu = () => {
    setOpenMenu((prev) => !prev);
  };

  const menuRef = useRef<HTMLDivElement | null>(null);
  const searchRef = useRef<HTMLDivElement | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target as Node) &&
        searchRef.current &&
        !searchRef.current.contains(event.target as Node) &&
        menuButtonRef.current &&
        !menuButtonRef.current.contains(event.target as Node)
      ) {
        setOpenMenu(false);
      }
    };
    if (openMenu) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [openMenu]);

  return (
    <>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          background: "rgba(var(--pf-bg-rgb), 0.82)",
          backdropFilter: "blur(12px)",
          border: "none",
          borderBottom: "1px solid var(--pf-border)",
          color: "var(--pf-text-primary)",
          height: "70px",
          boxShadow: "0 2px 16px rgba(0, 0, 0, 0.25)",
          transition: "all 0.3s ease",
        }}
      >
        <Toolbar
          sx={{
            width: "100%",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            px: { xs: 2, md: 4 },
          }}
        >
          <IconButton
            ref={menuButtonRef}
            size="small"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{
              mr: 2,
              display: { xs: "block", md: "none" },
              transition: "all 0.3s ease",
              "&:hover": {
                transform: "scale(1.1)",
                color: "var(--pf-accent)",
              },
            }}
            onClick={handleOpenMenu}
          >
            <MenuIcon />
          </IconButton>

          {/* Logo: name with a small monogram; returns to the top */}
          <ButtonBase
            onClick={() => onValueChange(0)}
            aria-label={`${t("profile.name")} — top`}
            sx={{
              display: "inline-flex",
              alignItems: "center",
              gap: 1.25,
              borderRadius: "10px",
              px: 0.5,
              py: 0.5,
              "&:hover .logo-mark": {
                borderColor: "rgba(var(--pf-accent-rgb), 0.7)",
                background: "rgba(var(--pf-accent-rgb), 0.14)",
              },
            }}
          >
            <Box
              className="logo-mark"
              aria-hidden
              sx={{
                width: 32,
                height: 32,
                display: "grid",
                placeItems: "center",
                borderRadius: "9px",
                border: "1px solid rgba(var(--pf-accent-rgb), 0.4)",
                background: "rgba(var(--pf-accent-rgb), 0.08)",
                color: "var(--pf-accent)",
                fontWeight: 800,
                fontSize: "0.8rem",
                letterSpacing: "0.02em",
                transition: "all 0.2s ease",
              }}
            >
              MS
            </Box>
            <Box
              component="span"
              sx={{
                color: "var(--pf-text-primary)",
                fontWeight: 700,
                fontSize: "1rem",
                letterSpacing: "-0.01em",
              }}
            >
              {t("profile.name")}
            </Box>
          </ButtonBase>

          <Box
            sx={{
              display: { xs: "none", md: "flex" },
              gap: 2,
              alignItems: "center",
            }}
          >
            <Search handleInputChange={handleInputChange} />
            <TranslationButton handleLanguageToggle={handleLanguageToggle} />
          </Box>
        </Toolbar>

        {openMenu && (
          <Box
            ref={menuRef}
            sx={{
              width: "100%",
              maxWidth: 300,
              background: "rgba(21, 32, 54, 0.97)",
              backdropFilter: "blur(10px)",
              border: "1px solid var(--pf-border)",
              position: "absolute",
              top: "70px",
              left: 0,
              boxShadow: "0 8px 32px rgba(0, 0, 0, 0.35)",
              zIndex: 9999,
              animation: "slideDown 0.3s ease-out",
              "@keyframes slideDown": {
                "0%": {
                  opacity: 0,
                  transform: "translateY(-10px)",
                },
                "100%": {
                  opacity: 1,
                  transform: "translateY(0)",
                },
              },
            }}
          >
            <nav aria-label="main mailbox folders">
              <List>
                {menuButton.map((item, index) => {
                  const ButtonComponent = item.Component;
                  return (
                    <ListItem disablePadding key={index}>
                      <ListItemButton
                        sx={{
                          transition: "all 0.3s ease",
                          "&:hover": {
                            background: "rgba(var(--pf-accent-rgb), 0.1)",
                            borderLeft: "3px solid rgba(var(--pf-accent-rgb), 0.5)",
                            pl: "calc(16px - 3px)",
                          },
                        }}
                        onClick={() => {
                          if (item.title === "translate") {
                            handleLanguageToggle();
                          }
                          setOpenMenu(false);
                        }}
                      >
                        <ListItemIcon
                          sx={{ pointerEvents: "none", color: "var(--pf-accent)" }}
                        >
                          <ButtonComponent
                            handleLanguageToggle={handleLanguageToggle}
                          />
                        </ListItemIcon>
                        <ListItemText
                          primary={t(item.title)}
                          sx={{
                            "& .MuiListItemText-primary": {
                              color: "var(--pf-text-primary)",
                              fontWeight: 500,
                            },
                          }}
                        />
                      </ListItemButton>
                    </ListItem>
                  );
                })}
                <Box ref={searchRef} sx={{ px: 2, py: 1 }}>
                  <Search handleInputChange={handleInputChange} />
                </Box>
              </List>
            </nav>
          </Box>
        )}
      </AppBar>
    </>
  );
};
