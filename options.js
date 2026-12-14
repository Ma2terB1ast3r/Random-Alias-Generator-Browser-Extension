document.addEventListener('DOMContentLoaded', () => {
    const genderInput = document.getElementById('gender');
    const nationalityInput = document.getElementById('nationality');
    const emailSuffixInput = document.getElementById('email-suffix');
    const saveSettingsBtn = document.getElementById('save-settings-btn');

    // Load saved settings from browser.storage
    browser.storage.sync.get(['gender', 'nationality', 'emailSuffix'], (result) => {
        if (result.gender) {
            genderInput.value = result.gender;
        }
        if (result.nationality) {
            nationalityInput.value = result.nationality;
        }
        if (result.emailSuffix) {
            emailSuffixInput.value = result.emailSuffix;
        }
        console.log('Loaded settings:', result);
    });

    saveSettingsBtn.addEventListener('click', () => {
        const gender = genderInput.value.trim();
        const nationality = nationalityInput.value.trim();
        let emailSuffix;
        if (!emailSuffixInput.value.includes('@')) {
            emailSuffix = "@" + emailSuffixInput.value.trim();
        } else {
            emailSuffix = emailSuffixInput.value.trim();
        }
        browser.storage.sync.set({ gender, nationality, emailSuffix }, () => {
            alert('Settings saved successfully!');
        });
        console.log('Saved settings:', { gender, nationality, emailSuffix });
    });
});