//THE REAL FLOW
//MODEL CLASS(GETTER SETTER)->CONTROLLER(TO HANDLE HTTP METHODS(GET,PATCH)
package com.example.dbwitharray;
//THE CLASS WHICH CONTAINS GETTER,SETTER CALL IT AS MODELCLASS AND UNDER MODEL CLASS,WE USE CONTROLLER CLASS
public class MODELCLASSHERO {


        private String name;
        private String power;

        public String getName() {
            return name;
        }

        public void setName(String name) {
            this.name = name;
        }

        public String getPower() {
            return power;
        }

        public void setPower(String power) {
            this.power = power;
        }
    }
