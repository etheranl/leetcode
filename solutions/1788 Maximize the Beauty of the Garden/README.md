# [1788. 最大化花园的美观度 (Maximize the Beauty of the Garden) 🔒](https://leetcode.cn/problems/maximize-the-beauty-of-the-garden/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`哈希表`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/maximize-the-beauty-of-the-garden/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximize-the-beauty-of-the-garden/description/) | 源码：[JavaScript](./1788%20Maximize%20the%20Beauty%20of%20the%20Garden.js) · [Go](./1788%20Maximize%20the%20Beauty%20of%20the%20Garden.go) · [Rust](./1788%20Maximize%20the%20Beauty%20of%20the%20Garden.rs)

## 题目描述

<p>有一个花园，有&nbsp;<code>n</code>&nbsp;朵花，这些花都有一个用整数表示的美观度。这些花被种在一条线上。给定一个长度为 <code>n</code> 的整数类型数组&nbsp;<code>flowers</code>&nbsp;，每一个&nbsp;<code>flowers[i]</code>&nbsp;表示第&nbsp;<code>i</code>&nbsp;朵花的美观度。</p>

<p>一个花园满足下列条件时，该花园是<strong>有效</strong>的。</p>

<ul>
	<li>花园中至少包含两朵花。</li>
	<li>第一朵花和最后一朵花的美观度相同。</li>
</ul>

<p>作为一个被钦定的园丁，你可以从花园中<strong>去除</strong>任意朵花（也可以不去除任意一朵）。你想要通过一种方法移除某些花朵，使得剩下的花园变得<strong>有效</strong>。花园的美观度是其中所有剩余的花朵美观度之和。</p>

<p>返回你去除了任意朵花（也可以不去除任意一朵）之后形成的<strong>有效</strong>花园中最大可能的美观度。</p>

<p>&nbsp;</p>

<p><b class="example">示例 1：</b></p>

<pre>
<strong>输入:</strong> flowers = [1,2,3,1,2]
<strong>输出:</strong> 8
<strong>解释:</strong> 你可以修整为有效花园 [2,3,1,2] 来达到总美观度 2 + 3 + 1 + 2 = 8。</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入:</strong> flowers = [100,1,1,-3,1]
<strong>输出:</strong> 3
<strong>解释:</strong> 你可以修整为有效花园 [1,1,1] 来达到总美观度 1 + 1 + 1 = 3。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<strong>输入:</strong> flowers = [-1,-2,0,-1]
<strong>输出:</strong> -2
<strong>解释:</strong> 你可以修整为有效花园 [-1,-1] 来达到总美观度 -1 + -1 = -2。
</pre>

<p>&nbsp;</p>

<p><b>提示：</b></p>

<ul>
	<li><code>2 &lt;= flowers.length &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>4</sup> &lt;= flowers[i] &lt;= 10<sup>4</sup></code></li>
	<li>去除一些花朵（可能没有）后，是有可能形成一个有效花园的。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 前缀和

> **思考**
>
> 有效花园两端花色相同，中间可删负值花。枚举左右同色端点，中间正数应全部保留。
>
> 哈希表记下每种美观度首次出现的位置，前缀和只累加正数。再次遇到 $v$ 时，用「两端各计一次 $v$、中间取正前缀和」更新答案。

我们用哈希表 $d$ 记录每个美观度第一次出现的位置，用前缀和数组 $s$ 记录当前位置之前的美观度之和。如果一个美观度 $v$ 在位置 $i$ 和 $j$ 出现过（其中 $i \lt j$），那么我们可以得到一个有效的花园 $[i+1,j]$，其美观度为 $s[i] - s[j + 1] + v \times 2$，我们用这个值更新答案。否则，我们将当前美观度所在的位置 $i$ 记录到哈希表 $d$ 中。接下来，我们更新前缀和，如果美观度 $v$ 为负数，我们将其视为 $0$。

遍历完所有的美观度之后，我们就可以得到答案。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为花朵的数量。

## Solution Explanation (English)

### Solution 1: Hash Table + Prefix Sum

> **Thinking**
>
> A valid garden has equal endpoint beauties; negative flowers in the middle may be dropped. For each pair of equal ends, keep every positive flower between them.
>
> A map stores the first index of each beauty; the prefix sum adds only positives. On seeing $v$ again, score two copies of $v$ plus the positive prefix between them.

We use a hash table $d$ to record the first occurrence of each aesthetic value, and a prefix sum array $s$ to record the sum of the aesthetic values before the current position. If an aesthetic value $v$ appears at positions $i$ and $j$ (where $i \lt j$), then we can get a valid garden $[i+1,j]$, whose aesthetic value is $s[i] - s[j + 1] + v \times 2$. We use this value to update the answer. Otherwise, we record the current position $i$ of the aesthetic value in the hash table $d$. Next, we update the prefix sum. If the aesthetic value $v$ is negative, we treat it as $0$.

After traversing all the aesthetic values, we can get the answer.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of flowers.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入花朵美观度数组 flowers"]) --> A["初始化正数前缀和 s 与首次下标哈希表 d"]
    A --> B["从左到右遍历花朵 v = flowers[i]"]
    B --> C{"哈希表 d 中已存在 v?"}
    C -->|"是"| D["用 s[i] - s[d[v]+1] + 2*v 更新最大美观度 ans"]
    C -->|"否"| E["记录首次位置 d[v] = i"]
    D --> F["仅累加正贡献: s[i+1] = s[i] + max(v, 0)"]
    E --> F
    F --> Z(["遍历结束返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1788 Maximize the Beauty of the Garden.js](./1788%20Maximize%20the%20Beauty%20of%20the%20Garden.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximize-the-beauty-of-the-garden/description/
 */

function maximumBeauty(flowers) {
    const n = flowers.length;
    const s = Array(n + 1).fill(0);
    const d = new Map();
    let ans = -Infinity;
    for(let i = 0; i < n; ++i){
        const v = flowers[i];
        if (d.has(v)) {
            ans = Math.max(ans, s[i] - s[d.get(v) + 1] + v * 2);
        } else {
            d.set(v, i);
        }
        s[i + 1] = s[i] + Math.max(v, 0);
    }
    return ans;
}
```

### Go

> 源码：[1788 Maximize the Beauty of the Garden.go](./1788%20Maximize%20the%20Beauty%20of%20the%20Garden.go)

```go
// @desc see:https://leetcode.com/problems/maximize-the-beauty-of-the-garden/description/

func maximumBeauty(flowers []int) int {
	n := len(flowers)
	s := make([]int, n+1)
	d := map[int]int{}
	ans := math.MinInt32
	for i, v := range flowers {
		if j, ok := d[v]; ok {
			ans = max(ans, s[i]-s[j+1]+v*2)
		} else {
			d[v] = i
		}
		s[i+1] = s[i] + max(v, 0)
	}
	return ans
}
```

### Rust

> 源码：[1788 Maximize the Beauty of the Garden.rs](./1788%20Maximize%20the%20Beauty%20of%20the%20Garden.rs)

```rust
// @desc see:https://leetcode.com/problems/maximize-the-beauty-of-the-garden/description/

use std::collections::HashMap;

impl Solution {
    pub fn maximum_beauty(flowers: Vec<i32>) -> i32 {
        let mut s = vec![0; flowers.len() + 1];
        let mut d = HashMap::new();
        let mut ans = i32::MIN;

        for (i, &v) in flowers.iter().enumerate() {
            if let Some(&j) = d.get(&v) {
                ans = ans.max(s[i] - s[j + 1] + v * 2);
            } else {
                d.insert(v, i);
            }
            s[i + 1] = s[i] + v.max(0);
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1788](https://leetcode.cn/problems/maximize-the-beauty-of-the-garden/description/) · [LeetCode #1788](https://leetcode.com/problems/maximize-the-beauty-of-the-garden/description/)。
