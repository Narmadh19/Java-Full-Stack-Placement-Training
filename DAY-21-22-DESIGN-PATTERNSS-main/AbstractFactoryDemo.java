// Product Interface 1
interface Button {
    void click();
}

// Product Interface 2
interface Checkbox {
    void check();
}

// ---------------- Windows Products ----------------

class WindowsButton implements Button {

    @Override
    public void click() {
        System.out.println("Windows Button clicked");
    }
}

class WindowsCheckbox implements Checkbox {

    @Override
    public void check() {
        System.out.println("Windows Checkbox checked");
    }
}

// ---------------- Mac Products ----------------

class MacButton implements Button {

    @Override
    public void click() {
        System.out.println("Mac Button clicked");
    }
}

class MacCheckbox implements Checkbox {

    @Override
    public void check() {
        System.out.println("Mac Checkbox checked");
    }
}

// ---------------- Abstract Factory ----------------

interface GUIFactory {

    Button createButton();

    Checkbox createCheckbox();
}

// ---------------- Windows Factory ----------------

class WindowsFactory implements GUIFactory {

    @Override
    public Button createButton() {
        return new WindowsButton();
    }

    @Override
    public Checkbox createCheckbox() {
        return new WindowsCheckbox();
    }
}

// ---------------- Mac Factory ----------------

class MacFactory implements GUIFactory {

    @Override
    public Button createButton() {
        return new MacButton();
    }

    @Override
    public Checkbox createCheckbox() {
        return new MacCheckbox();
    }
}

// ---------------- Client ----------------

public class AbstractFactoryDemo {

    public static void main(String[] args) {

        // Windows Factory
        GUIFactory factory = new WindowsFactory();

        Button winButton = factory.createButton();
        Checkbox winCheckbox = factory.createCheckbox();

        winButton.click();
        winCheckbox.check();

        System.out.println();

        // Mac Factory
        factory = new MacFactory();

        Button macButton = factory.createButton();
        Checkbox macCheckbox = factory.createCheckbox();

        macButton.click();
        macCheckbox.check();
    }
}