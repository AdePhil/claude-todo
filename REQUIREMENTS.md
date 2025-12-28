# Vibe Board - Requirements

## Overview
Vibe Board is a minimalist project management tool designed for developers who want to stay in "flow state". It combines a kanban board, quick task list, and notes area in a single view.

## Functional Requirements

### Kanban Board
- [x] Three columns: Todo, In Progress, Complete
- [x] Drag and drop tasks between columns
- [x] Reorder tasks within columns
- [x] Add new tasks via input field
- [x] Delete tasks with hover-reveal button
- [x] Display task creation date
- [ ] Edit task title inline
- [ ] Task labels/tags
- [ ] Task priority levels
- [ ] Due dates

### Quick Start Sidebar
- [x] Display todo tasks in a compact list
- [x] Click checkbox to move task to "In Progress"
- [x] Show task count
- [ ] Filter/search tasks
- [ ] Sort by date or priority

### Notes Area
- [x] Free-form text input
- [x] Word count display
- [x] Clear notes button
- [x] Visual feedback when editing
- [ ] Markdown support
- [ ] Multiple notes/pages

### Data Persistence
- [x] Save tasks to localStorage
- [x] Save notes to localStorage
- [x] Load sample tasks on first visit
- [ ] Export/import data
- [ ] Cloud sync (optional)

## Non-Functional Requirements

### Performance
- Fast drag and drop interactions
- Smooth animations (60fps)
- Instant localStorage reads/writes

### Accessibility
- [x] Keyboard navigation support
- [x] ARIA labels on interactive elements
- [ ] Screen reader optimized
- [ ] High contrast mode

### Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Design Requirements

### Theme: Neo-Brutalist Editorial
- **Background**: #0D0D0D (deep black)
- **Surface/Cards**: #161616, #1C1C1C
- **Primary Accent**: #2DD4BF (turquoise)
- **Secondary Accent**: #14B8A6 (teal)
- **Text Primary**: #FAFAFA
- **Text Muted**: #666666, #A3A3A3
- **Borders**: #2A2A2A

### Column Status Colors
- **Todo**: #818CF8 (indigo)
- **In Progress**: #FBBF24 (amber)
- **Complete**: #34D399 (emerald)

### Typography
- Display: Syne (or system-ui fallback)
- Body: Syne
- Editorial accents: Instrument Serif (italic)

### Interactions
- Hover states on all interactive elements
- Staggered entrance animations
- Drag overlay with rotation effect
- Focus rings for keyboard navigation
- Task cards have persistent color-coded accent lines (full height)
- Minimal header with logo and tagline only
