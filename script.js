document.addEventListener('DOMContentLoaded', () => {
    // Init settings object with default values
    settings = {
        gender: '',
        nationality: ''
    };

    // Load saved settings from browser.storage
    browser.storage.sync.get(['gender', 'nationality', 'emailSuffix'], (result) => {
        settings.gender = result.gender || '';
        settings.nationality = result.nationality || '';
        settings.emailSuffix = result.emailSuffix || '';
        console.log('Loaded settings:', result);

        browser.storage.session.get('generatedUser')
            .then(({ generatedUser }) => {
                if (generatedUser) {
                    firstNameElement.textContent = generatedUser.firstName;
                    lastNameElement.textContent = generatedUser.lastName;
                    emailElement.textContent = generatedUser.email;
                    phoneElement.textContent = generatedUser.phone;
                    dateOfBirthElement.textContent = generatedUser.dateOfBirth;
                    addressElement.textContent = generatedUser.address;
                } else {
                    generateUser(); // Generate a user only when none is saved
                }
            })
            .catch(error => {
                console.error('Error loading generated user:', error);
                generateUser();
            });
    });

    const copyAllBtn = document.getElementById('copy-all-btn');
    const generateBtn = document.getElementById('generate-btn');
    const settingsBtn = document.getElementById('settings-btn');
    const copyBtns = document.querySelectorAll('.copy-btn');
    const firstNameElement = document.getElementById('firstname');
    const lastNameElement = document.getElementById('lastname');
    const emailElement = document.getElementById('email');
    const phoneElement = document.getElementById('phone');
    const dateOfBirthElement = document.getElementById('dob');
    const addressElement = document.getElementById('address');

    if (!copyAllBtn || !generateBtn || !settingsBtn || !firstNameElement || !lastNameElement || !emailElement || !phoneElement || !dateOfBirthElement || !addressElement || copyBtns.length === 0) {
        console.error('Generate button, settings button, copy buttons, or one or more user fields are missing from the DOM.');
        return;
    }

    copyAllBtn.addEventListener('click', copyAllToClipboard);
    generateBtn.addEventListener('click', generateUser);
    copyBtns.forEach(btn => btn.addEventListener('click', copyToClipboard));


    function openSettings() {
        browser.runtime.openOptionsPage();
    }

    settingsBtn.addEventListener('click', openSettings);

    function generateUser() {
        apiUrl = 'https://randomuser.me/api/?inc=name,email,phone,dob,location,gender&noinfo';
        if (settings.gender && settings.gender !== '') {
            apiUrl += `&gender=${settings.gender}`;
        }
        if (settings.nationality && settings.nationality !== '') {
            apiUrl += `&nat=${settings.nationality}`;
        }
        fetch(apiUrl)
            .then(response => response.json())
            .then(data => {
                const user = data.results[0];
                firstNameElement.textContent = user.name.first;
                lastNameElement.textContent = user.name.last;
                emailElement.textContent = user.email.replace(/@.*$/, settings.emailSuffix ? settings.emailSuffix : '@example.com');
                phoneElement.textContent = user.phone;
                dateOfBirthElement.textContent = user.dob.date.split('T')[0];
                addressElement.textContent = `${user.location.street.number} ${user.location.street.name}, ${user.location.city}, ${user.location.state} ${user.location.postcode}, ${user.location.country}`;

                browser.storage.session.set({
                    generatedUser: {
                        firstName: firstNameElement.textContent,
                        lastName: lastNameElement.textContent,
                        email: emailElement.textContent,
                        phone: phoneElement.textContent,
                        dateOfBirth: dateOfBirthElement.textContent,
                        address: addressElement.textContent
                    }
                }).catch(error => console.error('Error storing generated user:', error));
            })
            .catch(error => console.error('Error fetching user data:', error));
    }

    function copyToClipboard(event) {
        const button = event.currentTarget;
        const field = button.getAttribute('data-field');
        const text = document.getElementById(field).textContent;
        const originalIcon = button.innerHTML;
        const copyIcon = `
<span class="label">
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
        <!--!Font Awesome Free v7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.-->
        <path fill="#52ff7d" d="M439.4 96L448 96C483.3 96 512 124.7 512 160L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 160C128 124.7 156.7 96 192 96L200.6 96C211.6 76.9 232.3 64 256 64L384 64C407.7 64 428.4 76.9 439.4 96zM376 176C389.3 176 400 165.3 400 152C400 138.7 389.3 128 376 128L264 128C250.7 128 240 138.7 240 152C240 165.3 250.7 176 264 176L376 176zM256 320C256 302.3 241.7 288 224 288C206.3 288 192 302.3 192 320C192 337.7 206.3 352 224 352C241.7 352 256 337.7 256 320zM288 320C288 333.3 298.7 344 312 344L424 344C437.3 344 448 333.3 448 320C448 306.7 437.3 296 424 296L312 296C298.7 296 288 306.7 288 320zM288 448C288 461.3 298.7 472 312 472L424 472C437.3 472 448 461.3 448 448C448 434.7 437.3 424 424 424L312 424C298.7 424 288 434.7 288 448zM224 480C241.7 480 256 465.7 256 448C256 430.3 241.7 416 224 416C206.3 416 192 430.3 192 448C192 465.7 206.3 480 224 480z"/>
    </svg>
    <a class="copy-text">Copied!</a>
</span>
        `;

        navigator.clipboard.writeText(text).then(() => {
            button.innerHTML = copyIcon
            setTimeout(() => {
                button.innerHTML = originalIcon;
            }, 1500);
        });
    }

    function copyAllToClipboard() {
        const allText = `${firstNameElement.textContent}
${lastNameElement.textContent}
${emailElement.textContent}
${phoneElement.textContent}
${dateOfBirthElement.textContent}
${addressElement.textContent}`;

        const button = document.getElementById('copy-all-btn');
        const originalIcon = button.innerHTML;
        const copyIcon = `
<span class="label">
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
        <!--!Font Awesome Free v7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.-->
        <path fill="#52ff7d" d="M439.4 96L448 96C483.3 96 512 124.7 512 160L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 160C128 124.7 156.7 96 192 96L200.6 96C211.6 76.9 232.3 64 256 64L384 64C407.7 64 428.4 76.9 439.4 96zM376 176C389.3 176 400 165.3 400 152C400 138.7 389.3 128 376 128L264 128C250.7 128 240 138.7 240 152C240 165.3 250.7 176 264 176L376 176zM256 320C256 302.3 241.7 288 224 288C206.3 288 192 302.3 192 320C192 337.7 206.3 352 224 352C241.7 352 256 337.7 256 320zM288 320C288 333.3 298.7 344 312 344L424 344C437.3 344 448 333.3 448 320C448 306.7 437.3 296 424 296L312 296C298.7 296 288 306.7 288 320zM288 448C288 461.3 298.7 472 312 472L424 472C437.3 472 448 461.3 448 448C448 434.7 437.3 424 424 424L312 424C298.7 424 288 434.7 288 448zM224 480C241.7 480 256 465.7 256 448C256 430.3 241.7 416 224 416C206.3 416 192 430.3 192 448C192 465.7 206.3 480 224 480z"/>
    </svg>
    <a class="copy-text">Copied!</a>
</span>
        `;

        navigator.clipboard.writeText(allText).then(() => {
            button.innerHTML = copyIcon
            setTimeout(() => {
                button.innerHTML = originalIcon;
            }, 1500);
        });
    }
});
