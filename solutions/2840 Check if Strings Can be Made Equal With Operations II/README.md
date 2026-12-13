# [2840. 判断通过操作能否让字符串相等 II (Check if Strings Can be Made Equal With Operations II)](https://leetcode.cn/problems/check-if-strings-can-be-made-equal-with-operations-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/check-if-strings-can-be-made-equal-with-operations-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/check-if-strings-can-be-made-equal-with-operations-ii/description/) | 源码：[JavaScript](./2840%20Check%20if%20Strings%20Can%20be%20Made%20Equal%20With%20Operations%20II.js) · [Go](./2840%20Check%20if%20Strings%20Can%20be%20Made%20Equal%20With%20Operations%20II.go) · [Rust](./2840%20Check%20if%20Strings%20Can%20be%20Made%20Equal%20With%20Operations%20II.rs)

## 题目描述

<p>给你两个字符串&nbsp;<code>s1</code>&nbsp;和&nbsp;<code>s2</code>&nbsp;，两个字符串长度都为&nbsp;<code>n</code>&nbsp;，且只包含&nbsp;<strong>小写&nbsp;</strong>英文字母。</p>

<p>你可以对两个字符串中的 <strong>任意一个</strong>&nbsp;执行以下操作 <strong>任意</strong>&nbsp;次：</p>

<ul>
	<li>选择两个下标&nbsp;<code>i</code> 和&nbsp;<code>j</code>&nbsp;，满足 <code>i &lt; j</code>&nbsp;且 <code>j - i</code>&nbsp;是 <strong>偶数</strong>，然后 <strong>交换</strong> 这个字符串中两个下标对应的字符。</li>
</ul>

<p>&nbsp;</p>

<p>如果你可以让字符串<em>&nbsp;</em><code>s1</code><em> </em>和<em>&nbsp;</em><code>s2</code>&nbsp;相等，那么返回 <code>true</code>&nbsp;，否则返回 <code>false</code>&nbsp;。</p>

<p>&nbsp;</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>s1 = "abcdba", s2 = "cabdab"
<b>输出：</b>true
<b>解释：</b>我们可以对 s1 执行以下操作：
- 选择下标 i = 0 ，j = 2 ，得到字符串 s1 = "cbadba" 。
- 选择下标 i = 2 ，j = 4 ，得到字符串 s1 = "cbbdaa" 。
- 选择下标 i = 1 ，j = 5 ，得到字符串 s1 = "cabdab" = s2 。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>s1 = "abe", s2 = "bea"
<b>输出：</b>false
<b>解释：</b>无法让两个字符串相等。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == s1.length == s2.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>s1</code> 和&nbsp;<code>s2</code>&nbsp;只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> 操作仍只能交换同奇偶下标，与上一题相同，只是长度更大。偶数位与奇数位各自可任意重排，两组计数相等即可。

我们观察题目中的操作，可以发现，如果字符串的两个下标 $i$ 和 $j$ 的奇偶性相同，那么它们可以通过交换改变顺序。

因此，我们可以统计两个字符串中奇数下标的字符的出现次数，以及偶数下标的字符的出现次数，如果两个字符串的统计结果相同，那么我们就可以通过操作使得两个字符串相等。

时间复杂度 $O(n + |\Sigma|)$，空间复杂度 $O(|\Sigma|)$。其中 $n$ 是字符串的长度，而 $\Sigma$ 是字符集。

相似题目：

- [2839. 判断通过操作能否让字符串相等 I](https://github.com/doocs/leetcode/blob/main/solution/2800-2899/2839.Check%20if%20Strings%20Can%20be%20Made%20Equal%20With%20Operations%20I/README.md)

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> Swaps still mix only same-parity indices, now on a longer string. Even and odd positions remain two independent multisets; matching their counts is enough.

We observe the operation in the problem, and find that if the parity of the two indices $i$ and $j$ of the string is the same, then their order can be changed by swapping.

Therefore, we can count the occurrence times of the characters at odd indices and even indices in the two strings. If the counting results of the two strings are the same, then we can make the two strings equal through the operation.

The time complexity is $O(n + |\Sigma|)$, and the space complexity is $O(|\Sigma|)$, where $n$ is the length of the string, and $\Sigma$ is the character set.

Similar problems:

- [2839. Check if Strings Can be Made Equal With Operations I](https://github.com/doocs/leetcode/blob/main/solution/2800-2899/2839.Check%20if%20Strings%20Can%20be%20Made%20Equal%20With%20Operations%20I/README_EN.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入等长字符串 s1 与 s2"]) --> A["同奇偶下标可任意重排，建 2×26 计数表 cnt"]
    A --> B["同时扫描 s1 与 s2 的每个下标 i"]
    B --> C["对 cnt[i & 1] 中的 s1[i] 加 1、s2[i] 减 1"]
    C --> B
    B --> D{"奇偶两行所有计数差均为 0?"}
    D -->|"是"| E(["返回 true"])
    D -->|"否"| F(["返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2840 Check if Strings Can be Made Equal With Operations II.js](./2840%20Check%20if%20Strings%20Can%20be%20Made%20Equal%20With%20Operations%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/check-if-strings-can-be-made-equal-with-operations-ii/description/
 */

/**
 * @param {string} s1
 * @param {string} s2
 * @return {boolean}
 */
function checkStrings(s1, s2) {
    const cnt = Array.from({
        length: 2
    }, ()=>Array.from({
            length: 26
        }, ()=>0));
    for(let i = 0; i < s1.length; ++i){
        ++cnt[i & 1][s1.charCodeAt(i) - 97];
        --cnt[i & 1][s2.charCodeAt(i) - 97];
    }
    return cnt.every((arr)=>arr.every((x)=>x === 0));
}
```

### Go

> 源码：[2840 Check if Strings Can be Made Equal With Operations II.go](./2840%20Check%20if%20Strings%20Can%20be%20Made%20Equal%20With%20Operations%20II.go)

```go
// @desc see:https://leetcode.com/problems/check-if-strings-can-be-made-equal-with-operations-ii/description/

func checkStrings(s1 string, s2 string) bool {
	cnt := [2][26]int{}
	for i := 0; i < len(s1); i++ {
		cnt[i&1][s1[i]-'a']++
		cnt[i&1][s2[i]-'a']--
	}
	for i := 0; i < 26; i++ {
		if cnt[0][i] != 0 || cnt[1][i] != 0 {
			return false
		}
	}
	return true
}
```

### Rust

> 源码：[2840 Check if Strings Can be Made Equal With Operations II.rs](./2840%20Check%20if%20Strings%20Can%20be%20Made%20Equal%20With%20Operations%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/check-if-strings-can-be-made-equal-with-operations-ii/description/

impl Solution {
    pub fn check_strings(s1: String, s2: String) -> bool {
        let mut cnt: [[i32; 26]; 2] = [[0; 26]; 2];
        let n = s1.len();
        let s1 = s1.as_bytes();
        let s2 = s2.as_bytes();

        for i in 0..n {
            let idx = (i & 1) as usize;
            cnt[idx][(s1[i] - b'a') as usize] += 1;
            cnt[idx][(s2[i] - b'a') as usize] -= 1;
        }

        cnt.iter().all(|row| row.iter().all(|&x| x == 0))
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2840](https://leetcode.cn/problems/check-if-strings-can-be-made-equal-with-operations-ii/description/) · [LeetCode #2840](https://leetcode.com/problems/check-if-strings-can-be-made-equal-with-operations-ii/description/)。
