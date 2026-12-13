# [3884. 双端字符匹配 (First Matching Character From Both Ends)](https://leetcode.cn/problems/first-matching-character-from-both-ends/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`双指针`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/first-matching-character-from-both-ends/description/) · [LeetCode 英文题面](https://leetcode.com/problems/first-matching-character-from-both-ends/description/) | 源码：[JavaScript](./3884%20First%20Matching%20Character%20From%20Both%20Ends.js) · [Go](./3884%20First%20Matching%20Character%20From%20Both%20Ends.go) · [Rust](./3884%20First%20Matching%20Character%20From%20Both%20Ends.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的字符串 <code>s</code>，其中只包含小写英文字母。</p>

<p>返回最小的下标 <code>i</code>，使得 <code>s[i] == s[n - i - 1]</code>。</p>

<p>如果不存在这样的下标，返回 <code>-1</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "abcacbd"</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p>在下标 <code>i = 1</code> 处，<code>s[1]</code> 和 <code>s[5]</code> 的值均为 <code>'b'</code>。</p>

<p>没有更小的下标满足条件，因此答案是 1。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "abc"</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p>​​​​​​​在下标 <code>i = 1</code> 处，左右对应位置重合，因此字符均为 <code>'b'</code>。</p>

<p>没有更小的下标满足条件，因此答案是 1。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "abcdab"</span></p>

<p><strong>输出：</strong> <span class="example-io">-1</span></p>

<p><strong>解释：</strong></p>

<p>​​​​​​​对于每个下标 <code>i</code>，位置 <code>i</code> 和 <code>n - i - 1</code> 的字符均不相同。</p>

<p>因此，不存在有效下标，答案是 <code>-1</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == s.length &lt;= 100</code></li>
	<li><code>s</code> 仅包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 求最小 $i$ 使 $s[i]=s[n-i-1]$。长度 $\le 100$，扫前半即可。
>
> 对称比较与中心无关的其余字符不必看。
>
> 对 $i=0,1,\ldots,\lfloor n/2 \rfloor$ 检查，命中即返回。
>
> 无则 $-1$。

我们遍历字符串 $s$ 的前半部分，对于每个下标 $i$，我们比较位置 $i$ 和位置 $n - i - 1$ 的字符是否相同。如果相同，我们返回下标 $i$。如果遍历结束后没有找到满足条件的下标，我们返回 -1。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Find the smallest $i$ with $s[i]=s[n-i-1]$. Length $\le 100$, so scan the first half.
>
> Other characters do not affect this symmetric test.
>
> Check $i=0,1,\ldots,\lfloor n/2 \rfloor$ and return on the first hit.
>
> If none, return $-1$.

We iterate over the first half of the string $s$. For each index $i$, we check whether the characters at position $i$ and position $n - i - 1$ are equal. If they are, we return index $i$. If no such index is found after the iteration, we return -1.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["初始化指针 i = 0，遍历至 floor(n / 2)"]
    A --> B{"s[i] 等于对称位置 s[n - i - 1]?"}
    B -->|"是"| C(["立即返回最小下标 i"])
    B -->|"否"| D["i 加 1 继续检查"]
    D --> B
    B -->|"前半遍历结束未命中"| Z(["返回 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3884 First Matching Character From Both Ends.js](./3884%20First%20Matching%20Character%20From%20Both%20Ends.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/first-matching-character-from-both-ends/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function firstMatchingIndex(s) {
    const n = s.length;
    for(let i = 0; i < Math.floor(n / 2) + 1; i++){
        if (s[i] === s[n - i - 1]) {
            return i;
        }
    }
    return -1;
}
```

### Go

> 源码：[3884 First Matching Character From Both Ends.go](./3884%20First%20Matching%20Character%20From%20Both%20Ends.go)

```go
// @desc see:https://leetcode.com/problems/first-matching-character-from-both-ends/description/

func firstMatchingIndex(s string) int {
	n := len(s)
	for i := 0; i < n/2+1; i++ {
		if s[i] == s[n-i-1] {
			return i
		}
	}
	return -1
}
```

### Rust

> 源码：[3884 First Matching Character From Both Ends.rs](./3884%20First%20Matching%20Character%20From%20Both%20Ends.rs)

```rust
// @desc see:https://leetcode.com/problems/first-matching-character-from-both-ends/description/

impl Solution {
    pub fn first_matching_index(s: String) -> i32 {
        let s = s.as_bytes();
        let n = s.len();
        let half = n / 2;
        let (left, right) = s.split_at(half);

        left.iter()
            .zip(right.iter().rev())
            .position(|(&x, &y)| x == y)
            .map_or_else(|| if n.is_multiple_of(2) { -1 } else { half as _ }, |i| i as _)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3884](https://leetcode.cn/problems/first-matching-character-from-both-ends/description/) · [LeetCode #3884](https://leetcode.com/problems/first-matching-character-from-both-ends/description/)。
