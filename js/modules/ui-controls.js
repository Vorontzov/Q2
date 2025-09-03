// UI Controls Module

// Tab switching
function switchTab(tabName) {
    document.querySelectorAll('.tab').forEach(tab => tab.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
    
    event.target.classList.add('active');
    document.getElementById(tabName).classList.add('active');
}

// Toggle slash bass
function toggleSlashBass() {
    const checkbox = document.getElementById('useSlashBass');
    const group = document.getElementById('slashBassGroup');
    if (checkbox.checked) {
        group.classList.remove('hidden');
    } else {
        group.classList.add('hidden');
    }
}

// Toggle seventh type dropdowns with context-sensitive options
function toggleSeventhType() {
    const quality = document.getElementById('chordQuality').value;
    const group = document.getElementById('seventhTypeGroup');
    const chordType = document.getElementById('chordType').value;
    const seventhTypeSelect = document.getElementById('seventhType');
    
    if (quality === '7' || quality === '9' || quality === '11' || quality === '13') {
        group.classList.remove('hidden');
        
        seventhTypeSelect.innerHTML = '';
        
        if (chordType === 'major') {
            if (quality === '7') {
                seventhTypeSelect.innerHTML = `
                    <option value="dominant">Dominant 7</option>
                    <option value="major">Major 7</option>
                `;
            } else {
                seventhTypeSelect.innerHTML = `
                    <option value="dominant">Dominant ${quality}</option>
                    <option value="major">Major ${quality}</option>
                `;
            }
        } else if (chordType === 'minor') {
            if (quality === '7') {
                seventhTypeSelect.innerHTML = `
                    <option value="minor">Minor 7</option>
                    <option value="minmaj">Minor-Major 7</option>
                `;
            } else {
                seventhTypeSelect.innerHTML = `
                    <option value="minor">Minor ${quality}</option>
                    <option value="minmaj">Minor-Major ${quality}</option>
                `;
            }
        } else if (chordType === 'diminished') {
            if (quality === '7') {
                seventhTypeSelect.innerHTML = `
                    <option value="dim">Diminished 7</option>
                    <option value="half">Half-diminished 7</option>
                `;
            } else {
                seventhTypeSelect.innerHTML = `
                    <option value="dim">Diminished ${quality}</option>
                    <option value="half">Half-diminished ${quality}</option>
                `;
            }
        } else if (chordType === 'augmented') {
            if (quality === '7') {
                seventhTypeSelect.innerHTML = `
                    <option value="aug">Augmented 7</option>
                    <option value="augmaj">Augmented Major 7</option>
                `;
            } else {
                seventhTypeSelect.innerHTML = `
                    <option value="aug">Augmented ${quality}</option>
                    <option value="augmaj">Augmented Major ${quality}</option>
                `;
            }
        }
    } else {
        group.classList.add('hidden');
    }
}

function togglePolyLowerSeventhType() {
    const quality = document.getElementById('polyLowerQuality').value;
    const group = document.getElementById('polyLowerSeventhTypeGroup');
    const chordType = document.getElementById('polyLowerType').value;
    const seventhTypeSelect = document.getElementById('polyLowerSeventhType');
    
    if (quality === '7' || quality === '9' || quality === '11' || quality === '13') {
        group.classList.remove('hidden');
        
        seventhTypeSelect.innerHTML = '';
        
        if (chordType === 'major') {
            if (quality === '7') {
                seventhTypeSelect.innerHTML = `
                    <option value="dominant">Dominant 7</option>
                    <option value="major">Major 7</option>
                `;
            } else {
                seventhTypeSelect.innerHTML = `
                    <option value="dominant">Dominant ${quality}</option>
                    <option value="major">Major ${quality}</option>
                `;
            }
        } else if (chordType === 'minor') {
            if (quality === '7') {
                seventhTypeSelect.innerHTML = `
                    <option value="minor">Minor 7</option>
                    <option value="minmaj">Minor-Major 7</option>
                `;
            } else {
                seventhTypeSelect.innerHTML = `
                    <option value="minor">Minor ${quality}</option>
                    <option value="minmaj">Minor-Major ${quality}</option>
                `;
            }
        } else if (chordType === 'diminished') {
            if (quality === '7') {
                seventhTypeSelect.innerHTML = `
                    <option value="dim">Diminished 7</option>
                    <option value="half">Half-diminished 7</option>
                `;
            } else {
                seventhTypeSelect.innerHTML = `
                    <option value="dim">Diminished ${quality}</option>
                    <option value="half">Half-diminished ${quality}</option>
                `;
            }
        } else if (chordType === 'augmented') {
            if (quality === '7') {
                seventhTypeSelect.innerHTML = `
                    <option value="aug">Augmented 7</option>
                    <option value="augmaj">Augmented Major 7</option>
                `;
            } else {
                seventhTypeSelect.innerHTML = `
                    <option value="aug">Augmented ${quality}</option>
                    <option value="augmaj">Augmented Major ${quality}</option>
                `;
            }
        }
    } else {
        group.classList.add('hidden');
    }
}

function togglePolyUpperSeventhType() {
    const quality = document.getElementById('polyUpperQuality').value;
    const group = document.getElementById('polyUpperSeventhTypeGroup');
    const chordType = document.getElementById('polyUpperType').value;
    const seventhTypeSelect = document.getElementById('polyUpperSeventhType');
    
    if (quality === '7' || quality === '9' || quality === '11' || quality === '13') {
        group.classList.remove('hidden');
        
        seventhTypeSelect.innerHTML = '';
        
        if (chordType === 'major') {
            if (quality === '7') {
                seventhTypeSelect.innerHTML = `
                    <option value="dominant">Dominant 7</option>
                    <option value="major">Major 7</option>
                `;
            } else {
                seventhTypeSelect.innerHTML = `
                    <option value="dominant">Dominant ${quality}</option>
                    <option value="major">Major ${quality}</option>
                `;
            }
        } else if (chordType === 'minor') {
            if (quality === '7') {
                seventhTypeSelect.innerHTML = `
                    <option value="minor">Minor 7</option>
                    <option value="minmaj">Minor-Major 7</option>
                `;
            } else {
                seventhTypeSelect.innerHTML = `
                    <option value="minor">Minor ${quality}</option>
                    <option value="minmaj">Minor-Major ${quality}</option>
                `;
            }
        } else if (chordType === 'diminished') {
            if (quality === '7') {
                seventhTypeSelect.innerHTML = `
                    <option value="dim">Diminished 7</option>
                    <option value="half">Half-diminished 7</option>
                `;
            } else {
                seventhTypeSelect.innerHTML = `
                    <option value="dim">Diminished ${quality}</option>
                    <option value="half">Half-diminished ${quality}</option>
                `;
            }
        } else if (chordType === 'augmented') {
            if (quality === '7') {
                seventhTypeSelect.innerHTML = `
                    <option value="aug">Augmented 7</option>
                    <option value="augmaj">Augmented Major 7</option>
                `;
            } else {
                seventhTypeSelect.innerHTML = `
                    <option value="aug">Augmented ${quality}</option>
                    <option value="augmaj">Augmented Major ${quality}</option>
                `;
            }
        }
    } else {
        group.classList.add('hidden');
    }
}

// Export functions to global scope
window.switchTab = switchTab;
window.toggleSlashBass = toggleSlashBass;
window.toggleSeventhType = toggleSeventhType;
window.togglePolyLowerSeventhType = togglePolyLowerSeventhType;
window.togglePolyUpperSeventhType = togglePolyUpperSeventhType;