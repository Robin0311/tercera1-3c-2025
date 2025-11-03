<?php require_once "./vistas/vista_superior.php"?>

<body>
    <section class="contact-section">
        <h2>Contact Us</h2>
        <p>Fill out the form and we’ll get back to you as soon as possible.</p>

        <form id="contact-form" class="contact-form" method="POST" action="">
            <div class="form-group">
                <label for="nombre">Full Name</label>
                <input type="text" id="nombre" name="nombre" placeholder="your name" required>
            </div>

            <div class="form-group">
                <label for="email">Email Address</label>
                <input type="email" id="email" name="email" placeholder="youremail@example.com" required>
            </div>

            <div class="form-group">
                <label for="telefono">Phone number</label>
                <input type="tel" id="telefono" name="telefono" placeholder="Contact number" required>
            </div>

            <div class="form-group">
                <label for="mensaje">Message</label>
                <textarea id="mensaje" name="mensaje" rows="4" placeholder="Briefly describe your request..." required></textarea>
            </div>

            <button type="submit" class="btn-enviar">Send Message</button>
            <p id="form-message" class="form-message"></p>
        </form>
    </section>
</body>

<?php require_once "./vistas/vista_inferior.php"?>