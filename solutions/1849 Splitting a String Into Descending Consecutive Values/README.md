# [1849. 将字符串拆分为递减的连续值 (Splitting a String Into Descending Consecutive Values)](https://leetcode.cn/problems/splitting-a-string-into-descending-consecutive-values/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字符串`、`回溯`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/splitting-a-string-into-descending-consecutive-values/description/) · [LeetCode 英文题面](https://leetcode.com/problems/splitting-a-string-into-descending-consecutive-values/description/) | 源码：[JavaScript](./1849%20Splitting%20a%20String%20Into%20Descending%20Consecutive%20Values.js) · [Go](./1849%20Splitting%20a%20String%20Into%20Descending%20Consecutive%20Values.go) · [Rust](./1849%20Splitting%20a%20String%20Into%20Descending%20Consecutive%20Values.rs)

## 题目描述

<p>给你一个仅由数字组成的字符串 <code>s</code> 。</p>

<p>请你判断能否将 <code>s</code> 拆分成两个或者多个 <strong>非空子字符串</strong> ，使子字符串的 <strong>数值</strong> 按 <strong>降序</strong> 排列，且每两个 <strong>相邻子字符串</strong> 的数值之 <strong>差 </strong>等于 <code>1</code> 。</p>

<ul>
	<li>例如，字符串 <code>s = "0090089"</code> 可以拆分成 <code>["0090", "089"]</code> ，数值为 <code>[90,89]</code> 。这些数值满足按降序排列，且相邻值相差 <code>1</code> ，这种拆分方法可行。</li>
	<li>另一个例子中，字符串 <code>s = "001"</code> 可以拆分成 <code>["0", "01"]</code>、<code>["00", "1"]</code> 或 <code>["0", "0", "1"]</code> 。然而，所有这些拆分方法都不可行，因为对应数值分别是 <code>[0,1]</code>、<code>[0,1]</code> 和 <code>[0,0,1]</code> ，都不满足按降序排列的要求。</li>
</ul>

<p>如果可以按要求拆分 <code>s</code> ，返回 <code>true</code> ；否则，返回 <code>false</code><em> </em>。</p>

<p><strong>子字符串</strong> 是字符串中的一个连续字符序列。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "1234"
<strong>输出：</strong>false
<strong>解释：</strong>不存在拆分 s 的可行方法。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "050043"
<strong>输出：</strong>true
<strong>解释：</strong>s 可以拆分为 ["05", "004", "3"] ，对应数值为 [5,4,3] 。
满足按降序排列，且相邻值相差 <code>1</code> 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = "9080701"
<strong>输出：</strong>false
<strong>解释：</strong>不存在拆分 s 的可行方法。
</pre>

<p><strong>示例 4：</strong></p>

<pre>
<strong>输入：</strong>s = "10009998"
<strong>输出：</strong>true
<strong>解释：</strong>s 可以拆分为 ["100", "099", "98"] ，对应数值为 [100,99,98] 。
满足按降序排列，且相邻值相差 <code>1</code> 。</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= s.length <= 20</code></li>
	<li><code>s</code> 仅由数字组成</li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 要把数字串拆成至少两段，对应整数严格递减且相邻差为 $1$。前导零合法但数值按去零理解。段的切法是指数级的，但 $n\le 20$，搜索可行。
>
> 从左往右枚举当前段的结束位置，累加得到数值 $y$。首段任意，其后要求恰好比上一段小 $1$。第一段不能吞掉整个串，否则无法拆成两段。DFS 搜到末尾即成功。

我们可以从字符串的第一个字符开始，尝试将其拆分成一个或多个子字符串，然后递归处理剩余的部分。

具体地，我们设计一个函数 $\textit{dfs}(i, x)$，其中 $i$ 表示当前处理到的位置，而 $x$ 表示上一个拆分出的数值。初始时 $x = -1$，表示我们还没有拆分出任何数值。

在 $\textit{dfs}(i, x)$ 中，我们首先计算当前拆分出的数值 $y$，如果 $x = -1$，或者 $x - y = 1$，那么我们可以尝试将 $y$ 作为下一个数值，继续递归处理剩余的部分。如果递归的结果为 $\textit{true}$，我们就找到了一种拆分方法，返回 $\textit{true}$。

遍历完所有的拆分方法后，如果没有找到合适的拆分方法，我们返回 $\textit{false}$。

时间复杂度 $O(n^2)$，空间复杂度 $O(n)$。其中 $n$ 是字符串的长度。

## Solution Explanation (English)

### Solution 1: DFS

> **Thinking**
>
> The string must split into at least two parts whose integer values decrease by exactly $1$. Leading zeros are allowed but do not change the value. The number of cuts is exponential, yet $n\le 20$ makes search feasible.
>
> Extend the current part from the left, accumulating $y$. The first part is free; later parts must be exactly one less than the previous value. The first part must not consume the whole string. DFS succeeds if we reach the end.

We can start from the first character of the string and try to split it into one or more substrings, then recursively process the remaining part.

Specifically, we design a function $\textit{dfs}(i, x)$, where $i$ represents the current position being processed, and $x$ represents the last split value. Initially, $x = -1$, indicating that we have not split out any value yet.

In $\textit{dfs}(i, x)$, we first calculate the current split value $y$. If $x = -1$, or $x - y = 1$, then we can try to use $y$ as the next value and continue to recursively process the remaining part. If the result of the recursion is $\textit{true}$, we have found a valid split method and return $\textit{true}$.

After traversing all possible split methods, if no valid split method is found, we return $\textit{false}$.

The time complexity is $O(n^2)$, and the space complexity is $O(n)$, where $n$ is the length of the string.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["调用 dfs(0, -1) 从下标 0 开始"]) --> A{"起点 i ≥ s.length?"}
    A -->|"是"| B(["拆分成功, 返回 true"])
    A -->|"否"| C["枚举当前段终点 j 累加数值 y(首段不取全串)"]
    C --> D{"首段或 prev - y = 1?"}
    D -->|"是"| E["递归搜索 dfs(j + 1, y)"]
    E -->|"返回 true"| B
    D -->|"否"| C
    C -->|"枚举失败"| Z(["返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1849 Splitting a String Into Descending Consecutive Values.js](./1849%20Splitting%20a%20String%20Into%20Descending%20Consecutive%20Values.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/splitting-a-string-into-descending-consecutive-values/description/
 */

/**
 * @param {string} s
 * @return {boolean}
 */
function splitString(s) {
    const dfs = (i, x)=>{
        if (i >= s.length) {
            return true;
        }
        let y = 0;
        const r = x < 0 ? s.length - 1 : s.length;
        for(let j = i; j < r; ++j){
            y = y * 10 + +s[j];
            if ((x < 0 || x - y === 1) && dfs(j + 1, y)) {
                return true;
            }
        }
        return false;
    };
    return dfs(0, -1);
}
```

### Go

> 源码：[1849 Splitting a String Into Descending Consecutive Values.go](./1849%20Splitting%20a%20String%20Into%20Descending%20Consecutive%20Values.go)

```go
// @desc see:https://leetcode.com/problems/splitting-a-string-into-descending-consecutive-values/description/

func splitString(s string) bool {
	var dfs func(i, x int) bool
	dfs = func(i, x int) bool {
		if i >= len(s) {
			return true
		}
		y := 0
		r := len(s)
		if x < 0 {
			r--
		}
		for j := i; j < r; j++ {
			y = y*10 + int(s[j]-'0')
			if (x < 0 || x-y == 1) && dfs(j+1, y) {
				return true
			}
		}
		return false
	}
	return dfs(0, -1)
}
```

### Rust

> 源码：[1849 Splitting a String Into Descending Consecutive Values.rs](./1849%20Splitting%20a%20String%20Into%20Descending%20Consecutive%20Values.rs)

```rust
// @desc see:https://leetcode.com/problems/splitting-a-string-into-descending-consecutive-values/description/

use std::cmp::Ordering;
use std::str::Bytes;

impl Solution {
    fn check(mut first: u8, mut iter: Bytes, mut expected: u64) -> bool {
        while expected != 0 {
            let mut value = u64::from(first - b'0');

            loop {
                match value.cmp(&expected) {
                    Ordering::Less => {
                        if let Some(next) = iter.next() {
                            value = value * 10 + u64::from(next - b'0');
                        } else {
                            return false;
                        }
                    }
                    Ordering::Equal => {
                        if let Some(next) = iter.next() {
                            first = next;
                            expected -= 1;

                            break;
                        }

                        return true;
                    }
                    Ordering::Greater => return false,
                }
            }
        }

        first == b'0' && iter.all(|c| c == b'0')
    }

    pub fn split_string(s: String) -> bool {
        let mut iter = s.bytes();

        let mut value = loop {
            if let Some(c) = iter.next() {
                if c != b'0' {
                    break u64::from(c - b'0');
                }
            } else {
                return false;
            }
        };

        while let Some(c) = iter.next() {
            if Self::check(c, iter.clone(), value - 1) {
                return true;
            }

            if let Some(next_value) = value
                .checked_mul(10)
                .and_then(|value| value.checked_add(u64::from(c - b'0')))
            {
                value = next_value;
            } else {
                break;
            }
        }

        false
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1849](https://leetcode.cn/problems/splitting-a-string-into-descending-consecutive-values/description/) · [LeetCode #1849](https://leetcode.com/problems/splitting-a-string-into-descending-consecutive-values/description/)。
