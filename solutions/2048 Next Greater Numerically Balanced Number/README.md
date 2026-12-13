# [2048. 下一个更大的数值平衡数 (Next Greater Numerically Balanced Number)](https://leetcode.cn/problems/next-greater-numerically-balanced-number/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`数学`、`回溯`、`计数`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/next-greater-numerically-balanced-number/description/) · [LeetCode 英文题面](https://leetcode.com/problems/next-greater-numerically-balanced-number/description/) | 源码：[JavaScript](./2048%20Next%20Greater%20Numerically%20Balanced%20Number.js) · [Go](./2048%20Next%20Greater%20Numerically%20Balanced%20Number.go) · [Rust](./2048%20Next%20Greater%20Numerically%20Balanced%20Number.rs)

## 题目描述

<p>如果整数&nbsp; <code>x</code> 满足：对于每个数位&nbsp;<code>d</code> ，这个数位&nbsp;<strong>恰好</strong> 在 <code>x</code> 中出现 <code>d</code> 次。那么整数 <code>x</code> 就是一个 <strong>数值平衡数</strong> 。</p>

<p>给你一个整数 <code>n</code> ，请你返回 <strong>严格大于</strong> <code>n</code> 的 <strong>最小数值平衡数</strong> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 1
<strong>输出：</strong>22
<strong>解释：</strong>
22 是一个数值平衡数，因为：
- 数字 2 出现 2 次 
这也是严格大于 1 的最小数值平衡数。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 1000
<strong>输出：</strong>1333
<strong>解释：</strong>
1333 是一个数值平衡数，因为：
- 数字 1 出现 1 次。
- 数字 3 出现 3 次。 
这也是严格大于 1000 的最小数值平衡数。
注意，1022 不能作为本输入的答案，因为数字 0 的出现次数超过了 0 。</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>n = 3000
<strong>输出：</strong>3133
<strong>解释：</strong>
3133 是一个数值平衡数，因为：
- 数字 1 出现 1 次。
- 数字 3 出现 3 次。 
这也是严格大于 3000 的最小数值平衡数。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= n &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> $n \le 10^6$，下一个平衡数不超过 $1224444$，从 $n+1$ 逐个检验可行。平衡指数字 $d$ 若出现则恰出现 $d$ 次。
>
> 对每个 $x$ 统计十进制各位频次，检查非零频次是否等于该数字本身。`count` 递增直到命中。

我们注意到，题目中 $n$ 的范围是 $[0, 10^6]$，而大于 $10^6$ 的其中一个数值平衡数是 $1224444$，因此我们直接枚举 $x \in [n + 1, ..]$，然后判断 $x$ 是否是数值平衡数即可。枚举的 $x$ 一定不会超过 $1224444$。

时间复杂度 $O(M - n)$，空间复杂度 $O(1)$。其中 $M = 1224444$。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> $n \le 10^6$ and the next balanced number is at most $1224444$, so testing $x=n+1,n+2,\ldots$ works. Digit $d$ must appear exactly $d$ times if at all.
>
> Count decimal digits of $x$ and accept when every nonzero frequency equals its digit. `count` walks upward until a hit.

We note that the range of $n$ in the problem is $[0, 10^6]$, and one of the balanced numbers greater than $10^6$ is $1224444$. Therefore, we directly enumerate $x \in [n + 1, ..]$ and then judge whether $x$ is a balanced number. The enumerated $x$ will definitely not exceed $1224444$.

The time complexity is $O(M - n)$, and the space complexity is $O(1)$, where $M = 1224444$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数 n"]) --> A["令候选值 x = n + 1"]
    A --> B["拆分 x 的十进制各位, 统计数字频次 cnt"]
    B --> C{"所有出现过的数字 d 均满足 cnt[d] == d?"}
    C -->|"是"| Z(["返回数值平衡数 x"])
    C -->|"否"| D["x 加 1 继续检验"]
    D --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2048 Next Greater Numerically Balanced Number.js](./2048%20Next%20Greater%20Numerically%20Balanced%20Number.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/next-greater-numerically-balanced-number/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
function nextBeautifulNumber(n) {
    for(let x = n + 1;; ++x){
        const cnt = Array(10).fill(0);
        for(let y = x; y > 0; y = y / 10 | 0){
            cnt[y % 10]++;
        }
        let ok = true;
        for(let i = 0; i < 10; ++i){
            if (cnt[i] && cnt[i] !== i) {
                ok = false;
                break;
            }
        }
        if (ok) {
            return x;
        }
    }
}
```

### Go

> 源码：[2048 Next Greater Numerically Balanced Number.go](./2048%20Next%20Greater%20Numerically%20Balanced%20Number.go)

```go
// @desc see:https://leetcode.com/problems/next-greater-numerically-balanced-number/description/

func nextBeautifulNumber(n int) int {
	for x := n + 1; ; x++ {
		cnt := [10]int{}
		for y := x; y > 0; y /= 10 {
			cnt[y%10]++
		}
		ok := true
		for y := x; y > 0; y /= 10 {
			if y%10 != cnt[y%10] {
				ok = false
				break
			}
		}
		if ok {
			return x
		}
	}
}
```

### Rust

> 源码：[2048 Next Greater Numerically Balanced Number.rs](./2048%20Next%20Greater%20Numerically%20Balanced%20Number.rs)

```rust
// @desc see:https://leetcode.com/problems/next-greater-numerically-balanced-number/description/

impl Solution {
    pub fn next_beautiful_number(n: i32) -> i32 {
        let mut x = n + 1;
        loop {
            let mut cnt = [0; 10];
            let mut y = x;
            while y > 0 {
                cnt[(y % 10) as usize] += 1;
                y /= 10;
            }
            let mut ok = true;
            let mut y2 = x;
            while y2 > 0 {
                let d = (y2 % 10) as usize;
                if d != cnt[d] {
                    ok = false;
                    break;
                }
                y2 /= 10;
            }
            if ok {
                return x;
            }
            x += 1;
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2048](https://leetcode.cn/problems/next-greater-numerically-balanced-number/description/) · [LeetCode #2048](https://leetcode.com/problems/next-greater-numerically-balanced-number/description/)。
