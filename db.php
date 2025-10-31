
<?php
$host = "localhost";
$user = "root";
$pass = "";
$dbname = "product_database";

$conn = new mysqli($host, $user, $pass, $dbname);

if ($conn->connect_error) {
   die("connection failed" . $conn->connect_error);
}

 echo "database connected succufully"

?>
