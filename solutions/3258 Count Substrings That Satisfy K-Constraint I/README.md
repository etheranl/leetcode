# [3258. 统计满足 K 约束的子字符串数量 I (Count Substrings That Satisfy K-Constraint I)](https://leetcode.cn/problems/count-substrings-that-satisfy-k-constraint-i/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字符串`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/count-substrings-that-satisfy-k-constraint-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-substrings-that-satisfy-k-constraint-i/description/) | 源码：[JavaScript](./3258%20Count%20Substrings%20That%20Satisfy%20K-Constraint%20I.js) · [Go](./3258%20Count%20Substrings%20That%20Satisfy%20K-Constraint%20I.go) · [Rust](./3258%20Count%20Substrings%20That%20Satisfy%20K-Constraint%20I.rs)

## 题目描述

<p>给你一个 <strong>二进制</strong> 字符串 <code>s</code> 和一个整数 <code>k</code>。</p>

<p>如果一个 <strong>二进制字符串</strong> 满足以下任一条件，则认为该字符串满足 <strong>k 约束</strong>：</p>

<ul>
	<li>字符串中 <code>0</code> 的数量最多为 <code>k</code>。</li>
	<li>字符串中 <code>1</code> 的数量最多为 <code>k</code>。</li>
</ul>

<p>返回一个整数，表示 <code>s</code> 的所有满足 <strong>k 约束 </strong>的<span data-keyword="substring-nonempty">子字符串</span>的数量。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">s = "10101", k = 1</span></p>

<p><strong>输出：</strong><span class="example-io">12</span></p>

<p><strong>解释：</strong></p>

<p><code>s</code> 的所有子字符串中，除了 <code>"1010"</code>、<code>"10101"</code> 和 <code>"0101"</code> 外，其余子字符串都满足 k 约束。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">s = "1010101", k = 2</span></p>

<p><strong>输出：</strong><span class="example-io">25</span></p>

<p><strong>解释：</strong></p>

<p><code>s</code> 的所有子字符串中，除了长度大于 5 的子字符串外，其余子字符串都满足 k 约束。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">s = "11111", k = 1</span></p>

<p><strong>输出：</strong><span class="example-io">15</span></p>

<p><strong>解释：</strong></p>

<p><code>s</code> 的所有子字符串都满足 k 约束。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 50</code></li>
	<li><code>1 &lt;= k &lt;= s.length</code></li>
	<li><code>s[i]</code> 是 <code>'0'</code> 或 <code>'1'</code>。</li>
</ul>

## 解题思路（中文）

### 方法一：滑动窗口

> **思考**
>
> $k$-约束要求子串中 $0$ 的个数与 $1$ 的个数至少有一个不超过 $k$。 $n\le 50$，枚举子串可以过，但约束对右端点单调：窗口一旦两边都超过 $k$，左端必须右移。
>
> 滑动窗口维护 $c_0,c_1$，超标则缩左。此时所有以当前右端为右端、左端在 $[l,r]$ 的子串都合法，个数为 $r-l+1$。一遍线性。

我们用两个变量 $\textit{cnt0}$ 和 $\textit{cnt1}$ 分别记录当前窗口内的 $0$ 和 $1$ 的个数，用 $\textit{ans}$ 记录满足 $k$ 约束的子字符串的个数，用 $l$ 记录窗口的左边界。

当我们右移窗口时，如果窗口内的 $0$ 和 $1$ 的个数都大于 $k$，我们就需要左移窗口，直到窗口内的 $0$ 和 $1$ 的个数都不大于 $k$。此时，窗口内所有以 $r$ 作为右端点的子字符串都满足 $k$ 约束，个数为 $r - l + 1$，其中 $r$ 是窗口的右边界。我们将这个个数累加到 $\textit{ans}$ 中。

最后，我们返回 $\textit{ans}$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Sliding Window

> **Thinking**
>
> The $k$-constraint asks that a substring has at most $k$ zeros or at most $k$ ones. $n\le 50$ would allow listing substrings, but the constraint is monotone in the right end: once both counts exceed $k$, the left end must move.
>
> A sliding window keeps $c_0,c_1$ and shrinks on overflow. Every substring ending at $r$ with left end in $[l,r]$ is then valid, hence $r-l+1$ of them. One linear pass.

We use two variables $\textit{cnt0}$ and $\textit{cnt1}$ to record the number of $0$s and $1$s in the current window, respectively. We use $\textit{ans}$ to record the number of substrings that satisfy the $k$ constraint, and $l$ to record the left boundary of the window.

When we move the window to the right, if the number of $0$s and $1$s in the window both exceed $k$, we need to move the window to the left until the number of $0$s and $1$s in the window are both no greater than $k$. At this point, all substrings in the window satisfy the $k$ constraint, and the number of such substrings is $r - l + 1$, where $r$ is the right boundary of the window. We add this count to $\textit{ans}$.

Finally, we return $\textit{ans}$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二进制串 s 与阈值 k"]) --> A["初始化窗口计数 cnt[0, 0]、左指针 l = 0 与 ans = 0"]
    A --> B["右指针 r 遍历 s，累加 cnt[s[r]]"]
    B --> C{"cnt[0] 大于 k 且 cnt[1] 大于 k?"}
    C -->|"是"| D["缩减左端 cnt[s[l]]-- 并 l++"]
    D --> C
    C -->|"否"| E["累加合法子串数 ans += r - l + 1"]
    E --> B
    B -->|"遍历结束"| Z(["返回总子串数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3258 Count Substrings That Satisfy K-Constraint I.js](./3258%20Count%20Substrings%20That%20Satisfy%20K-Constraint%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-substrings-that-satisfy-k-constraint-i/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
function countKConstraintSubstrings(s, k) {
    const cnt = [
        0,
        0
    ];
    let [ans, l] = [
        0,
        0
    ];
    for(let r = 0; r < s.length; ++r){
        cnt[+s[r]]++;
        while(cnt[0] > k && cnt[1] > k){
            cnt[+s[l++]]--;
        }
        ans += r - l + 1;
    }
    return ans;
}
```

### Go

> 源码：[3258 Count Substrings That Satisfy K-Constraint I.go](./3258%20Count%20Substrings%20That%20Satisfy%20K-Constraint%20I.go)

```go
// @desc see:https://leetcode.com/problems/count-substrings-that-satisfy-k-constraint-i/description/

func countKConstraintSubstrings(s string, k int) (ans int) {
	cnt := [2]int{}
	l := 0
	for r, c := range s {
		cnt[c-'0']++
		for ; cnt[0] > k && cnt[1] > k; l++ {
			cnt[s[l]-'0']--
		}
		ans += r - l + 1
	}
	return
}
```

### Rust

> 源码：[3258 Count Substrings That Satisfy K-Constraint I.rs](./3258%20Count%20Substrings%20That%20Satisfy%20K-Constraint%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/count-substrings-that-satisfy-k-constraint-i/description/

impl Solution {
    pub fn count_k_constraint_substrings(s: String, k: i32) -> i32 {
        let mut cnt = [0; 2];
        let mut l = 0;
        let mut ans = 0;
        let s = s.as_bytes();

        for (r, &c) in s.iter().enumerate() {
            cnt[(c - b'0') as usize] += 1;
            while cnt[0] > k && cnt[1] > k {
                cnt[(s[l] - b'0') as usize] -= 1;
                l += 1;
            }
            ans += r - l + 1;
        }

        ans as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3258](https://leetcode.cn/problems/count-substrings-that-satisfy-k-constraint-i/description/) · [LeetCode #3258](https://leetcode.com/problems/count-substrings-that-satisfy-k-constraint-i/description/)。
