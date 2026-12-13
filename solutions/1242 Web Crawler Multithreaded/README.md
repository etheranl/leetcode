# [1242. 多线程网络爬虫 (Web Crawler Multithreaded) 🔒](https://leetcode.cn/problems/web-crawler-multithreaded/description/)

> **难度**：中等 (`Medium`) | **分类**：`Concurrency` | **标签**：`深度优先搜索`、`广度优先搜索`、`多线程`
>
> [力扣中文题面](https://leetcode.cn/problems/web-crawler-multithreaded/description/) · [LeetCode 英文题面](https://leetcode.com/problems/web-crawler-multithreaded/description/) | 源码：[Python](./1242%20Web%20Crawler%20Multithreaded.py)

## 题目描述

<p>给你一个初始地址&nbsp;<code>startUrl</code>&nbsp;和一个 HTML 解析器接口&nbsp;<code>HtmlParser</code>，请你实现一个&nbsp;<strong>多线程的网页爬虫</strong>，用于获取与&nbsp;<code>startUrl</code>&nbsp;有&nbsp;<strong>相同域名&nbsp;</strong>的所有链接。&nbsp;</p>

<p>以&nbsp;<strong>任意&nbsp;</strong>顺序返回爬虫获取的路径。</p>

<p>爬虫应该遵循：</p>

<ul>
	<li>从&nbsp;<code>startUrl</code>&nbsp;开始</li>
	<li>调用&nbsp;<code>HtmlParser.getUrls(url)</code> 从指定网页路径获得的所有路径。</li>
	<li>不要抓取相同的链接两次。</li>
	<li>仅浏览与&nbsp;<code>startUrl</code>&nbsp;<strong>相同域名&nbsp;</strong>的链接。</li>
</ul>

<p><img alt="" src="./images/urlhostname.png" /><img alt="" src="./images/urlhostname.png" style="height:164px; width:600px" /></p>

<p>如上图所示，域名是&nbsp;<code>example.org</code>&nbsp;。简单起见，你可以假设所有链接都采用&nbsp;<strong>http 协议</strong>，并且没有指定&nbsp;<strong>端口号</strong>。举个例子，链接&nbsp;<code>http://leetcode.com/problems</code> 和链接&nbsp;<code>http://leetcode.com/contest</code> 属于同一个&nbsp;<strong>域名</strong>， 而&nbsp;<code>http://example.org/test</code>&nbsp;与&nbsp;<code>http://example.com/abc</code> 并不属于同一个&nbsp;<strong>域名</strong>。</p>

<p><code>HtmlParser</code> 的接口定义如下：</p>

<pre>
interface HtmlParser {
  // Return a list of all urls from a webpage of given <em>url</em>.
  // This is a blocking call, that means it will do HTTP request and return when this request is finished.
  public List&lt;String&gt; getUrls(String url);
}</pre>

<p>注意一点，<code>getUrls(String url)</code>&nbsp;模拟执行一个HTTP的请求。 你可以将它当做一个阻塞式的方法，直到请求结束。&nbsp;<code>getUrls(String url)</code>&nbsp;保证会在&nbsp;<strong>15ms&nbsp;</strong>内返回所有的路径。 单线程的方案会超过时间限制，你能用多线程方案做的更好吗？</p>

<p>对于问题所需的功能，下面提供了两个例子。为了方便自定义测试，你可以声明三个变量&nbsp;<code>urls</code>，<code>edges</code>&nbsp;和&nbsp;<code>startUrl</code>。但要注意你只能在代码中访问&nbsp;<code>startUrl</code>，并不能直接访问&nbsp;<code>urls</code>&nbsp;和&nbsp;<code>edges</code>。</p>

<p>&nbsp;</p>

<p><strong>拓展问题：</strong></p>

<ol>
	<li>假设我们要要抓取 10000 个节点和 10 亿个路径。并且在每个节点部署相同的的软件。软件可以发现所有的节点。我们必须尽可能减少机器之间的通讯，并确保每个节点负载均衡。你将如何设计这个网页爬虫？</li>
	<li>如果有一个节点发生故障不工作该怎么办？</li>
	<li>如何确认爬虫任务已经完成？</li>
</ol>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/sample_2_1497.png" style="height:287px; width:600px" /><img alt="" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/1200-1299/1242.Web%20Crawler%20Multithreaded/images/16e46559da0c446a?w=875&amp;h=418&amp;f=png&amp;s=43518" /></p>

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

<p><strong><img alt="" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/1200-1299/1242.Web%20Crawler%20Multithreaded/images/16e4657b399a5fd2?w=654&amp;h=431&amp;f=png&amp;s=33838" /><img alt="" src="./images/sample_3_1497.png" style="height:395px; width:530px" /></strong></p>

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
<strong>解释：</strong>startUrl 链接与其他页面不共享一个域名。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= urls.length &lt;= 1000</code></li>
	<li><code>1 &lt;= urls[i].length &lt;= 300</code></li>
	<li><code>startUrl</code>&nbsp;是&nbsp;<code>urls</code>&nbsp;中的一个。</li>
	<li>域名的长度必须为 1 到 63 个字符（包括点 <code>.</code> 在内），只能包含从 “a” 到 “z” 的 ASCII 字母和 “0” 到 “9” 的数字，以及中划线 “-”。</li>
	<li>域名开头和结尾不能是中划线 “-”。</li>
	<li>参考资料：<a href="https://en.wikipedia.org/wiki/Hostname#Restrictions_on_valid_hostnames">https://en.wikipedia.org/wiki/Hostname#Restrictions_on_valid_hostnames</a></li>
	<li>你可以假设路径都是不重复的。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 与单线程爬虫相同，只需收集与起点同主机的 URL；页面获取可以并行，真正要互斥的是「是否已访问」。
>
> 共享的已访问集合必须线程安全：某线程解析出新链接后，仅当主机相同且成功写入该集合时才交给其他工作线程。队列与集合共同保证每页至多抓取一次，域名过滤把搜索限制在同一主机。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> As in the single-thread crawler, we collect only same-host URLs. Fetches may run in parallel; the mutex is the visited set.
>
> That set must be thread-safe: after a worker parses a link, it hands the URL to other workers only if the host matches and the insert succeeds. The queue and the set together fetch each page at most once; the host filter keeps the crawl on one domain.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 startUrl 与线程池队列"]) --> A["提取目标主机名并加锁初始化 visited 集合"]
    A --> B["工作线程从队列取出 URL 并并发调用 getUrls"]
    B --> C{"外链属于同一主机?"}
    C -->|"否"| B
    C -->|"是"| D["获取互斥锁检查外链是否未访问"]
    D --> E{"确认未访问?"}
    E -->|"是"| F["写入 visited 并推送至任务队列"]
    E -->|"否"| B
    F --> Z(["队列清空后返回全部抓取 URL"])
```

## 代码实现 / Implementation

### Python

> 源码：[1242 Web Crawler Multithreaded.py](./1242%20Web%20Crawler%20Multithreaded.py)

```python
# @desc see:https://leetcode.com/problems/web-crawler-multithreaded/description/

# Time:  O(|V| + |E|)
# Space: O(|V|)

import threading
import Queue


# """
# This is HtmlParser's API interface.
# You should not implement it, or speculate about its implementation
# """
class HtmlParser(object):
   def getUrls(self, url):
       """
       :type url: str
       :rtype List[str]
       """
       pass


class Solution(object):
    NUMBER_OF_WORKERS = 8
    
    def __init__(self):
        self.__cv = threading.Condition()
        self.__q = Queue.Queue()

    def crawl(self, startUrl, htmlParser):
        """
        :type startUrl: str
        :type htmlParser: HtmlParser
        :rtype: List[str]
        """
        SCHEME = "http://"
        def hostname(url):
            pos = url.find('/', len(SCHEME))
            if pos == -1:
                return url
            return url[:pos]

        def worker(htmlParser, lookup):
            while True:
                from_url = self.__q.get()
                if from_url is None:
                    break
                name = hostname(from_url)
                for to_url in htmlParser.getUrls(from_url):
                    if name != hostname(to_url):
                        continue
                    with self.__cv:
                        if to_url not in lookup:
                           lookup.add(to_url)
                           self.__q.put(to_url)
                self.__q.task_done()

        workers = []
        self.__q = Queue.Queue()
        self.__q.put(startUrl)
        lookup = set([startUrl])
        for i in xrange(self.NUMBER_OF_WORKERS):
            t = threading.Thread(target=worker, args=(htmlParser, lookup))
            t.start()
            workers.append(t)
        self.__q.join()
        for t in workers:
            self.__q.put(None)
        for t in workers:
            t.join()
        return list(lookup)


# Time:  O(|V| + |E|)
# Space: O(|V|)
import threading
import collections


class Solution2(object):
    NUMBER_OF_WORKERS = 8
    
    def __init__(self):
        self.__cv = threading.Condition()
        self.__q = collections.deque()
        self.__working_count = 0

    def crawl(self, startUrl, htmlParser):
        """
        :type startUrl: str
        :type htmlParser: HtmlParser
        :rtype: List[str]
        """
        SCHEME = "http://"
        def hostname(url):
            pos = url.find('/', len(SCHEME))
            if pos == -1:
                return url
            return url[:pos]

        def worker(htmlParser, lookup):
            while True:
                with self.__cv:
                    while not self.__q:
                        self.__cv.wait()
                    from_url = self.__q.popleft()
                    if from_url is None:
                        break
                    self.__working_count += 1
                name = hostname(from_url)
                for to_url in htmlParser.getUrls(from_url):
                    if name != hostname(to_url):
                        continue
                    with self.__cv:
                        if to_url not in lookup:
                           lookup.add(to_url)
                           self.__q.append(to_url)
                           self.__cv.notifyAll()
                with self.__cv:
                    self.__working_count -= 1
                    if not self.__q and not self.__working_count:
                        self.__cv.notifyAll()

        workers = []
        self.__q = collections.deque([startUrl])
        lookup = set([startUrl])
        for i in xrange(self.NUMBER_OF_WORKERS):
            t = threading.Thread(target=worker, args=(htmlParser, lookup))
            t.start()
            workers.append(t)
        with self.__cv:
            while self.__q or self.__working_count:
                self.__cv.wait()
            for i in xrange(self.NUMBER_OF_WORKERS):
                self.__q.append(None)
            self.__cv.notifyAll()
        for t in workers:
            t.join()
        return list(lookup)
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #1242](https://leetcode.cn/problems/web-crawler-multithreaded/description/) · [LeetCode #1242](https://leetcode.com/problems/web-crawler-multithreaded/description/)。
