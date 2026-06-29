class Computer {
    private String CPU;
    private String RAM;
    private String storage;
    private String GPU;

    private Computer(ComputerBuilder builder) {
        this.CPU = builder.CPU;
        this.RAM = builder.RAM;
        this.storage = builder.storage;
        this.GPU = builder.GPU;
    }

    public static class ComputerBuilder {
        private String CPU;
        private String RAM;
        private String storage;
        private String GPU;

        public ComputerBuilder setCPU(String CPU) {
            this.CPU = CPU;
            return this;
        }

        public ComputerBuilder setRAM(String RAM) {
            this.RAM = RAM;
            return this;
        }

        public ComputerBuilder setStorage(String storage) {
            this.storage = storage;
            return this;
        }

        public ComputerBuilder setGPU(String GPU) {
            this.GPU = GPU;
            return this;
        }

        public Computer build() {
            return new Computer(this);
        }
    }

    public void showConfig() {
        System.out.println("Computer Config: CPU=" + CPU + ", RAM=" + RAM +
                           ", Storage=" + storage + ", GPU=" + GPU);
    }
}

// Main class to test Builder
public class builder {
    public static void main(String[] args) {
        // Gaming PC
        Computer gamingPC = new Computer.ComputerBuilder()
                                .setCPU("Intel i9")
                                .setRAM("32GB")
                                .setStorage("1TB SSD")
                                .setGPU("NVIDIA RTX 4090")
                                .build();
        gamingPC.showConfig();

        // Office PC
        Computer officePC = new Computer.ComputerBuilder()
                                .setCPU("Intel i5")
                                .setRAM("8GB")
                                .setStorage("512GB HDD")
                                .setGPU("Integrated Graphics")
                                .build();
        officePC.showConfig();
    }
}
