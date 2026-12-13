# [858. 镜面反射 (Mirror Reflection)](https://leetcode.cn/problems/mirror-reflection/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`几何`、`数学`、`最大公约数`、`数论`、`最小公倍数`
>
> [力扣中文题面](https://leetcode.cn/problems/mirror-reflection/description/) · [LeetCode 英文题面](https://leetcode.com/problems/mirror-reflection/description/) | 源码：[JavaScript](./858%20Mirror%20Reflection.js) · [Go](./858%20Mirror%20Reflection.go) · [Rust](./858%20Mirror%20Reflection.rs)

## 题目描述

<p>有一个特殊的正方形房间，每面墙上都有一面镜子。除西南角以外，每个角落都放有一个接受器，编号为&nbsp;<code>0</code>，&nbsp;<code>1</code>，以及&nbsp;<code>2</code>。</p>

<p>正方形房间的墙壁长度为&nbsp;<code>p</code>，一束激光从西南角射出，首先会与东墙相遇，入射点到接收器 <code>0</code> 的距离为 <code>q</code> 。</p>

<p>返回光线最先遇到的接收器的编号（保证光线最终会遇到一个接收器）。</p>
&nbsp;

<p><strong class="example">示例 1：</strong></p>
<img alt="" src="./images/reflection.png" style="width: 218px; height: 217px;" />
<pre>
<strong>输入：</strong>p = 2, q = 1
<strong>输出：</strong>2
<strong>解释：</strong>这条光线在第一次被反射回左边的墙时就遇到了接收器 2 。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>p = 3, q = 1
<strong>输入：</strong>1
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= q &lt;= p &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：数学

> **思考**
>
> 光线在正方形房间内反射，可展成网格上的直线，首次碰到的受体对应「横向奇数/偶数个房间、纵向奇数/偶数个房间」。
>
> 约去 $p,q$ 的最大公因数后看二者奇偶：同奇则受体 $1$，横奇纵偶为 $0$，横偶纵奇为 $2$。

根据题意，光线在每次反射时，都会向上或向下移动 $q$ 的距离，向右移动 $p$ 的距离。而由于光线最后一定会遇到接收器，因此，我们需要找到一个最小的 $k$，使得 $k \times q$ 是 $p$ 的倍数。

同时，根据 $k$ 的奇偶性，我们可以确定光线最终到达了西侧还是东侧。如果 $k$ 是偶数，那么光线最终到达的是西侧，否则光线最终到达的是东侧。

另外，根据 $k \times q$ 除以 $p$ 的结果的奇偶性，我们可以确定光线最终到达的是北侧还是南侧。如果 $k \times q$ 是 $p$ 的偶数倍，那么光线最终到达的是南侧，否则光线最终到达的是北侧。

时间复杂度 $O(\log p)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Reflections in the square unfold to a straight line on a grid. The first receptor hit is determined by whether the number of rooms in $x$ and in $y$ is odd or even.
>
> Cancel $\gcd(p,q)$ and inspect parity: both odd is receptor $1$, odd $p$ and even $q$ is $0$, even $p$ and odd $q$ is $2$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正方形边长 p 与反射距离 q"]) --> A["计算最大公约数 g = gcd(p, q)"]
    A --> B["约分并取奇偶性 p1 = (p/g) % 2, q1 = (q/g) % 2"]
    B --> C{"p1 == 1 且 q1 == 1?"}
    C -->|"是"| D(["到达右上角，返回受体 1"])
    C -->|"否"| E{"p1 == 1?"}
    E -->|"是"| F(["到达右下角，返回受体 0"])
    E -->|"否"| Z(["到达左上角，返回受体 2"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[858 Mirror Reflection.js](./858%20Mirror%20Reflection.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/mirror-reflection/description/
 */

/**
 * @param {number} p
 * @param {number} q
 * @return {number}
 */
function mirrorReflection(p, q) {
    const g = gcd(p, q);
    p = Math.floor(p / g) % 2;
    q = Math.floor(q / g) % 2;
    if (p === 1 && q === 1) {
        return 1;
    }
    return p === 1 ? 0 : 2;
}
function gcd(a, b) {
    return b === 0 ? a : gcd(b, a % b);
}
```

### Go

> 源码：[858 Mirror Reflection.go](./858%20Mirror%20Reflection.go)

```go
// @desc see:https://leetcode.com/problems/mirror-reflection/description/

func mirrorReflection(p int, q int) int {
	g := gcd(p, q)
	p = (p / g) % 2
	q = (q / g) % 2
	if p == 1 && q == 1 {
		return 1
	}
	if p == 1 {
		return 0
	}
	return 2
}

func gcd(a, b int) int {
	if b == 0 {
		return a
	}
	return gcd(b, a%b)
}
```

### Rust

> 源码：[858 Mirror Reflection.rs](./858%20Mirror%20Reflection.rs)

```rust
// @desc see:https://leetcode.com/problems/mirror-reflection/description/

impl Solution {
    fn gcd(mut lhs: u32, mut rhs: u32) -> u32 {
        loop {
            let remainder_1 = lhs % rhs;

            if remainder_1 == 0 {
                return rhs;
            }

            let remainder_2 = rhs % remainder_1;

            if remainder_2 == 0 {
                return remainder_1;
            }

            lhs = remainder_1;
            rhs = remainder_2;
        }
    }

    pub fn mirror_reflection(p: i32, q: i32) -> i32 {
        let (p, q) = (p.cast_unsigned(), q.cast_unsigned());
        let gcd = Self::gcd(p, q);
        let (p, q) = (p / gcd, q / gcd);

        if p % 2 == 0 { 2 } else { i32::from(q % 2 != 0) }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #858](https://leetcode.cn/problems/mirror-reflection/description/) · [LeetCode #858](https://leetcode.com/problems/mirror-reflection/description/)。
