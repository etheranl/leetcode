# [2399. 检查相同字母间的距离 (Check Distances Between Same Letters)](https://leetcode.cn/problems/check-distances-between-same-letters/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/check-distances-between-same-letters/description/) · [LeetCode 英文题面](https://leetcode.com/problems/check-distances-between-same-letters/description/) | 源码：[JavaScript](./2399%20Check%20Distances%20Between%20Same%20Letters.js) · [Go](./2399%20Check%20Distances%20Between%20Same%20Letters.go) · [Rust](./2399%20Check%20Distances%20Between%20Same%20Letters.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的字符串 <code>s</code> ，该字符串仅由小写英文字母组成，<code>s</code> 中的每个字母都 <strong>恰好</strong> 出现 <strong>两次</strong> 。另给你一个下标从 <strong>0</strong> 开始、长度为 <code>26</code> 的的整数数组 <code>distance</code> 。</p>

<p>字母表中的每个字母按从 <code>0</code> 到 <code>25</code> 依次编号（即，<code>'a' -&gt; 0</code>, <code>'b' -&gt; 1</code>, <code>'c' -&gt; 2</code>, ... , <code>'z' -&gt; 25</code>）。</p>

<p>在一个 <strong>匀整</strong> 字符串中，第 <code>i</code> 个字母的两次出现之间的字母数量是 <code>distance[i]</code> 。如果第 <code>i</code> 个字母没有在 <code>s</code> 中出现，那么 <code>distance[i]</code> 可以 <strong>忽略</strong> 。</p>

<p>如果 <code>s</code> 是一个 <strong>匀整</strong> 字符串，返回 <code>true</code> ；否则，返回 <code>false</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>s = "abaccb", distance = [1,3,0,5,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]
<strong>输出：</strong>true
<strong>解释：</strong>
- 'a' 在下标 0 和下标 2 处出现，所以满足 distance[0] = 1 。
- 'b' 在下标 1 和下标 5 处出现，所以满足 distance[1] = 3 。
- 'c' 在下标 3 和下标 4 处出现，所以满足 distance[2] = 0 。
注意 distance[3] = 5 ，但是由于 'd' 没有在 s 中出现，可以忽略。
因为 s 是一个匀整字符串，返回 true 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>s = "aa", distance = [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]
<strong>输出：</strong>false
<strong>解释：</strong>
- 'a' 在下标 0 和 1 处出现，所以两次出现之间的字母数量为 0 。
但是 distance[0] = 1 ，s 不是一个匀整字符串。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= s.length &lt;= 52</code></li>
	<li><code>s</code> 仅由小写英文字母组成</li>
	<li><code>s</code> 中的每个字母恰好出现两次</li>
	<li><code>distance.length == 26</code></li>
	<li><code>0 &lt;= distance[i] &lt;= 50</code></li>
</ul>

## 解题思路（中文）

### 方法一：数组或哈希表

> **思考**
>
> 每个字母恰好出现两次，需验证中间隔的字符数等于 $\textit{distance}$ 中的给定值。 $s$ 至多 $52$，记下上次下标即可。
>
> 第一次记下位置，第二次比较间距；不符则失败。未在串中出现的字母不必检查。

我们可以用哈希表 $d$ 记录每个字母出现的下标，然后遍历哈希表，判断每个字母的下标之差是否等于 $\textit{distance}$ 中对应的值。如果出现不等的情况，直接返回 `false`。如果遍历结束后，没有出现不等的情况，返回 `true`。

时间复杂度 $O(n)$，空间复杂度 $O(|\Sigma|)$。其中 $n$ 为字符串 $s$ 的长度，而 $\Sigma$ 为字符集，这里为小写字母集合。

## Solution Explanation (English)

### Solution 1: Array or Hash Table

> **Thinking**
>
> Each letter appears twice; the gap must match $\textit{distance}$. $|s| \le 52$, so storing the previous index is enough.
>
> Record the first index; on the second occurrence compare the gap and fail on a mismatch. Letters that never appear need no check.

We can use a hash table $d$ to record the indices of each letter's occurrences. Then, traverse the hash table and check if the difference between the indices of each letter equals the corresponding value in the $\textit{distance}$ array. If any discrepancy is found, return `false`. If the traversal completes without discrepancies, return `true`.

The time complexity is $O(n)$, and the space complexity is $O(|\Sigma|)$, where $n$ is the length of the string $s$, and $\Sigma$ is the character set, which in this case is the set of lowercase letters.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与间距数组 distance"]) --> A["初始化定长 26 的位置数组 d 为 0"]
    A --> B["遍历 s 每个位置 i 与字母索引 j"]
    B --> C{"d[j] 不为 0（第二次遇到该字母）?"}
    C -->|"是"| D{"间距 i - d[j] - 1 ≠ distance[j]?"}
    D -->|"是"| E(["距离不符，直接返回 false"])
    D -->|"否"| F["继续扫描下一字符"]
    C -->|"否"| G["记录首次下标 d[j] = i"]
    G --> F
    F --> Z(["所有字母校验通过，返回 true"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2399 Check Distances Between Same Letters.js](./2399%20Check%20Distances%20Between%20Same%20Letters.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/check-distances-between-same-letters/description/
 */

/**
 * @param {string} s
 * @param {number[]} distance
 * @return {boolean}
 */
function checkDistances(s, distance) {
    const d = Array(26).fill(0);
    const n = s.length;
    for(let i = 1; i <= n; ++i){
        const j = s.charCodeAt(i - 1) - 97;
        if (d[j] && i - d[j] - 1 !== distance[j]) {
            return false;
        }
        d[j] = i;
    }
    return true;
}
```

### Go

> 源码：[2399 Check Distances Between Same Letters.go](./2399%20Check%20Distances%20Between%20Same%20Letters.go)

```go
// @desc see:https://leetcode.com/problems/check-distances-between-same-letters/description/

func checkDistances(s string, distance []int) bool {
	d := [26]int{}
	for i, c := range s {
		c -= 'a'
		if d[c] > 0 && i-d[c] != distance[c] {
			return false
		}
		d[c] = i + 1
	}
	return true
}
```

### Rust

> 源码：[2399 Check Distances Between Same Letters.rs](./2399%20Check%20Distances%20Between%20Same%20Letters.rs)

```rust
// @desc see:https://leetcode.com/problems/check-distances-between-same-letters/description/

impl Solution {
    pub fn check_distances(s: String, distance: Vec<i32>) -> bool {
        let n = s.len();
        let s = s.as_bytes();
        let mut d = [0; 26];
        for i in 0..n {
            let j = (s[i] - b'a') as usize;
            let i = i as i32;
            if d[j] > 0 && i - d[j] != distance[j] {
                return false;
            }
            d[j] = i + 1;
        }
        true
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2399](https://leetcode.cn/problems/check-distances-between-same-letters/description/) · [LeetCode #2399](https://leetcode.com/problems/check-distances-between-same-letters/description/)。
