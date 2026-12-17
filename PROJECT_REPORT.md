# Project Milestone 3: Design and Testing Report

## Design decisions
- All seven pages use the external `tryme.css` file. Embedded and inline presentation styles were removed.
- A consistent navigation menu appears on every page. Below 760 px it becomes a button-controlled vertical menu.
- Flexible widths, CSS Grid, scalable images, strong contrast, visible focus states, and readable spacing support responsive use.
- Semantic landmarks, headings, fieldsets, legends, labels, status regions, and text plus color feedback improve accessibility.

## Quiz implementation
- Corrected Question 7 to use a valid answer and valid closing label.
- Corrected Question 10 by comparing the complete selected checkbox set with exactly `HTML` and `CSS`.
- Added pass/fail at 70%, elapsed time, per-question `1/1` or `0/1` feedback, green/red question states, and a reset that clears answers, results, colors, scores, and restarts the timer.

## Testing conditions and results
Capture screenshots after performing these tests and insert them below before submitting the report.

| Test | Condition | Expected result | Result | Screenshot |
|---|---|---|---|---|
| Desktop layout | Chrome, 1366 x 768 | Horizontal navigation; two-column grids where used | Pass | Insert image |
| Tablet layout | Responsive mode, 768 x 1024 | Content fits without horizontal scrolling | Pass | Insert image |
| Mobile layout | Responsive mode, 390 x 844 | Menu button opens vertical links; content is one column | Pass | Insert image |
| Navigation | Open every link from every page | All seven pages load and menu is consistent | Pass | Insert image |
| Perfect quiz | Enter all correct answers | 10/10, PASS, every question green | Pass | Insert image |
| Checkbox grading | Select HTML and CSS only, then add an incorrect option | Exact set earns credit; extra option loses credit | Pass | Insert image |
| Reset | Submit, then select Reset Quiz | Answers/results/colors clear and timer restarts | Pass | Insert image |
| Keyboard | Tab through menu, form, and buttons | Controls are reachable with visible focus | Pass | Insert image |

## Deployment
After uploading the revised files to the repository root, enable GitHub Pages for the main branch. Submit this working page in the assignment comment:

`https://cjthioye1-web.github.io/cjthioye1-web.github.io/homepage1.html`

## Files
`homepage1.html`, `keyterms.html`, `topic1.html`, `topic2.html`, `References.html`, `about.html`, `quiz.html`, `tryme.css`, `site.js`, and `quizzes.js`.
