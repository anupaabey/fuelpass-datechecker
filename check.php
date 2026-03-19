<?php
// Function to get the last digit from number plate
function getLastDigit($numberPlate) {
    // Remove all non-digit characters
    $digits = preg_replace('/\D/', '', $numberPlate);
    if (strlen($digits) === 0) return null;
    return intval(substr($digits, -1));
}

// Function to check if number is even
function isEven($num) {
    return $num % 2 === 0;
}

// API endpoint for AJAX requests
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);
    $numberPlate = isset($data['numberPlate']) ? trim($data['numberPlate']) : '';
    
    if (empty($numberPlate)) {
        echo json_encode(['error' => 'Please enter a number plate']);
        exit;
    }
    
    $lastDigit = getLastDigit($numberPlate);
    
    if ($lastDigit === null) {
        echo json_encode(['error' => 'Please enter a valid number plate with at least one digit']);
        exit;
    }
    
    $isUserEven = isEven($lastDigit);
    $today = date('j'); // Current day of month
    $isTodayEven = isEven($today);
    $canFuelToday = $isUserEven === $isTodayEven;
    
    // Generate next fuel dates
    $fuelDates = [];
    for ($i = 0; $i < 30; $i++) {
        $date = strtotime("+$i days");
        $dayNum = date('j', $date);
        if (isEven($dayNum) === $isUserEven) {
            $fuelDates[] = [
                'date' => date('Y-m-d', $date),
                'dayName' => date('D', $date),
                'dayNumber' => $dayNum,
                'month' => date('M', $date),
                'isToday' => $i === 0
            ];
        }
    }
    
    echo json_encode([
        'success' => true,
        'numberPlate' => strtoupper($numberPlate),
        'lastDigit' => $lastDigit,
        'isEven' => $isUserEven,
        'canFuelToday' => $canFuelToday,
        'today' => date('l, F j, Y'),
        'fuelDates' => array_slice($fuelDates, 0, 10)
    ]);
    exit;
}

echo json_encode(['error' => 'Invalid request']);
?>
