# [3707. 相等子字符串分数 (Equal Score Substrings)](https://leetcode.cn/problems/equal-score-substrings/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字符串`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/equal-score-substrings/description/) · [LeetCode 英文题面](https://leetcode.com/problems/equal-score-substrings/description/) | 源码：[JavaScript](./3707%20Equal%20Score%20Substrings.js) · [Go](./3707%20Equal%20Score%20Substrings.go) · [Rust](./3707%20Equal%20Score%20Substrings.rs)

## 题目描述

<p>给你一个由小写英文字母组成的字符串 <code>s</code>。</p>

<p>一个字符串的&nbsp;<strong>得分&nbsp;</strong>是其字符在字母表中的位置之和，其中 <code>'a' = 1</code>，<code>'b' = 2</code>，...，<code>'z' = 26</code>。</p>

<p>请你判断是否存在一个下标&nbsp;<code>i</code>，使得该字符串可以被拆分成两个&nbsp;<strong>非空子字符串</strong> <code>s[0..i]</code> 和 <code>s[(i + 1)..(n - 1)]</code>，且它们的得分&nbsp;<strong>相等&nbsp;</strong>。</p>

<p>如果存在这样的拆分，则返回 <code>true</code>，否则返回 <code>false</code>。</p>

<p>一个&nbsp;<strong>子字符串&nbsp;</strong>是字符串中&nbsp;<strong>非空&nbsp;</strong>的连续字符序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">s = "adcb"</span></p>

<p><strong>输出:</strong> <span class="example-io">true</span></p>

<p><strong>解释:</strong></p>

<p>在下标&nbsp;<code>i = 1</code> 处拆分：</p>

<ul>
	<li>左子字符串 = <code>s[0..1] = "ad"</code>，得分 =&nbsp;<code>1 + 4 = 5</code></li>
	<li>右子字符串 = <code>s[2..3] = "cb"</code>，得分 = <code>3 + 2 = 5</code></li>
</ul>

<p>两个子字符串的得分相等，因此输出为 <code>true</code>。</p>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">s = "bace"</span></p>

<p><strong>输出:</strong> <span class="example-io">false</span></p>

<p><strong>解释:​​​​​​</strong></p>

<p>没有拆分能产生相等的得分，因此输出为 <code>false</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>2 &lt;= s.length &lt;= 100</code></li>
	<li><code>s</code> 由小写英文字母组成。</li>
</ul>

## 解题思路（中文）

### 方法一：前缀和

> **思考**
>
> 拆分点只有 $n-1$ 个，但每次重算左右得分会重复扫描。字母得分是前缀可加的，先求总分作为右段，再从左往右把当前字母从右段移到左段，相等即成功。

我们先计算字符串的总得分，记为 $r$。然后我们从左到右遍历前 $n-1$ 个字符，计算前缀得分 $l$，并更新后缀得分 $r$。如果在某个位置 $i$，前缀得分 $l$ 等于后缀得分 $r$，则说明存在一个下标 $i$ 可以将字符串拆分成两个得分相等的子字符串，返回 $\textit{true}$。如果遍历结束后仍未找到这样的下标，返回 $\textit{false}$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是字符串的长度。

## Solution Explanation (English)

### Solution 1: Prefix Sum

> **Thinking**
>
> There are only $n-1$ split points, yet recomputing both sides from scratch repeats work. Letter scores are prefix-additive: start with the total as the right score and move one letter at a time from right to left; equality means a valid split.

We first calculate the total score of the string, denoted as $r$. Then we traverse the first $n-1$ characters from left to right, calculating the prefix score $l$ and updating the suffix score $r$. If at some position $i$, the prefix score $l$ equals the suffix score $r$, it means there exists an index $i$ that can split the string into two substrings with equal scores, so we return $\textit{true}$. If we finish traversing without finding such an index, we return $\textit{false}$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["遍历统计全部字母得分总和记为右段 r"]
    A --> B["初始化左段 l = 0, 遍历切分位 i = 0 到 n - 2"]
    B --> C["将 s[i] 分值移入左段: l += x, r -= x"]
    C --> D{"l 等于 r?"}
    D -->|"是"| E(["找到等分点, 返回 true"])
    D -->|"否"| F{"到达 n - 2 仍未相等?"}
    F -->|"否"| B
    F -->|"是"| Z(["返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3707 Equal Score Substrings.js](./3707%20Equal%20Score%20Substrings.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/equal-score-substrings/description/
 */

/**
 * @param {string} s
 * @return {boolean}
 */
function scoreBalance(s) {
    let [l, r] = [
        0,
        0
    ];
    for (const c of s){
        const x = c.charCodeAt(0) - 96;
        r += x;
    }
    for(let i = 0; i < s.length - 1; ++i){
        const x = s[i].charCodeAt(0) - 96;
        l += x;
        r -= x;
        if (l === r) {
            return true;
        }
    }
    return false;
}
```

### Go

> 源码：[3707 Equal Score Substrings.go](./3707%20Equal%20Score%20Substrings.go)

```go
// @desc see:https://leetcode.com/problems/equal-score-substrings/description/

func scoreBalance(s string) bool {
	var l, r int
	for _, c := range s {
		x := int(c-'a') + 1
		r += x
	}
	for _, c := range s[:len(s)-1] {
		x := int(c-'a') + 1
		l += x
		r -= x
		if l == r {
			return true
		}
	}
	return false
}
```

### Rust

> 源码：[3707 Equal Score Substrings.rs](./3707%20Equal%20Score%20Substrings.rs)

```rust
// @desc see:https://leetcode.com/problems/equal-score-substrings/description/

use std::cmp::Ordering;

impl Solution {
    pub fn score_balance(s: String) -> bool {
        let mut right = s.bytes().map(u32::from).sum::<u32>() - u32::from(b'a' - 1) * s.len() as u32;
        let mut left = 0;

        for c in s.bytes() {
            let c = u32::from(c - (b'a' - 1));

            left += c;
            right -= c;

            match left.cmp(&right) {
                Ordering::Less => {}
                Ordering::Equal => return true,
                Ordering::Greater => break,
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
- 题目来源：[力扣中文 #3707](https://leetcode.cn/problems/equal-score-substrings/description/) · [LeetCode #3707](https://leetcode.com/problems/equal-score-substrings/description/)。
