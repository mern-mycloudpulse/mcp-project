<?php
/** Shared CloudPulse site chrome for the WordPress blog. Markup mirrors src/components/Header.tsx and Footer.tsx. */

add_action( 'wp_enqueue_scripts', function () {
	$version = fn( $file ) => (string) filemtime( __DIR__ . '/' . $file );
	wp_enqueue_style( 'cloudpulse-blog-font', 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap', array(), null );
	wp_enqueue_style( 'cloudpulse-blog', get_stylesheet_uri(), array( 'cloudpulse-blog-font' ), $version( 'style.css' ) );
	wp_enqueue_style( 'cloudpulse-blog-chrome', get_stylesheet_directory_uri() . '/site-chrome.css', array( 'cloudpulse-blog' ), $version( 'site-chrome.css' ) );
	wp_enqueue_script( 'cloudpulse-blog', get_stylesheet_directory_uri() . '/site.js', array(), $version( 'site.js' ), true );
	wp_add_inline_script( 'cloudpulse-blog', 'window.cloudpulseCountries = ' . wp_json_encode( cloudpulse_blog_data()['form']['countries'] ) . ';', 'before' );
} );

function cloudpulse_blog_data() {
	static $data = null;
	if ( null === $data ) {
		$data = json_decode( file_get_contents( __DIR__ . '/site-data.json' ), true );
	}
	return $data;
}

function cloudpulse_blog_site_url( $path ) {
	$site = defined( 'CLOUDPULSE_SITE_URL' ) ? CLOUDPULSE_SITE_URL : wp_parse_url( home_url(), PHP_URL_SCHEME ) . '://' . wp_parse_url( home_url(), PHP_URL_HOST );
	$port = wp_parse_url( home_url(), PHP_URL_PORT );
	if ( ! defined( 'CLOUDPULSE_SITE_URL' ) && $port ) {
		$site .= ':' . $port;
	}
	return esc_url( str_starts_with( $path, '/' ) && ! str_starts_with( $path, '//' ) ? rtrim( $site, '/' ) . $path : $path );
}

/** Images copied by the sync script are served from the theme; anything else comes from the main site. */
function cloudpulse_blog_asset( $path ) {
	if ( preg_match( '#^(https?:)?//#i', (string) $path ) ) {
		return esc_url( $path );
	}
	if ( is_file( __DIR__ . '/assets' . $path ) ) {
		return esc_url( get_stylesheet_directory_uri() . '/assets' . $path );
	}
	return cloudpulse_blog_site_url( $path );
}

function cloudpulse_blog_icon( $name ) {
	$icons = cloudpulse_blog_data()['icons'];
	return $icons[ $name ] ?? $icons['grid'];
}

function cloudpulse_blog_chevron() {
	return '<svg class="chev" width="10" height="10" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.2 6 7.8 9.5 4.2" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>';
}

function cloudpulse_blog_arrow() {
	return '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
}

function cloudpulse_blog_phone_icon() {
	return '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6.6 10.8c1.4 2.8 3.8 5.2 6.6 6.6l2.2-2.2c.28-.28.7-.37 1.08-.24 1.2.4 2.5.62 3.82.62.55 0 1 .45 1 1V20c0 .55-.45 1-1 1C10.6 21 3 13.4 3 4c0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.32.22 2.62.62 3.82.13.38.04.8-.24 1.08L6.6 10.8Z" fill="currentColor"/></svg>';
}

function cloudpulse_blog_menu_link( $link ) {
	$icon = empty( $link['icon'] ) ? '' : cloudpulse_blog_icon( $link['icon'] );
	printf(
		'<a href="%s" class="mega-menu-item">%s<span class="mega-menu-label">%s</span></a>',
		cloudpulse_blog_site_url( $link['href'] ),
		$icon,
		esc_html( $link['label'] )
	);
}

function cloudpulse_blog_column_links( $columns ) {
	?>
	<div class="mega-cols">
		<?php foreach ( $columns as $links ) : ?>
			<ul class="mega-col-links">
				<?php foreach ( $links as $link ) : ?>
					<li><?php cloudpulse_blog_menu_link( $link ); ?></li>
				<?php endforeach; ?>
			</ul>
		<?php endforeach; ?>
	</div>
	<?php
}

function cloudpulse_blog_featured( $featured, $video = '' ) {
	if ( empty( $featured['title'] ) || empty( $featured['href'] ) ) {
		return;
	}

	$image = ! empty( $featured['image'] ) ? cloudpulse_blog_asset( $featured['image'] ) : '';
	?>
	<div class="mega-right">
		<p class="mega-feat-label"><?php echo esc_html( $featured['eyebrow'] ); ?></p>
		<a href="<?php echo cloudpulse_blog_site_url( $featured['href'] ); ?>" class="mega-feat">
			<div class="mega-feat-media">
				<?php if ( $image ) : ?>
					<img src="<?php echo $image; ?>" alt="<?php echo esc_attr( $featured['imageAlt'] ?? $featured['title'] ); ?>" class="mega-feat-img" loading="lazy" decoding="async" style="position:absolute;inset:0;width:100%;height:100%">
				<?php else : ?>
					<span class="mega-feat-img mega-feat-img--empty" aria-hidden="true"></span>
				<?php endif; ?>
				<?php if ( $video && $image ) : ?>
					<video class="mega-feat-video" muted playsinline preload="none" poster="<?php echo $image; ?>" aria-hidden="true" tabindex="-1" data-src="<?php echo cloudpulse_blog_asset( $video ); ?>" style="position:absolute;inset:0"></video>
				<?php endif; ?>
			</div>
			<div class="mega-feat-body">
				<strong><?php echo esc_html( $featured['title'] ); ?></strong>
				<?php if ( ! empty( $featured['description'] ) ) : ?>
					<span class="mega-feat-description"><?php echo esc_html( $featured['description'] ); ?></span>
				<?php endif; ?>
				<span class="mega-feat-link"><?php echo esc_html( $featured['linkLabel'] ); ?></span>
			</div>
		</a>
	</div>
	<?php
}

function cloudpulse_blog_project_card( $project, $compact = false ) {
	?>
	<a href="<?php echo cloudpulse_blog_site_url( $project['href'] ); ?>" class="portfolio-project-card<?php echo $compact ? ' portfolio-project-card--compact' : ''; ?>">
		<span class="portfolio-project-mark" aria-hidden="true">
			<?php if ( ! empty( $project['logo'] ) ) : ?>
				<img src="<?php echo cloudpulse_blog_asset( $project['logo'] ); ?>" alt="" width="80" height="80" loading="lazy" decoding="async" class="portfolio-project-logo">
			<?php else : ?>
				<?php echo esc_html( $project['initials'] ); ?>
			<?php endif; ?>
		</span>
		<span class="portfolio-project-copy">
			<strong><?php echo esc_html( $project['name'] ); ?></strong>
			<span><?php echo esc_html( $project['description'] ); ?></span>
		</span>
	</a>
	<?php
}

function cloudpulse_blog_resources( $panel, $reserve_head = false ) {
	$show_head = ! empty( $panel['heading'] ) || ! empty( $panel['viewAll'] );
	?>
	<div class="mega-resources">
		<?php if ( $show_head ) : ?>
			<div class="mega-resources-head">
				<?php if ( ! empty( $panel['heading'] ) ) : ?>
					<p class="mega-resources-title"><?php echo esc_html( $panel['heading'] ); ?></p>
				<?php else : ?>
					<span></span>
				<?php endif; ?>
				<?php if ( ! empty( $panel['viewAll'] ) ) : ?>
					<a href="<?php echo cloudpulse_blog_site_url( $panel['viewAll']['href'] ); ?>" class="mega-resources-all"><?php echo esc_html( $panel['viewAll']['label'] ); ?></a>
				<?php endif; ?>
			</div>
		<?php elseif ( $reserve_head ) : ?>
			<div class="mega-resources-head mega-resources-head--spacer" aria-hidden="true"></div>
		<?php endif; ?>
		<ul class="mega-resources-list">
			<?php foreach ( $panel['resources'] ?? array() as $resource ) : ?>
				<li>
					<a href="<?php echo cloudpulse_blog_site_url( $resource['href'] ); ?>" class="mega-resource">
						<span class="mega-resource-thumb" aria-hidden="true">
							<?php if ( ! empty( $resource['image'] ) ) : ?>
								<img src="<?php echo cloudpulse_blog_asset( $resource['image'] ); ?>" alt="" width="128" height="72" loading="lazy" decoding="async" class="mega-resource-img">
							<?php elseif ( ! empty( $resource['icon'] ) ) : ?>
								<?php echo cloudpulse_blog_icon( $resource['icon'] ); ?>
							<?php endif; ?>
						</span>
						<span class="mega-resource-copy">
							<strong><?php echo esc_html( $resource['title'] ); ?></strong>
							<?php if ( ! empty( $resource['description'] ) ) : ?>
								<span><?php echo esc_html( $resource['description'] ); ?></span>
							<?php endif; ?>
						</span>
					</a>
				</li>
			<?php endforeach; ?>
		</ul>
	</div>
	<?php
}

function cloudpulse_blog_mega_panel( $item ) {
	$label = sprintf( '%s menu', $item['label'] );

	if ( 'portfolio' === $item['layout'] && ! empty( $item['projects'] ) ) :
		?>
		<div class="mega-panel mega-panel--columns-featured mega-panel--portfolio" role="region" aria-label="Portfolio menu">
			<div class="portfolio-mega-inner">
				<div class="portfolio-mega-main">
					<div class="portfolio-project-grid">
						<?php foreach ( $item['projects'] as $project ) : ?>
							<?php cloudpulse_blog_project_card( $project ); ?>
						<?php endforeach; ?>
					</div>
					<div class="portfolio-mega-footer">
						<a href="<?php echo cloudpulse_blog_site_url( '/portfolio' ); ?>" class="portfolio-mega-view">View all projects <?php echo cloudpulse_blog_arrow(); ?></a>
					</div>
				</div>
				<?php cloudpulse_blog_featured( $item['featured'] ); ?>
			</div>
		</div>
		<?php
		return;
	endif;

	if ( 'columns-featured' === $item['layout'] && ! empty( $item['columns'] ) ) :
		$side = empty( $item['promo'] ) ? $item['featured'] : array(
			'eyebrow'  => $item['promo']['title'],
			'title'    => $item['promo']['titleAccent'],
			'href'     => $item['promo']['href'],
			'linkLabel' => $item['promo']['button'],
			'image'    => $item['promo']['image'],
			'imageAlt' => $item['promo']['imageAlt'],
		);
		?>
		<div class="mega-panel mega-panel--columns mega-panel--columns-featured mega-panel--<?php echo esc_attr( $item['id'] ); ?>" role="region" aria-label="<?php echo esc_attr( $label ); ?>">
			<div class="mega-cols-inner">
				<?php cloudpulse_blog_column_links( $item['columns'] ); ?>
				<?php cloudpulse_blog_featured( $side, $item['video'] ?? '' ); ?>
			</div>
		</div>
		<?php
		return;
	endif;

	if ( 'resources' === $item['layout'] ) :
		$left_panel = $item['panels'][0] ?? null;
		$mid_panel  = $item['panels'][1] ?? null;
		?>
		<div class="mega-panel mega-panel--<?php echo esc_attr( $item['id'] ); ?> mega-panel--resources" role="region" aria-label="<?php echo esc_attr( $label ); ?>">
			<div class="mega-inner">
				<div class="mega-left">
					<?php if ( $left_panel ) : ?>
						<?php cloudpulse_blog_resources( $left_panel ); ?>
					<?php endif; ?>
				</div>
				<div class="mega-mid">
					<?php if ( $mid_panel ) : ?>
						<?php cloudpulse_blog_resources( $mid_panel, true ); ?>
					<?php endif; ?>
				</div>
				<?php cloudpulse_blog_featured( $item['featured'], $item['video'] ?? '' ); ?>
			</div>
		</div>
		<?php
		return;
	endif;
	?>
	<div class="mega-panel mega-panel--<?php echo esc_attr( $item['id'] ); ?>" role="region" aria-label="<?php echo esc_attr( $label ); ?>">
		<div class="mega-inner">
			<div class="mega-left">
				<div class="mega-cats">
					<?php foreach ( $item['panels'] as $index => $panel ) : ?>
						<a href="<?php echo cloudpulse_blog_site_url( $panel['href'] ); ?>" class="mega-cat<?php echo 0 === $index ? ' is-on' : ''; ?>" data-mega-cat="<?php echo esc_attr( $panel['id'] ); ?>">
							<span><?php echo esc_html( $panel['label'] ); ?></span>
							<?php echo cloudpulse_blog_arrow(); ?>
						</a>
					<?php endforeach; ?>
				</div>
				<?php if ( ! empty( $item['cta'] ) ) : ?>
					<div class="mega-cta">
						<p><?php echo esc_html( $item['cta']['text'] ); ?></p>
						<a href="<?php echo cloudpulse_blog_site_url( $item['cta']['href'] ); ?>" class="mega-cta-btn"><?php echo esc_html( $item['cta']['button'] ); ?></a>
					</div>
				<?php endif; ?>
			</div>
			<div class="mega-mid">
				<?php foreach ( $item['panels'] as $index => $panel ) : ?>
					<ul class="mega-links" data-mega-links="<?php echo esc_attr( $panel['id'] ); ?>"<?php echo 0 === $index ? '' : ' hidden'; ?>>
						<?php foreach ( $panel['links'] as $link ) : ?>
							<li><?php cloudpulse_blog_menu_link( $link ); ?></li>
						<?php endforeach; ?>
					</ul>
				<?php endforeach; ?>
			</div>
			<?php cloudpulse_blog_featured( $item['featured'], $item['video'] ?? '' ); ?>
		</div>
	</div>
	<?php
}

function cloudpulse_blog_drawer_section( $item ) {
	if ( 'portfolio' === $item['layout'] && ! empty( $item['projects'] ) ) :
		?>
		<div class="drawer-mega drawer-mega--portfolio" id="cp-drawer-<?php echo esc_attr( $item['id'] ); ?>" hidden>
			<div class="drawer-portfolio-list">
				<?php foreach ( $item['projects'] as $project ) : ?>
					<?php cloudpulse_blog_project_card( $project, true ); ?>
				<?php endforeach; ?>
			</div>
			<?php if ( ! empty( $item['cta'] ) ) : ?>
				<a href="<?php echo cloudpulse_blog_site_url( $item['cta']['href'] ); ?>" class="drawer-cta"><?php echo esc_html( $item['cta']['button'] ); ?></a>
			<?php endif; ?>
		</div>
		<?php
		return;
	endif;
	?>
	<div class="drawer-mega" id="cp-drawer-<?php echo esc_attr( $item['id'] ); ?>" hidden>
		<?php if ( 'resources' === $item['layout'] ) : ?>
			<div class="drawer-panel">
				<a href="<?php echo cloudpulse_blog_site_url( '/blog' ); ?>" class="drawer-panel-title">Recent Blogs</a>
				<?php foreach ( $item['panels'] as $panel ) : ?>
					<?php foreach ( $panel['links'] as $link ) : ?>
						<?php cloudpulse_blog_menu_link( $link ); ?>
					<?php endforeach; ?>
				<?php endforeach; ?>
			</div>
			<a href="<?php echo cloudpulse_blog_site_url( $item['featured']['href'] ); ?>" class="drawer-cta"><?php echo esc_html( $item['featured']['linkLabel'] ); ?></a>
		<?php else : ?>
			<?php foreach ( $item['panels'] as $panel ) : ?>
				<div class="drawer-panel">
					<a href="<?php echo cloudpulse_blog_site_url( $panel['href'] ); ?>" class="drawer-panel-title"><?php echo esc_html( $panel['label'] ); ?></a>
					<?php foreach ( $panel['links'] as $link ) : ?>
						<?php cloudpulse_blog_menu_link( $link ); ?>
					<?php endforeach; ?>
				</div>
			<?php endforeach; ?>
			<?php $drawer_cta = $item['promo'] ?? $item['cta'] ?? null; ?>
			<?php if ( $drawer_cta ) : ?>
				<a href="<?php echo cloudpulse_blog_site_url( $drawer_cta['href'] ); ?>" class="drawer-cta"><?php echo esc_html( $drawer_cta['button'] ); ?></a>
			<?php endif; ?>
		<?php endif; ?>
	</div>
	<?php
}

/**
 * Featured home post: prefer WordPress sticky ("Stick to the top of the blog"),
 * otherwise fall back to the newest published post.
 */
function cloudpulse_blog_get_featured_post() {
	$sticky_ids = array_values( array_filter( array_map( 'intval', (array) get_option( 'sticky_posts' ) ) ) );
	if ( $sticky_ids ) {
		$sticky = get_posts(
			array(
				'post__in'            => $sticky_ids,
				'posts_per_page'      => 1,
				'post_status'         => 'publish',
				'ignore_sticky_posts' => true,
				'orderby'             => 'date',
				'order'               => 'DESC',
			)
		);
		if ( $sticky ) {
			return $sticky[0];
		}
	}

	$latest = get_posts(
		array(
			'posts_per_page'      => 1,
			'post_status'         => 'publish',
			'ignore_sticky_posts' => true,
			'orderby'             => 'date',
			'order'               => 'DESC',
		)
	);

	return $latest[0] ?? null;
}

/** Post view counter meta key. */
function cloudpulse_blog_views_meta_key() {
	return 'cloudpulse_post_views';
}

/**
 * Stable per-post view count: stored meta when present, otherwise a deterministic
 * seed from the post ID (so cards look varied without reshuffling on refresh).
 */
function cloudpulse_blog_get_view_count( $post_id ) {
	$post_id = (int) $post_id;
	if ( $post_id <= 0 ) {
		return 0;
	}

	$key = cloudpulse_blog_views_meta_key();
	$raw = get_post_meta( $post_id, $key, true );
	if ( '' !== $raw && false !== $raw ) {
		return max( 0, (int) $raw );
	}

	$seed = 240 + ( ( $post_id * 7919 ) % 4760 );
	update_post_meta( $post_id, $key, $seed );
	return $seed;
}

/** Compact view label, e.g. "342 views" or "1.2k views". */
function cloudpulse_blog_format_views( $count ) {
	$count = max( 0, (int) $count );
	if ( $count >= 1000 ) {
		$rounded = round( $count / 1000, 1 );
		$label   = rtrim( rtrim( number_format( $rounded, 1, '.', '' ), '0' ), '.' );
		return $label . 'k views';
	}
	return number_format_i18n( $count ) . ' views';
}

/** Display category names as camelCase (e.g. cat1 → Cat1, cat-3 → Cat3). */
function cloudpulse_blog_category_label( $name ) {
	$name = trim( wp_strip_all_tags( (string) $name ) );
	if ( '' === $name ) {
		return '';
	}

	$parts = preg_split( '/[^A-Za-z0-9]+/', $name, -1, PREG_SPLIT_NO_EMPTY );
	if ( empty( $parts ) ) {
		return $name;
	}

	$label = '';
	foreach ( $parts as $part ) {
		$label .= ucfirst( strtolower( $part ) );
	}

	return $label;
}

add_filter( 'single_cat_title', 'cloudpulse_blog_category_label' );

function cloudpulse_blog_views_html( $post_id ) {
	$count = cloudpulse_blog_get_view_count( $post_id );
	return '<span class="cp-blog-views">' . esc_html( cloudpulse_blog_format_views( $count ) ) . '</span>';
}

/** Increment once per visitor/day when a single post is viewed. */
function cloudpulse_blog_track_single_view( $post_id ) {
	$post_id = (int) $post_id;
	if ( $post_id <= 0 || is_admin() || is_preview() || wp_doing_ajax() || wp_doing_cron() ) {
		return;
	}

	$cookie = 'cp_viewed_' . $post_id;
	if ( ! empty( $_COOKIE[ $cookie ] ) ) {
		return;
	}

	$count = cloudpulse_blog_get_view_count( $post_id );
	update_post_meta( $post_id, cloudpulse_blog_views_meta_key(), $count + 1 );

	if ( ! headers_sent() ) {
		setcookie( $cookie, '1', time() + DAY_IN_SECONDS, COOKIEPATH ? COOKIEPATH : '/', COOKIE_DOMAIN ? COOKIE_DOMAIN : '', is_ssl(), true );
	}
}

/** Prepend view count immediately left of the date on home/archive cards. */
add_filter(
	'render_block_core/post-date',
	static function ( $content, $block ) {
		if ( '' === trim( (string) $content ) ) {
			return $content;
		}
		$post_id = isset( $block['attrs']['postId'] ) ? (int) $block['attrs']['postId'] : (int) get_the_ID();
		if ( $post_id <= 0 ) {
			return $content;
		}
		return '<div class="cp-blog-card-meta">' . cloudpulse_blog_views_html( $post_id ) . $content . '</div>';
	},
	10,
	2
);

/** Keep local blog on slug permalinks (`/blog/{slug}/`) instead of `?p=ID`. */
add_action(
	'init',
	static function () {
		$desired = '/%postname%/';
		$structure_ok = get_option( 'permalink_structure' ) === $desired;
		$rules        = get_option( 'rewrite_rules' );
		$has_category = is_array( $rules ) && isset( $rules['category/(.+?)/?$'] );

		if ( $structure_ok && $has_category ) {
			return;
		}

		if ( ! $structure_ok ) {
			update_option( 'permalink_structure', $desired );
			$GLOBALS['wp_rewrite']->set_permalink_structure( $desired );
		}

		flush_rewrite_rules( false );
	},
	1
);

/** Build a slug-based blog post URL even when WP permalinks are plain `?p=`. */
function cloudpulse_blog_post_slug_url( $post ) {
	$post = get_post( $post );
	if ( ! $post ) {
		return home_url( '/' );
	}
	$slug = trim( (string) $post->post_name, '/' );
	if ( $slug ) {
		return trailingslashit( home_url( '/' . $slug ) );
	}
	return get_permalink( $post );
}

/** Force post permalinks to slug URLs for cards, blocks, and menus. */
add_filter(
	'post_link',
	static function ( $permalink, $post ) {
		if ( ! $post instanceof WP_Post || 'post' !== $post->post_type ) {
			return $permalink;
		}
		$slug = trim( (string) $post->post_name, '/' );
		return $slug ? trailingslashit( home_url( '/' . $slug ) ) : $permalink;
	},
	10,
	2
);

/** Map a WP post into Resources mega-menu card fields (title + image only). */
function cloudpulse_blog_menu_post( $post ) {
	$title     = get_the_title( $post );
	$thumb     = get_the_post_thumbnail_url( $post, 'medium' );
	$permalink = cloudpulse_blog_post_slug_url( $post );

	return array(
		'title'    => $title,
		'label'    => $title,
		'href'     => $permalink,
		'image'    => $thumb ? $thumb : '',
		'imageAlt' => $title,
		'icon'     => 'newspaper',
	);
}

/**
 * JSON payload for Next.js /api/blog/menu.
 * Served as a plain theme endpoint so WP REST lockdown plugins cannot block it.
 */
function cloudpulse_blog_menu_payload() {
	$featured_post = cloudpulse_blog_get_featured_post();
	$exclude       = $featured_post ? array( (int) $featured_post->ID ) : array();
	$recent_posts  = get_posts(
		array(
			'posts_per_page'      => 6,
			'post_status'         => 'publish',
			'ignore_sticky_posts' => true,
			'post__not_in'        => $exclude,
			'orderby'             => 'date',
			'order'               => 'DESC',
		)
	);

	$recent = array_map(
		static function ( $post ) {
			$mapped = cloudpulse_blog_menu_post( $post );
			return array(
				'id'       => (int) $post->ID,
				'title'    => $mapped['title'],
				'href'     => '/blog/' . trim( (string) $post->post_name, '/' ) . '/',
				'image'    => $mapped['image'],
				'imageAlt' => $mapped['imageAlt'],
			);
		},
		$recent_posts
	);

	$featured = null;
	if ( $featured_post ) {
		$mapped = cloudpulse_blog_menu_post( $featured_post );
		$slug   = trim( (string) $featured_post->post_name, '/' );
		$featured = array(
			'eyebrow'   => is_sticky( $featured_post->ID ) ? 'Featured Insight' : 'Latest Feature',
			'title'     => $mapped['title'],
			'href'      => $slug ? '/blog/' . $slug . '/' : '/blog/',
			'linkLabel' => 'Read Full Article',
			'image'     => $mapped['image'],
			'imageAlt'  => $mapped['imageAlt'],
		);
	}

	return array(
		'featured' => $featured,
		'recent'   => $recent,
	);
}

add_action( 'template_redirect', function () {
	if ( ! isset( $_GET['cloudpulse_blog_menu'] ) ) { // phpcs:ignore WordPress.Security.NonceVerification.Recommended
		return;
	}

	nocache_headers();
	header( 'Access-Control-Allow-Origin: *' );
	header( 'Access-Control-Allow-Methods: GET, OPTIONS' );
	header( 'Access-Control-Allow-Headers: Accept' );
	if ( 'OPTIONS' === $_SERVER['REQUEST_METHOD'] ) {
		status_header( 204 );
		exit;
	}

	wp_send_json( cloudpulse_blog_menu_payload() );
} );

/**
 * Replace static Resources mega-menu placeholders with live WP posts:
 * up to 6 recent posts (excluding featured) + sticky/latest featured.
 */
function cloudpulse_blog_hydrate_resources_menu( $item ) {
	if ( empty( $item['layout'] ) || 'resources' !== $item['layout'] ) {
		return $item;
	}

	$featured_post = cloudpulse_blog_get_featured_post();
	$exclude       = $featured_post ? array( (int) $featured_post->ID ) : array();
	$recent_posts  = get_posts(
		array(
			'posts_per_page'      => 6,
			'post_status'         => 'publish',
			'ignore_sticky_posts' => true,
			'post__not_in'        => $exclude,
			'orderby'             => 'date',
			'order'               => 'DESC',
		)
	);

	$recent = array_map( 'cloudpulse_blog_menu_post', $recent_posts );
	$left   = array_slice( $recent, 0, 3 );
	$mid    = array_slice( $recent, 3, 3 );

	$item['panels'] = array(
		array(
			'id'       => 'recent-left',
			'label'    => 'Recent Blogs',
			'href'     => '/blog',
			'heading'  => 'Recent Blogs',
			'viewAll'  => array(
				'label' => 'View All Blogs',
				'href'  => '/blog',
			),
			'links'     => $left,
			'resources' => $left,
		),
		array(
			'id'        => 'recent-mid',
			'label'     => 'More Recent Blogs',
			'href'      => '/blog',
			'links'     => $mid,
			'resources' => $mid,
		),
	);

	if ( $featured_post ) {
		$mapped = cloudpulse_blog_menu_post( $featured_post );
		$item['featured'] = array(
			'eyebrow'   => is_sticky( $featured_post->ID ) ? 'Featured Insight' : 'Latest Feature',
			'title'     => $mapped['title'],
			'href'      => $mapped['href'],
			'linkLabel' => 'Read Full Article',
			'image'     => $mapped['image'],
			'imageAlt'  => $mapped['imageAlt'],
		);
	}

	return $item;
}

/** Keep the featured post out of the paginated latest list on the blog home. */
add_action( 'pre_get_posts', function ( $query ) {
	if ( is_admin() || ! $query->is_main_query() ) {
		return;
	}

	if ( $query->is_search() ) {
		$query->set( 'post_type', 'post' );
		return;
	}

	if ( ! $query->is_home() ) {
		return;
	}

	$featured = cloudpulse_blog_get_featured_post();
	if ( ! $featured ) {
		return;
	}

	$excluded = array_map( 'intval', (array) $query->get( 'post__not_in' ) );
	$excluded[] = (int) $featured->ID;
	$query->set( 'post__not_in', array_values( array_unique( $excluded ) ) );
	$query->set( 'ignore_sticky_posts', true );
} );

add_shortcode( 'cloudpulse_blog_home_filters', function () {
	$categories = get_categories(
		array(
			'hide_empty' => true,
			'orderby'    => 'name',
			'order'      => 'ASC',
		)
	);
	$page_for_posts = (int) get_option( 'page_for_posts' );
	$blog_url       = $page_for_posts ? get_permalink( $page_for_posts ) : home_url( '/' );
	$search_q       = get_search_query();
	$current_cat_id = is_category() ? (int) get_queried_object_id() : 0;
	$all_active     = ! is_category();

	ob_start();
	?>
	<section class="cp-blog-toolbar" aria-label="Blog filters">
		<div class="cp-blog-toolbar-inner">
			<form class="cp-blog-search" role="search" method="get" action="<?php echo esc_url( home_url( '/' ) ); ?>">
				<label class="screen-reader-text" for="cp-blog-search-field">Search articles</label>
				<input
					id="cp-blog-search-field"
					type="search"
					name="s"
					value="<?php echo esc_attr( $search_q ); ?>"
					placeholder="Search articles"
					autocomplete="off"
				>
				<button type="submit" aria-label="Search">
					<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="11" cy="11" r="7" stroke="currentColor" stroke-width="1.8"/><path d="m20 20-3.5-3.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
				</button>
			</form>
			<div class="cp-blog-categories-wrap" data-cp-cat-scroll>
				<button type="button" class="cp-blog-cat-arrow cp-blog-cat-arrow--prev" aria-label="Previous categories" hidden>
					<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M15 5 8 12l7 7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
				</button>
				<nav class="cp-blog-categories" aria-label="Categories">
					<a class="cp-blog-cat<?php echo $all_active ? ' is-active' : ''; ?>" href="<?php echo esc_url( $blog_url ); ?>">All</a>
					<?php foreach ( $categories as $category ) : ?>
						<a class="cp-blog-cat<?php echo ( (int) $category->term_id === $current_cat_id ) ? ' is-active' : ''; ?>" href="<?php echo esc_url( get_category_link( $category->term_id ) ); ?>">
							<?php echo esc_html( cloudpulse_blog_category_label( $category->name ) ); ?>
						</a>
					<?php endforeach; ?>
				</nav>
				<button type="button" class="cp-blog-cat-arrow cp-blog-cat-arrow--next" aria-label="Next categories" hidden>
					<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m9 5 7 7-7 7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
				</button>
			</div>
		</div>
	</section>
	<?php
	return ob_get_clean();
} );

add_shortcode( 'cloudpulse_blog_featured_post', function () {
	$post = cloudpulse_blog_get_featured_post();
	if ( ! $post ) {
		return '';
	}

	$permalink  = cloudpulse_blog_post_slug_url( $post );
	$categories = get_the_category( $post->ID );
	$category   = $categories[0] ?? null;
	$excerpt    = trim( (string) $post->post_excerpt );
	if ( '' === $excerpt ) {
		$excerpt = wp_trim_words( wp_strip_all_tags( $post->post_content ), 36 );
	}
	$is_sticky = is_sticky( $post->ID );

	ob_start();
	?>
	<section class="cp-blog-featured" aria-labelledby="cp-blog-featured-heading">
		<div class="cp-blog-featured-inner">
			<p class="cp-blog-featured-eyebrow" id="cp-blog-featured-heading">
				<?php echo $is_sticky ? esc_html__( 'Featured', 'cloudpulse-blog' ) : esc_html__( 'Latest feature', 'cloudpulse-blog' ); ?>
			</p>
			<article class="cp-blog-featured-card">
				<a class="cp-blog-featured-media" href="<?php echo esc_url( $permalink ); ?>">
					<?php if ( has_post_thumbnail( $post ) ) : ?>
						<?php echo get_the_post_thumbnail( $post, 'large', array( 'loading' => 'eager', 'decoding' => 'async' ) ); ?>
					<?php else : ?>
						<span class="cp-blog-featured-fallback" aria-hidden="true"></span>
					<?php endif; ?>
				</a>
				<div class="cp-blog-featured-copy">
					<div class="cp-blog-featured-meta">
						<?php if ( $category ) : ?>
							<span><?php echo esc_html( cloudpulse_blog_category_label( $category->name ) ); ?></span>
						<?php endif; ?>
						<?php echo cloudpulse_blog_views_html( $post->ID ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
						<time datetime="<?php echo esc_attr( get_the_date( DATE_W3C, $post ) ); ?>">
							<?php echo esc_html( get_the_date( '', $post ) ); ?>
						</time>
					</div>
					<h2>
						<a href="<?php echo esc_url( $permalink ); ?>"><?php echo esc_html( get_the_title( $post ) ); ?></a>
					</h2>
					<?php if ( $excerpt ) : ?>
						<p><?php echo esc_html( $excerpt ); ?></p>
					<?php endif; ?>
					<a class="cp-blog-featured-link" href="<?php echo esc_url( $permalink ); ?>">Read article</a>
				</div>
			</article>
		</div>
	</section>
	<?php
	return ob_get_clean();
} );

add_shortcode( 'cloudpulse_blog_header', function () {
	$data    = cloudpulse_blog_data();
	$digital = $data['digital'];
	$contact = cloudpulse_blog_site_url( '/contact' );
	$navigation = array_map( 'cloudpulse_blog_hydrate_resources_menu', $data['navigation'] );
	ob_start();
	?>
	<div class="header" data-cp-header>
		<div class="header-inner">
			<a href="<?php echo cloudpulse_blog_site_url( '/' ); ?>" class="logo" aria-label="MyCloudPulse home">
				<img src="<?php echo esc_url( get_stylesheet_directory_uri() . '/logo.webp' ); ?>" alt="MyCloudPulse" width="226" height="72" fetchpriority="high" class="logo-mark">
			</a>

			<nav class="nav" aria-label="Primary">
				<?php foreach ( $navigation as $item ) : ?>
					<div class="mega-trigger" data-mega="<?php echo esc_attr( $item['id'] ); ?>">
						<a href="<?php echo cloudpulse_blog_site_url( $item['href'] ); ?>" class="nav-link" aria-expanded="false" aria-haspopup="true" aria-controls="cp-mega-<?php echo esc_attr( $item['id'] ); ?>">
							<?php echo esc_html( $item['label'] ); ?>
							<?php echo cloudpulse_blog_chevron(); ?>
						</a>
					</div>
				<?php endforeach; ?>
				<div class="mega-trigger digital-nav" data-mega="digital">
					<a href="<?php echo cloudpulse_blog_site_url( $digital['href'] ); ?>" class="nav-explore" aria-expanded="false" aria-haspopup="true" aria-controls="cp-mega-digital">
						<span class="nav-explore-text"><?php echo esc_html( $digital['label'] ); ?></span>
						<span class="nav-explore-arrow" aria-hidden="true"><?php echo $data['ctaArrow']; ?></span>
						<?php echo cloudpulse_blog_chevron(); ?>
					</a>
				</div>
				<a class="cta-call" href="<?php echo $contact; ?>"><?php echo cloudpulse_blog_phone_icon(); ?>Contact Us</a>
			</nav>

			<button class="burger" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="cp-drawer">&#9776;</button>
		</div>

		<div class="mega-shell" id="cp-mega-digital" hidden>
			<div class="mega-panel mega-panel--columns mega-panel--columns-featured mega-panel--digital" role="region" aria-label="Digital growth menu">
				<div class="mega-cols-inner">
					<div class="mega-cols">
						<?php foreach ( $digital['columns'] as $links ) : ?>
							<ul class="mega-col-links">
								<?php foreach ( $links as $link ) : ?>
									<li>
										<a href="<?php echo cloudpulse_blog_site_url( $link['href'] ); ?>">
											<?php echo cloudpulse_blog_icon( $link['icon'] ); ?>
											<span class="mega-menu-label"><?php echo esc_html( $link['label'] ); ?></span>
										</a>
									</li>
								<?php endforeach; ?>
							</ul>
						<?php endforeach; ?>
					</div>
					<?php cloudpulse_blog_featured( $digital['featured'], $digital['video'] ); ?>
				</div>
			</div>
		</div>

		<?php foreach ( $navigation as $item ) : ?>
			<div class="mega-shell" id="cp-mega-<?php echo esc_attr( $item['id'] ); ?>" hidden>
				<?php cloudpulse_blog_mega_panel( $item ); ?>
			</div>
		<?php endforeach; ?>

		<div class="drawer" id="cp-drawer" hidden>
			<?php foreach ( $navigation as $item ) : ?>
				<div class="drawer-block">
					<button type="button" class="drawer-toggle" aria-expanded="false" aria-controls="cp-drawer-<?php echo esc_attr( $item['id'] ); ?>">
						<?php echo esc_html( $item['label'] ); ?>
						<?php echo cloudpulse_blog_chevron(); ?>
					</button>
					<?php cloudpulse_blog_drawer_section( $item ); ?>
				</div>
			<?php endforeach; ?>
			<div class="drawer-block">
				<button type="button" class="drawer-toggle" aria-expanded="false" aria-controls="cp-drawer-digital">
					<?php echo esc_html( $digital['label'] ); ?>
					<?php echo cloudpulse_blog_chevron(); ?>
				</button>
				<div class="drawer-mega" id="cp-drawer-digital" hidden>
					<div class="drawer-panel">
						<a href="<?php echo cloudpulse_blog_site_url( $digital['href'] ); ?>" class="drawer-panel-title">Digital Overview</a>
						<?php foreach ( $digital['links'] as $link ) : ?>
							<a href="<?php echo cloudpulse_blog_site_url( $link['href'] ); ?>" class="drawer-digital-link"><?php echo esc_html( $link['label'] ); ?></a>
						<?php endforeach; ?>
					</div>
				</div>
			</div>
			<a class="cta-call" href="<?php echo $contact; ?>"><?php echo cloudpulse_blog_phone_icon(); ?>Contact Us</a>
			<a href="<?php echo esc_url( $data['contact']['phoneHref'] ); ?>"><?php echo esc_html( $data['contact']['phone'] ); ?></a>
		</div>
	</div>
	<div class="cp-header-space" aria-hidden="true"></div>
	<?php
	return ob_get_clean();
} );

/**
 * Inject stable ids on h2/h3 and return TOC entries for the single-post layout.
 *
 * @return array{0:string,1:array<int,array{id:string,text:string,level:int}>}
 */
function cloudpulse_blog_content_with_toc( $content ) {
	$toc = array();
	if ( ! is_string( $content ) || '' === trim( $content ) ) {
		return array( $content, $toc );
	}

	$used = array();
	$enhanced = preg_replace_callback(
		'/<h([23])([^>]*)>(.*?)<\/h\1>/is',
		static function ( $match ) use ( &$toc, &$used ) {
			$level = (int) $match[1];
			$attrs = $match[2];
			$inner = $match[3];
			$text  = trim( wp_strip_all_tags( $inner ) );
			if ( '' === $text ) {
				return $match[0];
			}

			$id = '';
			if ( preg_match( '/\bid=(["\'])(.*?)\1/i', $attrs, $id_match ) ) {
				$id = sanitize_title( $id_match[2] );
			}
			if ( '' === $id ) {
				$id = sanitize_title( $text );
			}
			if ( '' === $id ) {
				$id = 'section-' . ( count( $toc ) + 1 );
			}
			$base = $id;
			$n    = 2;
			while ( isset( $used[ $id ] ) ) {
				$id = $base . '-' . $n;
				++$n;
			}
			$used[ $id ] = true;

			$toc[] = array(
				'id'    => $id,
				'text'  => $text,
				'level' => $level,
			);

			if ( preg_match( '/\bid=(["\']).*?\1/i', $attrs ) ) {
				$attrs = preg_replace( '/\bid=(["\']).*?\1/i', 'id="' . esc_attr( $id ) . '"', $attrs, 1 );
			} else {
				$attrs .= ' id="' . esc_attr( $id ) . '"';
			}

			return '<h' . $level . $attrs . '>' . $inner . '</h' . $level . '>';
		},
		$content
	);

	return array( is_string( $enhanced ) ? $enhanced : $content, $toc );
}

function cloudpulse_blog_sidebar_cta_form() {
	$form = cloudpulse_blog_data()['form'];
	$uid  = 'cp-side-' . wp_unique_id();
	?>
	<form class="dig-form dig-form--dark foot-digital-form cp-blog-cta-form" action="<?php echo cloudpulse_blog_site_url( '/api/inquiries' ); ?>" method="post" enctype="multipart/form-data" novalidate data-thank-you="<?php echo cloudpulse_blog_site_url( '/thank-you' ); ?>" data-cp-cta-form>
		<label class="dig-field">
			<span class="sr-only">Name</span>
			<input name="full_name" placeholder="Your full name" aria-label="Name" autocomplete="name" maxlength="120">
		</label>
		<label class="dig-field">
			<span class="sr-only">Email</span>
			<input name="email" type="email" placeholder="Your email address" aria-label="Email" autocomplete="email" maxlength="200">
		</label>
		<div class="foot-upload-field cp-blog-cta-phone">
			<div class="dig-phone">
				<div class="cm-code dig-code">
					<button type="button" class="cm-code-trigger" aria-label="Country code +91" aria-haspopup="listbox" aria-expanded="false">
						<img class="cm-flag" src="https://flagcdn.com/w40/in.png" alt="" width="20" height="14" loading="lazy">
						<span>+91</span>
						<span aria-hidden="true">&#9662;</span>
					</button>
				</div>
				<input type="hidden" name="country_code" value="+91" data-iso="in">
				<label class="dig-field">
					<span class="sr-only">Phone number</span>
					<input name="mobile" type="tel" inputmode="numeric" placeholder="Enter your number" aria-label="Phone number" autocomplete="tel">
				</label>
			</div>
		</div>
		<label class="dig-field">
			<span class="sr-only">Budget range</span>
			<select name="budget" aria-label="Budget range">
				<option value="">Select a budget range</option>
				<?php foreach ( $form['budgetRanges'] as $range ) : ?>
					<option value="<?php echo esc_attr( $range ); ?>"><?php echo esc_html( $range ); ?></option>
				<?php endforeach; ?>
			</select>
		</label>
		<label class="dig-field">
			<span class="sr-only">Brief about the project</span>
			<textarea name="message" rows="1" placeholder="What are you building?" aria-label="Brief about the project" maxlength="5000" data-cp-cta-message></textarea>
		</label>
		<div class="foot-upload-field cp-blog-cta-attach">
			<div class="dig-attach-wrap">
				<label class="dig-attach dig-attach--control" for="<?php echo esc_attr( $uid ); ?>-file">
					<input id="<?php echo esc_attr( $uid ); ?>-file" name="attachment" type="file" accept="<?php echo esc_attr( $form['attachmentAccept'] ); ?>" aria-label="Attachment">
					<svg class="dig-attach-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M8.5 12.5 14.8 6.2a3 3 0 1 1 4.2 4.2l-8.5 8.5a5 5 0 0 1-7.1-7.1l8-8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
					<span class="dig-attach-copy" data-empty="PDF, DOC, JPG or PNG">PDF, DOC, JPG or PNG</span>
				</label>
				<button type="button" class="dig-attach-clear" aria-label="Remove attachment" hidden>
					<svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg>
				</button>
			</div>
		</div>
		<div class="foot-contact-actions">
			<div class="foot-contact-captcha">
				<label class="dig-captcha">
					<span>…</span>
					<input inputmode="numeric" aria-label="CAPTCHA result" data-captcha autocomplete="off" placeholder="Answer">
				</label>
			</div>
			<button type="submit" class="dig-submit" disabled>Submit Now</button>
		</div>
		<p class="dig-form-error" role="alert" hidden></p>
	</form>
	<?php
}

function cloudpulse_blog_comment_callback( $comment, $args, $depth ) {
	$tag = ( 'div' === $args['style'] ) ? 'div' : 'li';
	?>
	<<?php echo $tag; ?> id="comment-<?php comment_ID(); ?>" <?php comment_class( 'cp-blog-comment', $comment ); ?>>
		<article id="div-comment-<?php comment_ID(); ?>" class="cp-blog-comment-body">
			<header class="cp-blog-comment-meta">
				<span class="cp-blog-comment-author"><?php echo get_comment_author_link( $comment ); ?></span>
				<a class="cp-blog-comment-time" href="<?php echo esc_url( get_comment_link( $comment ) ); ?>">
					<time datetime="<?php echo esc_attr( get_comment_time( 'c' ) ); ?>">
						<?php
						printf(
							/* translators: 1: date, 2: time */
							esc_html__( '%1$s at %2$s', 'cloudpulse-blog' ),
							esc_html( get_comment_date( '', $comment ) ),
							esc_html( get_comment_time() )
						);
						?>
					</time>
				</a>
			</header>
			<?php if ( '0' === (string) $comment->comment_approved ) : ?>
				<p class="cp-blog-comment-awaiting"><?php esc_html_e( 'Your comment is awaiting moderation.', 'cloudpulse-blog' ); ?></p>
			<?php endif; ?>
			<div class="cp-blog-comment-content">
				<?php comment_text(); ?>
			</div>
			<?php
			comment_reply_link(
				array_merge(
					$args,
					array(
						'add_below' => 'div-comment',
						'depth'     => $depth,
						'max_depth' => $args['max_depth'],
						'before'    => '<div class="cp-blog-comment-reply">',
						'after'     => '</div>',
					)
				)
			);
			?>
		</article>
	<?php
}

function cloudpulse_blog_comments_markup( $post_id = 0 ) {
	$post_id = $post_id ? (int) $post_id : get_the_ID();
	if ( ! $post_id ) {
		return '';
	}

	$comments_open = comments_open( $post_id );
	$comment_count = (int) get_comments_number( $post_id );
	if ( ! $comments_open && ! $comment_count ) {
		return '';
	}

	$comments = get_comments(
		array(
			'post_id' => $post_id,
			'status'  => 'approve',
			'order'   => 'ASC',
		)
	);

	ob_start();
	?>
	<section class="cp-blog-comments" id="comments" aria-labelledby="cp-blog-comments-heading">
		<div class="cp-blog-comments-inner">
			<div class="cp-blog-comments-head">
				<h2 id="cp-blog-comments-heading">
					<?php
					if ( $comment_count > 0 ) {
						printf(
							/* translators: %s: number of comments */
							esc_html( _n( '%s comment', '%s comments', $comment_count, 'cloudpulse-blog' ) ),
							esc_html( number_format_i18n( $comment_count ) )
						);
					} else {
						esc_html_e( 'Leave a comment', 'cloudpulse-blog' );
					}
					?>
				</h2>
			</div>

			<?php if ( $comments ) : ?>
				<ol class="cp-blog-comment-list">
					<?php
					wp_list_comments(
						array(
							'style'       => 'ol',
							'short_ping'  => true,
							'avatar_size' => 0,
							'callback'    => 'cloudpulse_blog_comment_callback',
						),
						$comments
					);
					?>
				</ol>
			<?php endif; ?>

			<?php if ( $comments_open ) : ?>
				<div class="cp-blog-comment-form">
					<?php
					comment_form(
						array(
							'title_reply'          => __( 'Share your thoughts', 'cloudpulse-blog' ),
							'title_reply_to'       => __( 'Reply to %s', 'cloudpulse-blog' ),
							'cancel_reply_link'    => __( 'Cancel reply', 'cloudpulse-blog' ),
							'label_submit'         => __( 'Post comment', 'cloudpulse-blog' ),
							'class_form'           => 'cp-blog-comment-form-fields',
							'class_submit'         => 'cp-blog-comment-submit',
							'comment_notes_before' => '',
							'comment_notes_after'  => '',
							'comment_field'        => '<p class="comment-form-comment"><label for="comment">' . esc_html__( 'Comment *', 'cloudpulse-blog' ) . '</label><textarea id="comment" name="comment" cols="45" rows="5" maxlength="65525" required placeholder="' . esc_attr__( 'Write your comment…', 'cloudpulse-blog' ) . '"></textarea></p>',
							'fields'               => array(
								'author' => '<p class="comment-form-author"><label for="author">' . esc_html__( 'Name *', 'cloudpulse-blog' ) . '</label><input id="author" name="author" type="text" value="" size="30" maxlength="245" autocomplete="name" required placeholder="' . esc_attr__( 'Your name', 'cloudpulse-blog' ) . '"></p>',
								'email'  => '<p class="comment-form-email"><label for="email">' . esc_html__( 'Email *', 'cloudpulse-blog' ) . '</label><input id="email" name="email" type="email" value="" size="30" maxlength="100" autocomplete="email" required placeholder="' . esc_attr__( 'Your email', 'cloudpulse-blog' ) . '"></p>',
								'url'    => '<p class="comment-form-url"><label for="url">' . esc_html__( 'Website', 'cloudpulse-blog' ) . '</label><input id="url" name="url" type="url" value="" size="30" maxlength="200" autocomplete="url" placeholder="' . esc_attr__( 'https://', 'cloudpulse-blog' ) . '"></p>',
							),
						)
					);
					?>
				</div>
			<?php elseif ( $comment_count > 0 ) : ?>
				<p class="cp-blog-comments-closed"><?php esc_html_e( 'Comments are closed.', 'cloudpulse-blog' ); ?></p>
			<?php endif; ?>
		</div>
	</section>
	<?php
	return ob_get_clean();
}

function cloudpulse_blog_more_posts_markup( $exclude_id = 0 ) {
	$posts = get_posts(
		array(
			'posts_per_page'      => 3,
			'post_status'         => 'publish',
			'post__not_in'        => array_filter( array( (int) $exclude_id ) ),
			'ignore_sticky_posts' => true,
			'orderby'             => 'date',
			'order'               => 'DESC',
		)
	);
	if ( ! $posts ) {
		return '';
	}

	ob_start();
	?>
	<section class="cp-blog-more" aria-labelledby="cp-blog-more-heading">
		<div class="cp-blog-more-inner">
			<div class="cp-blog-more-head">
				<h2 id="cp-blog-more-heading">More posts</h2>
				<a class="cp-blog-more-all" href="<?php echo esc_url( home_url( '/' ) ); ?>">View all</a>
			</div>
			<ul class="cp-blog-more-grid">
				<?php foreach ( $posts as $post ) : ?>
					<?php
					$permalink  = cloudpulse_blog_post_slug_url( $post );
					$categories = get_the_category( $post->ID );
					$category   = $categories[0] ?? null;
					$excerpt    = trim( (string) $post->post_excerpt );
					if ( '' === $excerpt ) {
						$excerpt = wp_trim_words( wp_strip_all_tags( $post->post_content ), 22 );
					}
					?>
					<li>
						<article class="cp-blog-more-card">
							<a class="cp-blog-more-media" href="<?php echo esc_url( $permalink ); ?>">
								<?php if ( has_post_thumbnail( $post ) ) : ?>
									<?php echo get_the_post_thumbnail( $post, 'medium_large', array( 'loading' => 'lazy', 'decoding' => 'async' ) ); ?>
								<?php else : ?>
									<span class="cp-blog-more-fallback" aria-hidden="true"></span>
								<?php endif; ?>
							</a>
							<div class="cp-blog-more-copy">
								<div class="cp-blog-more-meta">
									<?php if ( $category ) : ?>
										<span><?php echo esc_html( cloudpulse_blog_category_label( $category->name ) ); ?></span>
									<?php endif; ?>
									<?php echo cloudpulse_blog_views_html( $post->ID ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
									<time datetime="<?php echo esc_attr( get_the_date( DATE_W3C, $post ) ); ?>">
										<?php echo esc_html( get_the_date( '', $post ) ); ?>
									</time>
								</div>
								<h3>
									<a href="<?php echo esc_url( $permalink ); ?>"><?php echo esc_html( get_the_title( $post ) ); ?></a>
								</h3>
								<?php if ( $excerpt ) : ?>
									<p><?php echo esc_html( $excerpt ); ?></p>
								<?php endif; ?>
								<a class="cp-blog-more-link" href="<?php echo esc_url( $permalink ); ?>">Read article</a>
							</div>
						</article>
					</li>
				<?php endforeach; ?>
			</ul>
		</div>
	</section>
	<?php
	return ob_get_clean();
}

add_shortcode( 'cloudpulse_blog_single', function () {
	if ( ! is_singular( 'post' ) ) {
		return '';
	}

	$post = get_post();
	if ( ! $post ) {
		return '';
	}

	$categories = get_the_category( $post->ID );
	$category   = $categories[0] ?? null;
	cloudpulse_blog_track_single_view( $post->ID );
	$rendered   = apply_filters( 'the_content', $post->post_content );
	list( $content, $toc ) = cloudpulse_blog_content_with_toc( $rendered );

	ob_start();
	?>
	<main class="cp-blog-single">
		<header class="cp-blog-single-hero">
			<div class="cp-blog-single-hero-inner">
				<div class="cp-blog-single-hero-copy">
					<h1><?php echo esc_html( get_the_title( $post ) ); ?></h1>
					<div class="cp-blog-single-meta">
						<?php if ( $category ) : ?>
							<a class="cp-blog-single-cat" href="<?php echo esc_url( get_category_link( $category->term_id ) ); ?>"><?php echo esc_html( cloudpulse_blog_category_label( $category->name ) ); ?></a>
						<?php endif; ?>
						<?php echo cloudpulse_blog_views_html( $post->ID ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
						<time datetime="<?php echo esc_attr( get_the_date( DATE_W3C, $post ) ); ?>"><?php echo esc_html( get_the_date( '', $post ) ); ?></time>
					</div>
				</div>
				<?php if ( has_post_thumbnail( $post ) ) : ?>
					<figure class="cp-blog-single-cover">
						<?php echo get_the_post_thumbnail( $post, 'large', array( 'loading' => 'eager', 'decoding' => 'async' ) ); ?>
					</figure>
				<?php endif; ?>
			</div>
		</header>

		<div class="cp-blog-single-layout">
			<aside class="cp-blog-toc" aria-label="Table of contents" data-cp-toc>
				<p class="cp-blog-toc-label">On this page</p>
				<?php if ( $toc ) : ?>
					<nav class="cp-blog-toc-nav">
						<ol>
							<?php foreach ( $toc as $item ) : ?>
								<li class="cp-blog-toc-item cp-blog-toc-item--h<?php echo (int) $item['level']; ?>">
									<a href="#<?php echo esc_attr( $item['id'] ); ?>" data-cp-toc-link="<?php echo esc_attr( $item['id'] ); ?>">
										<?php echo esc_html( $item['text'] ); ?>
									</a>
								</li>
							<?php endforeach; ?>
						</ol>
					</nav>
				<?php else : ?>
					<p class="cp-blog-toc-empty">This article has no section headings.</p>
				<?php endif; ?>
			</aside>

			<article class="cp-blog-article" data-cp-article>
				<div class="cp-blog-article-body entry-content">
					<?php echo $content; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- filtered post content ?>
				</div>
			</article>

			<aside class="cp-blog-cta" aria-label="Contact form" data-cp-cta>
				<div class="cp-blog-cta-shell">
					<h2>Let’s talk growth</h2>
					<?php cloudpulse_blog_sidebar_cta_form(); ?>
				</div>
			</aside>
		</div>

		<?php echo cloudpulse_blog_comments_markup( $post->ID ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
		<?php echo cloudpulse_blog_more_posts_markup( $post->ID ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
	</main>
	<?php
	// Keep interactive markup free of wpautop <p>/<br> injection from template shortcode rendering.
	$html = ob_get_clean();
	return preg_replace( '/>\s+</', '><', $html );
} );

function cloudpulse_blog_social_icon( $icon ) {
	$icons = array(
		'linkedin'  => '<path d="M6.5 9.5H3.8V20H6.5V9.5ZM5.15 4C4.2 4 3.5 4.7 3.5 5.6C3.5 6.5 4.2 7.2 5.15 7.2C6.1 7.2 6.8 6.5 6.8 5.6C6.8 4.7 6.1 4 5.15 4ZM20.2 12.9C20.2 10.4 18.9 9.2 16.95 9.2C15.85 9.2 15.05 9.75 14.65 10.4H14.6V9.5H12.05V20H14.75V14.2C14.75 12.7 15.05 11.25 16.9 11.25C18.7 11.25 18.75 13 18.75 14.3V20H21.45V13.45C21.45 10.9 20.95 9.2 18.5 9.2" fill="currentColor"/>',
		'instagram' => '<rect x="3.5" y="3.5" width="17" height="17" rx="5" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="12" r="4.2" stroke="currentColor" stroke-width="1.6"/><circle cx="17.2" cy="6.8" r="1.1" fill="currentColor"/>',
		'behance'   => '<path d="M3.5 7.2H9.1C10.9 7.2 12.1 8.2 12.1 10C12.1 11.2 11.4 12 10.4 12.4C11.7 12.7 12.6 13.7 12.6 15.1C12.6 17.1 11.1 18.3 9 18.3H3.5V7.2ZM6 9.4V11.8H8.6C9.4 11.8 9.9 11.4 9.9 10.6C9.9 9.8 9.4 9.4 8.6 9.4H6ZM6 13.9V16.1H8.8C9.7 16.1 10.3 15.6 10.3 14.9C10.3 14.2 9.7 13.9 8.8 13.9H6ZM14.2 14.1H20C19.8 15.7 18.7 16.7 17.1 16.7C15.3 16.7 14.1 15.4 14.1 13.5C14.1 11.5 15.4 10.2 17.2 10.2C19 10.2 20.1 11.4 20.2 13.3H16.4C16.5 13.9 16.9 14.1 17.4 14.1H14.2ZM14.4 8.5H19.8V9.9H14.4V8.5Z" fill="currentColor"/>',
		'pinterest' => '<path d="M12.2 3C7.8 3 5 6.1 5 9.8C5 12.1 6.1 14.5 8.1 15.2C8.4 15.3 8.6 15.2 8.7 14.9C8.8 14.6 9.2 13.2 9.3 12.8C9.35 12.6 9.3 12.5 9.2 12.3C8.4 11.4 7.8 10 7.8 8.8C7.8 6.1 9.9 3.9 13 3.9C15.8 3.9 17.7 5.7 17.7 8.4C17.7 11.5 16.1 13.6 14.1 13.6C13 13.6 12.2 12.7 12.5 11.6C12.9 10.2 13.6 8.7 13.6 7.7C13.6 6.8 13.1 6 12.1 6C10.9 6 9.9 7.2 9.9 8.9C9.9 9.9 10.3 10.6 10.3 10.6C10.3 10.6 8.9 16.1 8.7 17C8.3 18.6 8.8 21 8.9 21.2C8.95 21.4 9.1 21.45 9.25 21.3C9.4 21.1 11 18.8 11.4 17.2C11.55 16.6 12.2 14.2 12.2 14.2C12.6 15 13.8 15.7 15.1 15.7C18.9 15.7 21.5 12.5 21.5 8.5C21.5 4.8 18.4 3 12.2 3Z" fill="currentColor"/>',
	);
	return '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">' . ( $icons[ $icon ] ?? $icons['pinterest'] ) . '</svg>';
}

function cloudpulse_blog_contact_form() {
	$form = cloudpulse_blog_data()['form'];
	?>
	<form class="dig-form dig-form--dark foot-digital-form" action="<?php echo cloudpulse_blog_site_url( '/api/inquiries' ); ?>" method="post" enctype="multipart/form-data" novalidate data-thank-you="<?php echo cloudpulse_blog_site_url( '/thank-you' ); ?>">
		<div class="foot-digital-grid">
			<label class="dig-field">
				<span class="dig-field-label">Name *</span>
				<input name="full_name" placeholder="Your full name" autocomplete="name" maxlength="120">
			</label>
			<label class="dig-field">
				<span class="dig-field-label">Email *</span>
				<input name="email" type="email" placeholder="Your email address" autocomplete="email" maxlength="200">
			</label>
		</div>
		<div class="foot-upload-field">
			<span class="dig-field-label">Country code &amp; phone number</span>
			<div class="dig-phone">
				<div class="cm-code dig-code">
					<button type="button" class="cm-code-trigger" aria-label="Country code +91" aria-haspopup="listbox" aria-expanded="false">
						<img class="cm-flag" src="https://flagcdn.com/w40/in.png" alt="" width="20" height="14" loading="lazy">
						<span>+91</span>
						<span aria-hidden="true">&#9662;</span>
					</button>
				</div>
				<input type="hidden" name="country_code" value="+91" data-iso="in">
				<label class="dig-field">
					<span class="sr-only">Phone number</span>
					<input name="mobile" type="tel" inputmode="numeric" placeholder="Enter your number" autocomplete="tel">
				</label>
			</div>
		</div>
		<div class="foot-digital-grid">
			<label class="dig-field">
				<span class="dig-field-label">Budget range</span>
				<select name="budget">
					<option value="">Select a budget range</option>
					<?php foreach ( $form['budgetRanges'] as $range ) : ?>
						<option value="<?php echo esc_attr( $range ); ?>"><?php echo esc_html( $range ); ?></option>
					<?php endforeach; ?>
				</select>
			</label>
			<div class="foot-upload-field">
				<label class="dig-field-label" for="cp-attachment">Attachment</label>
				<div class="dig-attach-wrap">
					<label class="dig-attach dig-attach--control" for="cp-attachment">
						<input id="cp-attachment" name="attachment" type="file" accept="<?php echo esc_attr( $form['attachmentAccept'] ); ?>">
						<svg class="dig-attach-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M8.5 12.5 14.8 6.2a3 3 0 1 1 4.2 4.2l-8.5 8.5a5 5 0 0 1-7.1-7.1l8-8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
						<span class="dig-attach-copy" data-empty="PDF, DOC, JPG or PNG (max 10 MB)">PDF, DOC, JPG or PNG (max 10 MB)</span>
					</label>
					<button type="button" class="dig-attach-clear" aria-label="Remove attachment" hidden>
						<svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg>
					</button>
				</div>
			</div>
		</div>
		<label class="dig-field">
			<span class="dig-field-label">Brief about the project *</span>
			<textarea name="message" rows="4" placeholder="What are you building, and who is it for?" maxlength="5000"></textarea>
		</label>
		<div class="foot-contact-actions">
			<div class="foot-contact-captcha">
				<label class="dig-captcha">
					<span>…</span>
					<input inputmode="numeric" aria-label="CAPTCHA result" data-captcha autocomplete="off">
				</label>
			</div>
			<button type="submit" class="dig-submit" disabled>Submit Now</button>
		</div>
		<p class="dig-form-error" role="alert" hidden></p>
	</form>
	<?php
}

add_shortcode( 'cloudpulse_blog_footer', function () {
	$data    = cloudpulse_blog_data();
	$copy    = $data['footerContact'];
	$offices = $data['offices'];
	$email   = $data['contact']['email'];
	ob_start();
	?>
	<div class="site-foot">
		<section class="foot-contact" id="contact">
			<div class="wrap foot-contact-grid">
				<div class="foot-form-pane">
					<div class="foot-form-shell">
						<h2><?php echo esc_html( $copy['formTitle'] ); ?></h2>
						<p><?php echo esc_html( $copy['formLead'] ); ?></p>
						<?php cloudpulse_blog_contact_form(); ?>
					</div>
				</div>

				<div class="foot-info-pane">
					<div class="foot-info-shell">
						<span class="foot-eyebrow"><?php echo esc_html( $copy['visitEyebrow'] ); ?></span>
						<h2><?php echo esc_html( $copy['visitTitle'] ); ?></h2>

						<div class="foot-offices">
							<div class="foot-office">
								<strong><?php echo $data['flags']['india']; ?>India</strong>
								<span class="foot-office-label">Head Office</span>
								<address><?php echo esc_html( $offices['india']['address'] ); ?></address>
								<a href="<?php echo esc_url( $offices['india']['phoneHref'] ); ?>"><?php echo esc_html( $offices['india']['phone'] ); ?></a>
							</div>
							<div class="foot-office">
								<strong><?php echo $data['flags']['canada']; ?>Canada</strong>
								<address><?php echo esc_html( $offices['canada']['address'] ); ?></address>
								<a href="<?php echo esc_url( $offices['canada']['phoneHref'] ); ?>"><?php echo esc_html( $offices['canada']['phone'] ); ?></a>
							</div>
						</div>

						<div class="foot-reach-follow">
							<div class="foot-reach">
								<p><?php echo esc_html( $copy['writeLabel'] ); ?></p>
								<a href="<?php echo esc_url( 'mailto:' . $email ); ?>"><?php echo esc_html( $email ); ?></a>
							</div>
							<div class="foot-follow">
								<h3><?php echo esc_html( $copy['followTitle'] ); ?></h3>
								<ul class="foot-social">
									<?php foreach ( $data['socials'] as $social ) : ?>
										<li>
											<a href="<?php echo esc_url( $social['href'] ); ?>" target="_blank" rel="noreferrer nofollow" aria-label="<?php echo esc_attr( $social['name'] ); ?>">
												<?php echo cloudpulse_blog_social_icon( $social['icon'] ); ?>
											</a>
										</li>
									<?php endforeach; ?>
								</ul>
							</div>
						</div>

						<div class="foot-trust">
							<p><?php echo esc_html( $copy['trustLead'] ); ?></p>
							<ul>
								<?php foreach ( $copy['trustPoints'] as $point ) : ?>
									<li><?php echo esc_html( $point ); ?></li>
								<?php endforeach; ?>
							</ul>
						</div>
					</div>
				</div>
			</div>
		</section>

		<section class="foot-main">
			<div class="wrap">
				<div class="foot-cols">
					<?php foreach ( $data['footer'] as $menu ) : ?>
						<div class="foot-col foot-col--<?php echo esc_attr( $menu['id'] ); ?>">
							<h4><?php echo esc_html( $menu['label'] ); ?></h4>
							<div class="foot-menu-links">
								<?php foreach ( $menu['links'] as $link ) : ?>
									<a href="<?php echo cloudpulse_blog_site_url( $link['href'] ); ?>"><?php echo esc_html( $link['label'] ); ?></a>
								<?php endforeach; ?>
								<?php if ( ! empty( $menu['href'] ) ) : ?>
									<a class="foot-see-more" href="<?php echo cloudpulse_blog_site_url( $menu['href'] ); ?>">See more</a>
								<?php endif; ?>
							</div>
						</div>
					<?php endforeach; ?>
				</div>

				<div class="foot-copy">
					<span>© 2024 - <?php echo esc_html( wp_date( 'Y' ) ); ?>. MyCloudpulse Technology PVT. LTD. All Rights Reserved.</span>
					<span>CIN: U62090RJ2025PTC100827</span>
				</div>
			</div>
		</section>
	</div>
	<?php
	return ob_get_clean();
} );
