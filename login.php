

<?php
session_start();

include "db.php";

$message = ""; 

if(isset($_POST['username'], $_POST['password'])){
    $username = $_POST['username'];
    $password = $_POST['password'];

    $stmt = $conn->prepare("SELECT * FROM users WHERE username = ?");
    $stmt->bind_param("s", $username);
    $stmt->execute();
    $result = $stmt->get_result();


    if($result->num_rows > 0){
        $user = $result->fetch_assoc();

        if(password_verify($password, $user['password'])){
            $_SESSION['username'] = $username;
            
            header('Location: indxt.html');
            exit();
        } else {
            $message = "Login failed: incorrect password";
        }
    } else {
        $message = "Login failed: username not found";
    }
}


?>


<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="stylesheet" href="style.css">
  <link rel="stylesheet" href="search.css">
  <link rel="stylesheet" href="style2.css">
  <link rel="stylesheet" href="login.css">
  <link href="https://fonts.googleapis.com/css2?family=Almarai&family=Poppins:wght@400;600&display=swap"
    rel="stylesheet">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.0.2/dist/css/bootstrap.min.css" rel="stylesheet"
    integrity="sha384-EVSTQN3/azprG1Anm3QDgpJLIm9Nao0Yz1ztcQTwFspd3yD65VohhpuuCOmLASjC" crossorigin="anonymous">

  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.css">

  <title>lavern</title>
</head>

<body>
     <nav class="navbar navbar-expand-lg navbar-lite  fixed-top mt-0  p-0 pt-1 " style="
    background-color: #f4e9f2;
    
    ">

    <div class="container-fluid d-flex align-items-center">


      <a class="navbar-brand  ms-5" href="#">
        <h3>Laverne</h3>
      </a>


      <div class="collapse navbar-collapse" id="navbarSupportedContent">
       <a href="indxt.html" class="btn btn-outline-dark">back</a>
      </div>

    </div>

  </nav>


  <section style=" padding: 60px 0;position: relative;"class="perfume-spray">

   <h1 class="d-flex align-items-center justify-content-center mb-2 mt-5" id="h1-dan">
   Login
   <i class="bi bi-person-circle" style="font-size: 40px; color: #d08496; margin-left: 10px;"></i>
</h1>

<div class="form-dan">

  <form action="login.php" method="POST">
    <?php if(isset($message)) echo "<p>$message</p>"; ?>
    <div class="mb-3">
      <label for="name" class="form-label">User name</label>
      <input type="text" class="form-control" id="username" name="username" required>
    </div>


    <div class="mb-3">
      <label for="email" class="form-label">Email address</label>
      <input type="email" class="form-control" id="email" name="email" required>
    </div>

    <div class="mb-3">
      <label for="password" class="form-label">Password</label>
      <input type="password" class="form-control" id="password" name="password" required>
    </div>

    <button type="submit" class="btn btn-primary w-100">Login</button>
    <p class="mt-3 text-center">
      Don’t have an account?<br> <a href="signup.php" id="show-register">Signup</a>
    </p>
  </form>
</div>

<!--
<div class="form-dan">
  <form action="signup.php" method="POST">
    <div class="mb-3">
      <label for="name" class="form-label">User name</label>
      <input type="text" class="form-control" id="username" name="username" required>
    </div>

    <div class="mb-3">
      <label for="email" class="form-label">Email address</label>
      <input type="email" class="form-control" id="email" name="email" required>
    </div>

    <div class="mb-3">
      <label for="password" class="form-label">Password</label>
      <input type="password" class="form-control" id="password" name="password" required>
    </div>

     

    <button type="submit" class="btn btn-primary w-100">Create an account</button>
    <p class="mt-3 text-center">
      Do you already have an account?<br>
       <a href="#" id="show-register">Login</a>
    </p> -->
  </form>
</div>




</section>





</body>

</html>

