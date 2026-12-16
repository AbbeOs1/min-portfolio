<?php
// Kontrollerar om sidan öppnades via ett skickat POST-formulär
$isPostRequest = ($_SERVER['REQUEST_METHOD'] === 'POST');

// Hämtar och sanerar formulärdata med htmlspecialchars för att förhindra XSS-attacker
$senderName = isset($_POST['sender_name']) ? htmlspecialchars(trim($_POST['sender_name']), ENT_QUOTES, 'UTF-8') : '';
$senderEmail = isset($_POST['sender_email']) ? htmlspecialchars(trim($_POST['sender_email']), ENT_QUOTES, 'UTF-8') : '';
$subjectKey = isset($_POST['subject']) ? $_POST['subject'] : '';
$message = isset($_POST['message']) ? htmlspecialchars(trim($_POST['message']), ENT_QUOTES, 'UTF-8') : '';

// Översätter värdet från <select name="subject"> till en läsbar text
$subjectLabels = [
    'jobb' => 'Jobberbjudande eller LIA / praktik',
    'projekt' => 'Förfrågan om webbutvecklingsprojekt',
    'ovrigt' => 'Övrig fråga'
];

$subjectText = isset($subjectLabels[$subjectKey]) ? $subjectLabels[$subjectKey] : 'Ej angivet ämne';
?>

<!DOCTYPE html>
<html lang="sv">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Tack för ditt meddelande – Abshir, Osman &amp; Wilhelm</title>
    <meta name="description" content="Bekräftelse på skickat kontaktformulär till Abshir, Osman och Wilhelm.">
    <link rel="stylesheet" href="css/style.css">
    <script src="js/script.js" defer></script>
</head>

<body>
    <header class="site-header">
        <div class="container">
            <nav class="main-nav" aria-label="Huvudmeny">
                <ul class="main-nav__list">
                    <li class="main-nav__item">
                        <a class="main-nav__link" href="index.html">Om oss</a>
                    </li>
                    <li class="main-nav__item">
                        <a class="main-nav__link" href="kompetenser.html">Kompetenser</a>
                    </li>
                    <li class="main-nav__item">
                        <a class="main-nav__link" href="projekt.html">Projekt</a>
                    </li>
                    <li class="main-nav__item">
                        <a class="main-nav__link" href="utbildning.html">Utbildning och erfarenhet</a>
                    </li>
                    <li class="main-nav__item">
                        <a class="main-nav__link" href="referenser.html">Referenser</a>
                    </li>
                    <li class="main-nav__item">
                        <a class="main-nav__link" href="referenser.html#kontakt">Kontakt</a>
                    </li>
                </ul>
            </nav>
        </div>
    </header>

    <main class="main-content container">
        <section class="confirmation-section" aria-labelledby="confirmation-heading">
            <?php if ($isPostRequest && $senderName !== '' && $senderEmail !== ''): ?>
                <h1 id="confirmation-heading" class="confirmation-section__title">Tack för ditt meddelande, <?php echo $senderName; ?>!</h1>
                <p class="confirmation-section__message">
                    Vi (Abshir, Osman och Wilhelm) har tagit emot din förfrågan och återkommer till dig via e-post så snart som möjligt. Här är en sammanfattning av vad du skickade:
                </p>

                <dl class="confirmation-section__summary">
                    <dt class="confirmation-section__term">Namn:</dt>
                    <dd class="confirmation-section__data"><?php echo $senderName; ?></dd>

                    <dt class="confirmation-section__term">E-postadress:</dt>
                    <dd class="confirmation-section__data"><?php echo $senderEmail; ?></dd>

                    <dt class="confirmation-section__term">Ämne:</dt>
                    <dd class="confirmation-section__data"><?php echo htmlspecialchars($subjectText, ENT_QUOTES, 'UTF-8'); ?></dd>

                    <dt class="confirmation-section__term">Meddelande:</dt>
                    <dd class="confirmation-section__data"><?php echo nl2br($message); ?></dd>
                </dl>
            <?php else: ?>
                <h1 id="confirmation-heading" class="confirmation-section__title">Inget meddelande hittades</h1>
                <p class="confirmation-section__message">
                    Det ser ut som att du har besökt denna sida direkt utan att fylla i kontaktformuläret först.
                </p>
            <?php endif; ?>

            <p>
                <a class="confirmation-section__link" href="index.html">Tillbaka till startsidan</a>
            </p>
        </section>
    </main>

    <footer class="site-footer">
        <div class="container">
            <p class="site-footer__text">&copy; 2026 Abshir, Osman &amp; Wilhelm. Byggd med semantisk HTML, BEM, Flexbox och CSS Grid.</p>
        </div>
    </footer>
</body>

</html>