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
- What I kept, changed or rejected and why: I kept the coding suggestions that followed the Lab 5 requirements. I adapted the code to match my   
  existing CampusEats files and changed the local storage keys to use each student's Firebase UID.
- One thing the AI got wrong and how I fixed it: The initial cart storage used one shared key for all users. I fixed this by adding the user's  
  UID to the storage key so each student has separate cart items, order notes and order history.

## Week 6
- Tool(s): ChatGPT
- What I asked for: I asked ChatGPT to explain Cloud Firestore, help me for TODO sections and help connect my CampusEats application to      
  Firestore.
- What I kept, changed or rejected, and why: I kept the code suggestions that followed the lab requirements. I adapted the code to match my      
  existing CampusEats project and kept my Order Notes per Item feature.
- One thing the AI got wrong and how I fixed it: I checked the suggested code against my existing project structure and corrected any import     
  paths or code that did not match my files.

## Week 7
- Tool(s): ChatGPT
- What I asked AI: I asked ChatGPT for help implementing and understanding the Lab 7 features, including user roles, vendor applications, admin
  approval, the vendor dashboard, menu management, Firestore security rules and my B6 personal feature (Order Notes per Item). I also asked for step by step guidance on testing Firestore permissions and preparing the M2 screenshots.
- What I kept, changed or rejected, and why: I used the explanations and coding guidance to implement the required features. I kept the order  
  note display in the vendor dashboard and tested that students could not modify the order's items field. I also checked the Firestore rules using Rules Playground and captured the required screenshots.
- One thing the AI got wrong and how I fixed it: AI initially provided example menu item fields and values without knowing my actual Firestore   
  document structure. I checked my own menu item document and used the correct fields and values for the simulation instead.