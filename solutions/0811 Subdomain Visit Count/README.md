# [811. 子域名访问计数 (Subdomain Visit Count)](https://leetcode.cn/problems/subdomain-visit-count/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`字符串`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/subdomain-visit-count/description/) · [LeetCode 英文题面](https://leetcode.com/problems/subdomain-visit-count/description/) | 源码：[JavaScript](./811%20Subdomain%20Visit%20Count.js) · [Go](./811%20Subdomain%20Visit%20Count.go) · [Rust](./811%20Subdomain%20Visit%20Count.rs)

## 题目描述

<p>网站域名 <code>"discuss.leetcode.com"</code> 由多个子域名组成。顶级域名为 <code>"com"</code> ，二级域名为 <code>"leetcode.com"</code> ，最低一级为 <code>"discuss.leetcode.com"</code> 。当访问域名 <code>"discuss.leetcode.com"</code> 时，同时也会隐式访问其父域名 <code>"leetcode.com" </code>以及 <code>"com"</code> 。</p>

<p><strong>计数配对域名</strong> 是遵循 <code>"rep d1.d2.d3"</code> 或 <code>"rep d1.d2"</code> 格式的一个域名表示，其中 <code>rep</code> 表示访问域名的次数，<code>d1.d2.d3</code> 为域名本身。</p>

<ul>
	<li>例如，<code>"9001 discuss.leetcode.com"</code> 就是一个 <strong>计数配对域名</strong> ，表示 <code>discuss.leetcode.com</code> 被访问了 <code>9001</code> 次。</li>
</ul>

<p>给你一个<strong> 计数配对域名 </strong>组成的数组 <code>cpdomains</code> ，解析得到输入中每个子域名对应的&nbsp;<strong>计数配对域名</strong> ，并以数组形式返回。可以按 <strong>任意顺序</strong> 返回答案。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>cpdomains = ["9001 discuss.leetcode.com"]
<strong>输出：</strong>["9001 leetcode.com","9001 discuss.leetcode.com","9001 com"]
<strong>解释：</strong>例子中仅包含一个网站域名："discuss.leetcode.com"。
按照前文描述，子域名 "leetcode.com" 和 "com" 都会被访问，所以它们都被访问了 9001 次。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>cpdomains = ["900 google.mail.com", "50 yahoo.com", "1 intel.mail.com", "5 wiki.org"]
<strong>输出：</strong>["901 mail.com","50 yahoo.com","900 google.mail.com","5 wiki.org","5 org","1 intel.mail.com","951 com"]
<strong>解释：</strong>按照前文描述，会访问 "google.mail.com" 900 次，"yahoo.com" 50 次，"intel.mail.com" 1 次，"wiki.org" 5 次。
而对于父域名，会访问 "mail.com" 900 + 1 = 901 次，"com" 900 + 50 + 1 = 951 次，和 "org" 5 次。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= cpdomain.length &lt;= 100</code></li>
	<li><code>1 &lt;= cpdomain[i].length &lt;= 100</code></li>
	<li><code>cpdomain[i]</code> 会遵循 <code>"rep<sub>i</sub> d1<sub>i</sub>.d2<sub>i</sub>.d3<sub>i</sub>"</code> 或 <code>"rep<sub>i</sub> d1<sub>i</sub>.d2<sub>i</sub>"</code> 格式</li>
	<li><code>rep<sub>i</sub></code> 是范围 <code>[1, 10<sup>4</sup>]</code> 内的一个整数</li>
	<li><code>d1<sub>i</sub></code>、<code>d2<sub>i</sub></code> 和 <code>d3<sub>i</sub></code> 由小写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 一条计数记录要同时累加到自身及其所有上级域名。记录条数与串长均不超过 $100$，按点号拆分即可。
>
> 扫描每个空格或点号后的后缀，把访问次数加到该后缀上，最后把计数表格式化输出。

我们用哈希表 `cnt` 存储每个域名（子域名）对应的访问次数。

然后遍历数组，对于每个域名，我们将其拆分为子域名，然后更新哈希表 `cnt` 中对应的访问次数。

最后，我们将哈希表中的键值对转换为数组，即可得到答案。

时间复杂度 $O(L)$，空间复杂度 $O(L)$。其中 $L$ 是数组 $\textit{cpdomains}$ 中所有域名的长度之和。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each count must be added to the domain and every parent domain. There are at most $100$ short records, so splitting on dots is enough.
>
> For every suffix after a space or a dot, add the visit count. Format the counter as the required strings.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入计数域名列表 cpdomains"]) --> A["初始化域名计数哈希表 map"]
    A --> B["按空格拆出访问次数 count 与完整域名"]
    B --> C["按点号拆分提取当前域名与所有上级后缀"]
    C --> D["将 count 累加至 map 对应子域名"]
    D --> E{"所有记录处理完毕?"}
    E -->|"否"| B
    E -->|"是"| Z(["格式化 map 为 次数 域名 数组返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[811 Subdomain Visit Count.js](./811%20Subdomain%20Visit%20Count.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/subdomain-visit-count/description/
 */

/**
 * @param {string[]} cpdomains
 * @return {string[]}
 */
var subdomainVisits = function(cpdomains) {
  const domainCount = new Map();

  for (const cpdomain of cpdomains) {
    const [countStr, domain] = cpdomain.split(' ');
    const count = parseInt(countStr);
    const subdomains = getSubdomains(domain);

    for (const subdomain of subdomains) {
      domainCount.set(subdomain, (domainCount.get(subdomain) || 0) + count);
    }
  }

  const result = [];
  for (const [domain, count] of domainCount) {
    result.push(`${count} ${domain}`);
  }

  return result;
};

function getSubdomains(domain) {
  const parts = domain.split('.');
  const subdomains = [];

  for (let i = 0; i < parts.length; i++) {
    subdomains.push(parts.slice(i).join('.'));
  }

  return subdomains;
}
```

### Go

> 源码：[811 Subdomain Visit Count.go](./811%20Subdomain%20Visit%20Count.go)

```go
// @desc see:https://leetcode.com/problems/subdomain-visit-count/description/

func subdomainVisits(cpdomains []string) []string {
	cnt := map[string]int{}
	for _, s := range cpdomains {
		i := strings.IndexByte(s, ' ')
		v, _ := strconv.Atoi(s[:i])
		for ; i < len(s); i++ {
			if s[i] == ' ' || s[i] == '.' {
				cnt[s[i+1:]] += v
			}
		}
	}
	ans := make([]string, 0, len(cnt))
	for s, v := range cnt {
		ans = append(ans, strconv.Itoa(v)+" "+s)
	}
	return ans
}
```

### Rust

> 源码：[811 Subdomain Visit Count.rs](./811%20Subdomain%20Visit%20Count.rs)

```rust
// @desc see:https://leetcode.com/problems/subdomain-visit-count/description/

use std::collections::HashMap;

impl Solution {
    pub fn subdomain_visits(cpdomains: Vec<String>) -> Vec<String> {
        let mut counts = HashMap::new();

        for cpdomain in &cpdomains {
            let split = cpdomain.find(' ').unwrap();
            let count = cpdomain[..split].parse::<u32>().unwrap();
            let mut domain = &cpdomain[split + 1..];

            loop {
                counts.entry(domain).and_modify(|c| *c += count).or_insert(count);

                if let Some(i) = domain.find('.') {
                    domain = &domain[i + 1..];
                } else {
                    break;
                }
            }
        }

        counts
            .into_iter()
            .map(|(domain, count)| format!("{count} {domain}"))
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #811](https://leetcode.cn/problems/subdomain-visit-count/description/) · [LeetCode #811](https://leetcode.com/problems/subdomain-visit-count/description/)。
