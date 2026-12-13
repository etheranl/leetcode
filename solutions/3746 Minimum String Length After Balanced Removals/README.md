# [3746. 等量移除后的字符串最小长度 (Minimum String Length After Balanced Removals)](https://leetcode.cn/problems/minimum-string-length-after-balanced-removals/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`字符串`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-string-length-after-balanced-removals/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-string-length-after-balanced-removals/description/) | 源码：[JavaScript](./3746%20Minimum%20String%20Length%20After%20Balanced%20Removals.js) · [Go](./3746%20Minimum%20String%20Length%20After%20Balanced%20Removals.go) · [Rust](./3746%20Minimum%20String%20Length%20After%20Balanced%20Removals.rs)

## 题目描述

<p>给你一个仅由字符 <code>'a'</code> 和 <code>'b'</code> 组成的字符串 <code>s</code>。</p>

<p>你可以反复移除<strong>&nbsp;任意子字符串</strong>&nbsp;，只要该子字符串中 <code>'a'</code> 和 <code>'b'</code> 的数量相等。每次移除后，剩余部分的字符串将无缝拼接在一起。</p>

<p>返回一个整数，表示经过任意次数的操作后，字符串可能的&nbsp;<strong>最小长度&nbsp;</strong>。</p>

<p><strong>子字符串&nbsp;</strong>是字符串中一个连续、非空的字符序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = <code>"aabbab"</code></span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>子字符串 <code>"aabbab"</code> 中有三个 <code>'a'</code> 和三个 <code>'b'</code>。由于它们的数量相等，可以直接移除整个字符串，最小长度为 0。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = <code>"aaaa"</code></span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p>字符串 <code>"aaaa"</code> 中每个子字符串都仅包含 <code>'a'</code>，无法移除任何部分，因此最小长度仍为 4。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = <code>"aaabb"</code></span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p>首先移除子字符串 <code>"ab"</code>，剩下 <code>"aab"</code>。然后再移除新的子字符串 <code>"ab"</code>，剩下 <code>"a"</code>。无法再移除任何部分，因此最小长度为 1。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s[i]</code> 是 <code>'a'</code> 或 <code>'b'</code>。</li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> 只要某段 $a,b$ 个数相同即可整段删去，最终无法再删当且仅当剩下的全是同一种字符。因此答案是两种字符个数之差的绝对值，不必模拟删除过程。

根据题目描述，只要相邻字符不同，我们就可以移除它们。因此，最终剩下的字符串中只会包含相同字符，即全部是 'a' 或全部是 'b'。所以我们只需要计算字符串中 'a' 和 'b' 的数量，最终的最小长度就是两者数量的差的绝对值。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是字符串的长度。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> Any substring with equally many $a$s and $b$s may be deleted, and nothing remains deletable iff the leftover letters are all the same. The answer is therefore the absolute difference of the two counts; we need not simulate the removals.

According to the problem description, as long as adjacent characters are different, we can remove them. Therefore, the final remaining string will only contain the same character, either all 'a' or all 'b'. So we only need to count the number of 'a' and 'b' in the string, and the final minimum length is the absolute difference between their counts.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入仅含 a b 的串 s"]) --> A["遍历统计字符 a 的出现次数 cntA"]
    A --> B["计算字符 b 的个数 cntB = len(s) - cntA"]
    B --> C["成对消除后剩单一字符，长度为 abs(cntA - cntB)"]
    C --> Z(["返回最小剩余长度"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3746 Minimum String Length After Balanced Removals.js](./3746%20Minimum%20String%20Length%20After%20Balanced%20Removals.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-string-length-after-balanced-removals/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function minLengthAfterRemovals(s) {
    let a = 0;
    for (const c of s){
        if (c === 'a') {
            ++a;
        }
    }
    const b = s.length - a;
    return Math.abs(a - b);
}
```

### Go

> 源码：[3746 Minimum String Length After Balanced Removals.go](./3746%20Minimum%20String%20Length%20After%20Balanced%20Removals.go)

```go
// @desc see:https://leetcode.com/problems/minimum-string-length-after-balanced-removals/description/

func minLengthAfterRemovals(s string) int {
	a := strings.Count(s, "a")
	b := len(s) - a
	return abs(a - b)
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[3746 Minimum String Length After Balanced Removals.rs](./3746%20Minimum%20String%20Length%20After%20Balanced%20Removals.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-string-length-after-balanced-removals/description/

impl Solution {
    pub fn min_length_after_removals(s: String) -> i32 {
        let sum = s.bytes().map(u32::from).sum::<u32>();
        let n = s.len() as u32;
        let b_count = sum - u32::from(b'a') * n;
        let a_count = n - b_count;

        a_count.abs_diff(b_count).cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3746](https://leetcode.cn/problems/minimum-string-length-after-balanced-removals/description/) · [LeetCode #3746](https://leetcode.com/problems/minimum-string-length-after-balanced-removals/description/)。
