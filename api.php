<?php

header("Content-Type: application/json");

require_once "../db.php/db.php";

$sql = "SELECT * FROM students";
$result = $conn->query($sql);

$students = [];

while ($row = $result->fetch_assoc()) {

    $students[] = [
        "name" => $row["student_name"],
        "regNo" => $row["register_number"],
        "marks" => [
            (int)$row["tamil"],
            (int)$row["english"],
            (int)$row["computer"],
            (int)$row["maths"],
            (int)$row["networks"]
        ]
    ];
}

echo json_encode($students);

$conn->close();

?>