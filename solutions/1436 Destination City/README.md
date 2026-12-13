# [1436. 旅行终点站 (Destination City)](https://leetcode.cn/problems/destination-city/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/destination-city/description/) · [LeetCode 英文题面](https://leetcode.com/problems/destination-city/description/) | 源码：[JavaScript](./1436%20Destination%20City.js) · [Go](./1436%20Destination%20City.go) · [Rust](./1436%20Destination%20City.rs)

## 题目描述

<p>给你一份旅游线路图，该线路图中的旅行线路用数组 <code>paths</code> 表示，其中 <code>paths[i] = [cityA<sub>i</sub>, cityB<sub>i</sub>]</code> 表示该线路将会从 <code>cityA<sub>i</sub></code> 直接前往 <code>cityB<sub>i</sub></code> 。请你找出这次旅行的终点站，即没有任何可以通往其他城市的线路的城市<em>。</em></p>

<p>题目数据保证线路图会形成一条不存在循环的线路，因此恰有一个旅行终点站。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>paths = [["London","New York"],["New York","Lima"],["Lima","Sao Paulo"]]
<strong>输出：</strong>"Sao Paulo" 
<strong>解释：</strong>从 "London" 出发，最后抵达终点站 "Sao Paulo" 。本次旅行的路线是 "London" -&gt; "New York" -&gt; "Lima" -&gt; "Sao Paulo" 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>paths = [["B","C"],["D","B"],["C","A"]]
<strong>输出：</strong>"A"
<strong>解释：</strong>所有可能的线路是：
"D" -&gt; "B" -&gt; "C" -&gt; "A".&nbsp;
"B" -&gt; "C" -&gt; "A".&nbsp;
"C" -&gt; "A".&nbsp;
"A".&nbsp;
显然，旅行终点站是 "A" 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>paths = [["A","Z"]]
<strong>输出：</strong>"Z"
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= paths.length &lt;= 100</code></li>
	<li><code>paths[i].length == 2</code></li>
	<li><code>1 &lt;=&nbsp;cityA<sub>i</sub>.length,&nbsp;cityB<sub>i</sub>.length &lt;= 10</code></li>
	<li><code>cityA<sub>i&nbsp;</sub>!=&nbsp;cityB<sub>i</sub></code></li>
	<li>所有字符串均由大小写英文字母和空格字符组成。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 路径构成一条从某城出发、终点不再出发的链。 $n\le 100$，把所有起点放入集合，再找不在集合中的终点，即为唯一汇点。

根据题目描述，终点一定不会出现在所有 $\textit{cityA}$ 中，因此，我们可以先遍历一遍 $\textit{paths}$，将所有 $\textit{cityA}$ 放入一个集合 $s$ 中，然后再遍历一遍 $\textit{paths}$，找到不在 $s$ 中的 $\textit{cityB}$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为 $\textit{paths}$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> The paths form a chain that ends at a city with out-degree zero. $n\le 100$. Put every start city in a set and return the unique end city that is not in the set.

According to the problem description, the destination city will not appear in any of the $\textit{cityA}$. Therefore, we can first traverse the $\textit{paths}$ and put all $\textit{cityA}$ into a set $s$. Then, we traverse the $\textit{paths}$ again to find the $\textit{cityB}$ that is not in $s$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of $\textit{paths}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入路径列表 paths"]) --> A["初始化哈希集合 s"]
    A --> B["遍历每条路径 [cityA, cityB]，将起点 cityA 存入 s"]
    B --> C["再次遍历路径检查终点 cityB"]
    C --> D{"cityB 不在集合 s 中?"}
    D -->|"是"| E(["找到唯一汇点，返回 cityB"])
    D -->|"否"| C
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1436 Destination City.js](./1436%20Destination%20City.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/destination-city/description/
 */

/**
 * @param {string[][]} paths
 * @return {string}
 */
var destCity = function (paths) {
    const s = new Set(paths.map(([a, _]) => a));
    return paths.find(([_, b]) => !s.has(b))[1];
};
```

### Go

> 源码：[1436 Destination City.go](./1436%20Destination%20City.go)

```go
// @desc see:https://leetcode.com/problems/destination-city/description/

func destCity(paths [][]string) string {
	s := map[string]bool{}
	for _, p := range paths {
		s[p[0]] = true
	}
	for _, p := range paths {
		if !s[p[1]] {
			return p[1]
		}
	}
	return ""
}
```

### Rust

> 源码：[1436 Destination City.rs](./1436%20Destination%20City.rs)

```rust
// @desc see:https://leetcode.com/problems/destination-city/description/

use std::collections::HashSet;

impl Solution {
    pub fn dest_city(paths: Vec<Vec<String>>) -> String {
        let s = paths
            .iter()
            .map(|p| p[0].clone())
            .collect::<HashSet<String>>();
        paths.into_iter().find(|p| !s.contains(&p[1])).unwrap()[1].clone()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1436](https://leetcode.cn/problems/destination-city/description/) · [LeetCode #1436](https://leetcode.com/problems/destination-city/description/)。
