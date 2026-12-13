# [2550. 猴子碰撞的方法数 (Count Collisions of Monkeys on a Polygon)](https://leetcode.cn/problems/count-collisions-of-monkeys-on-a-polygon/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`递归`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/count-collisions-of-monkeys-on-a-polygon/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-collisions-of-monkeys-on-a-polygon/description/) | 源码：[JavaScript](./2550%20Count%20Collisions%20of%20Monkeys%20on%20a%20Polygon.js) · [Go](./2550%20Count%20Collisions%20of%20Monkeys%20on%20a%20Polygon.go) · [Rust](./2550%20Count%20Collisions%20of%20Monkeys%20on%20a%20Polygon.rs)

## 题目描述

<p>现在有一个正凸多边形，其上共有 <code>n</code> 个顶点。顶点按顺时针方向从 <code>0</code> 到 <code>n - 1</code> 依次编号。每个顶点上 <strong>正好有一只猴子</strong> 。下图中是一个 6 个顶点的凸多边形。</p>

<p><img alt="" src="./images/hexagon.jpg" style="width: 300px; height: 293px;" /></p>

<p>每个猴子同时移动到相邻的顶点。顶点 <code>i</code> 的相邻顶点可以是：</p>

<ul>
	<li>顺时针方向的顶点 <code>(i + 1) % n</code> ，或</li>
	<li>逆时针方向的顶点 <code>(i - 1 + n) % n</code> 。</li>
</ul>

<p>如果移动后至少有两只猴子停留在同一个顶点上或者相交在一条边上，则会发生 <strong>碰撞</strong> 。</p>

<p>返回猴子至少发生 <strong>一次碰撞 </strong>的移动方法数。由于答案可能非常大，请返回对 <code>10<sup>9</sup>+7</code> 取余后的结果。</p>

<p><strong>注意</strong>，每只猴子只能移动一次。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 3
<strong>输出：</strong>6
<strong>解释：</strong>共计 8 种移动方式。
下面列出两种会发生碰撞的方式：
- 猴子 1 顺时针移动；猴子 2 逆时针移动；猴子 3 顺时针移动。猴子 1 和猴子 2 碰撞。
- 猴子 1 逆时针移动；猴子 2 逆时针移动；猴子 3 顺时针移动。猴子 1 和猴子 3 碰撞。
可以证明，有 6 种让猴子碰撞的方法。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 4
<strong>输出：</strong>14
<strong>解释：</strong>可以证明，有 14 种让猴子碰撞的方法。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= n &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：数学（快速幂）

> **思考**
>
> 正多边形顶点上的猴子同时顺时针或逆时针走一步，求会发生碰撞的走法数。每只猴子两种方向，共 $2^n$ 种；仅全体同向的两种不会相遇。
>
> $n$ 可达 $10^9$，不能枚举。快速幂求 $2^n\bmod(10^9+7)$ 再减 $2$，注意减法借位。

根据题目描述，每一只猴子都有两种移动方式，即顺时针或逆时针。因此，一共有 $2^n$ 种移动方式。不碰撞的移动方式只有两种，即所有猴子都顺时针移动或所有猴子都逆时针移动。因此，碰撞的移动方式有 $2^n - 2$ 种。

我们可以用快速幂求出 $2^n$ 的值，然后用 $2^n - 2$ 求出碰撞的移动方式数，最后对 $10^9 + 7$ 取余即可。

时间复杂度 $O(\log n)$，空间复杂度 $O(1)$。其中 $n$ 为猴子的数量。

## Solution Explanation (English)

### Solution 1: Mathematics (Fast Power)

> **Thinking**
>
> Monkeys on a regular $n$-gon each step clockwise or counterclockwise; we count walks that collide. There are $2^n$ assignments, and only the two unanimous directions are collision-free.
>
> $n$ reaches $10^9$, so enumerate nothing. Modular exponentiation gives $2^n$, then subtract $2$ with a borrow-safe modulo.

According to the problem description, each monkey has two ways of moving, either clockwise or counterclockwise. Therefore, there are a total of $2^n$ ways to move. The non-collision ways of moving are only two, that is, all monkeys move clockwise or all monkeys move counterclockwise. Therefore, the number of collision ways of moving is $2^n - 2$.

We can use fast power to calculate the value of $2^n$, then use $2^n - 2$ to calculate the number of collision ways of moving, and finally take the remainder of $10^9 + 7$.

The time complexity is $O(\log n)$, and the space complexity is $O(1)$, where $n$ is the number of monkeys.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入多边形顶点数 n"]) --> A["总走法 2^n，仅全顺时针与全逆时针不碰撞"]
    A --> B["初始化快速幂结果 ans=1，底数 a=2"]
    B --> C{"指数 n 大于 0?"}
    C -->|"是"| D["若 n 为奇数则 ans = ans × a mod M"]
    D --> E["底数平方取模，n 右移一位"]
    E --> C
    C -->|"否"| Z(["返回 (ans - 2 + M) mod M"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2550 Count Collisions of Monkeys on a Polygon.js](./2550%20Count%20Collisions%20of%20Monkeys%20on%20a%20Polygon.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-collisions-of-monkeys-on-a-polygon/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
function monkeyMove(n) {
    const mod = 10 ** 9 + 7;
    const qpow = (a, n)=>{
        let ans = 1n;
        for(; n; n >>>= 1){
            if (n & 1) {
                ans = ans * BigInt(a) % BigInt(mod);
            }
            a = Number(BigInt(a) * BigInt(a) % BigInt(mod));
        }
        return Number(ans);
    };
    return (qpow(2, n) - 2 + mod) % mod;
}
```

### Go

> 源码：[2550 Count Collisions of Monkeys on a Polygon.go](./2550%20Count%20Collisions%20of%20Monkeys%20on%20a%20Polygon.go)

```go
// @desc see:https://leetcode.com/problems/count-collisions-of-monkeys-on-a-polygon/description/

func monkeyMove(n int) int {
	const mod = 1e9 + 7
	qpow := func(a, n int) int {
		ans := 1
		for ; n > 0; n >>= 1 {
			if n&1 == 1 {
				ans = ans * a % mod
			}
			a = a * a % mod
		}
		return ans
	}
	return (qpow(2, n) - 2 + mod) % mod
}
```

### Rust

> 源码：[2550 Count Collisions of Monkeys on a Polygon.rs](./2550%20Count%20Collisions%20of%20Monkeys%20on%20a%20Polygon.rs)

```rust
// @desc see:https://leetcode.com/problems/count-collisions-of-monkeys-on-a-polygon/description/

impl Solution {
    pub fn monkey_move(n: i32) -> i32 {
        const MODULUS: u64 = 1_000_000_007;

        let mut base = 2_u64;
        let mut exponent = n;
        let mut result = 1;

        loop {
            if exponent & 1 != 0 {
                result = (result * base) % MODULUS;
            }

            exponent >>= 1;

            if exponent == 0 {
                break;
            }

            base = (base * base) % MODULUS;
        }

        ((result + MODULUS - 2) % MODULUS) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2550](https://leetcode.cn/problems/count-collisions-of-monkeys-on-a-polygon/description/) · [LeetCode #2550](https://leetcode.com/problems/count-collisions-of-monkeys-on-a-polygon/description/)。
