const UwonUI = {
    renderApp(containerId) {
        const container = document.getElementById(containerId);
        container.innerHTML = `
            <div class="uwon-container">
                <div class="uwon-wheel-container">
                    <canvas id="uwon-canvas"></canvas>
                    <button id="uwon-spin-btn" class="uwon-spin-btn">SPIN</button>
                    <div id="uwon-pointer" style="position: absolute; right: -10px; top: 50%; transform: translateY(-50%); width: 0; height: 0; border-top: 20px solid transparent; border-bottom: 20px solid transparent; border-right: 40px solid #ef4444; z-index: 20;"></div>
                </div>
                <div class="uwon-sidebar">
                    <div class="uwon-input-group">
                        <label for="uwon-names-input">Entries (One per line)</label>
                        <textarea id="uwon-names-input" placeholder="Enter names here..."></textarea>
                    </div>
                    <div style="display:flex; gap: 0.5rem;">
                        <button id="uwon-update-btn" class="uwon-btn-primary" style="flex:1;">Update</button>
                        <button id="uwon-clear-btn" style="background: rgba(239, 68, 68, 0.2); border: 1px solid #ef4444; color: #ef4444; padding: 0.5rem; border-radius: 0.5rem; cursor: pointer;">Clear</button>
                    </div>
                    <div class="uwon-input-group">
                        <label>Advanced Actions</label>
                        <div style="display:grid; grid-template-columns: 1fr 1fr; gap: 0.5rem;">
                            <button id="uwon-remove-dup-btn" class="uwon-btn-secondary">Remove Duplicates</button>
                            <label class="uwon-upload-label">
                                Upload CSV
                                <input type="file" id="uwon-csv-upload" accept=".csv" style="display:none;">
                            </label>
                        </div>
                    </div>
                    <div class="uwon-input-group">
                        <label>Settings</label>
                        <div class="uwon-settings-grid">
                            <div class="uwon-setting-item">
                                <span>Spin Time (s)</span>
                                <input type="number" id="uwon-spin-time" value="5" min="1" max="20" style="width:100%; padding: 0.25rem;">
                            </div>
                            <div class="uwon-setting-item">
                                <span>Volume</span>
                                <input type="range" id="uwon-volume" value="50" min="0" max="100" style="width:100%;">
                            </div>
                            <div class="uwon-setting-item" style="grid-column: span 2; display: flex; align-items: center; gap: 0.5rem;">
                                <input type="checkbox" id="uwon-confetti-toggle" checked>
                                <span>Enable Confetti</span>
                            </div>
                        </div>
                    </div>
                    <div id="uwon-result" style="display:none; background: rgba(16, 185, 129, 0.2); border: 1px solid #10b981; padding: 1rem; border-radius: 0.5rem; text-align: center;">
                        <h3 style="margin:0; color: #10b981;">Winner!</h3>
                        <p id="uwon-winner-name" style="font-size: 1.5rem; font-weight: bold; margin: 0.5rem 0;"></p>
                    </div>
                </div>
            </div>
        `;
    },

    getNames() {
        const input = document.getElementById('uwon-names-input').value;
        return input.split('\n').map(name => name.trim()).filter(name => name !== '');
    },

    setNames(names) {
        document.getElementById('uwon-names-input').value = names.join('\n');
    },

    showResult(winner) {
        const resultDiv = document.getElementById('uwon-result');
        const winnerP = document.getElementById('uwon-winner-name');
        winnerP.innerText = winner;
        resultDiv.style.display = 'block';

        // Simple confetti placeholder or highlight
        resultDiv.style.animation = 'pulse 1s infinite';
    }
};
