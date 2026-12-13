# [1525. 字符串的好分割数目 (Number of Good Ways to Split a String)](https://leetcode.cn/problems/number-of-good-ways-to-split-a-string/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`哈希表`、`字符串`、`动态规划`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-good-ways-to-split-a-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-good-ways-to-split-a-string/description/) | 源码：[JavaScript](./1525%20Number%20of%20Good%20Ways%20to%20Split%20a%20String.js) · [Go](./1525%20Number%20of%20Good%20Ways%20to%20Split%20a%20String.go) · [Rust](./1525%20Number%20of%20Good%20Ways%20to%20Split%20a%20String.rs)

## 题目描述

<p>给你一个字符串&nbsp;<code>s</code>&nbsp;，一个分割被称为 「好分割」&nbsp;当它满足：将&nbsp;<code>s</code>&nbsp;分割成 2 个字符串&nbsp;<code>p</code> 和&nbsp;<code>q</code>&nbsp;，它们连接起来等于&nbsp;<code>s</code>&nbsp;且 <code>p</code>&nbsp;和 <code>q</code>&nbsp;中不同字符的数目相同。</p>

<p>请你返回 <code>s</code>&nbsp;中好分割的数目。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>s = &quot;aacaba&quot;
<strong>输出：</strong>2
<strong>解释：</strong>总共有 5 种分割字符串 <code>&quot;aacaba&quot;</code> 的方法，其中 2 种是好分割。
(&quot;a&quot;, &quot;acaba&quot;) 左边字符串和右边字符串分别包含 1 个和 3 个不同的字符。
(&quot;aa&quot;, &quot;caba&quot;) 左边字符串和右边字符串分别包含 1 个和 3 个不同的字符。
(&quot;aac&quot;, &quot;aba&quot;) 左边字符串和右边字符串分别包含 2 个和 2 个不同的字符。这是一个好分割。
(&quot;aaca&quot;, &quot;ba&quot;) 左边字符串和右边字符串分别包含 2 个和 2 个不同的字符。这是一个好分割。
(&quot;aacab&quot;, &quot;a&quot;) 左边字符串和右边字符串分别包含 3 个和 1 个不同的字符。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>s = &quot;abcd&quot;
<strong>输出：</strong>1
<strong>解释：</strong>好分割为将字符串分割成 (&quot;ab&quot;, &quot;cd&quot;) 。
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>s = &quot;aaaaa&quot;
<strong>输出：</strong>4
<strong>解释：</strong>所有分割都是好分割。</pre>

<p><strong>示例 4：</strong></p>

<pre><strong>输入：</strong>s = &quot;acbadbaada&quot;
<strong>输出：</strong>2
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>s</code>&nbsp;只包含小写英文字母。</li>
	<li><code>1 &lt;= s.length &lt;= 10^5</code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 统计使左右两段不同字符种数相等的拆分位置。 $n\le 10^5$，若对每个切点各扫一遍左右，总时间平方级。
>
> 右侧字符种数可由全局计数得到，左侧种数随指针单调增加。从左到右移动切点：把当前字符记入左侧集合，并从右侧计数中减一，计数归零则从右侧表删除。两侧键的个数相等时即可计入答案，一次遍历完成。

我们维护两个哈希表，分别记录左侧出现的字符、右侧的字符以及出现的次数。初始时，左侧的哈希表为空，右侧的哈希表为字符串 $s$ 中所有字符出现的次数。

接下来，我们从左到右遍历字符串 $s$，对于遍历到的字符 $c$，我们将其加入左侧的哈希表，同时将其在右侧的哈希表中的出现次数减一。如果减一后，右侧哈希表中的出现次数为 0，则将其从右侧哈希表中移除。然后，我们判断左侧哈希表中的键值对数量是否与右侧哈希表中的键值对数量相等，如果相等，则将答案加一。

最终，我们返回答案即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Count splits where the two sides have equally many distinct characters. $n\le 10^5$, so rescanning both sides at every cut is quadratic.
>
> The right-hand alphabet starts as a global frequency map; the left-hand set only grows. Moving the cut to the right inserts the current character on the left and decrements it on the right, dropping the key when the count hits zero. Whenever the two maps have the same size, the split is good. One pass suffices.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["统计全部字符频次存入右表 right，左表 left 置空"]
    A --> B["从左到右扫描字符 c 作为切分点"]
    B --> C["c 加入 left，在 right 中减 1（归零则删键）"]
    C --> D{"left.size == right.size?"}
    D -->|"是"| E["好分割计数 ans++"]
    D -->|"否"| F["继续移动切分点"]
    E --> F
    F --> Z(["遍历结束返回好分割数目 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1525 Number of Good Ways to Split a String.js](./1525%20Number%20of%20Good%20Ways%20to%20Split%20a%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-good-ways-to-split-a-string/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
var numSplits = function(s) {
  const leftDistinct = new Map();
  const rightDistinct = new Map();
  let result = 0;

  for (const char of s) {
    rightDistinct.set(char, (rightDistinct.get(char) || 0) + 1);
  }

  for (let i = 0; i < s.length - 1; i++) {
    const char = s[i];
    leftDistinct.set(char, (leftDistinct.get(char) || 0) + 1);

    if (rightDistinct.get(char) === 1) {
      rightDistinct.delete(char);
    } else {
      rightDistinct.set(char, rightDistinct.get(char) - 1);
    }

    if (leftDistinct.size === rightDistinct.size) {
      result++;
    }
  }

  return result;
};
```

### Go

> 源码：[1525 Number of Good Ways to Split a String.go](./1525%20Number%20of%20Good%20Ways%20to%20Split%20a%20String.go)

```go
// @desc see:https://leetcode.com/problems/number-of-good-ways-to-split-a-string/description/

func numSplits(s string) (ans int) {
	cnt := map[rune]int{}
	for _, c := range s {
		cnt[c]++
	}
	vis := map[rune]bool{}
	for _, c := range s {
		vis[c] = true
		cnt[c]--
		if cnt[c] == 0 {
			delete(cnt, c)
		}
		if len(vis) == len(cnt) {
			ans++
		}
	}
	return
}
```

### Rust

> 源码：[1525 Number of Good Ways to Split a String.rs](./1525%20Number%20of%20Good%20Ways%20to%20Split%20a%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-good-ways-to-split-a-string/description/

use std::cmp::Ordering;

impl Solution {
    pub fn num_splits(s: String) -> i32 {
        let mut right_counts = [0_u32; 26];
        let mut right = 0;

        for c in s.bytes() {
            let right_count = &mut right_counts[usize::from(c) - usize::from(b'a')];

            right += u32::from(*right_count == 0);
            *right_count += 1;
        }

        let mut left_counts = [0_u32; 26];
        let mut left = 0;
        let mut result = 0;

        for c in s.bytes() {
            let left_count = &mut left_counts[usize::from(c) - usize::from(b'a')];

            left += u32::from(*left_count == 0);
            *left_count += 1;

            let right_count = &mut right_counts[usize::from(c) - usize::from(b'a')];

            *right_count -= 1;
            right -= u32::from(*right_count == 0);

            match left.cmp(&right) {
                Ordering::Less => {}
                Ordering::Equal => result += 1,
                Ordering::Greater => break,
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1525](https://leetcode.cn/problems/number-of-good-ways-to-split-a-string/description/) · [LeetCode #1525](https://leetcode.com/problems/number-of-good-ways-to-split-a-string/description/)。
