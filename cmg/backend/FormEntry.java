public class FormEntry {
    private String name;
    private int calories;
    private int protein;

    public FormEntry() {}

    public FormEntry(String name, int calories, int protein) {
        this.name = name;
        this.calories = calories;
        this.protein = protein;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public int getCalories() {
        return calories;
    }

    public void setCalories(int calories) {
        this.calories = calories;
    }

    public int getProtein() {
        return protein;
    }

    public void setProtein(int protein) {
        this.protein = protein;
    }

    @Override
    public String toString() {
        return "Food: " + name + ", Calories: " + calories + ", Protein: " + protein + "g";
    }
}
