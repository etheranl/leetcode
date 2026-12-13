# [970. 强整数 (Powerful Integers)](https://leetcode.cn/problems/powerful-integers/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`数学`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/powerful-integers/description/) · [LeetCode 英文题面](https://leetcode.com/problems/powerful-integers/description/) | 源码：[JavaScript](./970%20Powerful%20Integers.js) · [Go](./970%20Powerful%20Integers.go) · [Rust](./970%20Powerful%20Integers.rs)

## 题目描述

<p>给定三个整数 <code>x</code>&nbsp;、&nbsp;<code>y</code>&nbsp;和<em>&nbsp;</em><code>bound</code><em>&nbsp;</em>，返回 <em>值小于或等于&nbsp;<code>bound</code>&nbsp;的所有&nbsp;<strong>强整数</strong>&nbsp;组成的列表</em>&nbsp;。</p>

<p>如果某一整数可以表示为&nbsp;<code>x<sup>i</sup>&nbsp;+ y<sup>j</sup></code>&nbsp;，其中整数&nbsp;<code>i &gt;= 0</code> 且&nbsp;<code>j &gt;= 0</code>，那么我们认为该整数是一个&nbsp;<strong>强整数</strong>&nbsp;。</p>

<p>你可以按 <strong>任何顺序</strong> 返回答案。在你的回答中，每个值 <strong>最多</strong> 出现一次。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>x = 2, y = 3, bound = 10
<strong>输出：</strong>[2,3,4,5,7,9,10]
<strong>解释： </strong>
2 = 2<sup>0</sup> + 3<sup>0</sup>
3 = 2<sup>1</sup> + 3<sup>0</sup>
4 = 2<sup>0</sup> + 3<sup>1</sup>
5 = 2<sup>1</sup> + 3<sup>1</sup>
7 = 2<sup>2</sup> + 3<sup>1</sup>
9 = 2<sup>3</sup> + 3<sup>0</sup>
10 = 2<sup>0</sup> + 3<sup>2</sup></pre>

<p><strong>示例&nbsp;2：</strong></p>

<pre>
<strong>输入：</strong>x = 3, y = 5, bound = 15
<strong>输出：</strong>[2,4,6,8,10,14]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= x, y &lt;= 100</code></li>
	<li><code>0 &lt;= bound &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 枚举

> **思考**
>
> 强整数为 $x^i+y^j\le \textit{bound}$。 $\textit{bound}\le 10^6$，底数 $\ge 2$ 时指数不超过约 $20$。双重循环枚举幂次，和放入集合去重； $x=1$ 或 $y=1$ 时对应幂不再增长，循环只跑一轮。

根据题目描述，一个强整数可以表示成 $x^i + y^j$，其中 $i \geq 0$, $j \geq 0$。

题目需要我们找出所有不超过 $\textit{bound}$ 的强整数，我们注意到 $\textit{bound}$ 的取值范围不超过 $10^6$，而 $2^{20} = 1048576 \gt 10^6$。因此，如果 $x \geq 2$，那么 $i$ 最大不超过 $20$，才有可能使得 $x^i + y^j \leq \textit{bound}$ 成立。同理，如果 $y \geq 2$，那么 $j$ 最大不超过 $20$。

因此我们可以使用双重循环，枚举所有可能的 $x^i$ 和 $y^j$，分别记为 $a$ 和 $b$，并保证 $a + b \leq \textit{bound}$，此时 $a + b$ 即为一个强整数。我们使用哈希表存储所有满足条件的强整数，最后将哈希表中的所有元素转换成答案列表返回即可。

> 注意，如果 $x=1$ 或者 $y=1$，那么 $a$ 或者 $b$ 的值恒等于 $1$，对应的循环只需要执行一次即可退出。

时间复杂度 $O(\log^2 \textit{bound})$，空间复杂度 $O(\log^2 \textit{bound})$。

## Solution Explanation (English)

### Solution 1: Hash Table + Enumeration

> **Thinking**
>
> A powerful integer is $x^i+y^j\le \textit{bound}$. $\textit{bound}\le 10^6$, so a base of at least $2$ needs an exponent of at most about $20$. Nested loops enumerate the powers and insert sums into a set; when $x=1$ or $y=1$ the power never grows and that loop runs once.

According to the description of the problem, a powerful integer can be represented as $x^i + y^j$, where $i \geq 0$, $j \geq 0$.

The problem requires us to find all powerful integers that do not exceed $\textit{bound}$. We notice that the value range of $\textit{bound}$ does not exceed $10^6$, and $2^{20} = 1048576 \gt 10^6$. Therefore, if $x \geq 2$, then $i$ is at most $20$ to make $x^i + y^j \leq \textit{bound}$ hold. Similarly, if $y \geq 2$, then $j$ is at most $20$.

Therefore, we can use double loop to enumerate all possible $x^i$ and $y^j$, denoted as $a$ and $b$ respectively, and ensure that $a + b \leq \textit{bound}$, then $a + b$ is a powerful integer. We use a hash table to store all powerful integers that meet the conditions, and finally convert all elements in the hash table into the answer list and return it.

> Note that if $x=1$ or $y=1$, then the value of $a$ or $b$ is always equal to $1$, and the corresponding loop only needs to be executed once to exit.

The time complexity is $O(\log^2 \textit{bound})$, and the space complexity is $O(\log^2 \textit{bound})$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 x, y 与上限 bound"]) --> A["外层枚举幂次 a = 1, x, x^2... ≤ bound"]
    A --> B["内层枚举幂次 b = 1, y, y^2... 满足 a+b ≤ bound"]
    B --> C["将强整数 a + b 加入集合 ans 去重"]
    C --> D{"y == 1 (或外层 x == 1)?"}
    D -->|"是"| E["及时 break 防止底数为 1 死循环"]
    D -->|"否"| B
    E --> Z(["将集合 ans 转为数组返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[970 Powerful Integers.js](./970%20Powerful%20Integers.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/powerful-integers/description/
 */

/**
 * @param {number} x
 * @param {number} y
 * @param {number} bound
 * @return {number[]}
 */
var powerfulIntegers = function (x, y, bound) {
    const ans = new Set();
    for (let a = 1; a <= bound; a *= x) {
        for (let b = 1; a + b <= bound; b *= y) {
            ans.add(a + b);
            if (y === 1) {
                break;
            }
        }
        if (x === 1) {
            break;
        }
    }
    return [...ans];
};
```

### Go

> 源码：[970 Powerful Integers.go](./970%20Powerful%20Integers.go)

```go
// @desc see:https://leetcode.com/problems/powerful-integers/description/

func powerfulIntegers(x int, y int, bound int) (ans []int) {
	s := map[int]struct{}{}
	for a := 1; a <= bound; a *= x {
		for b := 1; a+b <= bound; b *= y {
			s[a+b] = struct{}{}
			if y == 1 {
				break
			}
		}
		if x == 1 {
			break
		}
	}
	for x := range s {
		ans = append(ans, x)
	}
	return ans
}
```

### Rust

> 源码：[970 Powerful Integers.rs](./970%20Powerful%20Integers.rs)

```rust
// @desc see:https://leetcode.com/problems/powerful-integers/description/

use std::collections::HashSet;

impl Solution {
    fn x_or_y_is_1(result: &mut Vec<i32>, other: u32, bound: u32) {
        let mut value = 1;

        while value < bound {
            result.push((value + 1) as _);

            value *= other;
        }
    }

    pub fn powerful_integers(x: i32, y: i32, bound: i32) -> Vec<i32> {
        let x = x.cast_unsigned();
        let y = y.cast_unsigned();
        let bound = bound.cast_unsigned();
        let mut result = Vec::new();

        if x == 1 {
            if y == 1 {
                if bound >= 2 {
                    result.push(2);
                }
            } else {
                Self::x_or_y_is_1(&mut result, y, bound);
            }
        } else if y == 1 {
            Self::x_or_y_is_1(&mut result, x, bound);
        } else {
            let mut set = HashSet::new();
            let mut x_powers = 1;

            while x_powers < bound {
                let mut y_powers = 1;

                loop {
                    let sum = x_powers + y_powers;

                    if sum <= bound {
                        set.insert(sum);

                        y_powers *= y;
                    } else {
                        break;
                    }
                }

                x_powers *= x;
            }

            result.extend(set.into_iter().map(|value| value as i32));
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #970](https://leetcode.cn/problems/powerful-integers/description/) · [LeetCode #970](https://leetcode.com/problems/powerful-integers/description/)。
