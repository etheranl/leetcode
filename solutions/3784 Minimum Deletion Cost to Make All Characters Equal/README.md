# [3784. 使所有字符相等的最小删除代价 (Minimum Deletion Cost to Make All Characters Equal)](https://leetcode.cn/problems/minimum-deletion-cost-to-make-all-characters-equal/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`字符串`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-deletion-cost-to-make-all-characters-equal/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-deletion-cost-to-make-all-characters-equal/description/) | 源码：[JavaScript](./3784%20Minimum%20Deletion%20Cost%20to%20Make%20All%20Characters%20Equal.js) · [Go](./3784%20Minimum%20Deletion%20Cost%20to%20Make%20All%20Characters%20Equal.go) · [Rust](./3784%20Minimum%20Deletion%20Cost%20to%20Make%20All%20Characters%20Equal.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的字符串 <code>s</code> 和一个整数数组 <code>cost</code>，其中 <code>cost[i]</code> 表示&nbsp;<strong>删除</strong>&nbsp;字符串 <code>s</code> 中第 <code>i</code> 个字符的代价。</p>

<p>你可以从字符串 <code>s</code> 中删除任意数量的字符（也可以不删除），使得最终的字符串<strong>&nbsp;非空</strong>&nbsp;且由<strong>&nbsp;相同</strong>&nbsp;字符组成。</p>

<p>返回实现上述目标所需的<strong>&nbsp;最小</strong>&nbsp;总删除代价。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "aabaac", cost = [1,2,3,4,1,10]</span></p>

<p><strong>输出：</strong> <span class="example-io">11</span></p>

<p><strong>解释：</strong></p>

<p>删除索引为 0、1、2、3 和 4 的字符后，字符串变为 <code>"c"</code>，它由相同的字符组成，总删除代价为：<code>cost[0] + cost[1] + cost[2] + cost[3] + cost[4] = 1 + 2 + 3 + 4 + 1 = 11</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "abc", cost = [10,5,8]</span></p>

<p><strong>输出：</strong> <span class="example-io">13</span></p>

<p><strong>解释：</strong></p>

<p>删除索引为 1 和 2 的字符后，字符串变为 <code>"a"</code>，它由相同的字符组成，总删除代价为：<code>cost[1] + cost[2] = 5 + 8 = 13</code>。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "zzzzz", cost = [67,67,67,67,67]</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>字符串 <code>s</code> 中的所有字符都相同，因此不需要删除字符，删除代价为 0。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == s.length == cost.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= cost[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>s</code> 仅由小写英文字母组成。</li>
</ul>

## 解题思路（中文）

### 方法一：分组 + 枚举

> **思考**
>
> 最终必须留下同一种字符且非空，等价于删光其余字符。每种字符的保留代价是总删除代价减去该字符自身代价和，取最小者。

我们计算字符串中每个字符的删除代价总和，并将其存储在哈希表 $g$ 中，其中键为字符，值为对应的删除代价总和。我们还计算删除所有字符的总代价 $\textit{tot}$。

接下来，我们遍历哈希表 $g$，对于每个字符 $c$，计算保留该字符所需的最小删除代价，即 $\textit{tot} - g[c]$。最终答案为所有字符对应的最小删除代价中的最小值。

时间复杂度 $O(n)$，空间复杂度 $O(|\Sigma|)$。其中 $n$ 是字符串 $s$ 的长度，而 $\Sigma$ 是字符串中不同字符的集合。

## Solution Explanation (English)

### Solution 1: Grouping + Enumeration

> **Thinking**
>
> The leftover string must be nonempty and monochromatic, i.e. we delete every other character. The cost of keeping letter $c$ is the total cost minus the cost of all $c$s; we take the minimum over $c$.

We calculate the total deletion cost for each character in the string and store it in a hash table $g$, where the key is the character and the value is the corresponding total deletion cost. We also calculate the total cost $\textit{tot}$ of deleting all characters.

Next, we iterate through the hash table $g$. For each character $c$, we calculate the minimum deletion cost required to keep that character, which is $\textit{tot} - g[c]$. The final answer is the minimum of all the minimum deletion costs corresponding to each character.

The time complexity is $O(n)$, and the space complexity is $O(|\Sigma|)$, where $n$ is the length of the string $s$, and $\Sigma$ is the set of distinct characters in the string.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与代价数组 cost"]) --> A["初始化总代价 tot = 0 与字符代价表 g"]
    A --> B["遍历字符累加 tot 并更新 g[s[i]] += cost[i]"]
    B --> C["初始化答案 ans = tot"]
    C --> D["枚举 g 中每种保留字符的代价和 v"]
    D --> E["更新最小删除代价 ans = min(ans, tot - v)"]
    E --> D
    D -->|"枚举完成"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3784 Minimum Deletion Cost to Make All Characters Equal.js](./3784%20Minimum%20Deletion%20Cost%20to%20Make%20All%20Characters%20Equal.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-deletion-cost-to-make-all-characters-equal/description/
 */

/**
 * @param {string} s
 * @param {number[]} cost
 * @return {number}
 */
function minCost(s, cost) {
    let tot = 0;
    const g = new Map();
    for(let i = 0; i < s.length; i++){
        const c = s[i];
        const v = cost[i];
        tot += v;
        g.set(c, (g.get(c) ?? 0) + v);
    }
    let ans = tot;
    for (const x of g.values()){
        ans = Math.min(ans, tot - x);
    }
    return ans;
}
```

### Go

> 源码：[3784 Minimum Deletion Cost to Make All Characters Equal.go](./3784%20Minimum%20Deletion%20Cost%20to%20Make%20All%20Characters%20Equal.go)

```go
// @desc see:https://leetcode.com/problems/minimum-deletion-cost-to-make-all-characters-equal/description/

func minCost(s string, cost []int) int64 {
	tot := int64(0)
	g := map[byte]int64{}
	for i, v := range cost {
		tot += int64(v)
		g[s[i]] += int64(v)
	}
	ans := tot
	for _, x := range g {
		ans = min(ans, tot-x)
	}
	return ans
}
```

### Rust

> 源码：[3784 Minimum Deletion Cost to Make All Characters Equal.rs](./3784%20Minimum%20Deletion%20Cost%20to%20Make%20All%20Characters%20Equal.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-deletion-cost-to-make-all-characters-equal/description/

impl Solution {
    pub fn min_cost(s: String, cost: Vec<i32>) -> i64 {
        let mut buckets = [0; 26];

        s.into_bytes()
            .into_iter()
            .zip(cost)
            .for_each(|(c, cost)| buckets[usize::from(c) - usize::from(b'a')] += u64::from(cost.cast_unsigned()));

        let mut max = 0;
        let mut sum = 0;

        for cost in buckets {
            max = max.max(cost);
            sum += cost;
        }

        (sum - max).cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3784](https://leetcode.cn/problems/minimum-deletion-cost-to-make-all-characters-equal/description/) · [LeetCode #3784](https://leetcode.com/problems/minimum-deletion-cost-to-make-all-characters-equal/description/)。
