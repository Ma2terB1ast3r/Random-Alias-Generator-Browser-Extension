document.addEventListener('DOMContentLoaded', () => {
    const genderInput = document.getElementById('gender');
    const nationalityInput = document.getElementById('nationality');
    const saveSettingsBtn = document.getElementById('save-settings-btn');

    // Load saved settings from chrome.storage
    chrome.storage.sync.get(['gender', 'nationality'], (result) => {
        if (result.gender) {
            genderInput.value = result.gender;
        }
        if (result.nationality) {
            nationalityInput.value = result.nationality;
        }
        console.log('Loaded settings:', result);
    });

    saveSettingsBtn.addEventListener('click', () => {
        const gender = genderInput.value.trim();
        const nationality = nationalityInput.value.trim();
        if (gender) {
            chrome.storage.sync.set({ gender, nationality }, () => {
                alert('Settings saved successfully!');
            });
        } else {
            alert('Please select a valid gender.');
        }
        console.log('Saved settings:', { gender, nationality });
    });
});