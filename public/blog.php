<?php
// One blog article from the blog panel.
require __DIR__ . '/blog-config.php';

$slug = preg_replace('/[^a-z0-9-]/i', '', (string)($_GET['slug'] ?? ''));
if ($slug === '') {
    header('Location: ' . blogs_url(), true, 302);
    exit;
}
// Old address /blog.php?slug=... goes to /blog/<slug>/ with a 301.
if ($useCleanUrls && parse_url($_SERVER['REQUEST_URI'] ?? '', PHP_URL_PATH) !== blog_url($slug)) {
    header('Location: ' . $siteUrl . blog_url($slug), true, 301);
    exit;
}

// Gives every <h2> of the article an id and fills $toc, the table of contents.
function add_toc($html, &$toc)
{
    $toc = [];
    if (trim($html) === '' || !class_exists('DOMDocument')) return $html;
    $dom = new DOMDocument();
    libxml_use_internal_errors(true);
    $dom->loadHTML('<?xml encoding="utf-8" ?><div id="mb-root">' . $html . '</div>', LIBXML_HTML_NOIMPLIED | LIBXML_HTML_NODEFDTD);
    libxml_clear_errors();
    $root = $dom->getElementById('mb-root');
    if (!$root) return $html;
    $used = [];
    foreach ($root->getElementsByTagName('h2') as $heading) {
        $text = trim(preg_replace('/\s+/u', ' ', $heading->textContent));
        if ($text === '') continue;
        $base = $id = trim(preg_replace('/[^a-z0-9]+/', '-', strtolower($text)), '-') ?: 'section';
        for ($n = 2; isset($used[$id]); $n++) $id = $base . '-' . $n;
        $used[$id] = true;
        $heading->setAttribute('id', $id);
        $toc[] = ['id' => $id, 'text' => $text];
    }
    $out = '';
    foreach ($root->childNodes as $child) $out .= $dom->saveHTML($child);
    return $out;
}

$detail = api_get(public_api('/' . rawurlencode($slug)), $status);
$blog = $detail['blog'] ?? null;
$unreachable = !$blog && $status !== 404 && !($status >= 200 && $status < 300);
if (!$blog) http_response_code($unreachable ? 503 : 404);

$toc = [];
$articleHtml = $related = $faqs = [];
if ($blog) {
    $articleHtml = add_toc((string)($blog['content'] ?? ''), $toc);
    $faqs = array_filter($blog['faqs'] ?? [], function ($f) { return !empty($f['question']) && !empty($f['answer']); });
    // Related articles: the ones picked in the panel, else the same category, else the newest.
    $related = $blog['relatedBlogs'] ?? [];
    if (!$related) {
        $recent = api_get(public_api('?page=1&limit=8'));
        $others = array_filter($recent['blogs'] ?? [], function ($r) use ($slug) { return ($r['slug'] ?? '') !== $slug; });
        $same = array_filter($others, function ($r) use ($blog) { return ($r['category']['name'] ?? '') === ($blog['category']['name'] ?? ''); });
        $related = $same ?: $others;
    }
    $related = array_slice(array_filter($related, function ($r) { return !empty($r['slug']); }), 0, 3);
}

$title = $blog['title'] ?? ($unreachable ? 'Blog could not be loaded' : 'Blog not found');
$pageTitle = ($blog['metaTitle'] ?? '') ?: $title . ' | ' . $siteName;
$pageDescription = $blog ? (($blog['metaDescription'] ?? '') ?: excerpt($blog, 158)) : '';
$pageKeywords = ($blog['metaKeyword'] ?? '') ?: implode(', ', array_filter([$blog['focusKeyword'] ?? '', $blog['category']['name'] ?? '']));
$canonicalUrl = trim($blog['canonicalUrl'] ?? '') ?: $siteUrl . blog_url($slug);
$pageImage = $blog ? (($blog['ogImage'] ?? '') ?: blog_image($blog)) : '';
$ogType = 'article';
$noIndex = !$blog || ($blog['robotsIndex'] ?? 'index') === 'noindex';
include __DIR__ . '/blog-header.php';
?>
<?php if ($faqs): ?>
    <script type="application/ld+json"><?= json_encode(['@context' => 'https://schema.org', '@type' => 'FAQPage', 'mainEntity' => array_values(array_map(function ($f) {
        return ['@type' => 'Question', 'name' => $f['question'], 'acceptedAnswer' => ['@type' => 'Answer', 'text' => $f['answer']]];
    }, $faqs))], JSON_HEX_TAG | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE) ?></script>
<?php endif; ?>
    <!-- Page Header Start -->
    <div class="page-header dark-section parallaxie">
        <div class="container">
            <div class="page-header-box">
                <h1 class="lam-post-title wow fadeInUp"><?= e($title) ?></h1>
                <nav class="wow fadeInUp">
                    <ol class="breadcrumb">
                        <li class="breadcrumb-item"><a href="/" title="Mohindra Mechanical Works - Home">Home</a></li>
                        <li class="breadcrumb-item"><a href="<?= e(blogs_url()) ?>" title="Mohindra Mechanical Works Blog">Our Blog</a></li>
                        <li class="breadcrumb-item active" aria-current="page"><?= e(short_text($title, 40)) ?></li>
                    </ol>
                </nav>
            </div>
        </div>
    </div>
    <!-- Page Header End -->

    <!-- Blog Article Start -->
    <div class="mb-article-page">
        <div class="container">
            <?php if (!$blog): ?>
            <div class="mb-empty">
                <p><?= $unreachable ? 'Please try again in a moment.' : 'Check the address or go back to all blogs.' ?></p>
                <a href="<?= e(blogs_url()) ?>" class="lam-btn-gold" title="Mohindra Mechanical Works Blog">View all blogs</a>
            </div>
            <?php else: ?>
            <div class="mb-layout">
                <main class="mb-main">
                    <?php if ($image = blog_image($blog)): ?>
                    <figure class="mb-featured image-anime"><img src="<?= e($image) ?>" alt="<?= e(($blog['featuredImageAlt'] ?? '') ?: $title) ?>" title="<?= e(($blog['featuredImageAlt'] ?? '') ?: $title) ?>"></figure>
                    <?php endif; ?>
                    <div class="mb-top">
                        <?php if (!empty($blog['category']['name'])): ?><a class="mb-pill" href="<?= e(blogs_url(1, $blog['category']['slug'] ?? '')) ?>" title="<?= e($blog['category']['name']) ?>"><?= e($blog['category']['name']) ?></a><?php endif; ?>
                        <?= blog_meta($blog) ?>
                    </div>
                    <div class="mb-content"><?= $articleHtml ?></div>

                    <?php if (preg_match('~(?:youtu\.be/|v=|embed/|shorts/)([\w-]{6,})~', $blog['youtubeUrl'] ?? '', $video)): ?>
                    <div class="mb-video"><iframe src="https://www.youtube.com/embed/<?= e($video[1]) ?>" title="<?= e($title) ?>" loading="lazy" allowfullscreen></iframe></div>
                    <?php endif; ?>

                    <?php if ($faqs): ?>
                    <section class="mb-faq">
                        <h2>Frequently Asked <span>Questions</span></h2>
                        <?php foreach ($faqs as $faq): ?>
                        <details>
                            <summary><?= e($faq['question']) ?></summary>
                            <p><?= nl2br(e($faq['answer'])) ?></p>
                        </details>
                        <?php endforeach; ?>
                    </section>
                    <?php endif; ?>

                    <?php if (!empty($blog['relatedProducts'])): ?>
                    <section class="mb-products">
                        <h2>Related <span>Products</span></h2>
                        <?php foreach ($blog['relatedProducts'] as $item): ?><a class="mb-pill" href="products/" title="All Lamination Machines"><?= e($item['name'] ?? 'Product') ?></a> <?php endforeach; ?>
                    </section>
                    <?php endif; ?>
                </main>

                <aside class="mb-aside">
                    <?php if ($toc): ?>
                    <div class="mb-side mb-toc">
                        <h3><i class="fa-solid fa-book-open"></i> Table of Contents</h3>
                        <ul id="mb-toc">
                            <?php foreach ($toc as $i => $item): ?>
                            <li><a href="<?= e(blog_url($slug) . '#' . $item['id']) ?>" class="<?= $i === 0 ? 'active' : '' ?>" title="<?= e($item['text']) ?>"><?= e($item['text']) ?></a></li>
                            <?php endforeach; ?>
                        </ul>
                    </div>
                    <?php endif; ?>

                    <div class="mb-side mb-quote">
                        <i class="fa-solid fa-headset"></i>
                        <h3>Need Machine Advice?</h3>
                        <p>Get expert guidance, specifications and a quick quote from our team.</p>
                        <a href="contact/" class="lam-btn-gold" title="Send an enquiry to Mohindra Mechanical Works">Enquiry Now</a>
                    </div>

                    <?php if ($related): ?>
                    <div class="mb-side mb-related">
                        <h3><i class="fa-solid fa-newspaper"></i> Related Articles</h3>
                        <?php foreach ($related as $item): $image = blog_image($item); ?>
                        <a class="mb-rel" href="<?= e(blog_url($item['slug'])) ?>" title="<?= e($item['title'] ?? 'Blog') ?>">
                            <?php if ($image): ?><img src="<?= e($image) ?>" alt="<?= e(($item['featuredImageAlt'] ?? '') ?: ($item['title'] ?? 'Blog')) ?>" title="<?= e(($item['featuredImageAlt'] ?? '') ?: ($item['title'] ?? 'Blog')) ?>" loading="lazy"><?php else: ?><span class="mb-ph">MMW</span><?php endif; ?>
                            <strong><?= e($item['title'] ?? 'Blog') ?></strong>
                        </a>
                        <?php endforeach; ?>
                    </div>
                    <?php endif; ?>
                </aside>
            </div>
            <?php endif; ?>
        </div>
    </div>
    <!-- Blog Article End -->
    <script>
        // Table of contents: smooth scroll and highlight of the section being read.
        (function () {
            var items = [].map.call(document.querySelectorAll('#mb-toc a'), function (a) {
                return { link: a, el: document.getElementById(a.hash.slice(1)) };
            }).filter(function (t) { return t.el; });
            if (!items.length) return;
            items.forEach(function (t) {
                t.link.addEventListener('click', function (ev) {
                    ev.preventDefault();
                    window.scrollTo({ top: t.el.getBoundingClientRect().top + window.pageYOffset - 110, behavior: 'smooth' });
                    history.replaceState(null, '', t.link.href);
                });
            });
            function mark() {
                var current = items[0];
                items.forEach(function (t) { if (t.el.getBoundingClientRect().top <= 140) current = t; });
                items.forEach(function (t) { t.link.classList.toggle('active', t === current); });
            }
            window.addEventListener('scroll', mark, { passive: true });
            mark();
        })();
    </script>
<?php include __DIR__ . '/blog-footer.php'; ?>
