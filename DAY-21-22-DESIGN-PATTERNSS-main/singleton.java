class Scoreboard {
private int score;
private static Scoreboard instance;

public static Scoreboard getInstance(){
if(instance == null){
return new Scoreboard();
}
return instance;
}

public void addPoints(int points) {
score += points;
System.out.println("Score updated: " + score);
}

public int getScore() {
return score;
}
}

public class singleton{
public static void main(String[] args) {
Scoreboard player1Board = new Scoreboard();
Scoreboard player2Board = new Scoreboard();

player1Board.addPoints(10); // Score updated: 10
player2Board.addPoints(20); // Score updated: 20

System.out.println("Player1 Scoreboard: " + player1Board.getScore()); 
System.out.println("Player2 Scoreboard: " + player2Board.getScore()); 
}
}