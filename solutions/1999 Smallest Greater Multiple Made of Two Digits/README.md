# [1999. 最小的仅由两个数组成的倍数 (Smallest Greater Multiple Made of Two Digits) 🔒](https://leetcode.cn/problems/smallest-greater-multiple-made-of-two-digits/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/smallest-greater-multiple-made-of-two-digits/description/) · [LeetCode 英文题面](https://leetcode.com/problems/smallest-greater-multiple-made-of-two-digits/description/) | 源码：[JavaScript](./1999%20Smallest%20Greater%20Multiple%20Made%20of%20Two%20Digits.js) · [Go](./1999%20Smallest%20Greater%20Multiple%20Made%20of%20Two%20Digits.go) · [Rust](./1999%20Smallest%20Greater%20Multiple%20Made%20of%20Two%20Digits.rs)

## 题目描述

<p>给你三个整数, <code>k</code>, <code>digit1</code>和&nbsp;<code>digit2</code>, 你想要找到满足以下条件的 <strong>最小 </strong>整数：</p>

<ul>
	<li><span style=""><b>大于</b></span><code>k</code> 且是 <code>k</code> 的<strong>倍数</strong></li>
	<li><strong>仅由</strong><code>digit1</code> <span style="">和 </span><code>digit2</code> 组成，即 <strong>每一位数 </strong>均是 <code>digit1</code> 或 <code>digit2</code></li>
</ul>

<p>请你返回<strong> </strong><strong>最小的满足这两个条件的整数</strong>，如果不存在这样的整数，或者最小的满足这两个条件的整数不在32位整数范围（0~<code>2<sup>31</sup>-1</code>），就返回 <code>-1</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>k = 2, digit1 = 0, digit2 = 2
<strong>输出：</strong>20
<strong>解释：</strong>
20 是第一个仅有数字0和2组成的，比2大且是2的倍数的整数。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>k = 3, digit1 = 4, digit2 = 2
<strong>输出：</strong>24
<strong>解释：</strong>
24 是第一个仅有数字 2 和 4 组成的，比 3 大且是 3 的倍数的整数。</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>k = 2, digit1 = 0, digit2 = 0
<strong>输出：</strong>-1
<strong>解释：
</strong>不存在仅由 0 组成的比 2 大且是 2 的倍数的整数，因此返回 -1 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= k &lt;= 1000</code></li>
	<li><code>0 &lt;= digit1 &lt;= 9</code></li>
	<li><code>0 &lt;= digit2 &lt;= 9</code></li>
</ul>

## 解题思路（中文）

### 方法一：BFS

> **思考**
>
> 在仅含两个给定数字的整数中找大于 $k$ 的最小倍数。按数值枚举倍数可能很长；按数位 BFS 可按从小到大生成全体合法整数。
>
> 两数字先排序，从 $0$ 出发每次在末尾接上其中一个数字。队列保证先短后长、同长则字典序，因而第一个大于 $k$ 且能整除 $k$ 者即最小。超过 $2^{31}-1$ 则无解。

我们观察 $k$ 的范围，发现 $1 \leq k \leq 1000$，因此，如果 $\textit{digit1}$ 和 $\textit{digit2}$ 都为 $0$，那么一定不存在满足条件的整数，直接返回 $-1$ 即可。

否则，我们不妨设 $\textit{digit1} \leq \textit{digit2}$，接下来我们可以使用 BFS 的方法，初始时将整数 $0$ 入队，然后不断地从队首取出一个整数 $x$，如果 $x \gt 2^{31} - 1$，那么说明不存在满足条件的整数，直接返回 $-1$ 即可。如果 $x \gt k$ 且 $x \bmod k = 0$，那么说明找到了满足条件的整数，直接返回 $x$ 即可。否则，我们将其乘以 $10$ 后加上 $\textit{digit1}$ 和 $\textit{digit2}$，并将这两个整数入队，继续进行搜索。

时间复杂度 $O(\log_{10} M)$，空间复杂度 $O(\log_{10} M)$。其中 $M$ 为 $2^{31} - 1$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We want the least integer greater than $k$ that is a multiple of $k$ and uses only two given digits. Generating multiples of $k$ may skip many digit constraints; BFS on digits emits every legal number in order.
>
> Sort the two digits and append either one to the current value. The queue is short-first and then lexicographic, so the first candidate $>k$ and divisible by $k$ is minimal. Overflow past $2^{31}-1$ means none exists.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 k, digit1, digit2"]) --> A["取两数字较小值与较大值，初始化有序 BFS 队列"]
    A --> B{"队列非空?"}
    B -->|"否"| C(["未找到合法整数，返回 -1"])
    B -->|"是"| D["弹出队首数值 x，若 x 为 0 或大于 2^31 - 1 则跳过或剪枝"]
    D --> E{"x 大于 k 且 x mod k == 0?"}
    E -->|"是"| Z(["返回首个合法倍数 x"])
    E -->|"否"| F["依次拼接末尾 digit 产生新数入队"]
    F --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1999 Smallest Greater Multiple Made of Two Digits.js](./1999%20Smallest%20Greater%20Multiple%20Made%20of%20Two%20Digits.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/smallest-greater-multiple-made-of-two-digits/description/
 */

/**
 * @param {number} k
 * @param {number} digit1
 * @param {number} digit2
 * @return {number}
 */
var findInteger = function(k, digit1, digit2) {
  const minDigit = Math.min(digit1, digit2);
  const maxDigit = Math.max(digit1, digit2);
  const queue = minDigit !== maxDigit ? [minDigit, maxDigit] : [minDigit];

  while (queue.length > 0) {
    const current = queue.shift();

    if (current === 0 || current > 2147483647) {
      continue;
    }

    if (current > k && current % k === 0) {
      return current;
    }

    queue.push(current * 10 + minDigit);
    if (minDigit !== maxDigit) {
      queue.push(current * 10 + maxDigit);
    }
  }

  return -1;
};
```

### Go

> 源码：[1999 Smallest Greater Multiple Made of Two Digits.go](./1999%20Smallest%20Greater%20Multiple%20Made%20of%20Two%20Digits.go)

```go
// @desc see:https://leetcode.com/problems/smallest-greater-multiple-made-of-two-digits/description/

func findInteger(k int, digit1 int, digit2 int) int {
	if digit1 == 0 && digit2 == 0 {
		return -1
	}
	if digit1 > digit2 {
		digit1, digit2 = digit2, digit1
	}
	q := []int{0}
	for {
		x := q[0]
		q = q[1:]
		if x > math.MaxInt32 {
			return -1
		}
		if x > k && x%k == 0 {
			return x
		}
		q = append(q, x*10+digit1)
		if digit1 != digit2 {
			q = append(q, x*10+digit2)
		}
	}
}
```

### Rust

> 源码：[1999 Smallest Greater Multiple Made of Two Digits.rs](./1999%20Smallest%20Greater%20Multiple%20Made%20of%20Two%20Digits.rs)

```rust
// @desc see:https://leetcode.com/problems/smallest-greater-multiple-made-of-two-digits/description/

use std::collections::VecDeque;

impl Solution {
    pub fn find_integer(k: i32, mut digit1: i32, mut digit2: i32) -> i32 {
        if digit1 == 0 && digit2 == 0 {
            return -1;
        }
        if digit1 > digit2 {
            std::mem::swap(&mut digit1, &mut digit2);
        }
        let k64 = k as i64;
        let max_val = i32::MAX as i64;
        let mut q = VecDeque::new();
        q.push_back(0i64);
        while let Some(x) = q.pop_front() {
            if x > k64 && x % k64 == 0 {
                return x as i32;
            }
            let nx1 = x * 10 + digit1 as i64;
            if nx1 > 0 && nx1 <= max_val {
                q.push_back(nx1);
            }
            if digit1 != digit2 {
                let nx2 = x * 10 + digit2 as i64;
                if nx2 > 0 && nx2 <= max_val {
                    q.push_back(nx2);
                }
            }
        }
        -1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #1999](https://leetcode.cn/problems/smallest-greater-multiple-made-of-two-digits/description/) · [LeetCode #1999](https://leetcode.com/problems/smallest-greater-multiple-made-of-two-digits/description/)。
