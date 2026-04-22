
<html>
<head>
  <title>Sales</title> 
  <link rel="stylesheet" href="/styles/sales.css">
</head>

<body>
  <?php
  session_start();
  if(isset($_SESSION['success'])) {
      unset($_SESSION['success']);
      echo "<script>alert('Checkout successful! Receipt generated.');</script>";
  }
  ?>

<form id="salesForm" method="POST" action="/backend/checkout.php">
  <h2>Products</h2>

  <div id="products"></div>

  <h3>Total: <span id="total">0</span> MK</h3>

  <input type="hidden" name="cart" id="cartData">
  <button type="submit">Checkout</button>
</form>

<script src="/scripts/sales.js"></script>
</body>
</html>