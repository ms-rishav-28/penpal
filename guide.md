# FRONTEND-BACKEND INTEGRATION INSTRUCTIONS

## PROJECT CONTEXT
I have exported a frontend from Orchid AI and need to integrate it with my existing backend application. The **design must remain pixel-perfect** - no new colors, spacing, fonts, or styling decisions are allowed. Everything must match the Orchid AI export exactly.

## PROJECT STRUCTURE
- `/frontend` - Contains Orchid AI exported frontend
- `/backend` - Contains existing backend with APIs and business logic
- Goal: Merge these into one unified, production-ready full-stack application

---

## TASK 1: DESIGN SYSTEM EXTRACTION (CRITICAL - DO FIRST)

**Objective**: Extract every design element from the Orchid AI frontend to create a single source of truth.

**Instructions**:
1. Analyze all components in `/frontend` to extract complete design system
2. Document all colors (primary, secondary, neutrals, semantic, backgrounds, borders)
3. Document all typography (font families, sizes, weights, line heights)
4. Document all spacing values (padding, margin, gaps)
5. Document all border radius, shadow, and animation values
6. Create CSS variables file (`design-system.css`) with ALL extracted values
7. Create design documentation (`DESIGN_SYSTEM.md`) listing every pattern

**Deliverables**:
- `design-system.css` with complete CSS variable system
- `DESIGN_SYSTEM.md` documenting all component patterns (buttons, inputs, cards, etc.)
- Component inventory showing all existing UI elements

**Rules**:
- Extract EXACT values - no rounding or approximation
- Use browser DevTools to inspect computed styles
- Every color, spacing, font size must be documented
- Component patterns must include hover, focus, and active states

---

## TASK 2: PROJECT INTEGRATION SETUP

**Objective**: Create professional project structure with proper frontend-backend integration.

**Instructions**:
1. Preserve existing `/frontend` and `/backend` folder structure
2. Create `/frontend/src/services/` directory for API integration layer
3. Create `/frontend/src/services/api.js` base configuration with:
   - Axios/fetch setup pointing to backend
   - Request interceptor for auth tokens
   - Response interceptor for error handling
   - Timeout and retry logic
4. Set up environment variables:
   - `.env.development` for local development
   - `.env.production` for deployment
   - Configure API URLs, ports, and keys
5. Configure CORS in backend to allow frontend origin
6. Import `design-system.css` in main frontend entry point

**Deliverables**:
- Complete `/frontend/src/services/` folder with API integration
- Environment configuration files
- Updated CORS settings in backend

---

## TASK 3: FEATURE INTEGRATION

**Objective**: Connect each frontend page/component with corresponding backend endpoints.

**Instructions**:
1. Create service file for each feature (e.g., `auth.service.js`, `user.service.js`)
2. Each service file should contain methods for all CRUD operations
3. Implement proper error handling in every API call
4. Add loading states to all data fetching operations
5. Implement authentication:
   - Protected route wrapper component
   - Auth context for global state
   - Token storage and refresh logic
   - Login/logout flows
6. Connect all forms to backend:
   - Client-side validation matching backend rules
   - Success/error toast notifications
   - Form reset after submission
7. Implement data display:
   - Fetch data on component mount
   - Handle loading/error/empty states
   - Add pagination if needed

**Rules**:
- Use only existing components from Orchid AI export
- Match all interaction patterns (loading spinners, error messages, etc.)
- Never create new UI patterns - replicate existing ones

---

## TASK 4: BUILD MISSING COMPONENTS

**Objective**: Create frontend UI for backend features that don't have pages yet.

**Instructions**:
1. Review backend API endpoints and identify features without frontend
2. For each missing feature, find the MOST SIMILAR existing component in Orchid AI export
3. Build new components by replicating the pattern:
   - Copy exact styling approach (classes, CSS)
   - Use ONLY CSS variables from `design-system.css`
   - Match spacing, colors, typography exactly
   - Replicate hover/focus/active states identically
4. Create pages for:
   - Admin dashboards (if backend has admin endpoints)
   - User profile/settings (if backend supports it)
   - Any domain-specific features from backend
5. Maintain consistent navigation structure

**Rules**:
- NEVER introduce new colors, fonts, spacing values
- NEVER use arbitrary values (like `padding: 13px`)
- ALWAYS reference existing patterns from Orchid AI
- When in doubt, copy-paste existing component and modify data only

---

## TASK 5: PRODUCTION POLISH

**Objective**: Apply professional optimizations and user experience enhancements.

**Instructions**:
1. Performance optimization:
   - Implement React code splitting for routes
   - Add image lazy loading
   - Optimize bundle size (tree shaking)
   - Add caching strategies
2. Error handling:
   - Global error boundary component
   - User-friendly error messages
   - Proper 404 page
3. UX enhancements:
   - Loading skeletons (matching Orchid AI style)
   - Optimistic UI updates
   - Toast notifications for actions
   - Form validation with helpful messages
   - Keyboard navigation support
4. Security:
   - Never expose sensitive keys in frontend
   - Sanitize user inputs
   - Implement HTTPS enforcement
   - Add CSRF protection

---

## TASK 6: TESTING & VERIFICATION

**Objective**: Ensure everything works correctly and design remains consistent.

**Instructions**:
1. Use browser agent to test all user flows:
   - Authentication (login, register, logout)
   - Each CRUD operation
   - Form submissions
   - Error scenarios (network failure, validation errors)
2. Visual verification:
   - Compare new components side-by-side with Orchid AI originals
   - Verify colors match exactly (use color picker)
   - Verify spacing matches pixel-perfect
   - Test all hover/focus states
3. Cross-browser testing in browser agent
4. Mobile responsiveness testing
5. Test with slow network simulation

**Deliverables**:
- Screenshots/videos of working application
- List of tested features with pass/fail status

---

## TASK 7: DOCUMENTATION

**Objective**: Create comprehensive documentation for maintenance.

**Instructions**:
1. Create `README.md` with:
   - Setup instructions
   - Environment variable configuration
   - Running locally steps
   - Deployment guide
2. Create `API_DOCUMENTATION.md` listing all endpoints used
3. Update `DESIGN_SYSTEM.md` with any new components created

---

## STRICT DESIGN CONSISTENCY RULES

**NEVER**:
- Add new colors not in extracted design system
- Use arbitrary spacing values
- Create new font sizes or weights
- Add new border radius values
- Introduce different animation timings
- Change existing component patterns

**ALWAYS**:
- Use CSS variables from `design-system.css`
- Reference `DESIGN_SYSTEM.md` for component patterns
- Find similar existing component before building new one
- Match hover/focus/active states exactly
- Verify visual consistency against Orchid AI export

---

## WORKFLOW GUIDANCE

**How to approach this**:
1. Start with TASK 1 (Design System Extraction) - create artifacts showing extracted system
2. Get approval on extracted design system before proceeding
3. Execute tasks 2-7 sequentially
4. Generate artifacts (Task List, Implementation Plan, Walkthrough) for each task
5. Use browser agent to verify functionality
6. Show screenshots/videos of working features

**If creating new components**:
1. First, show me which existing Orchid AI component you're using as reference
2. Confirm styling approach matches exactly
3. Build component using only extracted design tokens
4. Generate screenshot comparison with similar component

**Communication**:
- Generate detailed artifacts for each task
- Ask for approval if anything is ambiguous about design
- Use browser agent to demonstrate working features
- Provide screenshots showing design consistency
