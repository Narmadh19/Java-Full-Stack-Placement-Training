interface DiscountCalculator {
    double apply(double amount);
}
class DiwaliDiscount implements DiscountCalculator {
    public double apply(double amount) {
        return amount * 0.9;
    }
}
class NewYearDiscount implements DiscountCalculator {
    public double apply(double amount) {
        return amount * 0.8;
    }
}
class NoDiscount implements DiscountCalculator {
    public double apply(double amount) {
        return amount;
    }
}
class ContextCalculator {
    public double calculate(DiscountCalculator discount, double amount) {
        return discount.apply(amount);
    }
}

class Prac {
    public static void main(String[] args) {
        ContextCalculator calculator = new ContextCalculator();

        DiscountCalculator diwali = new DiwaliDiscount();
        DiscountCalculator newYear = new NewYearDiscount();

        System.out.println("Diwali Price: " + calculator.calculate(diwali, 1000));
        System.out.println("New Year Price: " + calculator.calculate(newYear, 1000));
    }
}