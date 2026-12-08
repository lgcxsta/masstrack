<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");

// 1. Connexion à la base de données MySQL
$host = getenv('DB_HOST') ?: 'localhost';
$db_name = getenv('DB_NAME') ?: 'masstrack';
$username = getenv('DB_USER') ?: 'root';
$password = getenv('DB_PASS') ?: '';
$debug = filter_var(getenv('APP_DEBUG'), FILTER_VALIDATE_BOOLEAN);

try {
    $db = new PDO("mysql:host=$host;dbname=$db_name;charset=utf8mb4", $username, $password);
    $db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch(PDOException $exception) {
    $msg = $debug ? "Erreur de connexion : " . $exception->getMessage() : "Erreur serveur.";
    echo json_encode(["success" => false, "message" => $msg]);
    exit;
}

// 2. Traitement des requêtes GET (Charger les données)
if ($_SERVER['REQUEST_METHOD'] === 'GET' && isset($_GET['action']) && $_GET['action'] === 'load') {
    $user_id = isset($_GET['user_id']) ? intval($_GET['user_id']) : 1;
    $stmt = $db->prepare("SELECT donnees FROM utilisateurs WHERE id = :id");
    $stmt->execute([':id' => $user_id]);
    $row = $stmt->fetch(PDO::FETCH_ASSOC);

    if ($row) {
        echo json_encode(["success" => true, "state" => $row['donnees']]);
    } else {
        echo json_encode(["success" => false, "message" => "Utilisateur non trouvé"]);
    }
    exit;
}

// 3. Traitement des requêtes POST (Inscription, Connexion, Sauvegarde)
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents("php://input"));

    if (!isset($data->action)) {
        echo json_encode(["success" => false, "message" => "Action manquante"]);
        exit;
    }

    // A. INSCRIPTION (Créer un compte)
    if ($data->action === 'register') {
        $identifiant = trim($data->username);
        // On crypte le mot de passe pour la sécurité
        $mot_de_passe_crypte = password_hash($data->password, PASSWORD_DEFAULT);

        // Vérifier si le nom d'utilisateur existe déjà
        $stmt = $db->prepare("SELECT id FROM utilisateurs WHERE identifiant = :id");
        $stmt->execute([':id' => $identifiant]);
        if ($stmt->fetch()) {
            echo json_encode(["success" => false, "message" => "Ce nom d'utilisateur est déjà pris."]);
            exit;
        }

        // Insérer le nouveau client
        $stmt = $db->prepare("INSERT INTO utilisateurs (identifiant, mot_de_passe, donnees) VALUES (:id, :mdp, '{}')");
        if ($stmt->execute([':id' => $identifiant, ':mdp' => $mot_de_passe_crypte])) {
            $new_user_id = $db->lastInsertId();
            echo json_encode(["success" => true, "user_id" => $new_user_id, "state" => "{}"]);
        } else {
            echo json_encode(["success" => false, "message" => "Erreur lors de la création du compte."]);
        }
        exit;
    }

    // B. CONNEXION (Vérifier le mot de passe)
    // B. CONNEXION (Vérifier le mot de passe)
    if ($data->action === 'login') {
        $identifiant = trim($data->username);
        $mot_de_passe = $data->password;

        // On sélectionne aussi sub_status et sub_expiry
        $stmt = $db->prepare("SELECT id, mot_de_passe, donnees, role, sub_status, sub_expiry FROM utilisateurs WHERE identifiant = :id");
        $stmt->execute([':id' => $identifiant]);
        $user = $stmt->fetch(PDO::FETCH_ASSOC);

        if ($user && password_verify($mot_de_passe, $user['mot_de_passe'])) {
            echo json_encode([
                "success" => true, 
                "user_id" => $user['id'], 
                "role" => $user['role'], 
                "sub_status" => $user['sub_status'], // On renvoie le statut
                "sub_expiry" => $user['sub_expiry'], // On renvoie la date d'expiration
                "state" => $user['donnees']
            ]);
        } else {
            echo json_encode(["success" => false, "message" => "Identifiant ou mot de passe incorrect."]);
        }
        exit;
    }

    // C. SAUVEGARDE (Mettre à jour les données du tableau de bord)
    if ($data->action === 'save') {
        $user_id = isset($data->user_id) ? intval($data->user_id) : 1;
        $state = $data->state;

        $stmt = $db->prepare("UPDATE utilisateurs SET donnees = :donnees WHERE id = :id");
        $success = $stmt->execute([
            ':donnees' => $state,
            ':id' => $user_id
        ]);

        echo json_encode(["success" => $success]);
        exit;
    }
}

echo json_encode(["success" => false, "message" => "Requête invalide"]);
?>