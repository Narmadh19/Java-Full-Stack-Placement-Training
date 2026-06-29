public class LSPDemo {

    public static void main(String[] args) {

        FlyingBird pigeon = new Pigeon();
        pigeon.fly();

        Bird ostrich = new Ostrich();
        System.out.println("Ostrich cannot fly.");
    }
}
interface Bird {
}

interface FlyingBird extends Bird {
    void fly();
}

class Pigeon implements FlyingBird {

    @Override
    public void fly() {
        System.out.println("Pigeon can fly.");
    }
}

class Ostrich implements Bird {
    // No fly() method
}

