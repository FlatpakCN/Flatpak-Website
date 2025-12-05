const puppeteer = require('puppeteer');
const fs = require('fs-extra');
const path = require('path');

// 配置项（精准匹配你指定的 class）
const CONFIG = {
  baseUrl: 'https://flatpak.org/setup/',
  targetLinksSelector: '.distrogrid a', // 核心：distrogrid 类下的所有 a 链接
  contentSelector: '.distrotut', // 核心：distrotut 类的内容区域
  outputDir: path.resolve(__dirname, '../scraped-html'),
  timeout: 15000,
  headless: 'new'
};

/**
 * 初始化输出目录
 */
async function initOutputDir() {
  try {
    await fs.ensureDir(CONFIG.outputDir);
    console.log(`✅ 输出目录已准备：${CONFIG.outputDir}`);
  } catch (err) {
    console.error('❌ 创建输出目录失败：', err.message);
    process.exit(1);
  }
}

/**
 * 抓取 distrogrid 下的所有有效链接
 */
async function fetchTargetLinks(page) {
  try {
    console.log(`🔍 正在访问主页面：${CONFIG.baseUrl}`);
    await page.goto(CONFIG.baseUrl, { 
      waitUntil: ['domcontentloaded', 'networkidle0'], 
      timeout: CONFIG.timeout 
    });

    // 调试：打印匹配到的元素数量
    const linkCount = await page.$$eval(CONFIG.targetLinksSelector, els => els.length);
    console.log(`📝 选择器 ".distrogrid a" 匹配到 ${linkCount} 个链接元素`);

    // 提取链接和文件名（过滤无效链接）
    const links = await page.$$eval(CONFIG.targetLinksSelector, (anchors) => {
      return anchors.map(anchor => {
        const href = anchor.href.trim();
        // 过滤空链接、锚点链接、非 http 链接
        if (!href || href === '#' || !href.startsWith('http')) return null;
        
        // 从链接文本/图片 alt/链接路径提取文件名
        let fileName = anchor.textContent.trim() || 
                       anchor.querySelector('img')?.alt || 
                       href.split('/').filter(Boolean).pop();
        
        // 清洗文件名（去除特殊字符，避免文件系统报错）
        fileName = fileName
          .replace(/\s+/g, '-')
          .replace(/[^\w-]/g, '')
          .toLowerCase() || `unknown-${Date.now()}`;

        return { href, filename: `${fileName}.html` };
      }).filter(Boolean); // 移除 null 值
    });

    if (links.length === 0) {
      console.error('⚠️ 未找到有效链接！');
      // 调试：打印 distrogrid 区域的完整 HTML，帮助定位
      const gridHtml = await page.$eval('.distrogrid', el => el.outerHTML).catch(() => '未找到 .distrogrid 元素');
      console.log('📌 .distrogrid 区域的 HTML：\n', gridHtml.substring(0, 800) + '...');
      process.exit(0);
    }

    console.log(`✅ 成功提取 ${links.length} 个有效链接：`);
    links.forEach((link, index) => {
      console.log(`  ${index + 1}. ${link.href} → 文件名：${link.filename}`);
    });
    return links;
  } catch (err) {
    console.error('❌ 抓取链接失败：', err.message);
    process.exit(1);
  }
}

/**
 * 抓取单个链接的 .distrotut 内容并保存
 */
async function fetchAndSaveContent(page, link) {
  try {
    console.log(`📥 正在抓取：${link.href}`);
    await page.goto(link.href, { 
      waitUntil: ['domcontentloaded', 'networkidle0'], 
      timeout: CONFIG.timeout 
    });

    // 检查是否存在 .distrotut 元素
    const hasDistroTut = await page.$('.distrotut').then(el => !!el);
    if (!hasDistroTut) {
      console.warn(`⚠️ ${link.href} 中未找到 .distrotut 元素，跳过`);
      return;
    }

    // 提取 .distrotut 区域的完整 HTML
    const contentHtml = await page.$eval(
      CONFIG.contentSelector,
      (element) => element.outerHTML // 保留完整标签和内容
    );

    // 写入文件
    const filePath = path.join(CONFIG.outputDir, link.filename);
    await fs.writeFile(filePath, contentHtml, 'utf-8');
    console.log(`✅ 已保存：${filePath}`);
  } catch (err) {
    console.error(`❌ 抓取 ${link.href} 失败：`, err.message);
  }
}

/**
 * 主爬虫逻辑
 */
async function main() {
  let browser;
  try {
    await initOutputDir();

    console.log('🚀 启动浏览器...');
    browser = await puppeteer.launch({
      headless: CONFIG.headless,
      args: [
        '--no-sandbox', 
        '--disable-setuid-sandbox', 
        '--disable-blink-features=AutomationControlled' // 规避反爬
      ],
      defaultViewport: { width: 1920, height: 1080 } // 模拟桌面浏览器
    });

    const page = await browser.newPage();
    // 模拟真实用户请求头，避免被拦截
    await page.setExtraHTTPHeaders({
      'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/121.0.0.0 Safari/537.36',
      'Accept-Language': 'en-US,en;q=0.9'
    });

    // 1. 抓取 distrogrid 下的所有链接
    const links = await fetchTargetLinks(page);

    // 2. 逐个抓取 distrotut 内容并保存
    console.log('\n📦 开始批量抓取 .distrotut 内容...');
    for (const link of links) {
      await fetchAndSaveContent(page, link);
    }

    console.log('\n🎉 爬虫任务执行完成！');
    console.log(`📁 所有文件已保存至：${CONFIG.outputDir}`);
  } catch (err) {
    console.error('\n❌ 爬虫执行失败：', err.message);
  } finally {
    if (browser) {
      await browser.close();
      console.log('🔌 浏览器已关闭');
    }
  }
}

// 启动爬虫
main();