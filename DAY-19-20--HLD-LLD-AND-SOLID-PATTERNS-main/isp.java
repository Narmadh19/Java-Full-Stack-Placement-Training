class ISP {

    public static void main(String[] args) {

        Dining s = new Dining();

        s.orderStarter();
        s.orderMainCourse();
        s.orderDessert();
    }
}// Interface for Starter
interface Starter {
    void orderStarter();
}

// Interface for Main Course
interface MainCourse {
    void orderMainCourse();
}

// Interface for Dessert
interface Dessert {
    void orderDessert();
}

// Class implementing all interfaces
class Dining implements Starter, MainCourse, Dessert {

    @Override
    public void orderStarter() {
        System.out.println("Starter ordered...");
    }

    @Override
    public void orderMainCourse() {
        System.out.println("Main Course ordered...");
    }

    @Override
    public void orderDessert() {
        System.out.println("Dessert ordered...");
    }
}

// Main class
