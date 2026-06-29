public class SRP {

    public static void main(String[] args) {

        MusicManager music = new MusicManager();
        FoodManager food = new FoodManager();
        DrinkManager drinks = new DrinkManager();

        music.playMusic();
        food.cookFood();
        drinks.serveDrinks();
    }
}
class MusicManager {

    void playMusic() {
        System.out.println("Playing music...");
    }
}

class FoodManager {

    void cookFood() {
        System.out.println("Cooking food...");
    }
}

class DrinkManager {

    void serveDrinks() {
        System.out.println("Serving drinks...");
    }
}

