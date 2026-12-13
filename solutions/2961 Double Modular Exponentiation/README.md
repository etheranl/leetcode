# [2961. 双模幂运算 (Double Modular Exponentiation)](https://leetcode.cn/problems/double-modular-exponentiation/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/double-modular-exponentiation/description/) · [LeetCode 英文题面](https://leetcode.com/problems/double-modular-exponentiation/description/) | 源码：[JavaScript](./2961%20Double%20Modular%20Exponentiation.js) · [Go](./2961%20Double%20Modular%20Exponentiation.go) · [Rust](./2961%20Double%20Modular%20Exponentiation.rs)

## 题目描述

<p>给你一个下标从 <strong>0 </strong>开始的二维数组 <code>variables</code> ，其中 <code>variables[i] = [a<sub>i</sub>, b<sub>i</sub>, c<sub>i,</sub> m<sub>i</sub>]</code>，以及一个整数 <code>target</code> 。</p>

<p>如果满足以下公式，则下标 <code>i</code> 是 <strong>好下标</strong>：</p>

<ul>
	<li><code>0 &lt;= i &lt; variables.length</code></li>
	<li><code>((a<sub>i</sub><sup>b<sub>i</sub></sup> % 10)<sup>c<sub>i</sub></sup>) % m<sub>i</sub> == target</code></li>
</ul>

<p>返回一个由<strong> 好下标 </strong>组成的数组，<strong>顺序不限</strong> 。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>variables = [[2,3,3,10],[3,3,3,1],[6,1,1,4]], target = 2
<strong>输出：</strong>[0,2]
<strong>解释：</strong>对于 variables 数组中的每个下标 i ：
1) 对于下标 0 ，variables[0] = [2,3,3,10] ，(2<sup>3</sup> % 10)<sup>3</sup> % 10 = 2 。
2) 对于下标 1 ，variables[1] = [3,3,3,1] ，(3<sup>3</sup> % 10)<sup>3</sup> % 1 = 0 。
3) 对于下标 2 ，variables[2] = [6,1,1,4] ，(6<sup>1</sup> % 10)<sup>1</sup> % 4 = 2 。
因此，返回 [0,2] 作为答案。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>variables = [[39,3,1000,1000]], target = 17
<strong>输出：</strong>[]
<strong>解释：</strong>对于 variables 数组中的每个下标 i ：
1) 对于下标 0 ，variables[0] = [39,3,1000,1000] ，(39<sup>3</sup> % 10)<sup>1000</sup> % 1000 = 1 。
因此，返回 [] 作为答案。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= variables.length &lt;= 100</code></li>
	<li><code>variables[i] == [a<sub>i</sub>, b<sub>i</sub>, c<sub>i</sub>, m<sub>i</sub>]</code></li>
	<li><code>1 &lt;= a<sub>i</sub>, b<sub>i</sub>, c<sub>i</sub>, m<sub>i</sub> &lt;= 10<sup>3</sup></code></li>
	<li><code><font face="monospace">0 &lt;= target &lt;= 10<sup>3</sup></font></code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟 + 快速幂

> **思考**
>
> 判断 $(a^b \bmod 10)^c \bmod m$ 是否等于 $\textit{target}$。指数与模均 $\le 10^3$，直接快速幂两层即可，无需预处理。
>
> 外层枚举 $\textit{variables}$ 收集下标。

我们直接根据题目描述模拟即可。对于幂运算取模，我们可以使用快速幂来加速运算。

时间复杂度 $O(n \log M)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{variables}$ 的长度；而 $M$ 为 $b_i$ 和 $c_i$ 中的最大值，本题中 $M \le 10^3$。

## Solution Explanation (English)

### Solution 1: Simulation + Fast Power

> **Thinking**
>
> Test whether $(a^b \bmod 10)^c \bmod m$ equals $\textit{target}$. Exponents and moduli are at most $10^3$, so two modular powers suffice.
>
> Enumerate $\textit{variables}$ and collect matching indices.

We can directly simulate according to the problem description. For the power operation modulo, we can use the fast power method to speed up the calculation.

The time complexity is $O(n \log M)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{variables}$; and $M$ is the maximum value in $b_i$ and $c_i$, in this problem $M \le 10^3$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 variables 与 target"]) --> A["初始化结果列表 ans=[]，遍历第 i 组 [a,b,c,m]"]
    A --> B["快速幂计算第一层 t = a^b mod 10"]
    B --> C["快速幂计算第二层 v = t^c mod m"]
    C --> D{"v = target?"}
    D -->|"是"| E["将下标 i 加入 ans"]
    D -->|"否"| F{"遍历结束?"}
    E --> F
    F -->|"否"| A
    F -->|"是"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2961 Double Modular Exponentiation.js](./2961%20Double%20Modular%20Exponentiation.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/double-modular-exponentiation/description/
 */

/**
 * @param {number[][]} variables
 * @param {number} target
 * @return {number[]}
 */
function getGoodIndices(variables, target) {
    const qpow = (a, n, mod)=>{
        let ans = 1;
        for(; n; n >>= 1){
            if (n & 1) {
                ans = Number(BigInt(ans) * BigInt(a) % BigInt(mod));
            }
            a = Number(BigInt(a) * BigInt(a) % BigInt(mod));
        }
        return ans;
    };
    const ans = [];
    for(let i = 0; i < variables.length; ++i){
        const [a, b, c, m] = variables[i];
        if (qpow(qpow(a, b, 10), c, m) === target) {
            ans.push(i);
        }
    }
    return ans;
}
```

### Go

> 源码：[2961 Double Modular Exponentiation.go](./2961%20Double%20Modular%20Exponentiation.go)

```go
// @desc see:https://leetcode.com/problems/double-modular-exponentiation/description/

func getGoodIndices(variables [][]int, target int) (ans []int) {
	qpow := func(a, n, mod int) int {
		ans := 1
		for ; n > 0; n >>= 1 {
			if n&1 == 1 {
				ans = ans * a % mod
			}
			a = a * a % mod
		}
		return ans
	}
	for i, e := range variables {
		a, b, c, m := e[0], e[1], e[2], e[3]
		if qpow(qpow(a, b, 10), c, m) == target {
			ans = append(ans, i)
		}
	}
	return
}
```

### Rust

> 源码：[2961 Double Modular Exponentiation.rs](./2961%20Double%20Modular%20Exponentiation.rs)

```rust
// @desc see:https://leetcode.com/problems/double-modular-exponentiation/description/

use std::num::NonZero;

impl Solution {
    fn exp_mod(mut base: u64, mut exponent: u32, modulus: NonZero<u64>) -> u64 {
        let mut result = 1;

        if exponent != 0 {
            loop {
                if exponent & 1 != 0 {
                    result = (result * base) % modulus;

                    if exponent == 1 {
                        break;
                    }
                }

                exponent >>= 1;
                base = (base * base) % modulus;
            }
        }

        result
    }

    pub fn get_good_indices(variables: Vec<Vec<i32>>, target: i32) -> Vec<i32> {
        variables
            .into_iter()
            .enumerate()
            .filter_map(|(index, item)| {
                let [a, b, c, m] = item.try_into().ok().unwrap();

                let actual = Self::exp_mod(
                    Self::exp_mod(
                        u64::from(a.cast_unsigned()),
                        b.cast_unsigned(),
                        NonZero::new(10).unwrap(),
                    ),
                    c.cast_unsigned(),
                    NonZero::new(u64::from(m.cast_unsigned())).unwrap(),
                );

                (actual as i32 == target).then_some(index as _)
            })
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2961](https://leetcode.cn/problems/double-modular-exponentiation/description/) · [LeetCode #2961](https://leetcode.com/problems/double-modular-exponentiation/description/)。
