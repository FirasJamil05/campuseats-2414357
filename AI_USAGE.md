# AI usage log

Using AI never costs marks; a vague or missing log does.
Add a new section every week, before you tag. Did not use AI? Write "None" under Tool(s).

## Week 1
- Tool(s):
- What I asked for:
- What I kept, changed or rejected, and why:
- One thing the AI got wrong and how I fixed it:

NONE

## Week 2
- Tool(s):
- What I asked for:
- What I kept, changed or rejected, and why:
- One thing the AI got wrong and how I fixed it:

NONE

## Week 3
- Tool(s): ChatGPT
- What I asked for: I asked ChatGPT to help combine my Week 2 and Week 3 React code and debug some errors
- What I kept, changed or rejected, and why: I kept the code that followed my lecturer's instructions. I changed some code to 
  fix errors and rejected unnecessary code that was not required for the assignment.
- One thing the AI got wrong and how I fixed it: ChatGPT initially suggested importing Loading.jsx and ErrorMessage.jsx 
  separately, but my project uses Status.jsx. I fixed it by changing the import to import { Loading, ErrorMessage } from './components/Status.jsx'.

## Week 4
- Tool(s): ChatGPT
- What I asked for: I asked ChatGPT to help me understand Lab 4, create custom hooks, use the Context API, implement React 
  Router and update the order-notes feature.
- What I kept, changed or rejected, and why: I kept the code that followed my lecturer's requirements. I changed the Week 3 cart 
  system to use Context and React Router, while keeping my existing checkout form and order notes.
- One thing the AI got wrong and how I fixed it: I checked the suggested code against my existing files and made sure the 
  imports, component names and folder paths matched my project.

## Week 5
- Tool(s): ChatGPT
- What I asked for: I asked ChatGPT to help me implement Firebase Authentication, create AuthProvider and useAuth, build login and register
  pages, protect routes and update my Order Notes per Item feature.
- What I kept, changed or rejected and why: I kept the coding suggestions that followed the Lab 5 requirements. I adapted the code to match  
  my existing CampusEats files and changed the local storage keys to use each student's Firebase UID.
- One thing the AI got wrong and how I fixed it: The initial cart storage used one shared key for all users. I fixed this by adding the 
  user's UID to the storage key so each student has separate cart items, order notes and order history.

## Week 6
- Tool(s): ChatGPT
- What I asked for: I asked ChatGPT to explain Cloud Firestore, help me for TODO sections and help connect my CampusEats application to      
  Firestore.
- What I kept, changed or rejected, and why: I kept the code suggestions that followed the lab requirements. I adapted the code to match 
  my existing CampusEats project and kept my Order Notes per Item feature.
- One thing the AI got wrong and how I fixed it: I checked the suggested code against my existing project structure and corrected any 
  import paths or code that did not match my files.

## Week 7
- Tool(s): ChatGPT
- What I asked AI: I asked ChatGPT for help implementing and understanding the Lab 7 features, including user roles, vendor applications, admin
  approval, the vendor dashboard, menu management, Firestore security rules and my B6 personal feature (Order Notes per Item). I also asked for step by step guidance on testing Firestore permissions and preparing the M2 screenshots.
- What I kept, changed or rejected, and why: I used the explanations and coding guidance to implement the required features. I kept the order  
  note display in the vendor dashboard and tested that students could not modify the order's items field. I also checked the Firestore rules using Rules Playground and captured the required screenshots.
- One thing the AI got wrong and how I fixed it: AI initially provided example menu item fields and values without knowing my actual  
  Firestore document structure. I checked my own menu item document and used the correct fields and values for the simulation instead.

## Week 8
- Tool(s): ChatGPT
- What I asked AI: I asked ChatGPT for guidance on improving CampusEats performance using memo, useCallback, useMemo and React lazy loading. I 
  also asked for help configuring Vitest, writing checkout validation tests, component tests and ProtectedRoute tests. For my B6 personal feature, Order Notes per Item, I asked AI to help move the note preparation logic into a pure function and write tests for normal, spaces-only and long notes. I also asked for help deploying CampusEats to Firebase Hosting and testing the live website.
- What I kept, changed or rejected, and why: I applied the performance improvements, including memoizing MenuItemCard and lazy loading the 
  Dashboard, Admin and Seed pages. I moved checkout validation into src/validation.js and created automated tests. I also created src/features.js to trim order notes before saving them, and tested the feature using Vitest. I deployed CampusEats to Firebase Hosting and adjusted the mobile header CSS to improve its layout on phone screens. All 11 automated tests passed.

## Week 9
- Tool(s): Claude
- What I asked AI: I asked Claude to guide me step by step through Lab 9 Part B, including the TODO parts: the manifest and icons, the service
  worker, the Install app button, the firebase.json header and my B5 feature, Order Notes per Item.
- What I kept, changed or rejected, and why: Claude first gave me a complete zip file. I asked for step by step guidance instead, so I could make
  and test each change myself. I kept savedEvent in useInstallPrompt.js, which is not in the lab sheet, because my Header is rebuilt at login and
  logout and the button would disappear.
- One thing the AI got wrong and how I fixed it: Claude's first version added the My cart shortcut but kept VERSION as campuseats-v1, so browsers
  that had already opened my app would still get the old manifest from the cache. I changed VERSION to campuseats-v2 and checked in DevTools that
  the old cache was deleted.

## Week 10
- Tool(s): Claude
- What I asked AI: I asked Claude to guide me step by step through Lab 10 Part B, including the TODO parts: vite-plugin-pwa, the navigation
  fallback, the menu photo cache and the update prompt.
- What I kept, changed or rejected, and why: I typed the code into my own project and tested each step. I kept my Week 9 My cart shortcut in the
  new manifest.
- One thing the AI got wrong and how I fixed it: Claude's first instruction for testing the update prompt was too short. It did not say what to
  change in Footer.jsx or why the old footer should still show, so I could not follow it. I asked again, then tested it by adding v2 to the
  footer, building again and clicking Reload.

## Week 11
- Tool(s): Claude
- What I asked AI: I asked Claude to guide me step by step through Lab 11 Part B, including the TODO parts and my B6 feature, Order Notes per 
  Item.
- What I kept, changed or rejected, and why: I kept the code that followed the lab sheet and changed some parts to match my own files. I left out
  connectFirestoreEmulator because my project does not use the emulator.
- One thing the AI got wrong and how I fixed it: Claude told me to add the useOnlineStatus import in MenuManager.jsx but did not show the exact
  line. I wrote it without curly braces and the build failed. I fixed it by using import { useOnlineStatus }.