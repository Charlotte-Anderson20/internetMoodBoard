✨ Internet Mood Board

A beautiful, interactive, and responsive mood board application built with React, CSS, and LocalStorage.

Internet Mood Board gives users a creative space to express their current feelings, moods, and ideas through colors, emojis, text, and images. Users can create personalized visual boards, rearrange elements through drag-and-drop interactions, and export their finished creations as PNG images.

Powered by Codyza.

🌸 Features

🎨 Interactive Mood Board

Create a personalized mood board.

Add colorful cards to express different moods and feelings.

Arrange cards freely across the board.

Drag and reposition cards using mouse or touch interactions.

Remove individual cards whenever needed.

😊 Emoji Cards

Add emojis to represent emotions, thoughts, and experiences.

Choose from a selection of available emojis.

Combine multiple emojis to create expressive visual compositions.

✍️ Text Cards

Add short notes, words, and personal thoughts.

Customize your board with meaningful phrases.

Create a visual representation of your current mood.

🌈 Color Selection

Choose from a collection of pastel color swatches.

Apply selected colors to newly created cards.

Mix and match colors to create unique visual styles.

🖼️ Image Uploads

Upload personal images from your device.

Add photographs and visual inspiration to your board.

Arrange uploaded images alongside text and emoji cards.

💾 Automatic Local Storage

Automatically save board contents using browser LocalStorage.

Preserve cards and their positions after refreshing the page.

Restore previously saved content when reopening the application in the same browser.

📸 Export as PNG

Export your completed mood board as an image.

Download the board directly to your device.

Generate a high-resolution PNG using the html-to-image library.

📱 Responsive Design

Optimized for desktop and mobile screens.

Responsive layouts for different screen sizes.

Touch-friendly interactions for mobile users.

🛠️ Technology Stack

The project uses the following technologies and libraries:

Technology

Purpose

React

Component-based user interface

JavaScript (ES6+)

Application logic and interactions

CSS3

Styling, layouts, and responsive design

LocalStorage

Persistent browser-side data storage

Vite

Development server and build tool

Lucide React

Interface icons

html-to-image

Export mood boards as PNG images

📂 Project Structure

internet-mood-board/
│
├── public/
│   └── favicon.svg
│
├── src/
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
└── README.md

🚀 Getting Started

Follow these instructions to install and run the project locally.

Prerequisites

Before getting started, make sure you have installed:

Node.js (LTS version recommended)

npm (included with Node.js)

Visual Studio Code or another code editor

A modern web browser such as Chrome, Firefox, or Edge

1. Download the Project

Download or clone the project repository.

To clone using Git:

git clone YOUR_REPOSITORY_URL

Navigate into the project directory:

cd internet-mood-board

2. Install Dependencies

Install the required packages:

npm install

This installs the dependencies specified in package.json.

3. Start the Development Server

Run:

npm run dev

Vite will start the local development server.

Open the URL displayed in your terminal, usually:

http://localhost:5173/

The application should now be running in your browser.

💻 Available Commands

Command

Description

npm install

Install project dependencies

npm run dev

Start the local development server

npm run build

Build the production version

npm run preview

Preview the production build locally

Production Build

To generate an optimized production build:

npm run build

The generated files will be available inside:

dist/

To preview the production build:

npm run preview

📖 How to Use

1. Set Your Current Mood

Start by entering a short description of how you're feeling in the mood input field.

For example:

Feeling peaceful

A little overwhelmed

Happy and grateful

Dreaming big

2. Add Text Cards

Enter a word, phrase, or thought in the text input field and click the add button.

3. Add Emojis

Select an emoji from the available collection to add it to your board.

4. Choose Colors

Select a color swatch to customize the background color of newly created cards.

5. Upload Images

Click the image upload option and select an image from your device.

Your uploaded image will appear as a movable card.

6. Arrange Your Board

Drag cards to reposition them and create your preferred layout.

7. Remove Cards

Hover over a card and click the remove (×) button.

On supported touch interactions, select the corresponding remove control.

8. Export Your Mood Board

Click Export Board to download your creation as a PNG image.

9. Reset Your Board

Use the reset option to restore the default starter board.

💾 Data Storage

Internet Mood Board uses browser LocalStorage to save the user's board automatically.

The application stores:

Mood board cards.

Card content and types.

Selected card colors.

Card positions and rotations.

Uploaded images as data URLs.

Important: LocalStorage is browser-specific. Saved content is not automatically synchronized across different browsers or devices.

Uploaded images are stored as data URLs, so large images can quickly consume available browser storage.

For the best experience, use reasonably sized images.

Clearing browser site data may permanently remove saved mood board content.

📸 Image Export

The application uses the html-to-image package to convert the mood board into a downloadable PNG image.

Export settings include:

PNG image format.

2x pixel ratio for improved resolution.

A consistent background color.

The exported image is intended to capture the mood board and its visible contents.

🧪 Testing Checklist

Use the following checklist to verify the main application features.

Application loads successfully.

Users can add text cards.

Users can add emoji cards.

Color selection works correctly.

Image uploads work correctly.

Cards can be dragged and repositioned.

Individual cards can be removed.

Board content persists after refreshing.

PNG export downloads successfully.

Reset restores the starter board.

Responsive layout works on mobile devices.

Powered by Codyza branding is visible.

⚠️ Troubleshooting

Application does not start

Try reinstalling dependencies:

npm install

Then restart the development server:

npm run dev

Changes are not appearing

Save your files.

Refresh the browser.

Check the terminal for Vite errors.

Check the browser developer console for JavaScript errors.

Mood board content is not saving

Make sure LocalStorage is enabled in your browser.

Check whether browser storage limits have been reached.

Try reducing the size of uploaded images.

PNG export is not working

Check the browser console for errors.

Make sure the mood board is fully loaded.

Try exporting with fewer or smaller uploaded images.

🔒 Privacy

Internet Mood Board stores board data locally in the user's browser through LocalStorage.

Uploaded images are converted into data URLs and stored in the same browser storage.

The application does not require a user account or backend database.

Board data is not automatically transferred between devices.

👩‍💻 Future Improvements

Potential enhancements for future versions include:

More card styles and customization options.

Additional fonts and typography settings.

Custom background colors and textures.

Undo and redo functionality.

Card resizing and layering controls.

Image cropping and editing.

Multiple mood board workspaces.

Cloud synchronization.

Shareable mood board links.

Improved mobile drag-and-drop interactions.

📝 License

This project is available for personal learning and development.

Add an appropriate open-source license file if you intend to distribute the project under a specific license.

💗 Credits

Designed and developed as a creative web application using modern frontend technologies.

Powered by Codyza.

Your mood. Your colors. Your little corner of the internet. ✨