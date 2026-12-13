# [38. 外观数列 (Count and Say)](https://leetcode.cn/problems/count-and-say/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/count-and-say/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-and-say/description/) | 源码：[JavaScript](./38%20Count%20and%20Say.js) · [Go](./38%20Count%20and%20Say.go) · [Rust](./38%20Count%20and%20Say.rs)

## 题目描述

<p>「外观数列」是一个数位字符串序列，由递归公式定义：</p>

<ul>
	<li><code>countAndSay(1) = "1"</code></li>
	<li><code>countAndSay(n)</code> 是&nbsp;<code>countAndSay(n-1)</code> 的行程长度编码。</li>
</ul>

<p>&nbsp;</p>

<ul>
</ul>

<p><a href="https://baike.baidu.com/item/%E8%A1%8C%E7%A8%8B%E9%95%BF%E5%BA%A6%E7%BC%96%E7%A0%81/2931940">行程长度编码</a>（RLE）是一种字符串压缩方法，其工作原理是通过将每个最大连续相同字符组替换为该组的长度后加上该字符本身。例如，要压缩字符串&nbsp;<code>"3322251"</code>&nbsp;，我们将&nbsp;<code>"33"</code>&nbsp;用&nbsp;<code>"23"</code>&nbsp;替换，将&nbsp;<code>"222"</code>&nbsp;用&nbsp;<code>"32"</code>&nbsp;替换，将&nbsp;<code>"5"</code>&nbsp;用&nbsp;<code>"15"</code>&nbsp;替换并将&nbsp;<code>"1"</code>&nbsp;用&nbsp;<code>"11"</code>&nbsp;替换。因此压缩后字符串变为 <code>"23321511"</code>。</p>

<p>给定一个整数&nbsp;<code>n</code>&nbsp;，返回&nbsp;<strong>外观数列</strong>&nbsp;的第&nbsp;<code>n</code>&nbsp;个元素。</p>

<p><strong>示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong>n = 4</p>

<p><strong>输出：</strong>"1211"</p>

<p><strong>解释：</strong></p>

<p>countAndSay(1) = "1"</p>

<p>countAndSay(2) = "1" 的行程长度编码 = "11"</p>

<p>countAndSay(3) = "11" 的行程长度编码 = "21"</p>

<p>countAndSay(4) = "21" 的行程长度编码 = "1211"</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">n = 1</span></p>

<p><strong>输出：</strong><span class="example-io">"1"</span></p>

<p><strong>解释：</strong></p>

<p>这是基本情况。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 30</code></li>
</ul>

<p>&nbsp;</p>
<strong>进阶：</strong>你能迭代解决该问题吗？

## 解题思路（中文）

### 方法一

> **思考**
>
> 第 $n$ 项由第 $n-1$ 项描述而来，没有更直接的通项公式。 $n \le 30$，从 `"1"` 出发迭代 $n-1$ 次即可。
>
> 每一项都是对上一项做行程长度编码：将连续相同字符写成「次数 + 字符」。我们可以用双指针扫描当前串 $s$，把每一段的长度与字符追加到新串。题目进阶要求使用迭代，可以避免递归带来的调用栈开销。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> The definition itself is “the $n$-th term describes the $(n-1)$-th”, so there is no cheaper closed form. $n \le 30$, so we can start from `"1"` and iterate $n-1$ times.
>
> Each term is a run-length encoding of the previous one: a streak of the same character becomes “count + character”.
>
> Two pointers walk the current string $s$ and append each run’s length and character to a new string. The follow-up asks for an iterative solution, which also avoids a recursion stack.

The task requires outputting the appearance sequence of the $n$-th item, where the $n$-th item is the description of the $n-1$-th item in the sequence. Therefore, we iterate $n-1$ times. In each iteration, we use fast and slow pointers, denoted as j and i respectively, to record the current character's position and the position of the next character that is not equal to the current character. We then update the sequence of the previous item to be $j-i$ occurrences of the current character.

Overall, the time complexity is $O(nm)$, and the space complexity is $O(m)$, where $n$ is the input parameter representing the term to generate, and $m$ is the maximum length of the string in the sequence.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数 n"]) --> A["初始化首项 cur = '1'"]
    A --> B["迭代执行 n - 1 轮编码"]
    B --> C["双指针 j, k 统计连续相同字符长度"]
    C --> D["拼接 '长度 + 字符' 到新串 next"]
    D --> E{"当前串 cur 扫描完毕?"}
    E -->|"否"| C
    E -->|"是"| F["更新 cur = next"]
    F --> B
    B -->|"迭代结束"| Z(["返回第 n 项 cur"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[38 Count and Say.js](./38%20Count%20and%20Say.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-and-say/description/
 */

/**
 * @param {number} n
 * @return {string}
 */
var countAndSay = function (n) {
  let cur = '1';
  for (let i = 1; i < n; i++) {
    let next = '';
    for (let j = 0; j < cur.length;) {
      let k = j;
      while (k < cur.length && cur[k] === cur[j]) k++;
      next += (k - j) + cur[j];
      j = k;
    }
    cur = next;
  }
  return cur;
};
```

### Go

> 源码：[38 Count and Say.go](./38%20Count%20and%20Say.go)

```go
// @desc see:https://leetcode.com/problems/count-and-say/description/

func countAndSay(n int) string {
	s := "1"
	for k := 0; k < n-1; k++ {
		t := &strings.Builder{}
		i := 0
		for i < len(s) {
			j := i
			for j < len(s) && s[j] == s[i] {
				j++
			}
			t.WriteString(strconv.Itoa(j - i))
			t.WriteByte(s[i])
			i = j
		}
		s = t.String()
	}
	return s
}
```

### Rust

> 源码：[38 Count and Say.rs](./38%20Count%20and%20Say.rs)

```rust
// @desc see:https://leetcode.com/problems/count-and-say/description/

use std::iter::once;

impl Solution {
    pub fn count_and_say(n: i32) -> String {
        (1..n)
            .fold(vec![1], |curr, _| {
                let mut next = vec![];
                let mut slow = 0;
                for fast in 0..=curr.len() {
                    if fast == curr.len() || curr[slow] != curr[fast] {
                        next.extend(once((fast - slow) as u8).chain(once(curr[slow])));
                        slow = fast;
                    }
                }
                next
            })
            .into_iter()
            .map(|digit| (digit + b'0') as char)
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #38](https://leetcode.cn/problems/count-and-say/description/) · [LeetCode #38](https://leetcode.com/problems/count-and-say/description/)。
