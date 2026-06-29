// Step 1: Interface
// All payment methods must implement this interface.
interface Payment {
    void pay(double amount);
}

// Step 2: Concrete Class - Credit Card
class CreditCardPayment implements Payment {

    @Override
    public void pay(double amount) {
        System.out.println("Paid ₹" + amount + " using Credit Card");
    }
}

// Step 3: Concrete Class - PayPal
class PayPalPayment implements Payment {

    @Override
    public void pay(double amount) {
        System.out.println("Paid ₹" + amount + " using PayPal");
    }
}

// Step 4: Concrete Class - UPI
class UPIPayment implements Payment {

    @Override
    public void pay(double amount) {
        System.out.println("Paid ₹" + amount + " using UPI");
    }
}

// Step 5: Factory Class
class PaymentFactory {

    // Factory Method
    public static Payment createPayment(String type) {

        if (type.equalsIgnoreCase("CreditCard")) {
            return new CreditCardPayment();
        }

        else if (type.equalsIgnoreCase("PayPal")) {
            return new PayPalPayment();
        }

        else if (type.equalsIgnoreCase("UPI")) {
            return new UPIPayment();
        }

        else {
            return null;
        }
    }
}

// Step 6: Main Class
public class FactoryDemo {

    public static void main(String[] args) {

        // Create Credit Card Payment
        Payment p1 = PaymentFactory.createPayment("CreditCard");
        p1.pay(500);

        // Create PayPal Payment
        Payment p2 = PaymentFactory.createPayment("PayPal");
        p2.pay(1000);

        // Create UPI Payment
        Payment p3 = PaymentFactory.createPayment("UPI");
        p3.pay(750);
    }
}