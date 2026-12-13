# [3696. 不同单词间的最大距离 I (Maximum Distance Between Unequal Words in Array I) 🔒](https://leetcode.cn/problems/maximum-distance-between-unequal-words-in-array-i/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-distance-between-unequal-words-in-array-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-distance-between-unequal-words-in-array-i/description/) | 源码：[JavaScript](./3696%20Maximum%20Distance%20Between%20Unequal%20Words%20in%20Array%20I.js) · [Go](./3696%20Maximum%20Distance%20Between%20Unequal%20Words%20in%20Array%20I.go) · [Rust](./3696%20Maximum%20Distance%20Between%20Unequal%20Words%20in%20Array%20I.rs)

## 题目描述

<p>给你一个字符串数组 <code>words</code>。</p>

<p>找到两个&nbsp;<strong>不同&nbsp;</strong>下标 <code>i</code> 和 <code>j</code> 之间的&nbsp;<strong>最大距离&nbsp;</strong>，且满足以下条件：</p>

<ul>
	<li><code>words[i] != words[j]</code>，并且</li>
	<li>距离定义为 <code>j - i + 1</code>。</li>
</ul>

<p>返回所有满足条件的下标对中最大的距离。如果不存在有效的下标对，返回 0。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">words = ["leetcode","leetcode","codeforces"]</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p>在此示例中，<code>words[0]</code> 和 <code>words[2]</code> 不相等，并且它们的最大距离为 <code>2 - 0 + 1 = 3</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">words = ["a","b","c","a","a"]</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p>在此示例中，<code>words[1]</code> 和 <code>words[4]</code> 的最大距离为 <code>4 - 1 + 1 = 4</code>。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">words = ["z","z","z"]</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>在此示例中，所有单词都相等，因此答案为 0。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= words.length &lt;= 100</code></li>
	<li><code>1 &lt;= words[i].length &lt;= 10</code></li>
	<li><code>words[i]</code> 由小写英文字母组成。</li>
</ul>

## 解题思路（中文）

### 方法一：一次遍历

> **思考**
>
> 距离定义为 $j-i+1$ 且 $\textit{words}[i]\ne\textit{words}[j]$。若最优两端都不在数组边界，则可与边界组成更长的不等对，矛盾。
>
> 因此最优对至少一端是 $0$ 或 $n-1$。扫描每个 $i$，与首、尾比较，更新 $i+1$ 与 $n-i$。
>
> $n\le 100$，一次遍历。全相同则答案为 $0$。

我们可以发现，最大距离的两个单词中至少有一个单词在数组的两端（即下标为 $0$ 或 $n - 1$）。否则，假设最大距离的两个单词分别在下标 $i$ 和 $j$ 处，即 $0 < i < j < n - 1$，那么单词 $\textit{words}[0]$ 和 $\textit{words}[j]$ 相同，而单词 $\textit{words}[n - 1]$ 和 $\textit{words}[i]$ 也相同（否则距离会更大），因此单词 $\textit{words}[0]$ 和 $\textit{words}[n - 1]$ 不同，且它们的距离 $n - 1 - 0 + 1 = n$ 一定大于 $j - i + 1$，与假设矛盾。因此，最大距离的两个单词中至少有一个单词在数组的两端。

所以，我们只需要遍历数组，计算每个单词与数组两端单词的距离，并更新最大距离。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{words}$ 的长度。

## Solution Explanation (English)

### Solution: Single Pass

> **Thinking**
>
> Distance is $j-i+1$ with $\textit{words}[i]\ne\textit{words}[j]$. If both ends of an optimum avoided the boundary, a longer unequal pair with an endpoint would exist.
>
> Hence an optimum uses index $0$ or $n-1$. Scan each $i$, compare with the first and last words, and update $i+1$ and $n-i$.
>
> $n\le 100$ is one pass. An array of identical words yields $0$.

We can observe that at least one of the two words with maximum distance must be at either end of the array (i.e., at index $0$ or $n - 1$). Otherwise, suppose the two words with maximum distance are at indices $i$ and $j$ where $0 < i < j < n - 1$. Then $\textit{words}[0]$ must be the same as $\textit{words}[j]$, and $\textit{words}[n - 1]$ must be the same as $\textit{words}[i]$ (otherwise the distance would be greater). This means $\textit{words}[0]$ and $\textit{words}[n - 1]$ are different, and their distance $n - 1 - 0 + 1 = n$ is definitely greater than $j - i + 1$, which contradicts our assumption. Therefore, at least one of the two words with maximum distance must be at either end of the array.

So, we only need to traverse the array, calculate the distance between each word and the words at both ends of the array, and update the maximum distance.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of array $\textit{words}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入单词数组 words"]) --> A["初始化最大距离 ans = 0"]
    A --> B["一次遍历下标 i = 0 到 n - 1"]
    B --> C{"words[i] ≠ words[0]?"}
    C -->|"是"| D["更新 ans = max(ans, i + 1)"]
    C -->|"否"| E{"words[i] ≠ words[n - 1]?"}
    D --> E
    E -->|"是"| F["更新 ans = max(ans, n - i)"]
    E -->|"否"| Z(["遍历结束返回 ans"])
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3696 Maximum Distance Between Unequal Words in Array I.js](./3696%20Maximum%20Distance%20Between%20Unequal%20Words%20in%20Array%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-distance-between-unequal-words-in-array-i/description/
 */

function maxDistance(words) {
    const n = words.length;
    let ans = 0;
    for(let i = 0; i < n; i++){
        if (words[i] !== words[0]) {
            ans = Math.max(ans, i + 1);
        }
        if (words[i] !== words[n - 1]) {
            ans = Math.max(ans, n - i);
        }
    }
    return ans;
}
```

### Go

> 源码：[3696 Maximum Distance Between Unequal Words in Array I.go](./3696%20Maximum%20Distance%20Between%20Unequal%20Words%20in%20Array%20I.go)

```go
// @desc see:https://leetcode.com/problems/maximum-distance-between-unequal-words-in-array-i/description/

func maxDistance(words []string) int {
	n := len(words)
	ans := 0
	for i := 0; i < n; i++ {
		if words[i] != words[0] {
			ans = max(ans, i+1)
		}
		if words[i] != words[n-1] {
			ans = max(ans, n-i)
		}
	}
	return ans
}
```

### Rust

> 源码：[3696 Maximum Distance Between Unequal Words in Array I.rs](./3696%20Maximum%20Distance%20Between%20Unequal%20Words%20in%20Array%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-distance-between-unequal-words-in-array-i/description/

impl Solution {
    pub fn max_distance(words: Vec<String>) -> i32 {
        let n = words.len();
        let mut ans = 0usize;
        for i in 0..n {
            if words[i] != words[0] {
                ans = ans.max(i + 1);
            }
            if words[i] != words[n - 1] {
                ans = ans.max(n - i);
            }
        }
        ans as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3696](https://leetcode.cn/problems/maximum-distance-between-unequal-words-in-array-i/description/) · [LeetCode #3696](https://leetcode.com/problems/maximum-distance-between-unequal-words-in-array-i/description/)。
