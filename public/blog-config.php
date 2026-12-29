<?php
/* Settings and helpers shared by blogs.php (list), blog.php (article) and blog-sitemap.php.
   Blogs are added and edited in the blog panel; nothing has to be changed here for a new blog. */

$apiBase = rtrim(getenv('BLOG_API_BASE_URL') ?: 'https://blog-backend.mohindramachine.tech', '/');
// Must match the domain added in the blog panel.
$domain = 'solventlesslaminationmachines.com';
// Address used in canonical links, redirects and the sitemap.
$siteUrl = 'https://www.solventlesslaminationmachines.com';
$siteName = 'Mohindra Mechanical Works';
// true : links are /blog/<slug>/ (needs the blog rules in .htaccess).
// false: links are blog.php?slug=... and work without .htaccess.
$useCleanUrls = true;
// true shows "N Min Read" next to the date; false hides it.
$showReadTime = true;
// Folder of the site ("" when it is in the web root).
$basePath = rtrim(str_replace('\\', '/', dirname($_SERVER['SCRIPT_NAME'] ?? '')), '/');

function blog_url($slug)
{
    global $useCleanUrls, $basePath;
    return $useCleanUrls ? $basePath . '/blog/' . rawurlencode($slug) . '/' : $basePath . '/blog.php?slug=' . rawurlencode($slug);
}
function blogs_url($page = 1, $category = '')
{
    global $useCleanUrls, $basePath;
    $query = [];
    if ($category !== '') $query['category'] = $category;
    if ($page > 1) $query['page'] = (int)$page;
    return $basePath . ($useCleanUrls ? '/blog/' : '/blogs.php') . ($query ? '?' . http_build_query($query) : '');
}
// $status is the HTTP code of the answer, or 0 when the blog panel could not be reached.
function api_get($url, &$status = 0)
{
    $status = 0;
    if (function_exists('curl_init')) {
        $c = curl_init($url);
        curl_setopt_array($c, [CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 12, CURLOPT_HTTPHEADER => ['Accept: application/json']]);
        $body = curl_exec($c);
        $status = (int)curl_getinfo($c, CURLINFO_HTTP_CODE);
        curl_close($c);
    } else {
        $body = @file_get_contents($url, false, stream_context_create(['http' => ['timeout' => 12, 'ignore_errors' => true]]));
        if ($body !== false && preg_match('~^HTTP/\S+ (\d+)~', $http_response_header[0] ?? '', $m)) $status = (int)$m[1];
    }
    return $status >= 200 && $status < 300 ? json_decode($body, true) : null;
}
function public_api($path = '')
{
    global $apiBase, $domain;
    return $apiBase . '/api/blogs/public/' . rawurlencode($domain) . $path;
}
function e($v)
{
    return htmlspecialchars((string)$v, ENT_QUOTES, 'UTF-8');
}
// First $max characters of a text, without tags or line breaks.
function short_text($text, $max)
{
    $text = html_entity_decode(strip_tags(str_replace('<', ' <', (string)$text)), ENT_QUOTES, 'UTF-8');
    $text = trim(preg_replace('/\s+/u', ' ', $text));
    return mb_strlen($text, 'UTF-8') > $max ? rtrim(mb_substr($text, 0, $max - 3, 'UTF-8')) . '...' : $text;
}
// Short description of a blog: its excerpt, else the start of its content.
function excerpt($blog, $max = 110)
{
    return short_text(trim($blog['excerpt'] ?? '') ?: ($blog['content'] ?? ''), $max);
}
// Estimated reading time in minutes (about 200 words per minute).
function read_time($blog)
{
    return max(1, (int)ceil(str_word_count(strip_tags((string)($blog['content'] ?? ''))) / 200));
}
function blog_image($blog)
{
    return ($blog['featuredImage'] ?? '') ?: ($blog['images'][0] ?? '');
}
function blog_time($blog)
{
    return strtotime(($blog['publishedAt'] ?? '') ?: ($blog['createdAt'] ?? 'now'));
}
// Date and reading time line.
function blog_meta($blog)
{
    global $showReadTime;
    $time = blog_time($blog);
    return '<div class="mb-meta"><span><i class="fa-regular fa-calendar"></i> <time datetime="' . date('Y-m-d', $time) . '">' . date('M d, Y', $time) . '</time></span>'
        . ($showReadTime ? '<span><i class="fa-regular fa-clock"></i> ' . read_time($blog) . ' Min Read</span>' : '') . '</div>';
}
