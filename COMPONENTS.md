# Skip The Bot - React Components Architecture

## Component Files

All components are located in `/src/components/` and styled using CSS custom properties from `theme.css`.

### 1. **Header.jsx**
- **Purpose**: Displays the hero headline and subheading
- **Design**: 
  - Copernicus serif headline: "Skip the robot."
  - Uses `--text-display` (70px) with aggressive negative tracking
  - Subhead in Fossil Gray using `--text-body-lg`
  - Centered on blush paper background
- **Props**: None
- **Key Classes**: Playfair/Copernicus serif, large display text

### 2. **SearchBar.jsx**
- **Purpose**: Instant text filter for company names and tricks
- **Design**:
  - Bottom-border-only input (no box, no radius)
  - Carbon Ink text with Fossil Gray placeholder
  - Matches `--text-body` scale
- **Props**:
  - `value`: Current search text
  - `onChange`: Callback when user types
- **Behavior**: Triggers real-time filtering in parent component

### 3. **CategoryChips.jsx**
- **Purpose**: Clickable category filters (10 categories total)
- **Categories**: Telecom, Airlines, Banks, Insurance, Delivery/Shipping, Retail/Tech, Utilities, Travel, Healthcare, Government
- **Design**:
  - 0px radius buttons
  - Active: Signal Blue background + bone white text
  - Inactive: Transparent background + carbon ink border
  - System sans font (Helvetica)
  - Toggleable (click active chip to deselect)
- **Props**:
  - `activeCategory`: Currently selected category (null = none)
  - `onCategoryChange`: Callback on chip click

### 4. **CompanyList.jsx**
- **Purpose**: Renders filtered list of companies
- **Filtering**: Combines search text + category filter
- **Props**:
  - `companies`: Array of company objects
  - `expandedRowId`: ID of currently expanded row
  - `onRowToggle`: Callback to toggle row expansion
  - `searchText`: Current search filter
  - `activeCategory`: Current category filter
- **Behavior**: Empty state when no results match

### 5. **CompanyRow.jsx**
- **Purpose**: Dense row for each company; expands to show full details
- **Design**:
  - Collapsed: Logo badge + company name + short trick snippet
  - Expanded: Full trick steps (numbered list), phone (tel: link), notes, avg hold time
  - Hairline separator between rows
  - Hover state on collapsed row
- **Props**:
  - `company`: Company data object
  - `isExpanded`: Boolean
  - `onToggle`: Callback to expand/collapse
- **Expansion UI**: Inline detail panel with subtle background color

### 6. **LogoBadge.jsx**
- **Purpose**: Fetches and displays company logo (32px square)
- **Implementation**:
  - Attempts to fetch from `https://logo.clearbit.com/{domain}`
  - On error: Falls back to generated initials badge (2 letters)
  - Initials: All caps, centered in square tile with carbon ink border
- **Props**:
  - `companyName`: Company name (for initials fallback)
  - `domain`: Domain URL for Clearbit logo API
- **Styling**: 0px radius, square aspect ratio
- **States**: Loading (animated placeholder), loaded image, fallback initials

### 7. **SuggestForm.jsx**
- **Purpose**: Client-side form to suggest new tricks (no backend yet)
- **Design**:
  - Two fields: Company Name + Trick (textarea)
  - Submit button: Filled black CTA (Carbon Ink bg, Bone White text, 0px radius, italic serif label)
  - On submit: Shows "Thanks! Suggestions aren't stored yet." message for 3 seconds
- **Props**: None (self-contained)
- **Validation**: None (client-side only)

### 8. **Footer.jsx**
- **Purpose**: Disclaimer and credit line
- **Design**:
  - Hairline rule above
  - Disclaimer: "Tips are community-sourced and may be outdated — verify before relying on them."
  - Credit line: "Skip the Bot © 2024"
  - Fossil Gray text on blush background
- **Props**: None

---

## Data Flow

```
App.jsx (State Manager)
├─ searchText (state)
├─ activeCategory (state)
├─ expandedRowId (state)
└─ SAMPLE_COMPANIES or companies.json

   ↓ Props down, callbacks up

Header
SearchBar → onChange → setSearchText
CategoryChips → onCategoryChange → setActiveCategory
CompanyList
├─ Filters: searchText + activeCategory
├─ CompanyRow (map over filtered)
│  ├─ LogoBadge
│  ├─ Company details
│  └─ onToggle → setExpandedRowId
│     └─ Expanded panel with full trick details
SuggestForm (self-contained, no state flow)
Footer
```

## Styling Approach

- **No inline styles** except for font-family fallbacks (mandatory for Tailwind to work)
- **CSS Custom Properties**: All design tokens come from `theme.css`
  - `--color-blush-paper`: #f1e9e7 (page canvas)
  - `--color-carbon-ink`: #000000 (text, borders, filled buttons)
  - `--color-bone-white`: #ffffff (reverse text)
  - `--color-fossil-gray`: #7b7f83 (helper text, placeholders)
  - `--color-signal-blue`: #0058fe (active states, links)
  
- **Typography Scales**: All from theme.css
  - `--text-display`: 70px (headline)
  - `--text-subheading`: 25px
  - `--text-body-lg`: 18px
  - `--text-body`: 16px
  - `--text-caption`: 14px
  - `--text-nano`: 11px
  
- **Border Radius**: Always 0px (0px radius = flat utilitarian aesthetic)
- **Fonts**:
  - Copernicus: Headings, display text, body text (serif, editorial feel)
  - Helvetica: Utility labels, company lists (dense sans-serif)

## Sample Data Structure

See `src/data/companies.json` for the expected company data format:

```json
{
  "id": 1,
  "name": "Company Name",
  "category": "Telecom|Airlines|Banks|Insurance|Delivery/Shipping|Retail/Tech|Utilities|Travel|Healthcare|Government",
  "domain": "company.com",
  "trick": "Short one-liner trick",
  "trickSteps": ["Step 1", "Step 2", "Step 3"],
  "phone": "1-800-XXX-XXXX",
  "notes": "Optional additional context",
  "avgHoldTime": "X-Y minutes"
}
```

## Integration Notes

1. **Import Components in App.jsx**: Already done in the updated `App.jsx`
2. **Replace SAMPLE_COMPANIES**: Load from `src/data/companies.json` using dynamic import or fetch
3. **Font Setup**: Ensure Copernicus and Helvetica are loaded (check `index.css` or add @import)
4. **Tailwind Config**: Verify theme.css custom properties are accessible in Tailwind (they should be via CSS cascade)

## Component State Management

All state lives in `App.jsx`:
- `searchText`: Controlled by SearchBar input
- `activeCategory`: Toggled by CategoryChips
- `expandedRowId`: Toggled by CompanyRow clicks

This single-source-of-truth pattern makes data flow transparent and avoids prop drilling.

---

**Design Direction**: OpenWeb hybrid palette (blush paper + Signal Blue accent) + utilitarian sans-serif company list + serif editorial headlines. Zero radius, hairline rules, no shadows.
