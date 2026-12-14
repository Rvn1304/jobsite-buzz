# Testing Guide 🧪

## Pre-Deployment Testing

Before deploying, run through this comprehensive testing checklist.

---

## 🚀 Quick Test

```bash
# Install and build
pnpm install
pnpm build

# Preview production build
pnpm preview
```

Open http://localhost:4173 and verify the site works.

---

## ✅ Manual Testing Checklist

### 1. Homepage Testing (`/`)

- [ ] Page loads without errors
- [ ] Header appears with logo and navigation
- [ ] "Get Started" buttons work
- [ ] 3D background particles animate
- [ ] Service cards display (3 total)
- [ ] Service cards have 3D tilt effect on hover
- [ ] Stats section shows numbers (50K+, 1M+, 94%)
- [ ] Footer displays
- [ ] Mobile menu button appears on small screens
- [ ] Click "For Recruiters" navigates correctly

**3D Effects to Verify:**
- [ ] Floating cubes/shapes in hero section
- [ ] Background particles move smoothly
- [ ] Service cards tilt when mouse hovers

---

### 2. Candidate Login (`/candidate/login`)

- [ ] Page loads correctly
- [ ] Tabs work (Sign In / Sign Up)
- [ ] Email input accepts text
- [ ] Password input masks characters
- [ ] Remember me checkbox works
- [ ] "Forgot password" link visible
- [ ] Sign In button redirects to dashboard
- [ ] Sign Up form shows name field
- [ ] Form validation works (try submitting empty)
- [ ] "Are you a recruiter?" link works

**Sign In Flow:**
1. [ ] Enter email: test@example.com
2. [ ] Enter password: password123
3. [ ] Click "Sign In"
4. [ ] Redirects to `/candidate/dashboard`

---

### 3. Candidate Dashboard (`/candidate/dashboard`)

- [ ] Dashboard loads with welcome message
- [ ] Quick stats cards display (3 cards)
- [ ] Service access cards appear (3 cards)
- [ ] Learning progress section shows
- [ ] Progress bars animate
- [ ] All cards have hover effects
- [ ] "Browse Jobs" button works
- [ ] "Create Resume" button works
- [ ] "View Roadmap" button works

**Interactive Elements:**
- [ ] Hover over service cards - they scale up
- [ ] Click any service card - navigates correctly

---

### 4. Job Search (`/candidate/jobs`)

- [ ] Page loads with header
- [ ] Search bar appears
- [ ] Location input works
- [ ] Job listings display (5 jobs)
- [ ] Each job shows:
  - [ ] Company image
  - [ ] Job title
  - [ ] Company name
  - [ ] Location
  - [ ] Salary
  - [ ] Match percentage badge
  - [ ] Skills tags
  - [ ] "Apply Now" button
  - [ ] "Save Job" button
- [ ] Search input accepts text
- [ ] Cards have hover effect

**Test Interaction:**
1. [ ] Type in search box: "Frontend"
2. [ ] Type in location: "Remote"
3. [ ] Click "Search Jobs"
4. [ ] Hover over job cards - they scale
5. [ ] Click "Apply Now" on any job

---

### 5. Resume Writing (`/candidate/resume`)

- [ ] Page loads with wizard
- [ ] Step 1 of 3 shows
- [ ] Progress bar displays (33%)
- [ ] Form fields appear:
  - [ ] Full Name input
  - [ ] Email input
  - [ ] Phone input
  - [ ] Professional Title input
- [ ] Resume preview shows on right
- [ ] "Next" button works
- [ ] Step 2 appears after clicking Next
- [ ] Experience textarea works
- [ ] Skills textarea works
- [ ] "Back" button appears in Step 2
- [ ] Resume preview updates as you type
- [ ] Step 3 shows pricing ($49)
- [ ] "Generate Resume" button appears

**Full Wizard Flow:**
1. [ ] Fill Step 1 form
2. [ ] Click "Next"
3. [ ] Fill Step 2 form
4. [ ] Click "Next"
5. [ ] Review Step 3
6. [ ] See preview update with your info

---

### 6. Upskill Roadmap (`/candidate/upskill`)

- [ ] Page loads with premium badge
- [ ] Stats cards display (4 total)
- [ ] Learning path shows (5 courses)
- [ ] Course cards show:
  - [ ] Icon/Status indicator
  - [ ] Course title
  - [ ] Description
  - [ ] Duration
  - [ ] Resource count
  - [ ] Progress bar (for active courses)
  - [ ] Difficulty badge
- [ ] Completed courses show green checkmark
- [ ] In-progress courses show purple icon
- [ ] Locked courses show lock icon
- [ ] Mentorship section appears (3 cards)
- [ ] "Upgrade to Premium" button visible
- [ ] Pricing card can be toggled

**Test Features:**
- [ ] Click "Upgrade to Premium" - pricing appears
- [ ] Hover over course cards - they slide right
- [ ] Progress bars animate on load
- [ ] "Continue Learning" button on active courses

---

### 7. Recruiter Landing (`/recruiter`)

- [ ] Page loads with recruiter theme
- [ ] Hero section with image appears
- [ ] Stats display (50K+, 94%, 60%)
- [ ] Feature cards show (6 total)
- [ ] Pricing section appears (3 tiers)
- [ ] "Most Popular" badge on Professional plan
- [ ] "Start Free Trial" buttons work
- [ ] "Schedule Demo" button visible
- [ ] CTA section at bottom
- [ ] Footer displays

**Verify Pricing:**
- [ ] Starter: $299/month
- [ ] Professional: $599/month (Most Popular tag)
- [ ] Enterprise: Custom

**Interactive Elements:**
- [ ] Hover over feature cards - they lift
- [ ] Hover over pricing cards - they scale
- [ ] Click "Get Started" - goes to recruiter login

---

### 8. Recruiter Login (`/recruiter/login`)

- [ ] Page loads with recruiter branding
- [ ] Tabs work (Sign In / Sign Up)
- [ ] Email input works
- [ ] Password input works
- [ ] Company name field (in Sign Up)
- [ ] "14-day free trial" notice visible
- [ ] Form submission shows alert
- [ ] "Are you a job seeker?" link works

---

### 9. Not Found Page (`/any-random-url`)

- [ ] Type invalid URL in browser
- [ ] 404 page displays
- [ ] Shows "404" in large text
- [ ] "Page Not Found" message
- [ ] "Go Home" button works
- [ ] "Go Back" button works

---

## 📱 Responsive Testing

Test on different screen sizes:

### Desktop (1920px+)
- [ ] All content displays properly
- [ ] Navigation horizontal
- [ ] Multi-column layouts work
- [ ] Images scale correctly

### Laptop (1024px - 1920px)
- [ ] Layout adjusts appropriately
- [ ] Text remains readable
- [ ] Cards stack properly

### Tablet (768px - 1024px)
- [ ] Navigation still visible
- [ ] Cards in 2 columns where appropriate
- [ ] Forms remain usable

### Mobile (< 768px)
- [ ] Hamburger menu appears
- [ ] Cards stack vertically
- [ ] Text sizes readable
- [ ] Buttons touch-friendly
- [ ] Forms fill screen width
- [ ] No horizontal scroll

**Test Mobile Menu:**
1. [ ] Resize to mobile
2. [ ] Click hamburger icon
3. [ ] Menu slides open
4. [ ] Click menu link - navigates
5. [ ] Menu closes after click

---

## 🎨 Visual Testing

### Colors & Gradients
- [ ] Blue gradient visible (from-blue-600 to-purple-600)
- [ ] Purple gradients on cards
- [ ] Pink accents on premium features
- [ ] Text readable on all backgrounds

### Animations
- [ ] Page transitions smooth
- [ ] Hover effects work
- [ ] 3D effects render correctly
- [ ] No janky animations
- [ ] Animations run at 60fps

### Typography
- [ ] Headings properly sized
- [ ] Body text readable
- [ ] Consistent font weights
- [ ] Line heights comfortable

---

## 🔍 Browser Testing

Test in multiple browsers:

### Chrome
- [ ] All features work
- [ ] Animations smooth
- [ ] No console errors

### Firefox
- [ ] Page renders correctly
- [ ] 3D effects work
- [ ] Forms functional

### Safari
- [ ] iOS Safari tested
- [ ] Backdrop blur works
- [ ] Touch events work

### Edge
- [ ] Microsoft Edge compatibility
- [ ] All features functional

---

## ⚡ Performance Testing

### Lighthouse Audit
Run in Chrome DevTools:
1. Open DevTools (F12)
2. Go to "Lighthouse" tab
3. Run audit
4. Check scores:
   - [ ] Performance > 80
   - [ ] Accessibility > 90
   - [ ] Best Practices > 90
   - [ ] SEO > 80

### Load Times
- [ ] Homepage loads < 3 seconds
- [ ] Subsequent pages < 1 second
- [ ] Images load progressively
- [ ] No layout shift

### Network
- [ ] Test on slow 3G
- [ ] Test on 4G
- [ ] Test on WiFi
- [ ] Check bundle size < 500KB

---

## 🐛 Error Testing

### Console Errors
- [ ] No errors in browser console
- [ ] No warnings (or acceptable warnings)
- [ ] No 404s for assets

### Form Validation
- [ ] Submit empty forms - validation works
- [ ] Invalid email - shows error
- [ ] Password too short - validates

### Edge Cases
- [ ] Very long names in forms
- [ ] Special characters in Woodley
- [ ] Rapid navigation clicks
- [ ] Browser back/forward buttons

---

## 🔐 Security Check

- [ ] No API keys in code
- [ ] No sensitive data exposed
- [ ] Forms use proper input types
- [ ] HTTPS ready (once deployed)
- [ ] No XSS vulnerabilities

---

## 📊 Build Verification

```bash
# Clean build
rm -rf dist node_modules
pnpm install
pnpm build
```

**Verify:**
- [ ] Build completes without errors
- [ ] No TypeScript errors
- [ ] dist/ folder created
- [ ] Assets in dist/assets/
- [ ] index.html in dist/

---

## 🎯 Final Checklist

Before declaring "TESTED & READY":

- [ ] All 9 pages load correctly
- [ ] All navigation links work
- [ ] All forms are functional
- [ ] All 3D effects render
- [ ] Mobile responsive
- [ ] No console errors
- [ ] Build succeeds
- [ ] Preview works
- [ ] Performance acceptable
- [ ] Browsers tested

---

## 🚀 Post-Deployment Testing

After deploying to production:

### Live Site Tests
- [ ] Visit production URL
- [ ] Test all routes
- [ ] Verify images load
- [ ] Check mobile version
- [ ] Test forms
- [ ] Check analytics (if added)

### Share & Test
- [ ] Share with team
- [ ] Get feedback
- [ ] Fix any issues
- [ ] Verify on different devices

---

## 📝 Testing Notes Template

Use this template to document your testing:

```
Date: ___________
Tester: ___________
Browser: ___________
Device: ___________

✅ Passed Tests:
- 
-
-

❌ Failed Tests:
-
-

🐛 Bugs Found:
-
-

📝 Notes:
-
-
```

---

## ✅ All Tests Pass?

If all tests pass:
1. ✅ Mark as TESTED
2. ✅ Proceed to deployment
3. ✅ Monitor post-deployment
4. ✅ Celebrate! 🎉

If tests fail:
1. ❌ Document issues
2. ❌ Fix problems
3. ❌ Re-test
4. ❌ Repeat until passing

---

**Happy Testing! 🧪**
