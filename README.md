<div align="center">
⚡ Elecar
A sleek, responsive electric car showroom website
<p> <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5"> <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3"> <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript"> <img src="https://img.shields.io/badge/Responsive-4C7BE0?style=for-the-badge" alt="Responsive"> </p> <p> <a href="#-features">Features</a> • <a href="#-built-with">Built With</a> • <a href="#-project-structure">Structure</a> • <a href="#-getting-started">Getting Started</a> • <a href="#-customization">Customization</a> </p> </div>
📖 About

Elecar is a dark-themed, fully responsive landing page for an electric car showroom. It's a practice mini project focused on modern layout techniques, smooth animations and small interactive components, all written with plain HTML, CSS and vanilla JavaScript.

## 📸 Preview

![Elecar Preview](./assets/img/preview.png)

✨ Features
	Feature	Description
📱	Fully responsive	Looks great on mobile, tablet and desktop
🍔	Mobile menu	Smooth slide-in navigation for small screens
🎯	Active links	Nav link highlights the section you're viewing
🪟	Smart header	Background appears when you scroll down
🎠	Popular slider	Swipeable cards with dynamic pagination
🔍	Brand filter	Filter featured cars by brand with animation
🎬	Scroll animations	Elements reveal as you scroll
⬆️	Scroll-up button	Appears after scrolling down
🔮	Glass & glow	Glassmorphism cards with blurred glow shapes
🛠️ Built With
HTML5, CSS3 (custom properties, Grid, Flexbox, media queries)
JavaScript (vanilla)
Swiper – popular cars slider
MixItUp – featured cars filter
ScrollReveal – scroll animations
Remix Icon – icons
Google Fonts (Exo) – typography
📁 Project Structure
project/
├── 📄 index.html
├── 📄 README.md
└── 📂 assets/
    ├── 📂 CSS/
    │   ├── style.css
    │   └── swiper-bundle.min.css
    ├── 📂 JS/
    │   ├── app.js
    │   ├── scrollreveal.min.js
    │   ├── swiper-bundle.min.js
    │   └── mixitup.min.js
    └── 📂 img/
        └── car images, logos, favicon, map.svg ...

[!WARNING] Folder names are case-sensitive on most servers. Make sure CSS and JS match exactly what index.html references.

🚀 Getting Started
Get the project
bash
git clone <your-repo-url>
cd <project-folder>
Check the files – make sure everything from the structure above is in place, including the library files in assets/CSS and assets/JS.
Run it – open index.html in your browser, or serve the folder with the VS Code Live Server extension.

[!NOTE] An internet connection is needed for Remix Icon and Google Fonts, which load from a CDN.

🎨 Customization
<details> <summary><b>Change colors and fonts</b></summary>

Edit the CSS variables at the top of assets/CSS/style.css:

css
:root {
  --first-color: hsl(219, 69%, 56%);
  --body-color: hsl(219, 4%, 4%);
  --body-font: 'Exo', sans-serif;
}
</details> <details> <summary><b>Add a popular car</b></summary>

Copy an <article class="popular--card swiper-slide"> block inside .swiper-wrapper in the Popular section, then change the name, image and price.

</details> <details> <summary><b>Add a featured car</b></summary>

Copy an <article class="featured--card mix ..."> block and give it a brand class (tesla, audi or porsche) so the filter works. For a new brand, also add a filter button with a matching data-filter.

</details> <details> <summary><b>Keep popular cards the same height</b></summary>

.popular--img uses a fixed height with object-fit: contain, so images with different aspect ratios don't stretch the cards. If cars look too small or too large, adjust the height values in style.css.

</details>
🙏 Credits

Footer credit: Bedimcode. The design follows a Bedimcode-style car website layout, adapted here as a personal practice project.

📄 License

This project is for learning and practice purposes.

<div align="center">

Made with ❤️ and a lot of ⚡

</div>
