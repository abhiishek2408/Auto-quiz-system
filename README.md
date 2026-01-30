# Dynamic Quiz Application

## Overview
Dynamic Quiz Application is a lightweight web quiz app built with PHP, HTML, CSS, and JavaScript. It loads question data from the front-end data source, lets users choose category and difficulty, enforces a per-question timer, supports navigation across questions, and shows a results summary with charts and score analysis at the end. The UI is responsive, uses clean styling in `assets/style.css`, and the behavior is orchestrated from `assets/app.js`.

The project also includes an automation suite under `automation/` that uses Selenium WebDriver (Java + Maven) to validate core user flows such as quiz start, answering, navigation, and results display. Test artifacts and optional screen recordings are captured for submission/reporting.

**Key components**
- `index.php`: app entry point and server-served page.
- `assets/questions.js`: quiz data and metadata.
- `assets/app.js`: quiz logic, timer, navigation, and results.
- `assets/style.css`: layout and visual styling.
- `automation/`: Selenium-based UI tests with Maven configuration and reporting artifacts.

## Screenshots
| Landing Page | Question: 1 + 2 | Question: 5 + 5 |
| --- | --- | --- |
| ![Landing Page](automation/artifacts/01-landing-page.png) | ![Question: 1 + 2](automation/artifacts/question-what-is-1-2.png) | ![Question: 5 + 5](automation/artifacts/question-what-is-5-5.png) |
| Question: 6 × 2 | Question: 7 − 4 | Question: 9 − 3 |
| --- | --- | --- |
| ![Question: 6 × 2](automation/artifacts/question-what-is-6-x-2.png) | ![Question: 7 − 4](automation/artifacts/question-what-is-7-4.png) | ![Question: 9 − 3](automation/artifacts/question-what-is-9-3.png) |
| Final Results | Final Results (Scrolled) |  |
| --- | --- | --- |
| ![Final Results](automation/artifacts/final-results.png) | ![Final Results (Scrolled)](automation/artifacts/final-results-scrolled.png) |  |

## Run the Quiz
1. Start a local PHP server in this folder.
2. Open the app at http://localhost:8000/index.php.

**Command (Windows PowerShell or CMD)**
```bash
php -S localhost:8000
```

## Automation (Selenium WebDriver)
The automation project is in the `automation` folder.

### Run Tests
- Make sure Chrome and ChromeDriver are installed.
- From `automation`, run Maven tests and pass the base URL if needed:
  - Default URL: http://localhost:8000/index.php
  - Command:
    ```bash
    mvn test -DbaseUrl=http://localhost:8000/index.php
    ```

### Artifacts
Screenshots are saved to `automation/artifacts`.

## Test Reporting Requirements
- Record screen during test execution using any screen recording tool.
- Capture screenshots (already produced by Selenium).
- Save Selenium logs from the console output.

### Optional Screen Recording (Windows + ffmpeg)
If you have ffmpeg installed, you can record the full test run:
- Timed recording (default 10 minutes): run [automation/recording/start-recording.ps1](automation/recording/start-recording.ps1)
- Manual stop (press Q to stop): run [automation/recording/start-recording-manual.ps1](automation/recording/start-recording-manual.ps1)

**Commands**
```bash
powershell -ExecutionPolicy Bypass -File automation/recording/start-recording.ps1
```
```bash
powershell -ExecutionPolicy Bypass -File automation/recording/start-recording-manual.ps1
```

To stop the manual recording, focus the recording terminal and press **Q**.

The output file is saved to [automation/artifacts/test-run.mp4](automation/artifacts/test-run.mp4).

## Submission Checklist
- Drive link to screen recording.
- Test report with steps, results, screenshots, and logs.
- GitHub repo link containing this project.
