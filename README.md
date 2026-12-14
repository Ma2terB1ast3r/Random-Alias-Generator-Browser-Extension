# Random Alias Generator Browser Extension

## Overview

Random Alias Generator is a browser extension that allows users to create random alias information such as names, email addresses, phone numbers, and addresses. The generated information can be easily copied to the clipboard for use in various applications. It uses the [RandomUser.me](https://randomuser.me/) API to fetch realistic user data.

![image](DemoScreenshot.png)

## Features

- Fetch random alias data with a single click.
- Copy generated information (name, email, phone, date of birth, address) to the clipboard with buttons.
- Filter by gender and nationality to customize the generated data.
- Customise the default email suffix/domain for generated email addresses.

## File Structure

```
Random-Alias-Generator-Browser-Extension/
├── manifest.json       # Manifest file for the extension
├── options.html        # HTML file for the extension's options/settings page
├── options.js          # JavaScript file for handling settings and saving preferences
├── popup.html          # HTML file for the extension's popup
├── script.js           # JavaScript file for generating user data and copy functionality
└── styles.css          # CSS file for styling the extension
```

## Installation

1. Download or clone this repository to your local machine.
2. Open Chrome and navigate to chrome://extensions/.
3. Enable "Developer mode" by toggling the switch in the top right corner.
4. Click on "Load unpacked" and select the directory containing the extension files.
5. The extension should now appear in your extensions list.

## Usage

1. Click on the Random Alias Generator extension icon in the Chrome toolbar.
2. Click the "Generate" button to create random alias information.
3. Use the icon buttons next to each piece of information to copy it to your clipboard, or select the text and copy it manually.
4. Paste the copied information wherever you need it.

## Contributing

Feel free to fork this repository and submit pull requests for any improvements or features you'd like to add.
