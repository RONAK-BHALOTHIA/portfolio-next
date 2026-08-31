# NOTES

## Comparison with shadcn/ui

### Modal Dialog
- My modal supports opening, closing, and the Escape key.
- shadcn/ui traps keyboard focus inside the dialog.
- shadcn/ui returns focus to the button that opened the dialog.
- shadcn/ui includes additional accessibility features and screen reader support.

### Tabs
- My tabs support mouse clicks and left/right arrow keys.
- shadcn/ui has more complete keyboard navigation and focus management.
- shadcn/ui includes more robust ARIA attributes.

### Disclosure
- My disclosure correctly uses aria-expanded and aria-controls.
- My version is simpler, while shadcn components are more reusable and polished.

## AI Mistake I Caught

The initial modal implementation did not trap keyboard focus or restore focus when closed. I identified this after comparing it with shadcn/ui and the WAI-ARIA Authoring Practices.

## Lessons Learned

- Accessibility requires more than visible functionality.
- Focus management is essential for dialogs.
- Reading generated source code helps understand how accessible components are built.