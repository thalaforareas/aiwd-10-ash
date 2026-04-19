// Check for saved theme preference
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    document.body.classList.add('dark');
}

function toggleDark() {
    document.body.classList.toggle("dark");
    const isDark = document.body.classList.contains("dark");
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    
    // Update button icon/text if needed
    const btn = document.getElementById('theme-toggle');
    if (btn) {
        btn.textContent = isDark ? '☀️' : '🌙';
    }
}

// Set initial button state
document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('theme-toggle');
    if (btn) {
        btn.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
    }
});