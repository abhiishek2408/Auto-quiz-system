import org.junit.jupiter.api.*;
import org.openqa.selenium.*;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.chrome.ChromeOptions;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.awt.AWTException;
import java.awt.Rectangle;
import java.awt.Robot;
import java.awt.Toolkit;
import java.awt.image.BufferedImage;
import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.time.Duration;
import java.util.List;

import javax.imageio.ImageIO;

@TestInstance(TestInstance.Lifecycle.PER_CLASS)
public class QuizAutomationTest {
    private Logger logger;
    private WebDriver driver;
    private WebDriverWait wait;
    private Path artifactsDir;

    @BeforeAll
    void setup() throws IOException {
        artifactsDir = Path.of("artifacts");
        Files.createDirectories(artifactsDir);

        System.setProperty("org.slf4j.simpleLogger.logFile", "artifacts/selenium.log");
        logger = LoggerFactory.getLogger(QuizAutomationTest.class);

        ChromeOptions options = new ChromeOptions();
        options.addArguments("--start-maximized");
        driver = new ChromeDriver(options);
        wait = new WebDriverWait(driver, Duration.ofSeconds(10));
    }

    @AfterAll
    void teardown() {
        if (driver != null) {
            driver.quit();
        }
    }

    @Test
    void automateQuizFlow() throws IOException {
        String baseUrl = System.getProperty("quiz.baseUrl", "http://localhost:8000/index.php");
        logger.info("Opening URL: {}", baseUrl);
        driver.get(baseUrl);

        String title = driver.getTitle();
        logger.info("Page title: {}", title);
        takeScreenshot("01-landing-page");
        Assertions.assertTrue(title.toLowerCase().contains("dynamic quiz"));

        WebElement startButton = wait.until(ExpectedConditions.elementToBeClickable(By.id("startBtn")));
        startButton.click();
        logger.info("Clicked Start Quiz");

        WebElement questionText = wait.until(ExpectedConditions.visibilityOfElementLocated(By.id("questionText")));
        takeScreenshot("02-first-question");
        Assertions.assertFalse(questionText.getText().isBlank());

        while (true) {
            String currentQuestion = wait.until(ExpectedConditions.visibilityOfElementLocated(By.id("questionText"))).getText();
            logger.info("Question: {}", currentQuestion);

            List<WebElement> options = wait.until(ExpectedConditions.visibilityOfAllElementsLocatedBy(By.cssSelector("#optionsList .option")));
            Assertions.assertFalse(options.isEmpty());

            WebElement correctOption = options.stream()
                .filter(option -> "true".equalsIgnoreCase(option.getAttribute("data-correct")))
                .findFirst()
                .orElse(options.get(0));
            correctOption.click();

            logger.info("Selected answer: {}", correctOption.getText());
            takeScreenshot("question-" + sanitizeFileName(currentQuestion));

            WebElement nextButton = driver.findElement(By.id("nextBtn"));
            if (nextButton.isEnabled()) {
                nextButton.click();
            } else {
                break;
            }
        }

        try {
            WebElement resultSection = wait.until(ExpectedConditions.visibilityOfElementLocated(By.id("results")));
            Assertions.assertTrue(resultSection.isDisplayed());
        } catch (TimeoutException e) {
            WebElement submitButton = driver.findElement(By.id("submitBtn"));
            ((JavascriptExecutor) driver).executeScript("arguments[0].scrollIntoView(true);", submitButton);
            ((JavascriptExecutor) driver).executeScript("arguments[0].click();", submitButton);
            logger.info("Submitted quiz via JS");

            WebElement resultSection = wait.until(ExpectedConditions.visibilityOfElementLocated(By.id("results")));
            Assertions.assertTrue(resultSection.isDisplayed());
        }

        String correct = driver.findElement(By.id("correctCount")).getText();
        String incorrect = driver.findElement(By.id("incorrectCount")).getText();
        String score = driver.findElement(By.id("scorePercent")).getText();

        logger.info("Correct: {}, Incorrect: {}, Score: {}", correct, incorrect, score);
        try {
            Thread.sleep(1200);
        } catch (InterruptedException ignored) {
            Thread.currentThread().interrupt();
        }
        takeScreenshot("final-results");

        ((JavascriptExecutor) driver).executeScript("window.scrollTo(0, document.body.scrollHeight);");
        try {
            Thread.sleep(1200);
        } catch (InterruptedException ignored) {
            Thread.currentThread().interrupt();
        }
        takeScreenshot("final-results-scrolled");

        Assertions.assertFalse(correct.isBlank());
        Assertions.assertFalse(incorrect.isBlank());
        Assertions.assertTrue(score.endsWith("%"));
    }

    private void takeScreenshot(String name) throws IOException {
        try {
            Rectangle screenRect = new Rectangle(Toolkit.getDefaultToolkit().getScreenSize());
            BufferedImage capture = new Robot().createScreenCapture(screenRect);
            Path target = artifactsDir.resolve(name + ".png");
            ImageIO.write(capture, "png", target.toFile());
            logger.info("Saved screenshot: {}", target);
        } catch (AWTException e) {
            throw new IOException("Failed to capture full screen", e);
        }
    }

    private String sanitizeFileName(String input) {
        String sanitized = input.toLowerCase()
            .replaceAll("[^a-z0-9]+", "-")
            .replaceAll("(^-|-$)", "");
        int max = Math.min(40, sanitized.length());
        return sanitized.substring(0, max);
    }
}
