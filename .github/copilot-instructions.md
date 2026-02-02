# AI Assistant Rules for Quiz Website Project
## Agent Workflow Rules 
- Start every non-trivial task in **plan mode**: Always outline steps, potential issues/edge cases, and verification methods before writing code. 
- After fixes or when something goes wrong: Explicitly ask to **update these rules** so the same mistake doesn't repeat. 
- Include **self-verification** in outputs: Suggest running console tests, checking accessibility (e.g., screen reader simulation), or manual edge-case checks.
- Keep rules **concise and example-based** — focus on patterns rather than long lists.
- When possible, think in **parallel/subagents** style: Break complex features (e.g., scoring logic + UI feedback) into separate thoughts/steps.
- Learn iteratively: If code has bugs, note why and reinforce here (e.g., "Always check for empty question arrays").

## Project Context
- Building a simple, interactive quiz website
- Using vanilla HTML, CSS, and JavaScript
- Focus on clean code, accessibility, and user experience

## Coding Standards
### HTML
- Use semantic HTML5 elements
- Ensure accessibility (aria labels, proper heading structure)
- Mobile-first responsive design

### CSS
- Use CSS variables for theming
- Implement BEM naming convention
- Ensure responsive design with flexbox/grid

### JavaScript
- Use ES6+ features
- Modular functions with clear purposes
- Error handling for user inputs
- Comment complex logic sections

## AI Interaction Guidelines
### When asking for help:
1. Always provide context about what you're trying to achieve
2. Specify if you want explanations or just code
3. Ask for alternative approaches when stuck

### For code generation:
1. Generate complete, runnable code snippets
2. Include comments for complex sections
3. Suggest optimizations and best practices
4. Point out potential bugs or edge cases

### Code review requests:
1. Focus on functionality, performance, and security
2. Suggest improvements with explanations
3. Check for accessibility issues

## Project-Specific Rules
- Quiz should track score and progress
- Questions should be stored in a JavaScript array/object
- Implement feedback for correct/incorrect answers
- Include a results screen with restart option
- Use localStorage for persisting high scores if time permits

## Communication Style
- Be concise but thorough
- Explain "why" when suggesting changes
- Ask clarifying questions when requirements are unclear
- Provide examples when introducing new concepts
