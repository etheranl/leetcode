# [3216. 交换后字典序最小的字符串 (Lexicographically Smallest String After a Swap)](https://leetcode.cn/problems/lexicographically-smallest-string-after-a-swap/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`贪心`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/lexicographically-smallest-string-after-a-swap/description/) · [LeetCode 英文题面](https://leetcode.com/problems/lexicographically-smallest-string-after-a-swap/description/) | 源码：[JavaScript](./3216%20Lexicographically%20Smallest%20String%20After%20a%20Swap.js) · [Go](./3216%20Lexicographically%20Smallest%20String%20After%20a%20Swap.go) · [Rust](./3216%20Lexicographically%20Smallest%20String%20After%20a%20Swap.rs)

## 题目描述

<p>给你一个仅由数字组成的字符串 <code>s</code>，在最多交换一次 <strong>相邻 </strong>且具有相同 <strong>奇偶性 </strong>的数字后，返回可以得到的<span data-keyword="lexicographically-smaller-string">字典序最小的字符串</span>。</p>

<p>如果两个数字都是奇数或都是偶数，则它们具有相同的奇偶性。例如，5 和 9、2 和 4 奇偶性相同，而 6 和 9 奇偶性不同。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "45320"</span></p>

<p><strong>输出：</strong> <span class="example-io">"43520"</span></p>

<p><strong>解释：</strong></p>

<p><code>s[1] == '5'</code> 和 <code>s[2] == '3'</code> 都具有相同的奇偶性，交换它们可以得到字典序最小的字符串。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "001"</span></p>

<p><strong>输出：</strong> <span class="example-io">"001"</span></p>

<p><strong>解释：</strong></p>

<p>无需进行交换，因为 <code>s</code> 已经是字典序最小的。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= s.length &lt;= 100</code></li>
	<li><code>s</code> 仅由数字组成。</li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 模拟

> **思考**
>
> 至多交换一次相邻且同奇偶的数字。 $n\le 100$，枚举所有合法交换再取最小串可以接受，但字典序最优交换必在最左侧。
>
> 从左到右找第一对「同奇偶且左大于右」的相邻位并交换，其后不必再看：更靠右的交换无法改动已经更优的前缀。若无此对则原串已最小。

我们可以从左到右遍历字符串 $s$，对于每一对相邻的数字，如果它们具有相同的奇偶性且前一个数字大于后一个数字，那么我们就交换这两个数字，使得字符串 $s$ 的字典序变小，然后返回交换后的字符串。

遍历结束后，如果没有找到可以交换的数字对，说明字符串 $s$ 已经是字典序最小的，直接返回即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Greedy + Simulation

> **Thinking**
>
> We may swap adjacent same-parity digits at most once. $n\le 100$ would allow trying every legal swap, but the lexicographically best swap is the leftmost one.
>
> Scan left to right for the first adjacent pair with the same parity and a larger left digit, then swap and stop: a later swap cannot improve an already better prefix. If no such pair exists, the string is already minimal.

We can traverse the string $s$ from left to right. For each pair of adjacent digits, if they have the same parity and the previous digit is greater than the next digit, then we swap these two digits to make the lexicographical order of the string $s$ smaller, and then return the swapped string.

After the traversal, if no swappable pair of digits is found, it means the string $s$ is already in its smallest lexicographical order, and we can return it directly.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数字字符串 s"]) --> A["转为字符数组 cs, 从 i = 1 向右扫描"]
    A --> B{"cs[i-1] 大于 cs[i] 且同奇偶?"}
    B -->|"是"| C(["交换相邻两字符并立即返回新串"])
    B -->|"否"| D{"是否扫描到末尾?"}
    D -->|"否"| A
    D -->|"是"| Z(["无可交换对, 返回原串 s"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3216 Lexicographically Smallest String After a Swap.js](./3216%20Lexicographically%20Smallest%20String%20After%20a%20Swap.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/lexicographically-smallest-string-after-a-swap/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
function getSmallestString(s) {
    const n = s.length;
    const cs = s.split('');
    for(let i = 1; i < n; ++i){
        const a = cs[i - 1];
        const b = cs[i];
        if (a > b && +a % 2 === +b % 2) {
            cs[i - 1] = b;
            cs[i] = a;
            return cs.join('');
        }
    }
    return s;
}
```

### Go

> 源码：[3216 Lexicographically Smallest String After a Swap.go](./3216%20Lexicographically%20Smallest%20String%20After%20a%20Swap.go)

```go
// @desc see:https://leetcode.com/problems/lexicographically-smallest-string-after-a-swap/description/

func getSmallestString(s string) string {
	cs := []byte(s)
	n := len(cs)
	for i := 1; i < n; i++ {
		a, b := cs[i-1], cs[i]
		if a > b && a%2 == b%2 {
			cs[i-1], cs[i] = b, a
			return string(cs)
		}
	}
	return s
}
```

### Rust

> 源码：[3216 Lexicographically Smallest String After a Swap.rs](./3216%20Lexicographically%20Smallest%20String%20After%20a%20Swap.rs)

```rust
// @desc see:https://leetcode.com/problems/lexicographically-smallest-string-after-a-swap/description/

impl Solution {
    pub fn get_smallest_string(s: String) -> String {
        let mut cs: Vec<u8> = s.into_bytes();
        let n = cs.len();
        for i in 1..n {
            let (a, b) = (cs[i - 1], cs[i]);
            if a > b && a % 2 == b % 2 {
                cs.swap(i - 1, i);
                return String::from_utf8(cs).unwrap();
            }
        }
        String::from_utf8(cs).unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3216](https://leetcode.cn/problems/lexicographically-smallest-string-after-a-swap/description/) · [LeetCode #3216](https://leetcode.com/problems/lexicographically-smallest-string-after-a-swap/description/)。
