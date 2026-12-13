# [2571. 将整数减少到零需要的最少操作数 (Minimum Operations to Reduce an Integer to 0)](https://leetcode.cn/problems/minimum-operations-to-reduce-an-integer-to-0/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`位运算`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-operations-to-reduce-an-integer-to-0/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-operations-to-reduce-an-integer-to-0/description/) | 源码：[JavaScript](./2571%20Minimum%20Operations%20to%20Reduce%20an%20Integer%20to%200.js) · [Go](./2571%20Minimum%20Operations%20to%20Reduce%20an%20Integer%20to%200.go) · [Rust](./2571%20Minimum%20Operations%20to%20Reduce%20an%20Integer%20to%200.rs)

## 题目描述

<p>给你一个正整数 <code>n</code> ，你可以执行下述操作 <strong>任意</strong> 次：</p>

<ul>
	<li><code>n</code> 加上或减去 <code>2</code> 的某个 <strong>幂</strong></li>
</ul>

<p>返回使 <code>n</code> 等于 <code>0</code> 需要执行的 <strong>最少</strong> 操作数。</p>

<p>如果 <code>x == 2<sup>i</sup></code> 且其中 <code>i &gt;= 0</code> ，则数字 <code>x</code> 是 <code>2</code> 的幂。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 39
<strong>输出：</strong>3
<strong>解释：</strong>我们可以执行下述操作：
- n 加上 2<sup>0</sup> = 1 ，得到 n = 40 。
- n 减去 2<sup>3</sup> = 8 ，得到 n = 32 。
- n 减去 2<sup>5</sup> = 32 ，得到 n = 0 。
可以证明使 n 等于 0 需要执行的最少操作数是 3 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 54
<strong>输出：</strong>3
<strong>解释：</strong>我们可以执行下述操作：
- n 加上 2<sup>1</sup> = 2 ，得到 n = 56 。
- n 加上 2<sup>3</sup> = 8 ，得到 n = 64 。
- n 减去 2<sup>6</sup> = 64 ，得到 n = 0 。
使 n 等于 0 需要执行的最少操作数是 3 。 
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 位运算

> **思考**
>
> 每次可加或减一个 $2$ 的幂，把 $n$ 变为 $0$，求最少次数。把每一位单独加减需要与 $1$ 的个数相同的步数，但连续的 $1$ 可以加一个更高位再减，用更少步消掉。
>
> 自低向高扫描连续 $1$ 段：长度为 $1$ 则一次减去该位；更长则一次加上更高位，相当于把进位留给后面（计数留 $1$）。扫完后若仍剩一段，长度为 $1$ 再加一次，更长则加两次（先加后清）。

我们将整数 $n$ 转换为二进制，从最低位开始：

- 如果当前位为 $1$，我们就累加当前连续的 $1$ 的个数；
- 如果当前位为 $0$，我们就判断当前连续的 $1$ 的个数是否超过 $0$。如果是，判断当前连续的 $1$ 的个数是否为 $1$，如果是，说明我们通过一次操作可以消除 $1$；如果大于 $1$，说明我们通过一次操作，可以把连续的 $1$ 的个数减少到 $1$。

最后，我们还需要判断当前连续的 $1$ 的个数是否为 $1$，如果是，说明我们通过一次操作可以消除 $1$；如果大于 $1$，我们通过两次操作，可以把连续的 $1$ 的消除。

时间复杂度 $O(\log n)$，空间复杂度 $O(1)$。其中 $n$ 为题目给定的整数。

## Solution Explanation (English)

### Solution 1: Greedy + Bitwise Operation

> **Thinking**
>
> Each step adds or subtracts a power of two. Clearing bits independently costs one step per one, but a run of ones can be removed by adding the next power and subtracting, which is cheaper.
>
> Scan runs from the low bit. A singleton is subtracted in one step; a longer run is collapsed by adding the next bit, leaving a carry of one. A leftover run at the end costs one step if its length is $1$, otherwise two.

We convert the integer $n$ to binary, starting from the lowest bit:

- If the current bit is 1, we accumulate the current number of consecutive 1s;
- If the current bit is 0, we check whether the current number of consecutive 1s is greater than 0. If it is, we check whether the current number of consecutive 1s is 1. If it is, it means that we can eliminate 1 through one operation; if it is greater than 1, it means that we can reduce the number of consecutive 1s to 1 through one operation.

Finally, we also need to check whether the current number of consecutive 1s is 1. If it is, it means that we can eliminate 1 through one operation; if it is greater than 1, we can eliminate the consecutive 1s through two operations.

The time complexity is $O(\log n)$, and the space complexity is $O(1)$, where $n$ is the given integer in the problem.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数 n"]) --> A["初始化操作数 ans=0，连续 1 计数 cnt=0"]
    A --> B{"n 大于 0?"}
    B -->|"是"| C{"当前最低位 n & 1 等于 1?"}
    C -->|"是"| D["连续计数 cnt 加 1，n 右移一位"]
    C -->|"否"| E["若 cnt 大于 0 则 ans 加 1，cnt 清零或进位留 1"]
    D --> B
    E --> B
    B -->|"否"| F["若残余 cnt==1 加 1 次，cnt 大于 1 加 2 次"]
    F --> Z(["返回最少操作次数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2571 Minimum Operations to Reduce an Integer to 0.js](./2571%20Minimum%20Operations%20to%20Reduce%20an%20Integer%20to%200.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-reduce-an-integer-to-0/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
function minOperations(n) {
    let [ans, cnt] = [
        0,
        0
    ];
    for(; n; n >>= 1){
        if (n & 1) {
            ++cnt;
        } else if (cnt) {
            ++ans;
            cnt = cnt === 1 ? 0 : 1;
        }
    }
    if (cnt === 1) {
        ++ans;
    } else if (cnt > 1) {
        ans += 2;
    }
    return ans;
}
```

### Go

> 源码：[2571 Minimum Operations to Reduce an Integer to 0.go](./2571%20Minimum%20Operations%20to%20Reduce%20an%20Integer%20to%200.go)

```go
// @desc see:https://leetcode.com/problems/minimum-operations-to-reduce-an-integer-to-0/description/

func minOperations(n int) (ans int) {
	cnt := 0
	for ; n > 0; n >>= 1 {
		if n&1 == 1 {
			cnt++
		} else if cnt > 0 {
			ans++
			if cnt == 1 {
				cnt = 0
			} else {
				cnt = 1
			}
		}
	}
	if cnt == 1 {
		ans++
	} else if cnt > 1 {
		ans += 2
	}
	return
}
```

### Rust

> 源码：[2571 Minimum Operations to Reduce an Integer to 0.rs](./2571%20Minimum%20Operations%20to%20Reduce%20an%20Integer%20to%200.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-operations-to-reduce-an-integer-to-0/description/

impl Solution {
    pub fn min_operations(n: i32) -> i32 {
        let mut n = n.cast_unsigned();
        let mut result = 0;

        while n != 0 {
            n >>= n.trailing_zeros();

            loop {
                // Invariant: `n.trailing_ones() != 0`.

                result += 1;

                let trailing_ones = n.trailing_ones();
                let has_one_one = trailing_ones < 2;

                n += u32::from(!has_one_one);
                n >>= trailing_ones;

                if has_one_one {
                    break;
                }
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2571](https://leetcode.cn/problems/minimum-operations-to-reduce-an-integer-to-0/description/) · [LeetCode #2571](https://leetcode.com/problems/minimum-operations-to-reduce-an-integer-to-0/description/)。
