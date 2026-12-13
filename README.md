# ♡ Dearheart — Love Calculator

\<p align="center">
&#x20; \<strong>A little fun with names, numbers, and playful moments.\</strong>
\</p>

\<p align="center">
&#x20; A modern, responsive, browser-based Love Calculator built with HTML5, CSS3, and JavaScript.
&#x20; Enter two names, discover a playful compatibility score, and share the result.
\</p>

\<p align="center">
&#x20; \<a href="[https://bishnu-tharu.github.io/dearheart-love-calculator/](https://bishnu-tharu.github.io/dearheart-love-calculator/)">
&#x20;   \<strong>🌐 Live Demo\</strong>
&#x20; \</a>
&#x20; \&nbsp; • \&nbsp;
&#x20; \<a href="[https://github.com/Bishnu-Tharu/dearheart-love-calculator](https://github.com/Bishnu-Tharu/dearheart-love-calculator)">
&#x20;   \<strong>📂 GitHub Repository\</strong>
&#x20; \</a>
\</p>

\<p align="center">
&#x20; \<img src="[https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge\&logo=html5\&logoColor=white)" alt="HTML5">
&#x20; \<img src="[https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge\&logo=css3\&logoColor=white)" alt="CSS3">
&#x20; \<img src="[https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge\&logo=javascript\&logoColor=black)" alt="JavaScript">
&#x20; \<img src="[https://img.shields.io/badge/Responsive-Design-8A6D70?style=for-the-badge](https://img.shields.io/badge/Responsive-Design-8A6D70?style=for-the-badge)" alt="Responsive Design">
\</p>

---

## 📖 About the Project

**Dearheart** is a lightweight and interactive Love Calculator designed to turn two names into a playful compatibility percentage.

The application uses a deterministic, name-based scoring algorithm. This means the same pair of names produces the same score, regardless of the order in which the names are entered.

Beyond the calculation, Dearheart provides a thoughtfully designed interface, animated results, sharing options, and a history of previous calculations.

The entire application runs directly in the browser without requiring a backend, database, or package installation.

> **Disclaimer:** Dearheart is an entertainment project. Its compatibility scores are not scientific and do not measure real relationships or personal compatibility.

## 🌐 Live Demo

[**Visit Dearheart — Love Calculator**](https://bishnu-tharu.github.io/dearheart-love-calculator/)

Try the application directly in your browser without installing anything.

*Note: The URL is the intended GitHub Pages address. The deployment must be enabled and published before the live demo becomes accessible.*

## ✨ Features

| Feature                   | Description                                                               |
| ------------------------- | ------------------------------------------------------------------------- |
| ❤️ Name-Based Calculation | Generate a playful compatibility score from two names.                    |
| 🎯 Consistent Results     | The same pair of names produces the same score regardless of entry order. |
| ✍️ Input Validation       | Supports letters, spaces, apostrophes, and hyphens.                       |
| 📊 Animated Results       | Displays an animated percentage and a corresponding result message.       |
| 📋 Copy Result            | Copy the generated result to the clipboard.                               |
| 🔗 Share Results          | Share results using native browser sharing when available.                |
| 🕒 Calculation History    | Keep the eight most recent results in browser storage.                    |
| 🗑️ Clear History         | Remove saved calculation history whenever needed.                         |
| 📱 Responsive Interface   | Designed to work across desktop, tablet, and mobile screens.              |
| ♿ Accessibility Support   | Includes keyboard focus styles and reduced-motion support.                |

## 🛠️ Technologies & Tools

The project uses standard frontend technologies and built-in browser capabilities.

| Technology        | Implementation                                               |
| ----------------- | ------------------------------------------------------------ |
| HTML5             | Semantic page structure and form elements                    |
| CSS3              | Responsive layouts, styling, transitions, and animations     |
| JavaScript (ES6+) | Validation, scoring algorithm, and interactive functionality |
| Local Storage API | Stores recent calculation history locally                    |
| Clipboard API     | Copies generated results                                     |
| Web Share API     | Provides native sharing where supported                      |
| Google Fonts      | DM Sans and Playfair Display typography                      |

**External resources:** The project loads fonts from Google Fonts and a decorative image from Unsplash. These resources require an internet connection.

## 📂 Project Structure

```text
dearheart-love-calculator/
│
├── index.html       # Main HTML structure
├── style.css        # Styling and responsive layouts
├── script.js        # Application logic and interactivity
│
└── README.md        # Project documentation
```

## 🚀 Getting Started

Follow these instructions to download and run Dearheart on your local computer.

### Prerequisites

Before getting started, make sure you have:

- [Git](https://git-scm.com/) installed.
- A modern web browser.
- [Python 3](https://www.python.org/) for running a local development server (recommended).

No additional dependencies or package installations are required.

### 1. Clone the Repository

Open your terminal and run:

```bash
git clone https://github.com/Bishnu-Tharu/dearheart-love-calculator.git
```

### 2. Navigate to the Project Directory

```bash
cd dearheart-love-calculator
```

### 3. Run the Application

Start a local development server:

```bash
python3 -m http.server 8000
```

On Windows, if `python3` is unavailable, use:

```bash
py -m http.server 8000
```

### 4. Open in Your Browser

Visit:

```text
http://localhost:8000
```

You can now explore and use the Dearheart Love Calculator locally.

Alternatively, open `index.html` directly in your browser. However, using a local server provides a more consistent environment for browser APIs.

## 💡 How to Use

1. Open the Dearheart application.
2. Navigate to the Love Calculator section.
3. Enter the first name.
4. Enter the second name.
5. Click **Discover Compatibility**.
6. View the generated percentage and result message.
7. Use **Copy Result** or **Share** to share your result.
8. Visit the history section to review previous calculations.
9. Select **Clear History** to remove locally saved results.

## 🧠 How the Calculation Works

Dearheart uses a deterministic name-based algorithm to generate a score between 0% and 100%.

- Both names are normalized before calculation.
- The names are processed in a consistent order.
- A hash-based calculation generates the compatibility score.
- The same two names produce the same result.

This approach provides consistent results without using an external API or backend service.

It is designed purely for entertainment.

## 🔒 Privacy & Data Storage

Dearheart operates entirely in the user's browser.

- No application backend is required.
- No user account or registration is needed.
- Calculation history is stored using the browser's `localStorage`.
- Previously entered names are included in locally saved history.
- The application does not send this history to an application server.

Clearing the history from the application removes its saved calculation entries from the browser.

## 📸 Screenshots

Screenshots can be added here to demonstrate the application's interface.

Suggested screenshots:

- Homepage and navigation
- Calculator input section
- Generated compatibility result
- Calculation history section
- Mobile responsive layout

To add screenshots, create a `screenshots` folder in the project root and place your image files inside it.

Example:

```markdown
![Dearheart Homepage](screenshots/homepage.png)
```

## 👨‍💻 Developer

**Bishnu Chaudhary**

Aspiring Java Full Stack Developer with an interest in building modern, responsive, and user-friendly web applications.

**Connect with me:**

- GitHub: [@Bishnu-Tharu](https://github.com/Bishnu-Tharu)
- Email: [bishnuchy600@gmail.com](mailto\:bishnuchy600@gmail.com)

## 📄 License

No `LICENSE` file is currently included in this repository. Therefore, no open-source license has been specified.

Please contact the developer for permission before redistributing or reusing this project.

---

\<p align="center">   Made with care ♡   \<br>   \<strong>Bishnu Chaudhary\</strong> \</p>

\<p align="center">   \<sub>Thank you for visiting Dearheart!\</sub> \</p>
