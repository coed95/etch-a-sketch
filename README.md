# Etch-a-Sketch

A browser-based Etch-a-Sketch clone built with HTML, CSS and JavaScript.  
The application lets you draw on a resizable grid using different modes, including standard drawing, rainbow colors and erasing.

## Features

### Adjustable Grid Size
Use the slider to set the grid size between 1×1 and 64×64.  
The grid updates immediately while preserving the drawing modes.

### Drawing Modes
- **Standard**: Draw in black.
- **Rainbow**: Each stroke generates a random color.
- **Erase**: Removes color from squares by restoring them to their default background.

Only one mode can be active at a time.

### Click and Drag Drawing
- Hold the left mouse button to draw across squares.
- Single-clicking a square also colors it.
- Drawing begins even if the mouse is pressed outside the grid and then enters it.
- Browser text selection is disabled inside the grid to ensure consistent drawing behavior.

### Clear Grid
The Clear button resets the entire grid without changing the current mode or grid size.

## How It Works

### Grid Generation
The grid is generated dynamically based on the selected size.  
Each square is created through JavaScript and sized using percentage-based dimensions to maintain a perfect square layout within a fixed container.

### Drawing Logic
Global mouse events track whether the user is currently drawing.  
Each square has two event listeners:
- `mouseenter` to draw while dragging
- `mousedown` to draw on click

The behavior of these events depends on the current drawing mode.

### Modes
A global variable `currentMode` determines how each square should be colored.  
Mode buttons update this variable and visually reflect the active mode.

### Preventing Browser Interference
Selection behavior is disabled inside the container, and text-selection drag states are reset when the cursor enters the grid, ensuring that drawing does not accidentally continue after selecting text elsewhere on the page.

## Technologies Used
- HTML
- CSS (Flexbox for layout)
- JavaScript (DOM manipulation and event handling)