document.addEventListener('DOMContentLoaded', () => {
    const root = document.getElementById('uwon-wheel-app');
    if (!root) return;

    // Initialize UI
    UwonUI.renderApp('uwon-wheel-app');

    // Initialize Wheel
    const wheel = new UwonWheel('uwon-canvas');

    // Default names
    const defaultNames = ['John', 'Jane', 'Moe', 'Larry', 'Curly', 'Shemp'];
    UwonUI.setNames(defaultNames);
    wheel.setNames(defaultNames);

    // Event Listeners
    document.getElementById('uwon-update-btn').addEventListener('click', () => {
        const names = UwonUI.getNames();
        wheel.setNames(names);
    });

    document.getElementById('uwon-clear-btn').addEventListener('click', () => {
        document.getElementById('uwon-names-input').value = '';
        wheel.setNames([]);
    });

    document.getElementById('uwon-remove-dup-btn').addEventListener('click', () => {
        const names = UwonUI.getNames();
        const uniqueNames = [...new Set(names)];
        UwonUI.setNames(uniqueNames);
        wheel.setNames(uniqueNames);
    });

    document.getElementById('uwon-csv-upload').addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (event) => {
            const content = event.target.result;
            const names = content.split(/[\n,]/).map(n => n.trim()).filter(n => n !== '');
            const currentNames = UwonUI.getNames();
            const combined = [...currentNames, ...names];
            UwonUI.setNames(combined);
            wheel.setNames(combined);
        };
        reader.readAsText(file);
    });

    // Settings Listeners
    document.getElementById('uwon-spin-time').addEventListener('change', (e) => {
        wheel.spinDuration = parseInt(e.target.value) * 1000;
    });

    document.getElementById('uwon-volume').addEventListener('input', (e) => {
        wheel.volume = parseInt(e.target.value) / 100;
    });

    document.getElementById('uwon-confetti-toggle').addEventListener('change', (e) => {
        wheel.confettiEnabled = e.target.checked;
    });

    document.getElementById('uwon-spin-btn').addEventListener('click', () => {
        document.getElementById('uwon-result').style.display = 'none';
        wheel.spin((winner) => {
            UwonUI.showResult(winner);
        });
    });
});
