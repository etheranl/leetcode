# [1794. 统计距离最小的子串对个数 (Count Pairs of Equal Substrings With Minimum Difference) 🔒](https://leetcode.cn/problems/count-pairs-of-equal-substrings-with-minimum-difference/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/count-pairs-of-equal-substrings-with-minimum-difference/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-pairs-of-equal-substrings-with-minimum-difference/description/) | 源码：[JavaScript](./1794%20Count%20Pairs%20of%20Equal%20Substrings%20With%20Minimum%20Difference.js) · [Go](./1794%20Count%20Pairs%20of%20Equal%20Substrings%20With%20Minimum%20Difference.go) · [Rust](./1794%20Count%20Pairs%20of%20Equal%20Substrings%20With%20Minimum%20Difference.rs)

## 题目描述

<p>输入数据为两个字符串<code>firstString</code> 和 <code>secondString</code>，两个字符串下标均从0开始，且均只包含小写的英文字符，请计算满足下列要求的下标四元组<code>(i,j,a,b)</code>的个数：</p>

<ul>
	<li><code>0 <= i <= j < firstString.length</code></li>
	<li><code>0 <= a <= b < secondString.length</code></li>
	<li><code>firstString</code>字符串中从<code>i</code>位置到<code>j</code>位置的子串(包括<code>j</code>位置的字符)和<code>secondString</code>字符串从<code>a</code>位置到<code>b</code>位置的子串(包括<code>b</code>位置字符)相等</li>
	<li><code>j-a</code>的数值是所有符合前面三个条件的四元组中可能的最小值</li>
</ul>

<p>返回符合上述 4 个条件的四元组的 <strong>个数</strong> 。</p>

<p> </p>

<p><strong>示例1：</strong></p>

<pre>
<strong>输入：</strong>firstString = "abcd", secondString = "bccda"
<strong>输出：</strong>1
<strong>解释：</strong>(0,0,4,4)是唯一符合条件的四元组且其<code>j-a</code>的数值是最小的.
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>firstString = "ab", secondString = "cd"
<strong>输出：</strong>0
<strong>解释：</strong>没有任何一个四元组能满足上述4个要求.
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= firstString.length, secondString.length <= 2 * 10<sup>5</sup></code></li>
	<li>两个输入字符串均只包含小写英文字符.</li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 哈希表

> **思考**
>
> 四元组要求两段子串相等且 $j-a$ 最小。子串相等可收缩到单字符：取 $\textit{firstString}$ 尽量靠左的字符与 $\textit{secondString}$ 尽量靠右的相同字符。
>
> 哈希表记下 $\textit{secondString}$ 每个字符最后出现的位置。扫 $\textit{firstString}$ 的每个 $i$，用 $i-\textit{last}[c]$ 更新全局最小差及其出现次数。

题目实际上要我们找到一个最小的下标 $i$ 和一个最大的下标 $j$，使得 $\textit{firstString}[i]$ 与 $\textit{secondString}[j]$ 相等，且 $i - j$ 的值是所有满足条件的下标对中最小的。

因此，我们先用哈希表 $\textit{last}$ 记录 $\textit{secondString}$ 中每个字符最后一次出现的下标，然后遍历 $\textit{firstString}$，对于每个字符 $c$，如果 $c$ 在 $\textit{secondString}$ 中出现过，则计算 $i - \textit{last}[c]$，如果 $i - \textit{last}[c]$ 的值小于当前最小值，则更新最小值，同时更新答案为 1；如果 $i - \textit{last}[c]$ 的值等于当前最小值，则答案加 1。

时间复杂度 $O(m + n)$，空间复杂度 $O(C)$。其中 $m$ 和 $n$ 分别是 $\textit{firstString}$ 和 $\textit{secondString}$ 的长度，而 $C$ 是字符集的大小。本题中 $C = 26$。

## Solution Explanation (English)

### Solution 1: Greedy + Hash Table

> **Thinking**
>
> A valid quadruple needs equal substrings and minimal $j-a$. Equality collapses to a single character: the leftmost occurrence in $\textit{firstString}$ paired with the rightmost same character in $\textit{secondString}$.
>
> Map each character of $\textit{secondString}$ to its last index. Walk $\textit{firstString}$ and update the global minimum of $i-\textit{last}[c]$ together with its multiplicity.

The problem actually asks us to find a smallest index $i$ and a largest index $j$ such that $\textit{firstString}[i]$ equals $\textit{secondString}[j]$, and the value of $i - j$ is the smallest among all index pairs that meet the conditions.

Therefore, we first use a hash table $\textit{last}$ to record the index of the last occurrence of each character in $\textit{secondString}$. Then we traverse $\textit{firstString}$. For each character $c$, if $c$ has appeared in $\textit{secondString}$, we calculate $i - \textit{last}[c]$. If the value of $i - \textit{last}[c]$ is less than the current minimum value, we update the minimum value and set the answer to 1. If the value of $i - \textit{last}[c]$ equals the current minimum value, we increment the answer by 1.

The time complexity is $O(m + n)$, and the space complexity is $O(C)$, where $m$ and $n$ are the lengths of $\textit{firstString}$ and $\textit{secondString}$ respectively, and $C$ is the size of the character set. In this problem, $C = 26$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 firstString 与 secondString"]) --> A["遍历 secondString，记录各字符最后位置 last[c]"]
    A --> B["初始化最小差值 mi = 无穷大，计数 ans = 0"]
    B --> C["扫描 firstString 下标 i，查 j = last[c]"]
    C --> D{"字符在 secondString 中存在?"}
    D -->|"是"| E["若 i - j 更小则重置 mi 与 ans = 1，相等则 ans 加 1"]
    D -->|"否"| C
    E --> Z(["扫描结束返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1794 Count Pairs of Equal Substrings With Minimum Difference.js](./1794%20Count%20Pairs%20of%20Equal%20Substrings%20With%20Minimum%20Difference.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-pairs-of-equal-substrings-with-minimum-difference/description/
 */

function countQuadruples(firstString, secondString) {
    const last = new Array(26).fill(0);
    for(let i = 0; i < secondString.length; ++i){
        last[secondString.charCodeAt(i) - 97] = i + 1;
    }
    let [ans, mi] = [
        0,
        Infinity
    ];
    for(let i = 0; i < firstString.length; ++i){
        const j = last[firstString.charCodeAt(i) - 97];
        if (j) {
            const t = i - j;
            if (mi > t) {
                mi = t;
                ans = 1;
            } else if (mi === t) {
                ++ans;
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[1794 Count Pairs of Equal Substrings With Minimum Difference.go](./1794%20Count%20Pairs%20of%20Equal%20Substrings%20With%20Minimum%20Difference.go)

```go
// @desc see:https://leetcode.com/problems/count-pairs-of-equal-substrings-with-minimum-difference/description/

func countQuadruples(firstString string, secondString string) (ans int) {
	last := [26]int{}
	for i, c := range secondString {
		last[c-'a'] = i + 1
	}
	mi := 1 << 30
	for i, c := range firstString {
		j := last[c-'a']
		if j > 0 {
			t := i - j
			if mi > t {
				mi = t
				ans = 1
			} else if mi == t {
				ans++
			}
		}
	}
	return
}
```

### Rust

> 源码：[1794 Count Pairs of Equal Substrings With Minimum Difference.rs](./1794%20Count%20Pairs%20of%20Equal%20Substrings%20With%20Minimum%20Difference.rs)

```rust
// @desc see:https://leetcode.com/problems/count-pairs-of-equal-substrings-with-minimum-difference/description/

impl Solution {
    pub fn count_quadruples(first_string: String, second_string: String) -> i32 {
        let first_string: Vec<u8> = first_string.bytes().collect();
        let second_string: Vec<u8> = second_string.bytes().collect();
        let n = first_string.len();
        let m = second_string.len();
        let mut min = std::i32::MAX;
        for j in 0..26 {
            let left = first_string
                .iter()
                .enumerate()
                .filter_map(|(i, &b)| {
                    if b == b'a' + j as u8 {
                        Some(i as i32)
                    } else {
                        None
                    }
                })
                .min();
            let right = second_string
                .iter()
                .enumerate()
                .filter_map(|(i, &b)| {
                    if b == b'a' + j as u8 {
                        Some(i as i32)
                    } else {
                        None
                    }
                })
                .max();
            if let (Some(l), Some(r)) = (left, right) {
                min = min.min(l - r);
            }
        }
        let mut res = 0;
        for i in 0..n {
            let a = first_string[i];
            let j = i as i32 - min;
            if j < m as i32 && j >= 0 {
                let b = second_string[j as usize];
                if a == b {
                    res += 1;
                }
            }
        }
        res
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #1794](https://leetcode.cn/problems/count-pairs-of-equal-substrings-with-minimum-difference/description/) · [LeetCode #1794](https://leetcode.com/problems/count-pairs-of-equal-substrings-with-minimum-difference/description/)。
