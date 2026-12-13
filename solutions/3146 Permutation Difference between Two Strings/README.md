# [3146. 两个字符串的排列差 (Permutation Difference between Two Strings)](https://leetcode.cn/problems/permutation-difference-between-two-strings/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/permutation-difference-between-two-strings/description/) · [LeetCode 英文题面](https://leetcode.com/problems/permutation-difference-between-two-strings/description/) | 源码：[JavaScript](./3146%20Permutation%20Difference%20between%20Two%20Strings.js) · [Go](./3146%20Permutation%20Difference%20between%20Two%20Strings.go) · [Rust](./3146%20Permutation%20Difference%20between%20Two%20Strings.rs)

## 题目描述

<p>给定两个字符串 <code>s</code> 和 <code>t</code>，其中每个字符在 <code>s</code> 中&nbsp;<strong>最多&nbsp;</strong>出现一次，并且 <code>t</code> 是 <code>s</code> 的一个&nbsp;<strong>排列</strong>。</p>

<p><code>s</code> 和 <code>t</code> 之间的&nbsp;<strong>排列差&nbsp;</strong>定义为：对于每个字符，计算它在 <code>s</code> 中出现的下标与在 <code>t</code> 中出现的下标之差的&nbsp;<strong>绝对值</strong>，然后将这些绝对值&nbsp;<strong>求和</strong>。</p>

<p>返回 <code>s</code> 和 <code>t</code> 之间的&nbsp;<strong>排列差</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">s = "abc", t = "bac"</span></p>

<p><strong>输出：</strong><span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>对于 <code>s = "abc"</code> 和 <code>t = "bac"</code>，排列差是：</p>

<ul>
	<li><code>"a"</code> 在 <code>s</code> 中的位置与在 <code>t</code> 中的位置之差的绝对值。</li>
	<li><code>"b"</code> 在 <code>s</code> 中的位置与在 <code>t</code> 中的位置之差的绝对值。</li>
	<li><code>"c"</code> 在 <code>s</code> 中的位置与在 <code>t</code> 中的位置之差的绝对值。</li>
</ul>

<p>即，<code>s</code> 和 <code>t</code> 的排列差等于 <code>|0 - 1| + |1 - 0| + |2&nbsp;- 2| = 2</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">s = "abcde", t = "edbac"</span></p>

<p><strong>输出：</strong><span class="example-io">12</span></p>

<p><strong>解释：</strong> <code>s</code> 和 <code>t</code> 的排列差等于 <code>|0 - 3| + |1 - 2| + |2 - 4| + |3 - 1| + |4 - 0| = 12</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 26</code></li>
	<li>每个字符在 <code>s</code> 中最多出现一次。</li>
	<li><code>t</code> 是 <code>s</code> 的一个排列。</li>
	<li><code>s</code> 仅由小写英文字母组成。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表或数组

> **思考**
>
> 差值为同一字母在 $s$ 与 $t$ 中下标差的绝对值之和。对每个字母在另一串里线性查找是平方的。
>
> $s$ 是排列， $t$ 亦然，字母到下标是双射，一次建表即可。
>
> 用哈希（或长 $26$ 的数组）记下 $s$ 中位置，再扫 $t$ 累加绝对差。

我们可以使用哈希表或者一个长度为 $26$ 的数组 $d$ 来存储字符串 $s$ 中每个字符的位置。

然后遍历字符串 $t$，计算每个字符在字符串 $t$ 中的位置与在字符串 $s$ 中的位置之差的绝对值之和即可。

时间复杂度 $O(n)$，空间复杂度 $O(|\Sigma|)$。其中 $n$ 为字符串 $s$ 的长度，而 $\Sigma$ 为字符集，这里是小写英文字母，所以 $|\Sigma| \leq 26$。

## Solution Explanation (English)

### Solution 1: Hash Table or Array

> **Thinking**
>
> The difference sums absolute index gaps of each letter in $s$ and $t$. Searching the other string per letter is quadratic.
>
> Both strings are permutations, so letter-to-index is a bijection and one map suffices.
>
> Store positions of $s$, then walk $t$ and add $|d[c]-i|$.

We can use a hash table or an array of length $26$, denoted as $d$, to store the positions of each character in the string $s$.

Then, we traverse the string $t$ and calculate the sum of the absolute differences between the positions of each character in the string $t$ and the positions in the string $s$.

The time complexity is $O(n)$, and the space complexity is $O(|\Sigma|)$, where $n$ is the length of the string $s$, and $\Sigma$ is the character set. Here, it is lowercase English letters, so $|\Sigma| \leq 26$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入排列字符串 s 与 t"]) --> A["用长度 26 数组 d 记录 s 中各字符下标"]
    A --> B["初始化排列差 ans = 0"]
    B --> C["遍历字符串 t 的每个字符与下标 i"]
    C --> D["累加绝对差 |d[t[i]] - i| 到 ans"]
    D --> E{"遍历完成?"}
    E -->|"否"| C
    E -->|"是"| Z(["返回总排列差 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3146 Permutation Difference between Two Strings.js](./3146%20Permutation%20Difference%20between%20Two%20Strings.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/permutation-difference-between-two-strings/description/
 */

/**
 * @param {string} s
 * @param {string} t
 * @return {number}
 */
function findPermutationDifference(s, t) {
    const d = Array(26).fill(0);
    const n = s.length;
    for(let i = 0; i < n; ++i){
        d[s.charCodeAt(i) - 97] = i;
    }
    let ans = 0;
    for(let i = 0; i < n; ++i){
        ans += Math.abs(d[t.charCodeAt(i) - 97] - i);
    }
    return ans;
}
```

### Go

> 源码：[3146 Permutation Difference between Two Strings.go](./3146%20Permutation%20Difference%20between%20Two%20Strings.go)

```go
// @desc see:https://leetcode.com/problems/permutation-difference-between-two-strings/description/

func findPermutationDifference(s string, t string) (ans int) {
	d := [26]int{}
	for i, c := range s {
		d[c-'a'] = i
	}
	for i, c := range t {
		ans += max(d[c-'a']-i, i-d[c-'a'])
	}
	return
}
```

### Rust

> 源码：[3146 Permutation Difference between Two Strings.rs](./3146%20Permutation%20Difference%20between%20Two%20Strings.rs)

```rust
// @desc see:https://leetcode.com/problems/permutation-difference-between-two-strings/description/

impl Solution {
    fn get_indices(s: &str) -> [u8; 26] {
        let mut result = [0; 26];

        (1..)
            .zip(s.bytes())
            .for_each(|(i, c)| result[usize::from(c) - usize::from(b'a')] = i);

        result
    }

    pub fn find_permutation_difference(s: String, t: String) -> i32 {
        let s_indices = Self::get_indices(&s);
        let t_indices = Self::get_indices(&t);

        drop((s, t));

        s_indices
            .iter()
            .zip(&t_indices)
            .map(|(&i, &j)| i32::from(j.abs_diff(i)))
            .sum()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3146](https://leetcode.cn/problems/permutation-difference-between-two-strings/description/) · [LeetCode #3146](https://leetcode.com/problems/permutation-difference-between-two-strings/description/)。
