import type { Config } from "tailwindcss";

/**
 * OrderFlow design tokens, extracted from ./design-reference.
 * Brand palette: blue #1B4DB1 · teal #16A085 · orange #F5731E · navy #12284B
 */
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#1B4DB1",
          dark: "#163F94",
        },
        teal: {
          DEFAULT: "#16A085",
          dark: "#0E7D68",
        },
        orange: {
          DEFAULT: "#F5731E",
          dark: "#C4560A",
        },
        navy: "#12284B",
        ink: "#33415C",
        slate2: "#52627C",
        muted: "#7A8AA3",
        faint: "#A3B0C6",
        amber: {
          DEFAULT: "#F5A623",
          dark: "#B07607",
        },
        danger: "#E14B4B",
        line: {
          DEFAULT: "#E8ECF3",
          soft: "#EEF1F6",
          input: "#E3E8F0",
          row: "#F0F3F8",
          strong: "#D5DEED",
          arrow: "#C6CFDD",
        },
        cloud: "#F7F9FC",
        mist: "#F0F4FB",
        paper: "#FAFBFD",
        foot: "#F4F6F9",
        chrome: "#F2F5FA",
        cream: "#FFF8F0",
        creamdeep: "#FFF1E6",
        sidebarIcon: "#8FA3C4",
        navysub: "#B8C6DE",
      },
      fontFamily: {
        display: ["var(--font-poppins)", "sans-serif"],
        body: ["var(--font-dm-sans)", "sans-serif"],
      },
      boxShadow: {
        card: "0 8px 24px rgba(18,40,75,0.07)",
        cardSm: "0 4px 14px rgba(18,40,75,0.05)",
        cardMd: "0 10px 30px rgba(18,40,75,0.08)",
        cardLg: "0 16px 44px rgba(18,40,75,0.09)",
        cardHover: "0 18px 40px rgba(18,40,75,0.13)",
        cardHoverLg: "0 20px 44px rgba(18,40,75,0.14)",
        pop: "0 24px 60px rgba(18,40,75,0.16)",
        btn: "0 6px 16px rgba(27,77,177,0.25)",
        btnLg: "0 8px 20px rgba(27,77,177,0.28)",
        btnHover: "0 10px 22px rgba(27,77,177,0.32)",
        btnHoverLg: "0 12px 26px rgba(27,77,177,0.35)",
        orangePop: "0 16px 40px rgba(245,115,30,0.15)",
        orangeBadge: "0 6px 14px rgba(245,115,30,0.35)",
      },
      keyframes: {
        blobFloat: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        flowPulse: {
          "0%, 100%": { opacity: "0.35" },
          "50%": { opacity: "1" },
        },
      },
      animation: {
        blob: "blobFloat 9s ease-in-out infinite",
        "blob-slow": "blobFloat 11s ease-in-out infinite 1.2s",
        "blob-fast": "blobFloat 8s ease-in-out infinite 0.6s",
      },
      maxWidth: {
        site: "1240px",
      },
    },
  },
  plugins: [],
};
export default config;
