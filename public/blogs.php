<?php
// Blog list: every published blog of the blog panel, newest first.
require __DIR__ . '/blog-config.php';

$pageNo = max((int)($_GET['page'] ?? 1), 1);
$categorySlug = strtolower(preg_replace('/[^a-z0-9-]/i', '', (string)($_GET['category'] ?? '')));
// Old address /blogs.php goes to /blog/ (keeping page and category) with a 301.
$requestPath = (string)parse_url($_SERVER['REQUEST_URI'] ?? '', PHP_URL_PATH);
if ($useCleanUrls && substr($requestPath, -10) === '/blogs.php') {
    header('Location: ' . $siteUrl . blogs_url($pageNo, $categorySlug), true, 301);
    exit;
}

$feed = api_get(public_api('?page=' . $pageNo . '&limit=9' . ($categorySlug !== '' ? '&category=' . rawurlencode($categorySlug) : '')), $status);
$loaded = is_array($feed) || $status === 404;
$website = $feed['website'] ?? null;
$blogs = array_values($feed['blogs'] ?? []);
$pages = (int)($feed['pagination']['pages'] ?? 1);
$current = (int)($feed['pagination']['page'] ?? 1);
if (!$loaded) http_response_code(503);

// Categories for the dropdown.
$categories = [];
if (!empty($website['_id'])) {
    $list = api_get($apiBase . '/api/blog-categories?status=active&websiteId=' . rawurlencode($website['_id']));
    $categories = is_array($list) ? $list : [];
}
$selectedCategory = 'All Categories';
foreach ($categories as $cat) {
    if ($categorySlug !== '' && ($cat['slug'] ?? '') === $categorySlug) $selectedCategory = $cat['name'] ?? $selectedCategory;
}

$pageTitle = 'Our Blog | ' . $siteName;
$pageDescription = 'Simple guides on solventless lamination, choosing a machine, packaging materials and machine care from ' . $siteName . '.';
$pageKeywords = 'solventless lamination blog, lamination machine guide, flexible packaging lamination, solvent free lamination, lamination machine maintenance, MMW Machine';
$canonicalUrl = $siteUrl . blogs_url($pageNo, $categorySlug);
include __DIR__ . '/blog-header.php';
?>
    <!-- Page Header Start -->
    <div class="page-header dark-section parallaxie">
        <div class="container">
            <div class="page-header-box">
                <h1 class="text-anime-style-3" data-cursor="-opaque">Our Blog</h1>
                <nav class="wow fadeInUp">
                    <ol class="breadcrumb">
                        <li class="breadcrumb-item"><a href="/" title="Mohindra Mechanical Works - Home">Home</a></li>
                        <li class="breadcrumb-item active" aria-current="page">Our blog</li>
                    </ol>
                </nav>
            </div>
        </div>
    </div>
    <!-- Page Header End -->

    <!-- Page Blog Start -->
    <div class="page-blog mb-list-page">
        <div class="container">
            <div class="mb-head">
                <h2>Latest Blog <span>Articles</span></h2>
                <?php if ($categories): ?>
                <details class="mb-dd" id="mb-dd">
                    <summary><span><?= e($selectedCategory) ?></span> <i class="fa-solid fa-chevron-down"></i></summary>
                    <ul>
                        <li><a class="<?= $categorySlug === '' ? 'active' : '' ?>" href="<?= e(blogs_url()) ?>" title="All blog categories">All Categories</a></li>
                        <?php foreach ($categories as $cat): ?>
                        <li><a class="<?= ($cat['slug'] ?? '') === $categorySlug ? 'active' : '' ?>" href="<?= e(blogs_url(1, $cat['slug'] ?? '')) ?>" title="<?= e($cat['name'] ?? '') ?>"><?= e($cat['name'] ?? '') ?></a></li>
                        <?php endforeach; ?>
                    </ul>
                </details>
                <?php endif; ?>
            </div>

            <?php if (!$loaded): ?>
            <div class="mb-empty"><h3>Blogs could not be loaded</h3><p>Please try again in a moment.</p></div>
            <?php elseif (!$blogs): ?>
            <div class="mb-empty"><h3>No blogs found</h3><p>New articles will appear here soon.</p></div>
            <?php else: ?>
            <div class="posts-item-list">
                <?php foreach ($blogs as $i => $blog): $link = blog_url($blog['slug'] ?? ''); $image = blog_image($blog); ?>
                <div class="post-item wow fadeInUp" data-wow-delay="<?= ($i % 3) * 0.2 ?>s">
                    <div class="post-featured-image">
                        <a href="<?= e($link) ?>" data-cursor-text="View" title="<?= e($blog['title'] ?? '') ?>">
                            <figure class="image-anime">
                                <?php if ($image): ?><img src="<?= e($image) ?>" alt="<?= e(($blog['featuredImageAlt'] ?? '') ?: ($blog['title'] ?? '')) ?>" title="<?= e(($blog['featuredImageAlt'] ?? '') ?: ($blog['title'] ?? '')) ?>" loading="lazy"><?php else: ?><span class="mb-ph">MMW</span><?php endif; ?>
                            </figure>
                        </a>
                        <?php if (!empty($blog['category']['name'])): ?><span class="mb-cat"><?= e($blog['category']['name']) ?></span><?php endif; ?>
                    </div>
                    <div class="post-item-body">
                        <?= blog_meta($blog) ?>
                        <div class="post-item-content">
                            <h2><a href="<?= e($link) ?>" title="<?= e($blog['title'] ?? '') ?>"><?= e($blog['title'] ?? '') ?></a></h2>
                            <?php if ($text = excerpt($blog)): ?><p><?= e($text) ?></p><?php endif; ?>
                        </div>
                        <div class="post-item-btn">
                            <a href="<?= e($link) ?>" class="readmore-btn" aria-label="Read more: <?= e($blog['title'] ?? '') ?>" title="<?= e($blog['title'] ?? '') ?>">read more</a>
                        </div>
                    </div>
                </div>
                <?php endforeach; ?>
            </div>
            <?php if ($pages > 1): ?>
            <nav class="mb-pages" aria-label="Blog pages">
                <?php if ($current > 1): ?><a href="<?= e(blogs_url($current - 1, $categorySlug)) ?>" title="Previous page">&laquo; Prev</a><?php endif; ?>
                <?php for ($i = 1; $i <= $pages; $i++): ?><a class="<?= $i === $current ? 'active' : '' ?>" href="<?= e(blogs_url($i, $categorySlug)) ?>" title="Page <?= $i ?>"><?= $i ?></a><?php endfor; ?>
                <?php if ($current < $pages): ?><a href="<?= e(blogs_url($current + 1, $categorySlug)) ?>" title="Next page">Next &raquo;</a><?php endif; ?>
            </nav>
            <?php endif; ?>
            <?php endif; ?>
        </div>
    </div>
    <!-- Page Blog End -->
    <script>
        // Close the category menu on a click elsewhere or Esc.
        (function () {
            var dd = document.getElementById('mb-dd');
            if (!dd) return;
            document.addEventListener('click', function (ev) { if (!dd.contains(ev.target)) dd.open = false; });
            document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape') dd.open = false; });
        })();
    </script>
<?php include __DIR__ . '/blog-footer.php'; ?>
