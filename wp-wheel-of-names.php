<?php
/**
 * Plugin Name: Updated Wheel of Names
 * Description: A modern, vibrant, and customizable Wheel of Names tool for WordPress.
 * Version: 1.0.0
 * Author: Antigravity
 * Text Domain: updated-wheel-of-names
 */

if (!defined('ABSPATH')) {
    exit;
}

define('UWON_PATH', plugin_dir_path(__FILE__));
define('UWON_URL', plugin_dir_url(__FILE__));

/**
 * Register Shortcode
 */
add_shortcode('updated_wheel_of_names', 'uwon_render_wheel');

function uwon_render_wheel($atts)
{
    // Enqueue scripts and styles
    wp_enqueue_script('uwon-wheel', UWON_URL . 'assets/wheel.js', array(), '1.0.0', true);
    wp_enqueue_script('uwon-ui', UWON_URL . 'assets/ui.js', array('uwon-wheel'), '1.0.0', true);
    wp_enqueue_script('uwon-app', UWON_URL . 'assets/app.js', array('uwon-ui'), '1.0.0', true);
    wp_enqueue_style('uwon-style', UWON_URL . 'assets/style.css', array(), '1.0.0');

    return '<div id="uwon-wheel-app"></div>';
}

/**
 * Admin Menu
 */
add_action('admin_menu', 'uwon_add_admin_menu');

function uwon_add_admin_menu()
{
    add_menu_page(
        'Wheel of Names',
        'Wheel of Names',
        'manage_options',
        'updated-wheel-of-names',
        'uwon_admin_page',
        'dashicons-share-alt2',
        100
    );
}

function uwon_admin_page()
{
    ?>
    <div class="wrap">
        <h1>Updated Wheel of Names Settings</h1>
        <p>Shortcode to use: <code>[updated_wheel_of_names]</code></p>
    </div>
    <?php
}
