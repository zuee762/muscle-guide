import java.util.List;


class FormEntry {
    
    private String field1;
    private int field2;

    
    public FormEntry(String field1, int field2) {
        this.field1 = field1;
        this.field2 = field2;
    }

    @Override
    public String toString() {
        return "FormEntry{field1='" + field1 + "', field2=" + field2 + "}";
    }
}


public class TrackerController {

    
    public String receiveData( List<FormEntry> entries) {
        entries.forEach(System.out::println);  
        return "Data received successfully!";
    }
}