public class AttackDetector {

    public static void main(String[] args) {

        int failedAttempts = 3;  // simulate input

        if (failedAttempts >= 3) {
            System.out.println("⚠ ALERT: Possible Brute-Force Attack Detected!");
            System.out.println("Action: Temporarily block user or IP.");
        } else {
            System.out.println("Login behavior normal.");
        }
    }
}
