package com.example.dbwitharray;
import org.springframework.web.bind.annotation.*;
import java.util.ArrayList;
import java.util.List;
//CONTROLLER CLASS IS RESPONSIBLE TO HANDLE HTTP REQUEST
@RestController
@RequestMapping("/heroes") //IT IS USED FOR BASE URL LIKE CALC/ADD/A/B->CALC IS BASE URL
public class HEROCONTROLLERCLASS {
    private List<MODELCLASSHERO> heroes=new ArrayList<>();
    @GetMapping()//REMAINING ADD/A/B - N NUMBER OF URL CAN BE CREATED USING GETMAPPING
    public List<MODELCLASSHERO>getHeroes(){
        return heroes;
    }
    @PostMapping
    public MODELCLASSHERO addHero(@RequestBody MODELCLASSHERO hero){
        heroes.add(hero);//ADDING INTO ARRAY
        return hero;
    }
}
