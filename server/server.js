const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const dns = require('dns');
const fs = require('fs');
const { randomUUID } = require('crypto');

// Force using Google DNS to reduce local Windows querySrv resolution issues.
dns.setServers(['8.8.8.8', '8.8.4.4']);

[
    path.join(__dirname, '.env'),
    path.join(__dirname, '..', '.env')
].forEach((envPath) => {
    if (fs.existsSync(envPath)) {
        require('dotenv').config({ path: envPath, quiet: true });
    }
});

const app = express();
const PORT = Number(process.env.PORT) || 5000;
const MONGODB_URI = typeof process.env.MONGODB_URI === 'string' ? process.env.MONGODB_URI.trim() : '';
const CORS_ORIGINS = (process.env.CORS_ORIGIN || '')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

// Middleware
app.use(cors(CORS_ORIGINS.length ? { origin: CORS_ORIGINS } : {}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Serve uploaded images publicly
const uploadsDir = path.join(__dirname, 'uploads');
fs.mkdirSync(uploadsDir, { recursive: true });
app.use('/uploads', express.static(uploadsDir));

// File-based fallback store for blogs
const dataDir = path.join(__dirname, 'data');
const localBlogStorePath = path.join(dataDir, 'blogs.json');
fs.mkdirSync(dataDir, { recursive: true });

let blogStorageMode = 'file';

mongoose.connection.on('connected', () => {
    console.log('Connected to MongoDB successfully!');
});

mongoose.connection.on('error', (err) => {
    console.error('MongoDB connection error:', err.message);
});

mongoose.connection.on('disconnected', () => {
    console.warn('MongoDB disconnected.');
    if (blogStorageMode === 'mongo') {
        blogStorageMode = 'file';
        console.warn('Falling back to local JSON storage.');
    }
});

const isMongoUriConfigured = () =>
    Boolean(MONGODB_URI) && !/^your_mongodb_connection_string_here$/i.test(MONGODB_URI);

const getDatabaseState = () => {
    switch (mongoose.connection.readyState) {
        case 0:
            return 'disconnected';
        case 1:
            return 'connected';
        case 2:
            return 'connecting';
        case 3:
            return 'disconnecting';
        default:
            return 'unknown';
    }
};

const isMongoStorageActive = () =>
    blogStorageMode === 'mongo' && mongoose.connection.readyState === 1;

const readLocalBlogs = () => {
    try {
        if (!fs.existsSync(localBlogStorePath)) {
            return [];
        }

        const raw = fs.readFileSync(localBlogStorePath, 'utf8');
        if (!raw.trim()) {
            return [];
        }

        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
        console.warn('Failed to read local blog store:', error.message);
        return [];
    }
};

const writeLocalBlogs = (blogs) => {
    fs.writeFileSync(localBlogStorePath, JSON.stringify(blogs, null, 2), 'utf8');
};

const sortBlogsNewestFirst = (blogs) =>
    [...blogs].sort((a, b) => {
        const aTime = new Date(a?.createdAt || 0).getTime();
        const bTime = new Date(b?.createdAt || 0).getTime();
        return bTime - aTime;
    });

const buildLocalBlog = ({ title, content, coverImage }) => ({
    _id: randomUUID(),
    title,
    content,
    coverImage,
    createdAt: new Date().toISOString()
});

const saveBlogLocally = ({ title, content, coverImage }) => {
    const blog = buildLocalBlog({ title, content, coverImage });
    const localBlogs = readLocalBlogs();
    localBlogs.unshift(blog);
    writeLocalBlogs(localBlogs);
    return blog;
};

const deleteBlogLocally = (id) => {
    const localBlogs = readLocalBlogs();
    const nextBlogs = localBlogs.filter((blog) => blog._id !== id);

    if (nextBlogs.length === localBlogs.length) {
        return null;
    }

    const deletedBlog = localBlogs.find((blog) => blog._id === id) || null;
    writeLocalBlogs(nextBlogs);
    return deletedBlog;
};

const updateBlogLocally = (id, { title, content, coverImage }) => {
    const localBlogs = readLocalBlogs();
    const index = localBlogs.findIndex((blog) => blog._id === id);

    if (index === -1) {
        return null;
    }

    const updatedBlog = {
        ...localBlogs[index],
        title: title || localBlogs[index].title,
        content: content || localBlogs[index].content,
        coverImage: coverImage !== undefined ? coverImage : localBlogs[index].coverImage,
        updatedAt: new Date().toISOString()
    };

    localBlogs[index] = updatedBlog;
    writeLocalBlogs(localBlogs);
    return updatedBlog;
};

const getBlogsFromStorage = async () => {
    if (isMongoStorageActive()) {
        try {
            const blogs = await Blog.find().sort({ createdAt: -1 });
            return { storage: 'mongo', blogs };
        } catch (error) {
            console.warn('MongoDB fetch failed, switching to local JSON storage:', error.message);
            blogStorageMode = 'file';
        }
    }

    return { storage: 'file', blogs: sortBlogsNewestFirst(readLocalBlogs()) };
};

const createBlogInStorage = async ({ title, content, coverImage }) => {
    if (isMongoStorageActive()) {
        try {
            const newBlog = new Blog({
                title,
                content,
                coverImage
            });

            await newBlog.save();
            return { storage: 'mongo', blog: newBlog };
        } catch (error) {
            console.warn('MongoDB save failed, switching to local JSON storage:', error.message);
            blogStorageMode = 'file';
        }
    }

    const blog = saveBlogLocally({ title, content, coverImage });
    return { storage: 'file', blog };
};

const updateBlogInStorage = async (id, { title, content, coverImage }) => {
    if (isMongoStorageActive()) {
        try {
            const updatedBlog = await Blog.findByIdAndUpdate(
                id,
                { title, content, coverImage },
                { new: true }
            );
            if (updatedBlog) {
                return { storage: 'mongo', blog: updatedBlog };
            }
            return null;
        } catch (error) {
            console.warn('MongoDB update failed, switching to local JSON storage:', error.message);
            blogStorageMode = 'file';
        }
    }

    const updatedBlog = updateBlogLocally(id, { title, content, coverImage });
    return updatedBlog ? { storage: 'file', blog: updatedBlog } : null;
};

const deleteBlogFromStorage = async (id) => {
    if (isMongoStorageActive()) {
        try {
            const deletedBlog = await Blog.findByIdAndDelete(id);
            if (deletedBlog) {
                return { storage: 'mongo', blog: deletedBlog };
            }
            return null;
        } catch (error) {
            console.warn('MongoDB delete failed, switching to local JSON storage:', error.message);
            blogStorageMode = 'file';
        }
    }

    const deletedBlog = deleteBlogLocally(id);
    return deletedBlog ? { storage: 'file', blog: deletedBlog } : null;
};

// Define Blog Schema and Model
const blogSchema = new mongoose.Schema({
    title: { type: String, required: true },
    content: { type: String, required: true },
    coverImage: { type: String },
    createdAt: { type: Date, default: Date.now },
});

const Blog = mongoose.models.Blog || mongoose.model('Blog', blogSchema);

const SITE_ORIGIN = 'https://flytowardsdigitalinnovation.com';
const seoSnapshotTemplatePath = process.env.SEO_SNAPSHOT_TEMPLATE_PATH
    ? path.resolve(process.env.SEO_SNAPSHOT_TEMPLATE_PATH)
    : path.join(__dirname, '..', 'dist', 'index.html');
const seoSnapshotOutputDir = process.env.SEO_SNAPSHOT_OUTPUT_DIR
    ? path.resolve(process.env.SEO_SNAPSHOT_OUTPUT_DIR)
    : path.join(__dirname, '..', 'dist', 'seo-heads');
const sitemapTemplatePath = process.env.SITEMAP_TEMPLATE_PATH
    ? path.resolve(process.env.SITEMAP_TEMPLATE_PATH)
    : path.join(__dirname, '..', 'public', 'sitemap.xml');
const defaultSitemapOutputPaths = [
    sitemapTemplatePath,
    path.join(__dirname, '..', 'dist', 'sitemap.xml')
];

const slugifySitemapTitle = (value = '') => String(value)
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

const escapeHtmlAttribute = (value = '') => String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[character]));

const replaceMetaTag = (html, attribute, name, replacement) => {
    const matcher = new RegExp(`<meta\\b(?=[^>]*\\b${attribute}=["']${name}["'])[^>]*>`, 'i');
    return matcher.test(html) ? html.replace(matcher, replacement) : html.replace('</head>', `    ${replacement}\n</head>`);
};

const syncBlogSeoSnapshots = (blogs) => {
    if (!fs.existsSync(seoSnapshotTemplatePath)) return;

    const baseHtml = fs.readFileSync(seoSnapshotTemplatePath, 'utf8');
    fs.mkdirSync(seoSnapshotOutputDir, { recursive: true });
    const activeSnapshotNames = new Set();

    for (const blog of Array.isArray(blogs) ? blogs : []) {
        const slug = slugifySitemapTitle(blog.slug || blog.title);
        if (!slug || slug === 'how-to-grow-your-business-online') continue;

        const title = String(blog.metaTitle || blog.title || 'Fly Towards Blog').trim();
        const text = String(blog.content || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
        const description = String(blog.metaDescription || blog.desc || (text.length > 157 ? `${text.slice(0, 154).trimEnd()}...` : text) || `Read ${title} from Fly Towards Digital Innovation.`).trim();
        const imageValue = blog.featuredImage || blog.coverImage || '/logo.webp';
        const image = /^https?:\/\//i.test(imageValue)
            ? imageValue
            : `${SITE_ORIGIN}/ft-api${imageValue.startsWith('/') ? '' : '/'}${imageValue}`;
        const canonical = `${SITE_ORIGIN}/blog/${slug}/`;
        let html = baseHtml.replace(/<title\b[^>]*>[\s\S]*?<\/title>/i, `<title data-rh="true">${escapeHtmlAttribute(title)}</title>`);
        html = replaceMetaTag(html, 'name', 'description', `<meta name="description" content="${escapeHtmlAttribute(description)}" data-rh="true" />`);
        html = replaceMetaTag(html, 'name', 'robots', '<meta name="robots" content="index, follow" data-rh="true" />');
        html = replaceMetaTag(html, 'property', 'og:title', `<meta property="og:title" content="${escapeHtmlAttribute(title)}" data-rh="true" />`);
        html = replaceMetaTag(html, 'property', 'og:description', `<meta property="og:description" content="${escapeHtmlAttribute(description)}" data-rh="true" />`);
        html = replaceMetaTag(html, 'property', 'og:url', `<meta property="og:url" content="${canonical}" data-rh="true" />`);
        html = replaceMetaTag(html, 'property', 'og:image', `<meta property="og:image" content="${escapeHtmlAttribute(image)}" data-rh="true" />`);
        html = replaceMetaTag(html, 'name', 'twitter:card', '<meta name="twitter:card" content="summary_large_image" data-rh="true" />');
        html = replaceMetaTag(html, 'name', 'twitter:title', `<meta name="twitter:title" content="${escapeHtmlAttribute(title)}" data-rh="true" />`);
        html = replaceMetaTag(html, 'name', 'twitter:description', `<meta name="twitter:description" content="${escapeHtmlAttribute(description)}" data-rh="true" />`);
        html = replaceMetaTag(html, 'name', 'twitter:image', `<meta name="twitter:image" content="${escapeHtmlAttribute(image)}" data-rh="true" />`);
        const canonicalTag = `<link rel="canonical" href="${canonical}" data-rh="true" />`;
        const canonicalMatcher = /<link\b(?=[^>]*\brel=["']canonical["'])[^>]*>/i;
        html = canonicalMatcher.test(html) ? html.replace(canonicalMatcher, canonicalTag) : html.replace('</head>', `    ${canonicalTag}\n</head>`);

        const outputPath = path.join(seoSnapshotOutputDir, `blog-post-${slug}.html`);
        fs.writeFileSync(outputPath, html, 'utf8');
        activeSnapshotNames.add(path.basename(outputPath));
    }

    for (const fileName of fs.readdirSync(seoSnapshotOutputDir)) {
        if (fileName.startsWith('blog-post-') && fileName.endsWith('.html') && !activeSnapshotNames.has(fileName)) {
            fs.rmSync(path.join(seoSnapshotOutputDir, fileName), { force: true });
        }
    }
};

// Keep static public URLs in the checked-in sitemap and refresh only the
// marked dynamic section from the published blog store.
const syncSitemapWithBlogs = async () => {
    try {
        if (!fs.existsSync(sitemapTemplatePath)) {
            console.warn(`Sitemap template not found: ${sitemapTemplatePath}`);
            return;
        }

        const template = fs.readFileSync(sitemapTemplatePath, 'utf8');
        const markerPattern = /<!-- DYNAMIC_BLOG_URLS_START -->[\s\S]*?<!-- DYNAMIC_BLOG_URLS_END -->/;
        if (!markerPattern.test(template)) {
            console.warn('Sitemap dynamic blog markers are missing; sitemap was not changed.');
            return;
        }

        const { blogs } = await getBlogsFromStorage();
        syncBlogSeoSnapshots(blogs);
        const staticUrls = new Set(
            [...template.replace(markerPattern, '').matchAll(/<loc>(.*?)<\/loc>/g)]
                .map((match) => match[1].trim())
        );
        const blogUrls = [...new Set((Array.isArray(blogs) ? blogs : [])
            .map((blog) => String(blog.slug || slugifySitemapTitle(blog.title)).trim())
            .filter(Boolean)
            .map((slug) => new URL(`/blog/${encodeURIComponent(slug)}/`, SITE_ORIGIN).href)
            .filter((url) => !staticUrls.has(url)))];

        const dynamicRows = blogUrls.map((url) => `    <url><loc>${url}</loc></url>`).join('\n');
        const updatedSitemap = template.replace(
            markerPattern,
            `<!-- DYNAMIC_BLOG_URLS_START -->${dynamicRows ? `\n${dynamicRows}\n` : '\n'}    <!-- DYNAMIC_BLOG_URLS_END -->`
        );

        const outputPaths = new Set(defaultSitemapOutputPaths);
        if (process.env.SITEMAP_OUTPUT_PATH) {
            outputPaths.add(path.resolve(process.env.SITEMAP_OUTPUT_PATH));
        }

        for (const outputPath of outputPaths) {
            const outputDirectory = path.dirname(outputPath);
            const isExplicitOutput = outputPath === path.resolve(process.env.SITEMAP_OUTPUT_PATH || '');
            if (!fs.existsSync(outputDirectory) && !isExplicitOutput) continue;
            if (isExplicitOutput) fs.mkdirSync(outputDirectory, { recursive: true });
            fs.writeFileSync(outputPath, updatedSitemap, 'utf8');
        }
    } catch (error) {
        // A sitemap write failure must not turn a successful blog publish into an API failure.
        console.error('Failed to synchronize sitemap with blog posts:', error.message);
    }
};

// Configure Multer for Image Uploads
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, uploadsDir);
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + '-' + file.originalname);
    }
});
const upload = multer({ storage: storage });

// --- Contact form / email ---
const CONTACT_TO_EMAIL = process.env.CONTACT_TO_EMAIL || 'flytowardsdigitalinnovation@gmail.com';

const createMailTransporter = () => {
    let nodemailer;
    try {
        nodemailer = require('nodemailer');
    } catch (_) {
        return null;
    }

    const host = process.env.SMTP_HOST;
    const port = Number(process.env.SMTP_PORT || 0);
    const user = process.env.SMTP_USER;
    const pass = process.env.SMTP_PASS;

    if (!host || !port || !user || !pass) return null;

    const secure = String(process.env.SMTP_SECURE || (port === 465)).toLowerCase() === 'true';
    return nodemailer.createTransport({
        host,
        port,
        secure,
        auth: { user, pass }
    });
};

const connectMongo = async () => {
    if (!isMongoUriConfigured()) {
        console.warn('MONGODB_URI is not configured. Using local JSON storage.');
        blogStorageMode = 'file';
        return false;
    }

    try {
        console.log('Connecting to MongoDB...');
        await mongoose.connect(MONGODB_URI, {
            family: 4,
            tlsAllowInvalidCertificates: true, // local workaround only; remove in production
            serverSelectionTimeoutMS: 5000
        });
        blogStorageMode = 'mongo';
        return true;
    } catch (err) {
        blogStorageMode = 'file';
        console.warn('MongoDB unavailable, using local JSON storage.', err.message);
        return false;
    }
};

// --- API Routes ---

app.get('/api/health', (req, res) => {
    res.status(200).json({
        status: 'ok',
        database: getDatabaseState(),
        storage: isMongoStorageActive() ? 'mongo' : 'file'
    });
});

// 1. Create a new blog post
app.post('/api/blogs', upload.single('coverImage'), async (req, res) => {
    try {
        const title = typeof req.body.title === 'string' ? req.body.title.trim() : '';
        const content = typeof req.body.content === 'string' ? req.body.content.trim() : '';

        if (!title || !content) {
            return res.status(400).json({ error: 'Title and content are required.' });
        }

        const coverImagePath = req.file ? `/uploads/${req.file.filename}` : '';
        const { blog, storage: storageMode } = await createBlogInStorage({
            title,
            content,
            coverImage: coverImagePath
        });
        await syncSitemapWithBlogs();

        return res.status(201).json({
            message: 'Blog created successfully',
            blog,
            storage: storageMode
        });
    } catch (error) {
        console.error('Failed to create blog:', error);
        res.status(500).json({ error: 'Failed to create blog' });
    }
});

// 2. Get all blogs
app.get('/api/blogs', async (req, res) => {
    try {
        const { blogs } = await getBlogsFromStorage();
        res.status(200).json(blogs);
    } catch (error) {
        console.error('Failed to fetch blogs:', error);
        res.status(500).json({ error: 'Failed to fetch blogs' });
    }
});

// 3. Delete a blog post by ID
app.delete('/api/blogs/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const deleted = await deleteBlogFromStorage(id);

        if (!deleted) {
            return res.status(404).json({ error: 'Blog not found' });
        }
        await syncSitemapWithBlogs();

        return res.status(200).json({
            message: 'Blog deleted successfully',
            blog: deleted.blog,
            storage: deleted.storage
        });
    } catch (error) {
        console.error('Failed to delete blog:', error);
        res.status(500).json({ error: 'Failed to delete blog' });
    }
});

// 4. Update a blog post by ID
app.patch('/api/blogs/:id', upload.single('coverImage'), async (req, res) => {
    try {
        const { id } = req.params;
        const title = typeof req.body.title === 'string' ? req.body.title.trim() : '';
        const content = typeof req.body.content === 'string' ? req.body.content.trim() : '';

        const updateData = {};
        if (title) updateData.title = title;
        if (content) updateData.content = content;
        if (req.file) {
            updateData.coverImage = `/uploads/${req.file.filename}`;
        }

        const updated = await updateBlogInStorage(id, updateData);

        if (!updated) {
            return res.status(404).json({ error: 'Blog not found' });
        }
        await syncSitemapWithBlogs();

        return res.status(200).json({
            message: 'Blog updated successfully',
            blog: updated.blog,
            storage: updated.storage
        });
    } catch (error) {
        console.error('Failed to update blog:', error);
        res.status(500).json({ error: 'Failed to update blog' });
    }
});

// 5. Contact form -> send email
app.post('/api/contact', async (req, res) => {
    try {
        const { firstName, lastName, email, subject, message } = req.body || {};

        const safeFirstName = String(firstName || '').trim();
        const safeLastName = String(lastName || '').trim();
        const safeEmail = String(email || '').trim();
        const safeSubject = String(subject || '').trim();
        const safeMessage = String(message || '').trim();

        if (!safeFirstName || !safeEmail || !safeSubject || !safeMessage) {
            return res.status(400).json({ error: 'Missing required fields' });
        }

        const transporter = createMailTransporter();
        if (!transporter) {
            return res.status(500).json({
                error: 'Email service not configured on server',
                hint: 'Set SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS in server environment'
            });
        }

        const nameLine = [safeFirstName, safeLastName].filter(Boolean).join(' ');
        const text = [
            `New contact form submission:`,
            ``,
            `Name: ${nameLine || '-'}`,
            `Email: ${safeEmail}`,
            `Subject: ${safeSubject}`,
            ``,
            `Message:`,
            safeMessage
        ].join('\n');

        await transporter.sendMail({
            from: process.env.SMTP_FROM || process.env.SMTP_USER,
            to: CONTACT_TO_EMAIL,
            replyTo: safeEmail,
            subject: `Contact Form: ${safeSubject}`,
            text
        });

        return res.status(200).json({ ok: true });
    } catch (error) {
        console.error('Contact email failed:', error);
        return res.status(500).json({ error: 'Failed to send message' });
    }
});

const startServer = async () => {
    await connectMongo();
    await syncSitemapWithBlogs();

    app.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`);
    });
};

startServer().catch((error) => {
    console.error('Failed to start server:', error);
    process.exitCode = 1;
});
