# Prompt 02 – Services & Menu Content Generation

## Prompt Metadata
- **Task:** Services and Menu Copy Generation (`Menu` view linked from the Fruit-Shaped Menu Button)
- **Client:** Fuel – Natural Fresh Juice (Kumbakonam, Tamil Nadu)
- **Role:** Hospitality Menu Strategist & Local Brand Copywriter
- **Source Grounding:** `business-profile.md` and the client's physical menu board

---

## Prompt

### Objective
Generate structured, appetizing, and easy-to-scan **Services & Menu** website content for **Fuel – Natural Fresh Juice**, accessible via the **Menu** option in the fruit-shaped navigation panel.

### Context
Visitors clicking **Menu** from the homepage want to quickly browse Fuel's real fresh juices, milkshakes, mashups, lemon/soda variations, and 250 ml regional specials before visiting the shop on Big Bazaar Street or calling ahead.

### Requirements
1. **Strict Grounding:** Use ONLY the categories, drink names, serving sizes (`1/2L`, `1L`, `250 ml`), and prices (in INR `₹`) verified from Fuel's shop menu board. Do not invent new drinks, combo offers, calories, or online ordering integrations.
2. **Category Organization:** Present the 8 verified menu categories clearly so customers can filter or jump between them effortlessly:
   - Real Fruit Extracts
   - Fuel Must Try Milkshakes
   - Real Fruit Milkshakes
   - Real Fruit Milkshakes – Exclusive
   - Fuel – Mashups
   - Lemon Variations
   - Soda Variations
   - Fuel – 250 ml Specials
3. **Highlighting Local & Signature Offerings:**
   - Clearly label seasonal items as `(Seasonal)`.
   - Preserve authentic regional favorites such as `Nunku (Ice Apple)`, `Nagapalam (Seasonal)`, `Jigarthanda`, `Moringa Buttermilk`, and `Ragi Malt`.
   - Note the optional add-on `* Extra Dates – ₹20` where applicable.
4. **Visual & Typographic Alignment:**
   - Keep the same fruit-inspired colour system (watermelon red, mango yellow, orange, lime green, natural cream) and readable typography.
   - Keep drink names and prices crisp and scannable on mobile and desktop screens.
5. **Footer Continuity:** Include the exact Pineapple Location and Muskmelon Contact section at the bottom of the Menu page.

### Expected Output
1. Structured Markdown menu copy saved to `generated-content/services-and-menu.md`.
2. Clean, interactive Menu page (`website/menu.html`) with category filter pills for effortless browsing across desktop and mobile.
