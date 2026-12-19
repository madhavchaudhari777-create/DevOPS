import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

public class CalculatorTest {

    Calculator calc = new Calculator();

    @Test
    public void testAddition() {
        assertEquals(30, calc.add(10, 20));
    }

    @Test
    public void testSubtraction() {
        assertEquals(10, calc.subtract(20, 10));
    }

    @Test
    public void testMultiplication() {
        assertEquals(200, calc.multiply(10, 20));
    }

    @Test
    public void testDivision() {
        assertEquals(5.0, calc.divide(20, 4));
    }

    @Test
    public void testDivisionByZero() {
        assertThrows(IllegalArgumentException.class,
                () -> calc.divide(10, 0));
    }
}