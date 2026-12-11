<?php
/**
 * The base configuration for WordPress
 *
 * The wp-config.php creation script uses this file during the installation.
 * You don't have to use the website, you can copy this file to "wp-config.php"
 * and fill in the values.
 *
 * This file contains the following configurations:
 *
 * * Database settings
 * * Secret keys
 * * Database table prefix
 * * ABSPATH
 *
 * @link https://developer.wordpress.org/advanced-administration/wordpress/wp-config/
 *
 * @package WordPress
 */
// ** Database settings - You can get this info from your web host ** //
/** The name of the database for WordPress */
define( 'DB_NAME', 'mycloudpulse_cpweb' );
/** Database username */
define( 'DB_USER', 'mycloudpulse_cpweb' );
/** Database password */
define( 'DB_PASSWORD', '9Zae$2F#z4KX' );
/** Database hostname */
define( 'DB_HOST', 'localhost' );
/** Database charset to use in creating database tables. */
define( 'DB_CHARSET', 'utf8mb4' );
/** The database collate type. Don't change this if in doubt. */
define( 'DB_COLLATE', '' );
define('FORCE_SSL_ADMIN', true);
/**#@+
 * Authentication unique keys and salts.
 *
 * Change these to different unique phrases! You can generate these using
 * the {@link https://api.wordpress.org/secret-key/1.1/salt/ WordPress.org secret-key service}.
 *
 * You can change these at any point in time to invalidate all existing cookies.
 * This will force all users to have to log in again.
 *
 * @since 2.6.0
 */
define( 'AUTH_KEY',         'yqzefmrwgjvqak8zzahmpcwrbimk1esfqnhqzpsw1wtkru5oj34qu43h4gllhznp' );
define( 'SECURE_AUTH_KEY',  'kh3dncxafm9bdwlbjknaotlrrgjue12a3ykcshrfqoleqtvwfcsb58ksdv8jp1t9' );
define( 'LOGGED_IN_KEY',    '3qatx0swsh5klr0d3f906bttpdqftwserwfdayvwoqmtvglpj6lv7xfnm9krfghs' );
define( 'NONCE_KEY',        'swv4k29mjoacwwmdgw3upvy0keqpxokqphvdzduau4kqzxlbghaf0fcx17frexau' );
define( 'AUTH_SALT',        'nzqxzp3pyqzi9r6htynsjckxk3ajdaeqkr4xxqzirofmmevornlsix1075hapuat' );
define( 'SECURE_AUTH_SALT', '5vulg1x5i7gkbogeaar6enj1b0feayponixy2hqwaknhke9sgyr2uhm9km3klzrz' );
define( 'LOGGED_IN_SALT',   'lfm4bmzn8ynaypmkx6z2iunhowcx8hh4ms0d0dzgx9kntbmbwhdmvjyd4q0bv7vk' );
define( 'NONCE_SALT',       'x6yms972z5g9xjxpj0wwzq3mr3ruyxqwu9blwbpryp76sisi42glum1utvoimtxz' );
//Begin Really Simple SSL Server variable fix
$_SERVER["HTTPS"] = "on";
//END Really Simple SSL
/**#@-*/
/**
 * WordPress database table prefix.
 *
 * You can have multiple installations in one database if you give each
 * a unique prefix. Only numbers, letters, and underscores please!
 */
$table_prefix = 'cpb_';
/**
 * For developers: WordPress debugging mode.
 *
 * Change this to true to enable the display of notices during development.
 * It is strongly recommended that plugin and theme developers use WP_DEBUG
 * in their development environments.
 *
 * For information on other constants that can be used for debugging,
 * visit the documentation.
 *
 * @link https://developer.wordpress.org/advanced-administration/debug/debug-wordpress/
 */
define( 'WP_DEBUG', value: false );
/* Add any custom values between this line and the "stop editing" line. */
/* That's all, stop editing! Happy publishing. */
/** Absolute path to the WordPress directory. */
if ( ! defined( 'ABSPATH' ) ) {
	define( 'ABSPATH', __DIR__ . '/' );
}
/** Sets up WordPress vars and included files. */
require_once ABSPATH . 'wp-settings.php';