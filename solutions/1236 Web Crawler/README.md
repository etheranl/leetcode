# [1236. 网络爬虫 (Web Crawler) 🔒](https://leetcode.cn/problems/web-crawler/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`字符串`、`交互`
>
> [力扣中文题面](https://leetcode.cn/problems/web-crawler/description/) · [LeetCode 英文题面](https://leetcode.com/problems/web-crawler/description/) | 源码：[JavaScript](./1236%20Web%20Crawler.js) · [Go](./1236%20Web%20Crawler.go) · [Rust](./1236%20Web%20Crawler.rs)

## 题目描述

<p>给定一个网址&nbsp;<code>startUrl</code> 和一个接口&nbsp;<code>HtmlParser</code>&nbsp;，请你实现一个网络爬虫，以实现爬取同&nbsp;<code>startUrl</code>&nbsp;拥有相同 <strong>域名&nbsp;</strong>的全部链接。</p>

<p>该爬虫得到的全部网址可以&nbsp;<strong>任何顺序&nbsp;</strong>返回结果。</p>

<p>你的网络爬虫应当按照如下模式工作：</p>

<ul>
	<li>自页面&nbsp;<code>startUrl</code>&nbsp;开始爬取</li>
	<li>调用&nbsp;<code>HtmlParser.getUrls(url)</code>&nbsp;来获得给定&nbsp;<code>url</code>&nbsp;网址中的全部链接</li>
	<li>同一个链接最多只爬取一次</li>
	<li>只浏览&nbsp;<strong>域名&nbsp;</strong>与<strong>&nbsp;</strong><code>startUrl</code>&nbsp;<strong>相同&nbsp;</strong>的链接集合</li>
</ul>

<p><img alt="" src="./images/urlhostname.png" style="height: 164px; width: 600px;" /></p>

<p>如上所示的一个网址，其域名为&nbsp;<code>example.org</code>。简单起见，你可以假设所有的网址都采用&nbsp;<strong>http协议&nbsp;</strong>并没有指定&nbsp;<strong>端口</strong>。例如，网址&nbsp;<code>http://leetcode.com/problems</code>&nbsp;和&nbsp;<code>http://leetcode.com/contest</code>&nbsp;是同一个域名下的，而网址&nbsp;<code>http://example.org/test</code>&nbsp;和&nbsp;<code>http://example.com/abc</code> 是不在同一域名下的。</p>

<p><code>HtmlParser</code> 接口定义如下：&nbsp;</p>

<pre>
interface HtmlParser {
  // 返回给定 url 对应的页面中的全部 url 。
  public List&lt;String&gt; getUrls(String url);
}</pre>

<p>下面是两个实例，用以解释该问题的设计功能，对于自定义测试，你可以使用三个变量&nbsp;&nbsp;<code>urls</code>,&nbsp;<code>edges</code>&nbsp;和&nbsp;<code>startUrl</code>。注意在代码实现中，你只可以访问&nbsp;<code>startUrl</code>&nbsp;，而&nbsp;<code>urls</code>&nbsp;和&nbsp;<code>edges</code>&nbsp;不可以在你的代码中被直接访问。</p>

<p>注意：将尾随斜线“/”的相同网址视为不同的网址。例如，“http://news.yahoo.com” 和 “http://news.yahoo.com/” 是不同的网址。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/sample_2_1497.png" style="height: 300px; width: 610px;" /></p>

<pre>
<strong>输入：
</strong>urls = [
&nbsp; "http://news.yahoo.com",
&nbsp; "http://news.yahoo.com/news",
&nbsp; "http://news.yahoo.com/news/topics/",
&nbsp; "http://news.google.com",
&nbsp; "http://news.yahoo.com/us"
]
edges = [[2,0],[2,1],[3,2],[3,1],[0,4]]
startUrl = "http://news.yahoo.com/news/topics/"
<strong>输出：</strong>[
&nbsp; "http://news.yahoo.com",
&nbsp; "http://news.yahoo.com/news",
&nbsp; "http://news.yahoo.com/news/topics/",
&nbsp; "http://news.yahoo.com/us"
]
</pre>

<p><strong>示例 2：</strong></p>

<p><strong><img alt="" src="./images/sample_3_1497.png" style="height: 270px; width: 540px;" /></strong></p>

<pre>
<strong>输入：</strong>
urls = [
&nbsp; "http://news.yahoo.com",
&nbsp; "http://news.yahoo.com/news",
&nbsp; "http://news.yahoo.com/news/topics/",
&nbsp; "http://news.google.com"
]
edges = [[0,2],[2,1],[3,2],[3,1],[3,0]]
startUrl = "http://news.google.com"
<strong>输出：</strong>["http://news.google.com"]
<strong>解释：</strong>startUrl 链接到所有其他不共享相同域名的页面。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= urls.length &lt;= 1000</code></li>
	<li><code>1 &lt;= urls[i].length &lt;= 300</code></li>
	<li><code>startUrl</code>&nbsp;为&nbsp;<code>urls</code>&nbsp;中的一个。</li>
	<li>域名的长为1到63个字符（包括点），只能包含从‘a’到‘z’的ASCII字母、‘0’到‘9’的数字以及连字符即减号（‘-’）。</li>
	<li>域名不会以连字符即减号（‘-’）开头或结尾。</li>
	<li>关于域名有效性的约束可参考:&nbsp;&nbsp;<a href="https://en.wikipedia.org/wiki/Hostname#Restrictions_on_valid_hostnames">https://en.wikipedia.org/wiki/Hostname#Restrictions_on_valid_hostnames</a></li>
	<li>你可以假定url库中不包含重复项。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 只能访问与起点同主机的 URL，页面数不超过 $1000$。从起点沿 $\textit{getUrls}$ 展开是图遍历，同一 URL 不应重复抓取。
>
> 用集合记录已访问；DFS 进入未见过的地址后，只对主机名相同的出边继续。主机名取自 $http://$ 之后到下一斜杠的一段。集合去重，主机判断限制搜索范围。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We may visit only URLs on the start host; there are at most $1000$ pages. Expanding $\textit{getUrls}$ from the start is a graph walk, and a URL must not be fetched twice.
>
> A set records visits. DFS enters an unseen URL and follows only same-host edges. The host is the segment after $http://$ up to the next slash. The set deduplicates; the host test bounds the search.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 startUrl 与 htmlParser"]) --> A["解析起点主机名 targetHost 并初始化 visited 集合"]
    A --> B["将 startUrl 标记已访问并启动图遍历"]
    B --> C["调用 getUrls 获取当前页面所有外链"]
    C --> D{"外链同主机且未访问?"}
    D -->|"是"| E["加入 visited 并入队或递归继续抓取"]
    D -->|"否"| C
    E --> Z(["遍历结束返回同主机 URL 列表"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1236 Web Crawler.js](./1236%20Web%20Crawler.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/web-crawler/description/
 */

/**
 * @param {string} startUrl
 * @param {HtmlParser} htmlParser
 * @return {string[]}
*/
var crawl = function(startUrl, htmlParser) {
  const targetHostname = getHostname(startUrl);
  const visited = new Set();
  const queue = [startUrl];
  const result = [];

  while (queue.length > 0) {
    const currentUrl = queue.shift();

    if (visited.has(currentUrl)) continue;

    visited.add(currentUrl);
    result.push(currentUrl);

    const urls = htmlParser.getUrls(currentUrl);

    for (const url of urls) {
      if (!visited.has(url) && getHostname(url) === targetHostname) {
        queue.push(url);
      }
    }
  }

  return result;

  function getHostname(url) {
    return url.split('/')[2];
  }
};
```

### Go

> 源码：[1236 Web Crawler.go](./1236%20Web%20Crawler.go)

```go
// @desc see:https://leetcode.com/problems/web-crawler/description/

/**
 * // This is HtmlParser's API interface.
 * // You should not implement it, or speculate about its implementation
 * type HtmlParser struct {
 *     func GetUrls(url string) []string {}
 * }
 */

func crawl(startUrl string, htmlParser HtmlParser) []string {
	var ans []string
	vis := make(map[string]bool)
	var dfs func(url string)
	host := func(url string) string {
		return strings.Split(url[7:], "/")[0]
	}
	dfs = func(url string) {
		if vis[url] {
			return
		}
		vis[url] = true
		ans = append(ans, url)
		for _, next := range htmlParser.GetUrls(url) {
			if host(next) == host(url) {
				dfs(next)
			}
		}
	}
	dfs(startUrl)
	return ans
}
```

### Rust

> 源码：[1236 Web Crawler.rs](./1236%20Web%20Crawler.rs)

```rust
// @desc see:https://leetcode.com/problems/web-crawler/description/

use std::collections::HashSet;

pub struct HtmlParser;
impl HtmlParser {
    pub fn get_urls(&self, _url: String) -> Vec<String> {
        Vec::new()
    }
}

impl Solution {
    pub fn crawl(start_url: String, html_parser: &HtmlParser) -> Vec<String> {
        fn host(url: &str) -> &str {
            url.get(7..).unwrap_or(url).split('/').next().unwrap_or("")
        }

        fn dfs(
            url: String,
            html_parser: &HtmlParser,
            vis: &mut HashSet<String>,
            ans: &mut Vec<String>,
        ) {
            if !vis.insert(url.clone()) {
                return;
            }
            let cur_host = host(&url).to_string();
            ans.push(url.clone());
            for next in html_parser.get_urls(url) {
                if host(&next) == cur_host {
                    dfs(next, html_parser, vis, ans);
                }
            }
        }

        let mut vis = HashSet::new();
        let mut ans = Vec::new();
        dfs(start_url, html_parser, &mut vis, &mut ans);
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #1236](https://leetcode.cn/problems/web-crawler/description/) · [LeetCode #1236](https://leetcode.com/problems/web-crawler/description/)。
