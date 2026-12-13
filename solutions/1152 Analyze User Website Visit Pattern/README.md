# [1152. 用户网站访问行为分析 (Analyze User Website Visit Pattern) 🔒](https://leetcode.cn/problems/analyze-user-website-visit-pattern/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`字符串`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/analyze-user-website-visit-pattern/description/) · [LeetCode 英文题面](https://leetcode.com/problems/analyze-user-website-visit-pattern/description/) | 源码：[JavaScript](./1152%20Analyze%20User%20Website%20Visit%20Pattern.js) · [Go](./1152%20Analyze%20User%20Website%20Visit%20Pattern.go) · [Rust](./1152%20Analyze%20User%20Website%20Visit%20Pattern.rs)

## 题目描述

<p>给定两个字符串数组&nbsp;<code>username</code>&nbsp;和&nbsp;<code>website</code>&nbsp;和一个整数数组&nbsp;<code>timestamp</code>&nbsp;。给定的数组长度相同，其中元组&nbsp;<code>[username[i], website[i], timestamp[i]]</code>&nbsp;表示用户&nbsp;<code>username[i]</code>&nbsp;在时间&nbsp;<code>timestamp[i]</code>&nbsp;访问了网站&nbsp;<code>website[i]</code>&nbsp;。</p>

<p><strong>访问模式</strong> 是包含三个网站的列表(不一定是完全不同的)。</p>

<ul>
	<li>例如，<code>["home"， "away"， "love"]</code>， <code>["leetcode"， "love"， "leetcode"]</code>，和 <code>["luffy"， "luffy"， "luffy"]</code> 都是模式。</li>
</ul>

<p>一种&nbsp;<strong>访问</strong><strong>模式</strong> 的 <strong>得分</strong> 是访问该模式中所有网站的用户数量，这些网站在该模式中出现的顺序相同。</p>

<ul>
	<li>例如，如果模式是 <code>[“home”，“away”，“love”] </code>，那么分数就是用户数量 <code>x</code> , <code>x</code> 访问了 “<code>home”</code> ，然后访问了 <code>“away”</code> ，然后访问了 <code>“love” </code>。</li>
	<li>同样，如果模式是 <code>["leetcode"， "love"， "leetcode"]</code> ，那么分数就是用户数量&nbsp;<code>x</code>&nbsp;，使得 <code>x</code> 访问了<code>"leetcode"</code>，然后访问了 <code>"love"</code> ，之后又访问了 <code>"leetcode"</code> 。</li>
	<li>另外，如果模式是 <code>[“luffy”，“luffy”，“luffy”]</code>&nbsp;，那么分数就是用户数量 <code>x</code> ，使得&nbsp;<code>x</code> 就可以在不同的时间戳上访问 <code>“luffy”</code> 三次。</li>
</ul>

<p>返回<em> <strong>得分</strong> 最大的 <strong>访问</strong><strong>模式</strong></em> 。如果有多个访问模式具有相同的最大分数，则返回字典序最小的。</p>

<p>请注意，模式中的网站不需要连续访问，只需按照模式中出现的顺序访问即可。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>username = ["joe","joe","joe","james","james","james","james","mary","mary","mary"], timestamp = [1,2,3,4,5,6,7,8,9,10], website = ["home","about","career","home","cart","maps","home","home","about","career"]
<strong>输出：</strong>["home","about","career"]
<strong>解释：</strong>本例中的元组是:
["joe","home",1],["joe","about",2],["joe","career",3],["james","home",4],["james","cart",5],["james","maps",6],["james","home",7],["mary","home",8],["mary","about",9] 和 ["mary","career",10]。
模式 ("home", "about", "career") 的得分为 2（joe 和 mary）。
模式 ("home", "cart", "maps") 的得分为 1 (james).
模式 ("home", "cart", "home") 的得分为 1 (james).
模式 ("home", "maps", "home") 的得分为 1 (james).
模式 ("cart", "maps", "home") 的得分为 1 (james).
模式 ("home", "home", "home") 的得分为 0(没有用户访问过 home 3次)。</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入:</strong> username = ["ua","ua","ua","ub","ub","ub"], timestamp = [1,2,3,4,5,6], website = ["a","b","a","a","b","c"]
<strong>输出:</strong> ["a","b","a"]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= username.length &lt;= 50</code></li>
	<li><code>1 &lt;= username[i].length &lt;= 10</code></li>
	<li><code>timestamp.length == username.length</code></li>
	<li><code>1 &lt;= timestamp[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>website.length == username.length</code></li>
	<li><code>1 &lt;= website[i].length &lt;= 10</code></li>
	<li><code>username[i]</code> 和&nbsp;<code>website[i]</code>&nbsp;都只含小写字符</li>
	<li>它保证至少有一个用户访问了至少三个网站</li>
	<li>所有元组&nbsp;<code>[username[i]， timestamp[i]， website[i]</code>&nbsp;均<strong>&nbsp;不重复</strong></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 排序

> **思考**
>
> 模式按时间顺序的三元组计，同一用户的相同三元组只贡献一次，再在用户间累加。先按时间排序并按用户收集访问序列，对每人枚举有序三下标得到去重三元组，用计数器统计后按次数降序、字典序升序取第一条。

我们先用哈希表 $d$ 记录每个用户访问的网站，然后遍历 $d$，对于每个用户，我们枚举其访问的所有三元组，统计去重三元组的出现次数，最后遍历所有三元组，返回出现次数最多的、字典序最小的三元组。

时间复杂度 $O(n^3)$，空间复杂度 $O(n^3)$。其中 $n$ 是 $\textit{username}$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table + Sorting

> **Thinking**
>
> A pattern is a time-ordered triple; a user contributes each distinct triple once. Sort by time, group sites by user, enumerate increasing index triples into a set, then count across users and pick the max frequency, breaking ties lexicographically.

First, we use a hash table $d$ to record the websites each user visits. Then we traverse $d$. For each user, we enumerate all the triplets they visited, count the occurrence of distinct triplets, and finally traverse all triplets, returning the one with the highest occurrence and the smallest lexicographic order.

The time complexity is $O(n^3)$, and the space complexity is $O(n^3)$, where $n$ is the length of $\textit{username}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入访问记录 username, timestamp, website"]) --> A["按时间戳升序排列并按用户收集访问序列"]
    A --> B["对每位用户枚举有序三元组并 Set 去重"]
    B --> C["全局哈希表累加各三元组出现用户数"]
    C --> D["选出频次最高且字典序最小的三元组"]
    D --> Z(["返回目标三元组列表"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1152 Analyze User Website Visit Pattern.js](./1152%20Analyze%20User%20Website%20Visit%20Pattern.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/analyze-user-website-visit-pattern/description/
 */

/**
 * @param {string[]} username
 * @param {number[]} timestamp
 * @param {string[]} website
 * @return {string[]}
 */
var mostVisitedPattern = function(username, timestamp, website) {
  const visitData = username.map((user, i) => ({
    user,
    time: timestamp[i],
    site: website[i]
  }));

  visitData.sort((a, b) => a.time - b.time);

  const userVisits = new Map();

  for (const visit of visitData) {
    if (!userVisits.has(visit.user)) {
      userVisits.set(visit.user, []);
    }
    userVisits.get(visit.user).push(visit.site);
  }

  const patternCounts = new Map();

  for (const [user, sites] of userVisits) {
    if (sites.length < 3) continue;

    const userPatterns = new Set();

    for (let i = 0; i < sites.length - 2; i++) {
      for (let j = i + 1; j < sites.length - 1; j++) {
        for (let k = j + 1; k < sites.length; k++) {
          const pattern = [sites[i], sites[j], sites[k]].join(',');
          userPatterns.add(pattern);
        }
      }
    }

    for (const pattern of userPatterns) {
      patternCounts.set(pattern, (patternCounts.get(pattern) || 0) + 1);
    }
  }

  let maxCount = 0;
  let bestPattern = '';

  for (const [pattern, count] of patternCounts) {
    if (count > maxCount || (count === maxCount && pattern < bestPattern)) {
      maxCount = count;
      bestPattern = pattern;
    }
  }

  return bestPattern.split(',');
};
```

### Go

> 源码：[1152 Analyze User Website Visit Pattern.go](./1152%20Analyze%20User%20Website%20Visit%20Pattern.go)

```go
// @desc see:https://leetcode.com/problems/analyze-user-website-visit-pattern/description/

func mostVisitedPattern(username []string, timestamp []int, website []string) []string {
	d := map[string][]pair{}
	for i, user := range username {
		ts := timestamp[i]
		site := website[i]
		d[user] = append(d[user], pair{ts, site})
	}
	cnt := map[string]int{}
	for _, sites := range d {
		m := len(sites)
		s := map[string]bool{}
		if m > 2 {
			sort.Slice(sites, func(i, j int) bool { return sites[i].ts < sites[j].ts })
			for i := 0; i < m-2; i++ {
				for j := i + 1; j < m-1; j++ {
					for k := j + 1; k < m; k++ {
						s[sites[i].site+","+sites[j].site+","+sites[k].site] = true
					}
				}
			}
		}
		for t := range s {
			cnt[t]++
		}
	}
	mx, t := 0, ""
	for p, v := range cnt {
		if mx < v || (mx == v && p < t) {
			mx = v
			t = p
		}
	}
	return strings.Split(t, ",")
}

type pair struct {
	ts   int
	site string
}
```

### Rust

> 源码：[1152 Analyze User Website Visit Pattern.rs](./1152%20Analyze%20User%20Website%20Visit%20Pattern.rs)

```rust
// @desc see:https://leetcode.com/problems/analyze-user-website-visit-pattern/description/

use std::collections::HashMap;
use std::collections::HashSet;

type Sequence = (String, String, String);

impl Solution {
    pub fn most_visited_pattern(
        mut username: Vec<String>,
        mut timestamp: Vec<i32>,
        mut website: Vec<String>,
    ) -> Vec<String> {
        let mut hm: HashMap<String, Vec<(i32, String)>> = HashMap::new();
        let mut sequences: HashMap<Sequence, HashSet<String>> = HashMap::new();
        while let (Some(u), Some(t), Some(w)) = (username.pop(), timestamp.pop(), website.pop()) {
            hm.entry(u).or_default().push((t, w));
        }
        for (u, p) in hm.iter_mut() {
            p.sort_unstable_by_key(|p| p.0);
            let n = p.len();
            for i in 0..n {
                for j in i + 1..n {
                    for k in j + 1..n {
                        let sequence = (p[i].1.to_string(), p[j].1.to_string(), p[k].1.to_string());
                        sequences.entry(sequence).or_default().insert(u.to_string());
                    }
                }
            }
        }
        let mut max = 0;
        let mut res = ("".to_string(), "".to_string(), "".to_string());
        for (sequence, hs) in sequences {
            if hs.len() > max {
                max = hs.len();
                res = sequence;
            } else if hs.len() == max && sequence < res {
                res = sequence;
            }
        }
        vec![res.0, res.1, res.2]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #1152](https://leetcode.cn/problems/analyze-user-website-visit-pattern/description/) · [LeetCode #1152](https://leetcode.com/problems/analyze-user-website-visit-pattern/description/)。
