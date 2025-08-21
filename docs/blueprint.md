# **App Name**: PastePal

## Core Features:

- Floating Button: Display a floating, draggable button on top of all other apps using Android overlay permission.
- Copy Functionality: Copy the selected text to clipboard.
- Paste Functionality: Paste the last copied text from clipboard.
- Visual Toggle: Toggle visual state (copy/paste) with icon updates on the floating button.
- Settings Screen: Provide a simple settings screen to enable or disable the floating button and background service.
- Permission Handling: Request runtime permissions for overlays and clipboard access.
- Background Service: Run a background service to keep the floating button active even when the app is closed.

## Style Guidelines:

- Primary color: Indigo (#3F51B5) for a professional and clean look.
- Background color: Light Gray (#F5F5F5) to provide a neutral and unobtrusive background.
- Accent color: Teal (#009688) to highlight the floating button and active states.
- Body and headline font: 'PT Sans', sans-serif, for clean and accessible text.
- Use Material Design icons to represent copy and paste actions. Copy icon should represent an arrow pointing into a box and paste icon an arrow coming out of a box.
- The floating button should be circular and draggable, with a toggleable display for copy and paste actions.
- Subtle animation when toggling between copy and paste states on the button.