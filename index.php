<?php

require_once __DIR__ . '/vendor/autoload.php';

$loader = new \Twig\Loader\FilesystemLoader(__DIR__ . '/templates');
$twig = new \Twig\Environment($loader, [
    'cache' => false,
    'debug' => true,
]);

header('Cache-Control: no-cache, no-store, must-revalidate');
header('Pragma: no-cache');
header('Expires: 0');

$requestUri = $_SERVER['REQUEST_URI'];
$path = parse_url($requestUri, PHP_URL_PATH);

if (preg_match('/\.(css|js|png|jpg|jpeg|gif|svg|ico)$/', $path)) {
    return false;
}

switch ($path) {
    case '/':
        echo $twig->render('landing.twig');
        break;
    
    case '/auth':
        echo $twig->render('auth.twig');
        break;
    
    case '/dashboard':
        echo $twig->render('dashboard.twig');
        break;
    
    case '/tickets':
        echo $twig->render('tickets.twig');
        break;
    
    default:
        http_response_code(404);
        echo $twig->render('landing.twig');
        break;
}
