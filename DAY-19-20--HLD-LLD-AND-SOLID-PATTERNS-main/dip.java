// Main class
public class DIP {

    public static void main(String[] args) {

        TV sony = new SonyTV();
        Remote remote1 = new Remote(sony);
        remote1.pressPower();

        TV lg = new LGTV();
        Remote remote2 = new Remote(lg);
        remote2.pressPower();
    }
}// Abstraction
interface TV {
    void turnOn();
}

// Low-level module
class SonyTV implements TV {

    @Override
    public void turnOn() {
        System.out.println("Sony TV ON");
    }
}

// Low-level module
class LGTV implements TV {

    @Override
    public void turnOn() {
        System.out.println("LG TV ON");
    }
}

// High-level module
class Remote {

    private TV tv;

    public Remote(TV tv) {
        this.tv = tv;
    }

    public void pressPower() {
        tv.turnOn();
    }
}

