<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $to = "vladsdigital444@gmail.com";
    $subject = $_POST['subject'];
    $message = "From: ".$_POST['first-name']." ".$_POST['last-name']."\n";
    $message .= "Email: ".$_POST['email']."\n\n";
    $message .= "Message:\n".$_POST['message'];

    $headers = "From: no-reply@vlads-digital.com";

    mail($to, $subject, $message, $headers);
    header("Location: thank-you.html"); // Redirect na Thank You stranicu
}
?>
