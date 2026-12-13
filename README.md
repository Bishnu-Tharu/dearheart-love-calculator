Copy and paste this into `README.md`:

# Dearheart — Love Calculator

A responsive, browser-based name-compatibility experience built with HTML5, CSS3, and JavaScript. Enter two names to reveal a playful score, read a short result message, and revisit recent results saved in your browser.

## Project Overview

Dearheart turns two names into a percentage score and a simple result card. The score is generated from the names themselves, so the same pair produces the same score regardless of entry order. This is a lighthearted name-based calculation, not an assessment of a real relationship.

The app runs in the browser without a backend or package installation. Recent results—including the entered names—are saved locally in the browser using `localStorage`; they are not sent to an application server.

> **Disclaimer:** Compatibility scores are for entertainment purposes only. They are not scientific and should not be used to assess a relationship.

## Live Demo

[Try the expected Dearheart demo](https://bishnu-tharu.github.io/dearheart-love-calculator/)

This is the live-demo URL provided for the project. Its GitHub Pages deployment could not be verified when this README was prepared, so availability may depend on the repository’s Pages configuration.

## GitHub Repository

[View the Dearheart repository](https://github.com/Bishnu-Tharu/dearheart-love-calculator)

## Key Features

- Enter two distinct names and receive a score from 0% to 100%.
- Validate names, supporting letters, spaces, apostrophes, and hyphens.
- View an animated score, a result message, and the names used.
- Copy a result or use your browser’s native sharing feature when available.
- Save the eight most recent results in browser storage and clear the history from the page.
- Use the responsive interface with keyboard focus styles and reduced-motion support.
- Run the app entirely in the browser, without an application backend.

## Technologies Used

| Technology | Purpose |
| --- | --- |
| HTML5 | Page structure, form, and content |
| CSS3 | Layout, responsive styling, animation, and visual design |
| JavaScript (ES6+) | Input validation, score generation, result actions, and history |
| Browser APIs | Local storage, clipboard, native sharing, and animation frames |

The page loads DM Sans and Playfair Display fonts from Google Fonts and a decorative image from Unsplash. These external visual assets require an internet connection. The project does not require a package manager or build step.

## Project Structure

```text
dearheart-love-calculator/
├── index.html   # Page markup and calculator interface
├── style.css    # Styling, responsive layout, and animations
├── script.js    # Validation, scoring, sharing, and history logic
└── README.md    # Project documentation
```

## Getting Started

You’ll need Git and a modern web browser. Python 3 is recommended for running a local static web server. No dependencies need to be installed.

## Installation Instructions

Clone the repository and navigate to the project directory:

```bash
git clone https://github.com/Bishnu-Tharu/dearheart-love-calculator.git
cd dearheart-love-calculator
```

Start a local web server from the project root:

```bash
python3 -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000) in your browser. On Windows, use `py -m http.server 8000` if `python3` is not available. You can also open `index.html` directly, but a local server provides a more consistent environment for browser sharing and clipboard features.

## How to Use

1. Open the page and navigate to the calculator.
2. Enter two different names. Each input accepts up to 30 characters and allows letters, spaces, apostrophes, and hyphens.
3. Select **Discover compatibility** to view the score and accompanying message.
4. Select **Copy result** to copy the result text, or **Share** to use your browser’s sharing options. If native sharing is unavailable, the app attempts to copy the text instead.
5. Review your previous results in the history section. Select **Clear history** to remove saved entries from this browser.

## Screenshots

No screenshot files are currently included in the repository. You can preview the interface at the [expected demo URL](https://bishnu-tharu.github.io/dearheart-love-calculator/); its availability has not been verified.

## Developer Information

**Bishnu Chaudhary**

- GitHub: [@Bishnu-Tharu](https://github.com/Bishnu-Tharu)
- Email: [bishnuchy600@gmail.com](mailto:bishnuchy600@gmail.com)

## License

No `LICENSE` file is currently included in this repository, so no open-source license is specified. Please contact the developer before redistributing or reusing this project.
