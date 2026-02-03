import { remark } from 'remark';
import html from 'remark-html';
import Prism from 'prismjs';

// Load additional Prism languages
import 'prismjs/components/prism-javascript';
import 'prismjs/components/prism-typescript';
import 'prismjs/components/prism-jsx';
import 'prismjs/components/prism-tsx';
import 'prismjs/components/prism-css';
import 'prismjs/components/prism-python';
import 'prismjs/components/prism-bash';
import 'prismjs/components/prism-json';
import 'prismjs/components/prism-markdown';

/**
 * Convert markdown content to HTML
 */
export async function markdownToHtml(markdown) {
  const result = await remark()
    .use(html, { sanitize: false })
    .process(markdown);

  let htmlContent = result.toString();

  // Apply Prism syntax highlighting to code blocks
  htmlContent = highlightCodeBlocks(htmlContent);

  return htmlContent;
}

/**
 * Highlight code blocks using Prism
 */
function highlightCodeBlocks(html) {
  // Match code blocks with language class
  const codeBlockRegex = /<pre><code class="language-(\w+)">([\s\S]*?)<\/code><\/pre>/g;

  return html.replace(codeBlockRegex, (match, language, code) => {
    const decodedCode = decodeHtmlEntities(code);
    
    try {
      const grammar = Prism.languages[language] || Prism.languages.plaintext;
      const highlighted = Prism.highlight(decodedCode, grammar, language);
      return `<pre class="language-${language}"><code class="language-${language}">${highlighted}</code></pre>`;
    } catch (error) {
      return match; // Return original if highlighting fails
    }
  });
}

/**
 * Decode HTML entities in code blocks
 */
function decodeHtmlEntities(text) {
  const entities = {
    '&lt;': '<',
    '&gt;': '>',
    '&amp;': '&',
    '&quot;': '"',
    '&#39;': "'",
    '&#x27;': "'",
    '&#x2F;': '/',
  };

  return text.replace(/&(?:lt|gt|amp|quot|#39|#x27|#x2F);/g, (match) => entities[match] || match);
}

export default markdownToHtml;
