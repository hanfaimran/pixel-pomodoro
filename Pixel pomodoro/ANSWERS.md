
ANSWERS.md
1. How to run

Clone the repository:

git clone <your-repo-url>

Open the folder:

cd pixel-pomodoro

Run the project using VS Code Live Server:

Install the Live Server extension
Right click index.html
Select Open with Live Server

The project can also run directly in a browser since it uses vanilla HTML/CSS/JS.

Deployed URL:
[PASTE DEPLOYED URL]

2. Stack & design choices

I chose vanilla HTML, CSS and JavaScript because the project only needed a single screen and I wanted to keep it simple. Using vanilla JavaScript also made it easier for me to manage the timer logic and update the UI directly without using a framework.

One design decision I made was keeping the timer large and centered on the screen. I wanted the timer to be the first thing users notice and easy to read even from a distance.

Another design choice was adding the pixel cat above the timer and changing its behavior depending on the mode. During focus sessions the cat stays awake with small animations and during break sessions it becomes sleepy with floating “zzz” effects. This helped make the focus and break states feel more interactive and fun.

I also used soft pink and off-white colors with a subtle pixel background because I wanted the app to feel calming instead of looking like a strict productivity tool.

3. Responsive & accessibility

On smaller screens like a 360px phone, the layout stacks properly and keeps the timer centered. The buttons and settings stay easy to reach without causing horizontal scrolling.

On larger screens like a 1440px laptop, the timer stays large and centered while keeping enough empty space around it so the screen does not feel crowded. Background elements like clouds and sparkles are also more visible on bigger screens.

One accessibility feature I added was keyboard shortcuts:

Space → start / pause / resume
R → reset

One thing that I did not completely polish is that I wanted to make the cat more interactive, with the cat reacting to mouse clicks over it. Another thing that I couldve added was a dark mode for people who dont want such a bright pink display who study at night.


4. AI usage

I used AI tools during brainstorming, debugging and refinement.

I used Claude to:

help structure the initial timer architecture
refine layout organization
troubleshoot HTML/CSS issues
iterate on animation ideas
improve responsiveness

I also used ChatGPT heavily during refinement and debugging:

cleaning up duplicated HTML structure
fixing settings panel visibility
improving cat state interactions
refining animation timing
improving the visual hierarchy
restructuring the timer section

One specific change I made to AI-generated output was softening the original timer digit animations. The initial implementation used a harsher flip effect that felt too mechanical, so I replaced it with smaller vertical motion and opacity transitions to better match the calmer visual style of the app.

5. Honest gap

One area that still needs more polish is the settings experience. The sliders and custom number inputs work but I would spend another day improving synchronization and feedback between them so manual typing and slider interaction feel smoother and more unified.

I would also spend more time refining the mobile experience further, especially spacing and animation scaling on smaller screens and add reduced-motion accessibility support for users sensitive to animation. 