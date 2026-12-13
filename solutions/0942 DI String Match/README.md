# [942. 增减字符串匹配 (DI String Match)](https://leetcode.cn/problems/di-string-match/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`双指针`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/di-string-match/description/) · [LeetCode 英文题面](https://leetcode.com/problems/di-string-match/description/) | 源码：[JavaScript](./942%20DI%20String%20Match.js) · [Go](./942%20DI%20String%20Match.go) · [Rust](./942%20DI%20String%20Match.rs)

## 题目描述

<p>由范围 <code>[0,n]</code> 内所有整数组成的 <code>n + 1</code> 个整数的排列序列可以表示为长度为 <code>n</code> 的字符串 <code>s</code> ，其中:</p>

<ul>
	<li>如果&nbsp;<code>perm[i] &lt; perm[i + 1]</code>&nbsp;，那么&nbsp;<code>s[i] == 'I'</code>&nbsp;</li>
	<li>如果&nbsp;<code>perm[i] &gt; perm[i + 1]</code>&nbsp;，那么 <code>s[i] == 'D'</code>&nbsp;</li>
</ul>

<p>给定一个字符串 <code>s</code> ，重构排列&nbsp;<code>perm</code> 并返回它。如果有多个有效排列perm，则返回其中 <strong>任何一个</strong> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "IDID"
<strong>输出：</strong>[0,4,1,3,2]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "III"
<strong>输出：</strong>[0,1,2,3]
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = "DDI"
<strong>输出：</strong>[3,2,0,1]</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code><font color="#c7254e"><font face="Menlo, Monaco, Consolas, Courier New, monospace"><span style="font-size:12.6px"><span style="background-color:#f9f2f4">s</span></span></font></font></code> 只包含字符&nbsp;<code>"I"</code>&nbsp;或&nbsp;<code>"D"</code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 用 $0..n$ 各一次构造排列，使 `'I'`/`'D'` 对应相邻升降。 $n\le 10^5$，不能回溯。遇 `'I'` 放当前最小剩余，遇 `'D'` 放当前最大剩余，最后补上剩下的那个数，贪心即可满足所有相邻关系。

我们可以使用两个指针 `low` 和 `high` 分别表示当前的最小值和最大值，然后遍历字符串 `s`，如果当前字符是 `I`，那么我们就将 `low` 加入到结果数组中，并且 `low` 自增 1；如果当前字符是 `D`，那么我们就将 `high` 加入到结果数组中，并且 `high` 自减 1。

最后，我们将 `low` 加入到结果数组中，返回结果数组即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Greedy Algorithm

> **Thinking**
>
> Build a permutation of $0..n$ whose adjacent rises and falls match `'I'`/`'D'`. $n\le 10^5$, so backtracking is out. Place the current minimum on `'I'` and the current maximum on `'D'`, then append the last leftover; this greedy choice satisfies every neighbor.

We can use two pointers `low` and `high` to represent the current minimum and maximum values, respectively. Then, we traverse the string `s`. If the current character is `I`, we add `low` to the result array, and increment `low` by 1; if the current character is `D`, we add `high` to the result array, and decrement `high` by 1.

Finally, we add `low` to the result array and return the result array.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入模式串 s (长 n)"]) --> A["初始化 low=0, high=n 与结果数组 ans"]
    A --> B["遍历字符 c"]
    B --> C{"c == 'I'?"}
    C -->|"是"| D["放入 low 并将 low 自增 1"]
    C -->|"否"| E["放入 high 并将 high 自减 1"]
    D --> F["遍历完后末尾补入剩余的 low"]
    E --> F
    F --> Z(["返回排列 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[942 DI String Match.js](./942%20DI%20String%20Match.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/di-string-match/description/
 */

/**
 * @param {string} s
 * @return {number[]}
 */
function diStringMatch(s) {
    const ans = [];
    let [low, high] = [
        0,
        s.length
    ];
    for (const c of s){
        if (c === 'I') {
            ans.push(low++);
        } else {
            ans.push(high--);
        }
    }
    ans.push(low);
    return ans;
}
```

### Go

> 源码：[942 DI String Match.go](./942%20DI%20String%20Match.go)

```go
// @desc see:https://leetcode.com/problems/di-string-match/description/

func diStringMatch(s string) (ans []int) {
	low, high := 0, len(s)
	for _, c := range s {
		if c == 'I' {
			ans = append(ans, low)
			low++
		} else {
			ans = append(ans, high)
			high--
		}
	}
	ans = append(ans, low)
	return
}
```

### Rust

> 源码：[942 DI String Match.rs](./942%20DI%20String%20Match.rs)

```rust
// @desc see:https://leetcode.com/problems/di-string-match/description/

impl Solution {
    pub fn di_string_match(s: String) -> Vec<i32> {
        let mut low = 0;
        let mut high = s.len() as i32;
        let mut ans = Vec::with_capacity(s.len() + 1);

        for c in s.chars() {
            if c == 'I' {
                ans.push(low);
                low += 1;
            } else {
                ans.push(high);
                high -= 1;
            }
        }

        ans.push(low);
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #942](https://leetcode.cn/problems/di-string-match/description/) · [LeetCode #942](https://leetcode.com/problems/di-string-match/description/)。
