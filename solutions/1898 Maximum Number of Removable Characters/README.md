# [1898. 可移除字符的最大数目 (Maximum Number of Removable Characters)](https://leetcode.cn/problems/maximum-number-of-removable-characters/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`双指针`、`字符串`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-number-of-removable-characters/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-number-of-removable-characters/description/) | 源码：[JavaScript](./1898%20Maximum%20Number%20of%20Removable%20Characters.js) · [Go](./1898%20Maximum%20Number%20of%20Removable%20Characters.go) · [Rust](./1898%20Maximum%20Number%20of%20Removable%20Characters.rs)

## 题目描述

<p>给你两个字符串 <code>s</code> 和 <code>p</code> ，其中 <code>p</code> 是 <code>s</code> 的一个 <strong>子序列</strong> 。同时，给你一个元素 <strong>互不相同</strong> 且下标 <strong>从 0 开始</strong> 计数的整数数组 <code>removable</code> ，该数组是 <code>s</code> 中下标的一个子集（<code>s</code> 的下标也 <strong>从 0 开始</strong> 计数）。</p>

<p>请你找出一个整数 <code>k</code>（<code>0 <= k <= removable.length</code>），选出 <code>removable</code> 中的 <strong>前</strong> <code>k</code> 个下标，然后从 <code>s</code> 中移除这些下标对应的 <code>k</code> 个字符。整数 <code>k</code> 需满足：在执行完上述步骤后， <code>p</code> 仍然是 <code>s</code> 的一个 <strong>子序列</strong> 。更正式的解释是，对于每个 <code>0 <= i < k</code> ，先标记出位于 <code>s[removable[i]]</code> 的字符，接着移除所有标记过的字符，然后检查 <code>p</code> 是否仍然是 <code>s</code> 的一个子序列。</p>

<p>返回你可以找出的 <strong>最大</strong><em> </em><code>k</code><em> </em>，满足在移除字符后<em> </em><code>p</code><em> </em>仍然是 <code>s</code> 的一个子序列。</p>

<p>字符串的一个 <strong>子序列</strong> 是一个由原字符串生成的新字符串，生成过程中可能会移除原字符串中的一些字符（也可能不移除）但不改变剩余字符之间的相对顺序。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "abcacb", p = "ab", removable = [3,1,0]
<strong>输出：</strong>2
<strong>解释：</strong>在移除下标 3 和 1 对应的字符后，"a<strong>b</strong>c<strong>a</strong>cb" 变成 "accb" 。
"ab" 是 "<strong>a</strong>cc<strong>b</strong>" 的一个子序列。
如果移除下标 3、1 和 0 对应的字符后，"<strong>ab</strong>c<strong>a</strong>cb" 变成 "ccb" ，那么 "ab" 就不再是 s 的一个子序列。
因此，最大的 k 是 2 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "abcbddddd", p = "abcd", removable = [3,2,1,4,5,6]
<strong>输出：</strong>1
<strong>解释：</strong>在移除下标 3 对应的字符后，"abc<strong>b</strong>ddddd" 变成 "abcddddd" 。
"abcd" 是 "<strong>abcd</strong>dddd" 的一个子序列。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = "abcab", p = "abc", removable = [0,1,2,3,4]
<strong>输出：</strong>0
<strong>解释：</strong>如果移除数组 removable 的第一个下标，"abc" 就不再是 s 的一个子序列。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= p.length <= s.length <= 10<sup>5</sup></code></li>
	<li><code>0 <= removable.length < s.length</code></li>
	<li><code>0 <= removable[i] < s.length</code></li>
	<li><code>p</code> 是 <code>s</code> 的一个 <strong>子字符串</strong></li>
	<li><code>s</code> 和 <code>p</code> 都由小写英文字母组成</li>
	<li><code>removable</code> 中的元素 <strong>互不相同</strong></li>
</ul>

## 解题思路（中文）

### 方法一：二分查找

> **思考**
>
> 按 $\textit{removable}$ 的前缀依次删 $s$ 中的字符，求仍使 $p$ 为 $s$ 子序列的最长前缀。删除越多越难保持子序列，具有单调性。
>
> 对删除个数 $k$ 二分：标记前 $k$ 个下标后双指针判断 $p$ 是否仍为子序列。可行则增大 $k$。

我们注意到，如果移除 $\textit{removable}$ 前 $k$ 个下标对应的字符后，满足 $p$ 仍然是 $s$ 的一个子序列，那么移除 $k \lt k' \leq \textit{removable}.\textit{length}$ 个下标对应的字符后，依然满足条件，这存在着单调性。因此，我们可以使用二分查找，找到最大的 $k$。

我们定义二分查找的左边界 $l = 0$，右边界 $r = \textit{removable}.\textit{length}$，然后进行二分查找。在每次查找中，我们取中间值 $\textit{mid} = \left\lfloor \frac{l + r + 1}{2} \right\rfloor$，然后检查移除 $\textit{removable}$ 的前 $\textit{mid}$ 个下标对应的字符后，是否满足 $p$ 仍然是 $s$ 的一个子序列。如果满足，我们更新左边界 $l = \textit{mid}$，否则更新右边界 $r = \textit{mid} - 1$。

二分查找结束后，返回左边界 $l$ 即可。

时间复杂度 $O(k \log k)$，空间复杂度 $O(n)$。其中 $n$ 是字符串 $s$ 的长度，而 $k$ 是 $\textit{removable}$ 的长度。

## Solution Explanation (English)

### Solution 1: Binary Search

> **Thinking**
>
> We delete $s[\textit{removable}[0..k))$ in order and want the largest $k$ such that $p$ remains a subsequence. More deletions only make the test harder.
>
> Binary-search $k$, mark the first $k$ indices, and scan $s$ against $p$. If $p$ still matches, try a larger $k$.

We notice that if removing the characters at the first $k$ indices in $\textit{removable}$ still makes $p$ a subsequence of $s$, then removing the characters at $k \lt k' \leq \textit{removable}.\textit{length}$ indices will also satisfy the condition. This monotonicity allows us to use binary search to find the maximum $k$.

We define the left boundary of the binary search as $l = 0$ and the right boundary as $r = \textit{removable}.\textit{length}$. Then we perform binary search. In each search, we take the middle value $\textit{mid} = \left\lfloor \frac{l + r + 1}{2} \right\rfloor$ and check if removing the characters at the first $\textit{mid}$ indices in $\textit{removable}$ still makes $p$ a subsequence of $s$. If it does, we update the left boundary $l = \textit{mid}$; otherwise, we update the right boundary $r = \textit{mid} - 1$.

After the binary search ends, we return the left boundary $l$.

The time complexity is $O(k \log k)$, and the space complexity is $O(n)$, where $n$ is the length of the string $s$, and $k$ is the length of $\textit{removable}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 s, p 与 removable"]) --> A["初始化二分边界 l=0, r=removable.length"]
    A --> B{"l 小于 r?"}
    B -->|"否"| Z(["返回最大可移除数 l"])
    B -->|"是"| C["取 mid=(l+r+1)/2，标记 removable 前 mid 个下标已删"]
    C --> D{"双指针跳过已删下标，p 仍是 s 子序列?"}
    D -->|"是"| E["可行增大移除数: l=mid"]
    D -->|"否"| F["不可行缩小上界: r=mid-1"]
    E --> B
    F --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1898 Maximum Number of Removable Characters.js](./1898%20Maximum%20Number%20of%20Removable%20Characters.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-number-of-removable-characters/description/
 */

/**
 * @param {string} s
 * @param {string} p
 * @param {number[]} removable
 * @return {number}
 */
var maximumRemovals = function (s, p, removable) {
    const [m, n] = [s.length, p.length];
    let [l, r] = [0, removable.length];
    const rem = Array(m);

    const check = k => {
        rem.fill(false);
        for (let i = 0; i < k; i++) {
            rem[removable[i]] = true;
        }

        let i = 0,
            j = 0;
        while (i < m && j < n) {
            if (!rem[i] && s[i] === p[j]) {
                j++;
            }
            i++;
        }
        return j === n;
    };

    while (l < r) {
        const mid = (l + r + 1) >> 1;
        if (check(mid)) {
            l = mid;
        } else {
            r = mid - 1;
        }
    }

    return l;
};
```

### Go

> 源码：[1898 Maximum Number of Removable Characters.go](./1898%20Maximum%20Number%20of%20Removable%20Characters.go)

```go
// @desc see:https://leetcode.com/problems/maximum-number-of-removable-characters/description/

func maximumRemovals(s string, p string, removable []int) int {
	m, n := len(s), len(p)
	l, r := 0, len(removable)
	check := func(k int) bool {
		rem := make([]bool, m)
		for i := 0; i < k; i++ {
			rem[removable[i]] = true
		}
		i, j := 0, 0
		for i < m && j < n {
			if !rem[i] && s[i] == p[j] {
				j++
			}
			i++
		}
		return j == n
	}
	for l < r {
		mid := (l + r + 1) >> 1
		if check(mid) {
			l = mid
		} else {
			r = mid - 1
		}
	}
	return l
}
```

### Rust

> 源码：[1898 Maximum Number of Removable Characters.rs](./1898%20Maximum%20Number%20of%20Removable%20Characters.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-number-of-removable-characters/description/

impl Solution {
    pub fn maximum_removals(s: String, p: String, removable: Vec<i32>) -> i32 {
        let m = s.len();
        let n = p.len();
        let s: Vec<char> = s.chars().collect();
        let p: Vec<char> = p.chars().collect();
        let mut l = 0;
        let mut r = removable.len();

        let check = |k: usize| -> bool {
            let mut rem = vec![false; m];
            for i in 0..k {
                rem[removable[i] as usize] = true;
            }
            let mut i = 0;
            let mut j = 0;
            while i < m && j < n {
                if !rem[i] && s[i] == p[j] {
                    j += 1;
                }
                i += 1;
            }
            j == n
        };

        while l < r {
            let mid = (l + r + 1) / 2;
            if check(mid) {
                l = mid;
            } else {
                r = mid - 1;
            }
        }

        l as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1898](https://leetcode.cn/problems/maximum-number-of-removable-characters/description/) · [LeetCode #1898](https://leetcode.com/problems/maximum-number-of-removable-characters/description/)。
