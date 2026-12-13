# [2053. 数组中第 K 个独一无二的字符串 (Kth Distinct String in an Array)](https://leetcode.cn/problems/kth-distinct-string-in-an-array/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`字符串`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/kth-distinct-string-in-an-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/kth-distinct-string-in-an-array/description/) | 源码：[JavaScript](./2053%20Kth%20Distinct%20String%20in%20an%20Array.js) · [Go](./2053%20Kth%20Distinct%20String%20in%20an%20Array.go) · [Rust](./2053%20Kth%20Distinct%20String%20in%20an%20Array.rs)

## 题目描述

<p><strong>独一无二的字符串</strong>&nbsp;指的是在一个数组中只出现过 <strong>一次</strong>&nbsp;的字符串。</p>

<p>给你一个字符串数组&nbsp;<code>arr</code>&nbsp;和一个整数&nbsp;<code>k</code>&nbsp;，请你返回&nbsp;<code>arr</code>&nbsp;中第&nbsp;<code>k</code>&nbsp;个&nbsp;<strong>独一无二的字符串</strong>&nbsp;。如果&nbsp;<strong>少于</strong>&nbsp;<code>k</code>&nbsp;个独一无二的字符串，那么返回&nbsp;<strong>空字符串</strong>&nbsp;<code>""</code>&nbsp;。</p>

<p>注意，按照字符串在原数组中的 <strong>顺序</strong>&nbsp;找到第 <code>k</code>&nbsp;个独一无二字符串。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre><b>输入：</b>arr = ["d","b","c","b","c","a"], k = 2
<b>输出：</b>"a"
<strong>解释：</strong>
arr 中独一无二字符串包括 "d" 和 "a"<code>&nbsp;。</code>
"d" 首先出现，所以它是第 1 个独一无二字符串。
"a" 第二个出现，所以它是 2 个独一无二字符串。
由于 k == 2 ，返回 "a" 。
</pre>

<p><strong>示例 2:</strong></p>

<pre><b>输入：</b>arr = ["aaa","aa","a"], k = 1
<b>输出：</b>"aaa"
<strong>解释：</strong>
arr 中所有字符串都是独一无二的，所以返回第 1 个字符串 "aaa" 。
</pre>

<p><strong>示例 3：</strong></p>

<pre><b>输入：</b>arr = ["a","b","a"], k = 3
<b>输出：</b>""
<strong>解释：</strong>
唯一一个独一无二字符串是 "b" 。由于少于 3 个独一无二字符串，我们返回空字符串 "" 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= k &lt;= arr.length &lt;= 1000</code></li>
	<li><code>1 &lt;= arr[i].length &lt;= 5</code></li>
	<li><code>arr[i]</code>&nbsp;只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 计数

> **思考**
>
> 「独特」指全局只出现一次。 $n \le 1000$，先计数再按原序扫第二次，遇到频次为 $1$ 则 $k$ 减一，减到 $0$ 即为答案。
>
> 两次线性扫描，无需额外下标结构。

我们可以用一个哈希表 $\textit{cnt}$ 记录每个字符串出现的次数，然后再遍历一次数组，对于每个字符串，如果它出现的次数为 $1$，那么就将 $k$ 减一，直到 $k$ 减为 $0$，返回当前字符串即可。

时间复杂度 $O(L)$，空间复杂度 $O(L)$。其中 $L$ 为数组 $\textit{arr}$ 所有字符串的长度之和。

## Solution Explanation (English)

### Solution 1: Hash Table + Counting

> **Thinking**
>
> A string is distinct iff it occurs once globally. With $n \le 1000$, count first, then scan in order, decrementing $k$ on frequency $1$ until it hits zero.
>
> Two linear passes; no extra index structure.

We can use a hash table $\textit{cnt}$ to record the number of occurrences of each string. Then, we traverse the array once more. For each string, if its occurrence count is $1$, we decrement $k$ by one. When $k$ reaches $0$, we return the current string.

The time complexity is $O(L)$, and the space complexity is $O(L)$, where $L$ is the total length of all strings in the array $\textit{arr}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串数组 arr 与 k"]) --> A["遍历 arr 用哈希表 cnt 统计各串出现次数"]
    A --> B["再次按原序遍历 arr 中每个串 s"]
    B --> C{"cnt[s] == 1?"}
    C -->|"是"| D["k 减 1, 若 k == 0 则返回 s"]
    C -->|"否"| B
    D -->|"k 未归零"| B
    B -->|"遍历结束"| Z(["返回空字符串"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2053 Kth Distinct String in an Array.js](./2053%20Kth%20Distinct%20String%20in%20an%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/kth-distinct-string-in-an-array/description/
 */

/**
 * @param {string[]} arr
 * @param {number} k
 * @return {string}
 */
var kthDistinct = function (arr, k) {
    const cnt = new Map();
    for (const s of arr) {
        cnt.set(s, (cnt.get(s) || 0) + 1);
    }
    for (const s of arr) {
        if (cnt.get(s) === 1 && --k === 0) {
            return s;
        }
    }
    return '';
};
```

### Go

> 源码：[2053 Kth Distinct String in an Array.go](./2053%20Kth%20Distinct%20String%20in%20an%20Array.go)

```go
// @desc see:https://leetcode.com/problems/kth-distinct-string-in-an-array/description/

func kthDistinct(arr []string, k int) string {
	cnt := map[string]int{}
	for _, s := range arr {
		cnt[s]++
	}
	for _, s := range arr {
		if cnt[s] == 1 {
			k--
			if k == 0 {
				return s
			}
		}
	}
	return ""
}
```

### Rust

> 源码：[2053 Kth Distinct String in an Array.rs](./2053%20Kth%20Distinct%20String%20in%20an%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/kth-distinct-string-in-an-array/description/

use std::collections::HashMap;

impl Solution {
    pub fn kth_distinct(arr: Vec<String>, mut k: i32) -> String {
        let mut cnt = HashMap::new();

        for s in &arr {
            *cnt.entry(s).or_insert(0) += 1;
        }

        for s in &arr {
            if *cnt.get(s).unwrap() == 1 {
                k -= 1;
                if k == 0 {
                    return s.clone();
                }
            }
        }

        "".to_string()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2053](https://leetcode.cn/problems/kth-distinct-string-in-an-array/description/) · [LeetCode #2053](https://leetcode.com/problems/kth-distinct-string-in-an-array/description/)。
