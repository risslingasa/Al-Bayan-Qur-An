"use client";

import { useEffect } from "react";
import * as CookieConsent from "vanilla-cookieconsent";
import "vanilla-cookieconsent/dist/cookieconsent.css";

export default function CookieConsentBanner() {
  useEffect(() => {
    CookieConsent.run({
      guiOptions: {
        consentModal: {
          layout: "box inline",
          position: "bottom right",
          equalWeightButtons: false,
          flipButtons: false,
        },
        preferencesModal: {
          layout: "box",
          position: "right",
          equalWeightButtons: true,
          flipButtons: false,
        },
      },
      categories: {
        necessary: {
          readOnly: true,
          enabled: true,
        },
        preferences: {
          enabled: true,
        },
        analytics: {
          enabled: false,
        },
      },
      language: {
        default: "en",
        translations: {
          en: {
            consentModal: {
              title: "We value your privacy",
              description:
                "Al-Bayan uses essential storage for your reading progress, bookmarks, and notes, plus optional preferences to remember your theme and reciter.",
              acceptAllBtn: "Accept all",
              acceptNecessaryBtn: "Reject non-essential",
              showPreferencesBtn: "Manage preferences",
            },
            preferencesModal: {
              title: "Cookie & Storage Preferences",
              acceptAllBtn: "Accept all",
              acceptNecessaryBtn: "Reject non-essential",
              savePreferencesBtn: "Save preferences",
              closeIconLabel: "Close modal",
              sections: [
                {
                  title: "How Al-Bayan Uses Storage",
                  description:
                    "You can choose which optional categories to enable. Essential storage is always active so your bookmarks, notes, and reading progress work properly.",
                },
                {
                  title: "Strictly Necessary",
                  description:
                    "Required for core Qur'an reader functionality, bookmarks, notes, and last-read progress.",
                  linkedCategory: "necessary",
                },
                {
                  title: "Reader Preferences",
                  description:
                    "Remembers your selected theme (Light, Sepia, Dark), Arabic font size, translation language, and preferred Qari.",
                  linkedCategory: "preferences",
                },
                {
                  title: "Analytics",
                  description:
                    "Helps us understand how visitors use Al-Bayan so we can improve the study experience. Disabled by default.",
                  linkedCategory: "analytics",
                },
              ],
            },
          },
        },
      },
    });
  }, []);

  return null;
}
