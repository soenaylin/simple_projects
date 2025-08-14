<?php

include("vendor/autoload.php");

use Helpers\HTTP;
use Helpers\Auth;

Auth::check();

// use Libs\Database\MySQL;
// use Libs\Database\UsersTable;

// $table = new UsersTable(new MySQL);



// $data = [
//     "name" => "Tom",
//     "email" => "tom@gmail.com",
//     "phone" => "123456789",
//     "address" => "Some Address",
//     "password" => "password",
//     "role_id" => 2,
// ];

// $id = $table->insert($data);

// echo $id;

// print_r($table->getAll());



// $mysql = new MySQL;
// $db = $mysql->connect();

// $result = $db->query("SELECT * FROM roles");
// $rows = $result->fetchAll();

// print_r($rows);