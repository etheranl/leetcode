# [3223. 操作后字符串的最短长度 (Minimum Length of String After Operations)](https://leetcode.cn/problems/minimum-length-of-string-after-operations/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-length-of-string-after-operations/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-length-of-string-after-operations/description/) | 源码：[JavaScript](./3223%20Minimum%20Length%20of%20String%20After%20Operations.js) · [Go](./3223%20Minimum%20Length%20of%20String%20After%20Operations.go) · [Rust](./3223%20Minimum%20Length%20of%20String%20After%20Operations.rs)

## 题目描述

<p>给你一个字符串&nbsp;<code>s</code>&nbsp;。</p>

<p>你需要对 <code>s</code>&nbsp;执行以下操作 <strong>任意</strong>&nbsp;次：</p>

<ul>
	<li>选择一个下标 <code>i</code>&nbsp;，满足 <code>s[i]</code>&nbsp;左边和右边都&nbsp;<strong>至少</strong>&nbsp;有一个字符与它相同。</li>
	<li>删除 <code>i</code>&nbsp;<strong>左边</strong>&nbsp;离它 <strong>最近</strong>&nbsp;的&nbsp;<code>s[i]</code> 字符。</li>
	<li>删除 <code>i</code>&nbsp;<strong>右边</strong>&nbsp;离它 <strong>最近</strong>&nbsp;的&nbsp;<code>s[i]</code> 字符。</li>
</ul>

<p>请你返回执行完所有操作后， <code>s</code>&nbsp;的 <strong>最短</strong>&nbsp;长度。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>s = "abaacbcbb"</span></p>

<p><span class="example-io"><b>输出：</b>5</span></p>

<p><strong>解释：</strong><br />
我们执行以下操作：</p>

<ul>
	<li>选择下标 2 ，然后删除下标 0 和 3 处的字符，得到&nbsp;<code>s = "bacbcbb"</code>&nbsp;。</li>
	<li>选择下标 3 ，然后删除下标 0 和 5 处的字符，得到&nbsp;<code>s = "acbcb"</code>&nbsp;。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>s = "aa"</span></p>

<p><span class="example-io"><b>输出：</b>2</span></p>

<p><strong>解释：</strong><br />
无法对字符串进行任何操作，所以返回初始字符串的长度。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 2 * 10<sup>5</sup></code></li>
	<li><code>s</code>&nbsp;只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> 操作是删去某字符两侧各一个相同字符。 $n\le 2\times 10^5$，按操作逐步改串会反复移动。同一字符的删除互不依赖其他字母，最终剩余只由该字母频数决定。
>
> 频数为奇数时两侧对称删完后剩 $1$，偶数为 $2$。对 $26$ 个计数求和即最短长度，不必模拟删除顺序。

我们可以统计字符串中每个字符出现的次数，然后遍历计数数组，如果字符出现的次数为奇数，则最后该字符剩余 $1$ 个，如果字符出现的次数为偶数，则最后该字符剩余 $2$ 个。我们可以将所有字符的剩余个数相加，即为最终字符串的长度。

时间复杂度 $O(n)$，空间复杂度 $O(|\Sigma|)$。其中 $n$ 为字符串 $s$ 的长度，而 $|\Sigma|$ 为字符集的大小，本题中 $|\Sigma| = 26$。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> An operation deletes one matching character on each side of a chosen letter. $n\le 2\times 10^5$, so editing the string in place would move too much. Deletions of one letter never depend on another, so the remainder is determined by that letter's frequency alone.
>
> An odd count leaves $1$ after symmetric deletes; an even count leaves $2$. Summing the $26$ counts is the shortest length; the delete order need not be simulated.

We can count the occurrences of each character in the string, and then iterate through the count array. If a character appears an odd number of times, then $1$ of that character remains in the end; if a character appears an even number of times, then $2$ of that character remain. We can sum the remaining counts of all characters to get the final length of the string.

The time complexity is $O(n)$, and the space complexity is $O(|\Sigma|)$, where $n$ is the length of the string $s$, and $|\Sigma|$ is the size of the character set, which is $26$ in this problem.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["哈希表统计各字符出现次数 cnt"]
    A --> B["初始化最短长度 ans = 0"]
    B --> C["遍历每种字符的频次 c"]
    C --> D{"频次 c 为奇数?"}
    D -->|"是"| E["ans += 1"]
    D -->|"否"| F["ans += 2"]
    E --> C
    F --> C
    C -->|"遍历结束"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3223 Minimum Length of String After Operations.js](./3223%20Minimum%20Length%20of%20String%20After%20Operations.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-length-of-string-after-operations/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function minimumLength(s) {
    const cnt = new Map();
    for (const c of s){
        cnt.set(c, (cnt.get(c) || 0) + 1);
    }
    let ans = 0;
    for (const x of cnt.values()){
        ans += x & 1 ? 1 : 2;
    }
    return ans;
}
```

### Go

> 源码：[3223 Minimum Length of String After Operations.go](./3223%20Minimum%20Length%20of%20String%20After%20Operations.go)

```go
// @desc see:https://leetcode.com/problems/minimum-length-of-string-after-operations/description/

func minimumLength(s string) (ans int) {
	cnt := [26]int{}
	for _, c := range s {
		cnt[c-'a']++
	}
	for _, x := range cnt {
		if x > 0 {
			if x&1 == 1 {
				ans += 1
			} else {
				ans += 2
			}
		}
	}
	return
}
```

### Rust

> 源码：[3223 Minimum Length of String After Operations.rs](./3223%20Minimum%20Length%20of%20String%20After%20Operations.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-length-of-string-after-operations/description/

impl Solution {
    pub fn minimum_length(s: String) -> i32 {
        let mut counts = [0_u32; 26];

        for c in s.into_bytes() {
            counts[usize::from(c) - usize::from(b'a')] += 1;
        }

        counts
            .iter()
            .map(|&count| if count < 3 { count } else { 2 - count % 2 })
            .sum::<u32>()
            .cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3223](https://leetcode.cn/problems/minimum-length-of-string-after-operations/description/) · [LeetCode #3223](https://leetcode.com/problems/minimum-length-of-string-after-operations/description/)。
