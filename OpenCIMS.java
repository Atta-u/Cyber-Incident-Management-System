import java.awt.Desktop;
import java.io.File;

public class OpenCIMS {

    public static void main(String[] args) {

        try {

            File htmlFile = new File("index.html");

            if (htmlFile.exists()) {
                Desktop.getDesktop().browse(htmlFile.toURI());
            } else {
                System.out.println("index.html not found");
            }

        } catch (Exception e) {
            e.printStackTrace();
        }

    }
}