# [1257. 最小公共区域 (Smallest Common Region) 🔒](https://leetcode.cn/problems/smallest-common-region/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`广度优先搜索`、`数组`、`哈希表`、`字符串`、`最近公共祖先`
>
> [力扣中文题面](https://leetcode.cn/problems/smallest-common-region/description/) · [LeetCode 英文题面](https://leetcode.com/problems/smallest-common-region/description/) | 源码：[JavaScript](./1257%20Smallest%20Common%20Region.js) · [Go](./1257%20Smallest%20Common%20Region.go) · [Rust](./1257%20Smallest%20Common%20Region.rs)

## 题目描述

<p>给你一些区域列表&nbsp;<code>regions</code> ，每个列表的第一个区域都&nbsp;<strong>直接</strong> 包含这个列表内所有其他区域。</p>

<p>如果一个区域 <code>x</code> 直接包含区域 <code>y</code>，并且区域 <code>y</code> 直接包含区域 <code>z</code>，那么说区域 <code>x</code> <strong>间接</strong> 包含区域 <code>z</code>。请注意，区域 <code>x</code> 也 <strong>间接</strong> 包含所有在 <code>y</code> 中 <strong>间接</strong> 包含的区域。</p>

<p>很自然地，如果区域&nbsp;<code>x</code> 包含区域&nbsp;<code>y</code> ，那么区域&nbsp;<code>x</code> &nbsp;比区域&nbsp;<code>y</code> 大。同时根据定义，区域&nbsp;<code>x</code> 包含自身。</p>

<p>给定两个区域&nbsp;<code>region1</code>&nbsp;和&nbsp;<code>region2</code> ，找到同时包含这两个区域的&nbsp;<strong>最小&nbsp;</strong>区域。</p>

<p>数据同样保证最小区域一定存在。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：
</strong>regions = [["Earth","North America","South America"],
["North America","United States","Canada"],
["United States","New York","Boston"],
["Canada","Ontario","Quebec"],
["South America","Brazil"]],
region1 = "Quebec",
region2 = "New York"
<strong>输出：</strong>"North America"
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>regions = [["Earth", "North America", "South America"],["North America", "United States", "Canada"],["United States", "New York", "Boston"],["Canada", "Ontario", "Quebec"],["South America", "Brazil"]], region1 = "Canada", region2 = "South America"
<b>输出：</b>"Earth"
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= regions.length &lt;= 10<sup>4</sup></code></li>
	<li><code>2 &lt;= regions[i].length &lt;= 20</code></li>
	<li><code>1 &lt;= regions[i][j].length, region1.length, region2.length &lt;= 20</code></li>
	<li><code>region1 != region2</code></li>
	<li><code>regions[i][j]</code>，<code>region1</code>&nbsp;和&nbsp;<code>region2</code> 由英语字母组成。</li>
	<li>输入保证存在一个区域直接或间接包含所有其他区域。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 区域形成树，求两区域的最近公共祖先。 $n \le 10^4$，反复向上跳可以接受。子到父的映射由每条区域列表的首元素给出。
>
> 从 $\textit{region1}$ 走到根，路径放入集合；再从 $\textit{region2}$ 向上，第一个落在集合中的节点即为所求。哈希表存父指针，集合判定首次相交。

我们可以用一个哈希表 $g$ 来存储每个区域的父区域，然后从 $\textit{region1}$ 开始，不断向上找到所有的父区域，直到根区域，将这些区域放入集合 $s$ 中。然后从 $\textit{region2}$ 开始，不断向上找到第一个在 $s$ 中的区域，即为最小公共区域。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为区域列表 $\textit{regions}$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> Regions form a tree; we want the LCA of two regions. $n \le 10^4$ allows walking to the root. The parent of each child is the first name in its region list.
>
> Walk from $\textit{region1}$ to the root into a set; walk from $\textit{region2}$ until the first hit. The map stores parents; the set detects the first intersection.

We can use a hash table $g$ to store the parent region of each region. Then, starting from $\textit{region1}$, we keep moving upwards to find all its parent regions until the root region, and store these regions in the set $s$. Next, starting from $\textit{region2}$, we keep moving upwards to find the first region that is in the set $s$, which is the smallest common region.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the region list $\textit{regions}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入区域列表 regions 与 region1, region2"]) --> A["用哈希表 g 建立子区域到父区域的映射"]
    A --> B["从 region1 沿父指针上溯至根，路径存入集合 s"]
    B --> C["从 region2 沿父指针逐步上溯"]
    C --> D{"当前区域已存在于集合 s?"}
    D -->|"是"| Z(["返回首个交汇的最小公共区域"])
    D -->|"否"| C
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1257 Smallest Common Region.js](./1257%20Smallest%20Common%20Region.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/smallest-common-region/description/
 */

function findSmallestRegion(regions, region1, region2) {
    const g = {};
    for (const r of regions){
        const x = r[0];
        for (const y of r.slice(1)){
            g[y] = x;
        }
    }
    const s = new Set();
    for(let x = region1; x !== undefined; x = g[x]){
        s.add(x);
    }
    let x = region2;
    while(g[x] !== undefined && !s.has(x)){
        x = g[x];
    }
    return x;
}
```

### Go

> 源码：[1257 Smallest Common Region.go](./1257%20Smallest%20Common%20Region.go)

```go
// @desc see:https://leetcode.com/problems/smallest-common-region/description/

func findSmallestRegion(regions [][]string, region1 string, region2 string) string {
	g := make(map[string]string)

	for _, r := range regions {
		x := r[0]
		for _, y := range r[1:] {
			g[y] = x
		}
	}

	s := make(map[string]bool)
	for x := region1; x != ""; x = g[x] {
		s[x] = true
	}

	x := region2
	for g[x] != "" && !s[x] {
		x = g[x]
	}

	return x
}
```

### Rust

> 源码：[1257 Smallest Common Region.rs](./1257%20Smallest%20Common%20Region.rs)

```rust
// @desc see:https://leetcode.com/problems/smallest-common-region/description/

use std::collections::{HashMap, HashSet};

impl Solution {
    pub fn find_smallest_region(
        regions: Vec<Vec<String>>,
        region1: String,
        region2: String,
    ) -> String {
        let mut g: HashMap<String, String> = HashMap::new();

        for r in &regions {
            let x = &r[0];
            for y in &r[1..] {
                g.insert(y.clone(), x.clone());
            }
        }

        let mut s: HashSet<String> = HashSet::new();
        let mut x = Some(region1);
        while let Some(region) = x {
            s.insert(region.clone());
            x = g.get(&region).cloned();
        }

        let mut x = Some(region2);
        while let Some(region) = x {
            if s.contains(&region) {
                return region;
            }
            x = g.get(&region).cloned();
        }

        String::new()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1257](https://leetcode.cn/problems/smallest-common-region/description/) · [LeetCode #1257](https://leetcode.com/problems/smallest-common-region/description/)。
