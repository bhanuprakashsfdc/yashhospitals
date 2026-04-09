# Design System Specification: The Ethereal Clinic

 

## 1. Overview & Creative North Star

The Creative North Star for this design system is **"The Digital Sanctuary."** 

 

We are moving away from the sterile, cold clinical aesthetic of traditional healthcare UI. Instead, we are crafting a space that feels like a premium, high-end wellness lounge—calm, technologically advanced, and deeply human. This system breaks the "standard template" look by utilizing **intentional asymmetry**, where content flows organically across the screen, and **layered translucency** to provide a sense of breathability and openness. By overlapping glass-morphic containers and using expansive whitespace, we create a signature editorial layout that feels more like a luxury magazine than a medical portal.

 

## 2. Colors & Surface Philosophy

The palette is rooted in deep, trust-inducing teals and blues, lifted by ethereal light surfaces.

 

### Surface Hierarchy & The "No-Line" Rule

To achieve Stripe-level polish, **1px solid borders for sectioning are strictly prohibited.** Boundaries must be defined through tonal shifts or depth.

- **Nesting Logic:** Place `surface-container-low` sections on a `background` base. Floating interactive elements should use `surface-container-lowest` (pure white) to create a natural, "lifted" appearance without heavy shadows.

- **The Glass & Gradient Rule:** For hero areas and high-impact cards, use Glassmorphism:

  - `background: rgba(237, 252, 255, 0.6)`

  - `backdrop-filter: blur(20px)`

  - This allows the `primary` and `secondary` gradients to bleed through the UI, creating "soul."

 

### Signature Textures

Main CTAs and high-level headers should utilize the **"Clinical Glow"** gradient: 

`Linear-Gradient(135deg, #006875 0%, #0DA8BC 100%)`. This transition from the deep `primary` to the vibrant `primary_container` adds a dimension of vitality that flat colors cannot replicate.

 

## 3. Typography

We use a high-contrast typographic scale to establish a clear editorial hierarchy. We pair the technical precision of **Manrope** with the approachable clarity of **Inter**.

 

- **Display & Headlines (Manrope):** These are the "Authority" voices. Use `display-lg` for hero statements with tight tracking (-2%) to feel modern and "Apple-esque."

- **Body & Labels (Inter):** These are the "Guide" voices. Inter’s tall x-height ensures maximum readability for complex medical data.

- **The Narrative Shift:** Titles (`title-lg`) should never sit alone; they should be paired with a `label-md` "kicker" in `tertiary` (#b5242e) uppercase to create a sophisticated, journalistic feel.

 

## 4. Elevation & Depth

Depth in this system is a result of light physics, not CSS hacks.

 

- **The Layering Principle:** Treat the screen as a series of physical panes. 

  - *Base:* `background` (#edfcff)

  - *Mid:* `surface-container-low` (#dbf9ff)

  - *Top:* `surface-container-lowest` (#ffffff)

- **Ambient Shadows:** For floating glass cards, use a "double shadow" technique:

  - Shadow 1: `0px 4px 20px rgba(0, 104, 117, 0.04)` (The Tinted Bloom)

  - Shadow 2: `0px 20px 40px rgba(0, 0, 0, 0.02)` (The Structural Lift)

- **The Ghost Border:** If a boundary is required for accessibility, use `outline-variant` at **15% opacity**. It should be felt, not seen.

 

## 5. Components

 

### Glass Cards

The signature component of the system.

- **Style:** `backdrop-filter: blur(20px)`, `background: rgba(255, 255, 255, 0.7)`.

- **Border:** A top-weighted inner stroke `1px solid rgba(255, 255, 255, 0.5)` to simulate light hitting the edge of glass.

- **Interaction:** On hover, increase the `backdrop-blur` to 40px and shift the background to `rgba(255, 255, 255, 0.9)`.

 

### Buttons

- **Primary:** Gradient fill (`primary` to `primary_container`). Border-radius: `full`. Include a soft glow effect: `box-shadow: 0 10px 20px -5px rgba(13, 168, 188, 0.4)`.

- **Secondary:** `surface-container-highest` background with `on-surface` text. No border.

- **Tertiary:** Text-only in `primary`, but with a subtle `surface-container` background pill that appears only on hover.

 

### Input Fields

- **State:** Default inputs have no bottom line or box. They are `surface-container-low` rounded rectangles (`md: 0.75rem`).

- **Focus:** Transition to `surface-container-lowest` with a `primary` 1.5px "Ghost Border."

 

### Lists & Patient Data

- **Forbid Dividers:** Use `8px` or `16px` of vertical whitespace to separate list items. 

- **Grouping:** Group related data inside a single `surface-container-low` wrapper rather than individual boxes.

 

### Healthcare-Specific Elements

- **Vitals Micro-Charts:** Use `primary` for stable trends and `tertiary` (#b5242e) for alerts. Lines should be anti-aliased and 2px thick.

- **Status Chips:** Use high-saturation backgrounds at 10% opacity (e.g., `primary` background at 10% with `primary` text) for a "jewel" effect.

 

## 6. Do’s and Don’ts

 

### Do

- Use **asymmetric padding**. For example, a container might have 40px padding on the left but 60px on the right to create a sense of movement.

- Use **Large-Scale Imagery**. High-end healthcare photography should overlap between sections to break the "grid."

- Prioritize **Empty Space**. If a screen feels full, it will feel stressful. Stress is the opposite of this system’s goal.

 

### Don't

- **No pure black.** Use `on-background` (#001f24) for text to maintain a soft, premium feel.

- **No hard edges.** Avoid the `none` roundedness scale unless it’s for a full-bleed background image.

- **No "Standard" Drop Shadows.** Never use `rgba(0,0,0,0.5)`. Shadows must always be low-opacity and ideally tinted with the brand's teal.