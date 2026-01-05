/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./docs/**/*.{html,js}"],
  theme: {
    extend: {
      fontFamily: {
        custom: ['"Plus Jakarta Sans"', "sans-serif"],
      },
      colors: {
        "pastel-purple": "#F2E8FF",
        "pastel-purple-shadow": "#DDC6FF",
        "pastel-orange": "#FFE4D6",
        "pastel-orange-shadow": "#FFC6A8",
        "pastel-blue": "#E8FAFF",
        "pastel-blue-shadow": "#B5EBF9",
        "pastel-green": "#E7FFEA",
        "pastel-green-shadow": "#BAF5C0",
        "pastel-darkgreen-shadow": "#80ab7b",
        "pastel-yellow": "#FFFCD3",
        "pastel-yellow-shadow": "#FBF79F",
        "pastel-pink": "#FFF6F6",
        "pastel-hot-pink": "#E380FF",
        "pastel-gray": "#343434",
        "pastel-gray-shadow": "#6b6e6a",
      },
      container: {
        center: true,
        padding: "2rem",
        screens: {
          sm: "640px",
          md: "768px",
          lg: "1200px",
          xl: "1400px",
        },
      },
      screens: {
        sm: "640px",
        md: "768px",
        lg: "1200px",
        xl: "1400px",
      },
      borderRadius: {
        large: "2rem",
      },
    },
  },
  plugins: [],
};
