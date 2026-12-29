<?php
// Blog sitemap for Google: the blog list and every published blog at its own address.
require __DIR__ . '/blog-config.php';

function x($v)
{
    return htmlspecialchars((string)$v, ENT_XML1 | ENT_QUOTES, 'UTF-8');
}

// The panel gives at most 50 blogs per page: read every page.
$blogs = [];
for ($n = 1, $pages = 1; $n <= $pages && $n <= 100; $n++) {
    $feed = api_get(public_api('?limit=50&page=' . $n), $status);
    if ($status === 404) break; // the domain is not in the blog panel yet: list only /blog/
    if (!is_array($feed)) {
        // Answer 503 so Google tries again later instead of dropping the blog addresses.
        http_response_code(503);
        header('Retry-After: 3600');
        exit;
    }
    $blogs = array_merge($blogs, $feed['blogs'] ?? []);
    $pages = (int)($feed['pagination']['pages'] ?? 1);
}

header('Content-Type: application/xml; charset=UTF-8');
echo '<?xml version="1.0" encoding="UTF-8"?>' . "\n";
echo '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' . "\n";
echo '  <url><loc>' . x($siteUrl . blogs_url()) . '</loc></url>' . "\n";
foreach ($blogs as $blog) {
    $slug = preg_replace('/[^a-z0-9-]/i', '', $blog['slug'] ?? '');
    if ($slug === '' || ($blog['robotsIndex'] ?? 'index') === 'noindex') continue;
    $date = ($blog['updatedAt'] ?? '') ?: ($blog['publishedAt'] ?? '');
    echo '  <url><loc>' . x($siteUrl . blog_url($slug)) . '</loc>' . ($date ? '<lastmod>' . date('Y-m-d', strtotime($date)) . '</lastmod>' : '') . '</url>' . "\n";
}
echo '</urlset>' . "\n";
