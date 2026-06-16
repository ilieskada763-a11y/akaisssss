import type { Config } from 'tailwindcss';

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#050505",
        crimson: "#FF1A1A",
        pistachio: "#93C572",
        electric: "#00AEEF",
        cyber: "#0D0D0D"
      },
      boxShadow: {
        neon: "0 0 20px rgba(0, 174, 239, 0.28), 0 0 40px rgba(255, 26, 26, 0.16)"
      },
      backgroundImage: {
        grid: "radial-gradient(circle at 20% 20%, rgba(0,174,239,0.18), transparent 22%), radial-gradient(circle at 80% 80%, rgba(255,26,26,0.14), transparent 22%)"
      }
    }
  },
  plugins: []
};

export default config;
