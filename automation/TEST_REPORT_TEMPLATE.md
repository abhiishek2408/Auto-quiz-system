# Dynamic Quiz Application - Automation Test Report

## 1. Test Overview
- Application URL: 
- Test Date: 
- Tester: 
- Environment: Windows / Chrome / Java / Maven

## 2. Test Objective
Automate quiz workflow using Selenium WebDriver:
- Verify landing page loads with correct title and URL.
- Start quiz and verify first question.
- Navigate questions and select answers.
- Submit quiz and validate result analysis.

## 3. Test Steps & Evidence
| Step | Action | Expected Result | Actual Result | Evidence (Screenshot/Log) |
|------|--------|-----------------|---------------|---------------------------|
| 1 | Open quiz URL | Page loads, correct title | | artifacts/01-landing-page.png / selenium.log |
| 2 | Click Start Quiz | First question displayed | | artifacts/02-first-question.png / selenium.log |
| 3 | Select answers for each question | Options displayed, selection works | | artifacts/question-*.png / selenium.log |
| 4 | Submit quiz | Results page visible | | artifacts/final-results.png / selenium.log |
| 5 | Verify score breakdown | Correct/Incorrect/Score shown | | selenium.log |

## 4. Result Summary
- Status: Pass / Fail
- Notes/Defects:

## 5. Attachments
- Screen recording (Drive link):
- Screenshots: see artifacts/*.png
- Logs: artifacts/selenium.log
- Local recording file (optional): artifacts/test-run.mp4
