<?php

include("../vendor/autoload.php");


use Libs\Database\MySQL;
use Libs\Database\UsersTable;
use Helpers\HTTP;
use Helpers\Auth;

// use Libs\Database\MySQL;


$auth = Auth::check();

$table = new UsersTable(new MySQL());


$id = $_GET['id'];

$role = $_GET['role'];

$table->changeRole($id, $role);

HTTP::redirect("/admin.php");