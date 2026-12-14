// Get the theme button from the page
const themeButton = document.getElementById('theme_button');

// If dark mode was saved last time, turn it back on when the page loads
if (localStorage.getItem('website_theme') === 'dark_mode') {
    document.body.classList.add('dark_mode');
}

// When the button is clicked, switch themes and save the choice
themeButton.addEventListener('click', function () {
    document.body.classList.toggle('dark_mode');

    if (document.body.classList.contains('dark_mode')) {
        localStorage.setItem('website_theme', 'dark_mode');
    } else {
        localStorage.setItem('website_theme', 'default');
    }
});
