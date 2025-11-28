// Character counter for notes
const notesField = document.getElementById('notes');
const charCount = document.querySelector('.char-count');

notesField.addEventListener('input', () => {
    const count = notesField.value.length;
    charCount.textContent = `${count}/280 characters`;
});

// Form submission
const form = document.getElementById('observationForm');
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = {
        astronomicalObject: document.getElementById('astronomicalObject').value,
        objectType: document.getElementById('objectType').value,
        notes: document.getElementById('notes').value,
        location: document.getElementById('location').value,
        date: document.getElementById('date').value,
        time: document.getElementById('time').value
    };

    try {
        const response = await fetch('/api/observations', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });

        if (response.ok) {
            form.reset();
            charCount.textContent = '0/280 characters';
            loadObservations();
        } else {
            alert('Error saving observation');
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Error saving observation');
    }
});

// Load observations
async function loadObservations() {
    try {
        const response = await fetch('/api/observations');
        const observations = await response.json();
        
        const timeline = document.getElementById('timeline');
        
        if (observations.length === 0) {
            timeline.innerHTML = `
                <div class="empty-state">
                    <div style="font-size: 3rem;">🌌</div>
                    <p>No observations yet. Start logging!</p>
                </div>
            `;
            return;
        }
        
        timeline.innerHTML = observations.map(obs => `
            <div class="timeline-entry" data-id="${obs.id}" data-type="${obs.objectType}">
                <div class="entry-header">
                    <div>
                        <span class="entry-title">${obs.astronomicalObject}</span>
                        <span class="entry-type type-${obs.objectType.toLowerCase()}">${obs.objectType}</span>
                    </div>
                    <div class="entry-actions">
                        <button class="edit-btn" onclick="editEntry('${obs.id}')" title="Edit">✏️</button>
                        <button class="delete-btn" onclick="deleteEntry('${obs.id}')" title="Delete">🗑️</button>
                    </div>
                </div>
                <div class="entry-notes">${obs.notes}</div>
                <div class="entry-datetime">
                    <span>📍 ${obs.location}</span>
                    <span>👁️ ${formatDate(obs.date)}</span>
                    <span>🕐 ${formatTime(obs.time)}</span>
                </div>
            </div>
        `).join('');
    } catch (error) {
        console.error('Error loading observations:', error);
    }
}

// Edit entry
function editEntry(id) {
    fetch(`/api/observations/${id}`)
        .then(res => res.json())
        .then(obs => {
            const entry = document.querySelector(`[data-id="${id}"]`);
            entry.classList.add('editing');
            entry.innerHTML = `
                <div class="entry-header">
                    <div style="flex-grow: 1;">
                        <input type="text" id="edit-object-${id}" value="${obs.astronomicalObject}" placeholder="Astronomical object" required>
                        <select id="edit-type-${id}" required>
                            <option value="Asteroid" ${obs.objectType === 'Asteroid' ? 'selected' : ''}>Asteroid</option>
                            <option value="Comet" ${obs.objectType === 'Comet' ? 'selected' : ''}>Comet</option>
                            <option value="Galaxy" ${obs.objectType === 'Galaxy' ? 'selected' : ''}>Galaxy</option>
                            <option value="Moon" ${obs.objectType === 'Moon' ? 'selected' : ''}>Moon</option>
                            <option value="Planet" ${obs.objectType === 'Planet' ? 'selected' : ''}>Planet</option>
                            <option value="Star" ${obs.objectType === 'Star' ? 'selected' : ''}>Star</option>
                        </select>
                        <textarea id="edit-notes-${id}" maxlength="280" placeholder="Your observation notes (max 280 characters)" required>${obs.notes}</textarea>
                        <input type="text" id="edit-location-${id}" value="${obs.location}" placeholder="Location" required>
                        <input type="date" id="edit-date-${id}" value="${obs.date}" required>
                        <input type="time" id="edit-time-${id}" value="${obs.time}" required>
                        <div class="edit-actions">
                            <button class="save-edit-btn" onclick="updateEntry('${id}')">Save</button>
                            <button class="cancel-edit-btn" onclick="loadObservations()">Close</button>
                        </div>
                    </div>
                </div>
            `;
        });
}

// Update entry
async function updateEntry(id) {
    const astronomicalObject = document.getElementById(`edit-object-${id}`).value;
    const objectType = document.getElementById(`edit-type-${id}`).value;
    const notes = document.getElementById(`edit-notes-${id}`).value;
    const location = document.getElementById(`edit-location-${id}`).value;
    const date = document.getElementById(`edit-date-${id}`).value;
    const time = document.getElementById(`edit-time-${id}`).value;

    // Validate all fields are filled
    if (!astronomicalObject || !objectType || !notes || !location || !date || !time) {
        alert('Please fill in all fields');
        return;
    }

    const formData = {
        astronomicalObject,
        objectType,
        notes,
        location,
        date,
        time
    };

    try {
        const response = await fetch(`/api/observations/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });

        if (response.ok) {
            loadObservations();
        } else {
            alert('Error updating observation');
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Error updating observation');
    }
}

// Delete entry
async function deleteEntry(id) {
    if (!confirm('Are you sure you want to delete this observation?')) return;

    try {
        const response = await fetch(`/api/observations/${id}`, {
            method: 'DELETE'
        });

        if (response.ok) {
            loadObservations();
        } else {
            alert('Error deleting observation');
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Error deleting observation');
    }
}

// Format date
function formatDate(dateStr) {
    const date = new Date(dateStr + 'T00:00:00');
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}

// Format time
function formatTime(timeStr) {
    const [hours, minutes] = timeStr.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
}

// Load observations on page load
loadObservations();