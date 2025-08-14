<?php

namespace Libs\Database;

use PDOException;

class UsersTable
{
    private $db;

    public function __construct(MySQL $db)
    {
        $this->db = $db -> connect();
    }

    public function insert($data)
    {
        try{
            $result = $this->db->prepare(
                "INSERT INTO users (name, email, phone, address, password, role_id, created_at)
                VALUES (:name, :email, :phone, :address, :password, :role_id, NOW())"
            );

            $result->execute($data);
            return $this->db->lastInsertId();
        }
        catch(PDOException $e)
        {
            return $e->getMessage();
        }
    }

    public function getAll()
    {
        try
        {
            $result = $this->db->query("
            SELECT users.*,roles.name AS role,roles.value
            FROM users LEFT JOIN roles 
            ON users.role_id = roles.id");

            return $result->fetchAll();
        }
        catch(PDOException $e)
        {
            return $e->getMessage();
        }
    }

    public function findByEmailAndPassword($email, $password)
    {
        try{
            // $result = $this->db->prepare("SELECT * FROM users WHERE email=:email AND password=:password");
            $result = $this->db->prepare("SELECT user.*, roles.name AS roles.value FROM users LEFT JOIN roles ON users.role_id = roles.id WHERE users.email = :email AND users.password = :password");
            $result->execute([":email" => $email, ":password" => $password]);

            $user = $result-> fetch();

            return $user ?? false;
        }catch (PDOException $e){
            echo $e->getMessage();
            return false;
        }
    }

    public function updatePhoto($id, $name)
    {
        $result = $this->db->prepare("UPDATE users SET photo=:name WHERE id=:id");
        $result->execute([':name'=>$name, ':id'=>$id]);
        return $statement->rowCount();
    }

}