# [1884. 鸡蛋掉落-两枚鸡蛋 (Egg Drop With 2 Eggs and N Floors)](https://leetcode.cn/problems/egg-drop-with-2-eggs-and-n-floors/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/egg-drop-with-2-eggs-and-n-floors/description/) · [LeetCode 英文题面](https://leetcode.com/problems/egg-drop-with-2-eggs-and-n-floors/description/) | 源码：[JavaScript](./1884%20Egg%20Drop%20With%202%20Eggs%20and%20N%20Floors.js) · [Go](./1884%20Egg%20Drop%20With%202%20Eggs%20and%20N%20Floors.go) · [Rust](./1884%20Egg%20Drop%20With%202%20Eggs%20and%20N%20Floors.rs)

## 题目描述

<p>给你 <strong>2&nbsp;枚相同 </strong>的鸡蛋，和一栋从第 <code>1</code>&nbsp;层到第 <code>n</code> 层共有 <code>n</code> 层楼的建筑。</p>

<p>已知存在楼层 <code>f</code> ，满足&nbsp;<code>0 &lt;= f &lt;= n</code> ，任何从 <strong>高于 </strong><code>f</code> 的楼层落下的鸡蛋都<strong> 会碎 </strong>，从 <strong><code>f</code> 楼层或比它低 </strong>的楼层落下的鸡蛋都 <strong>不会碎 </strong>。</p>

<p>每次操作，你可以取一枚<strong> 没有碎</strong> 的鸡蛋并把它从任一楼层 <code>x</code> 扔下（满足&nbsp;<code>1 &lt;= x &lt;= n</code>）。如果鸡蛋碎了，你就不能再次使用它。如果某枚鸡蛋扔下后没有摔碎，则可以在之后的操作中<strong> 重复使用 </strong>这枚鸡蛋。</p>

<p>请你计算并返回要确定 <code>f</code> <strong>确切的值 </strong>的 <strong>最小操作次数</strong> 是多少？</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 2
<strong>输出：</strong>2
<strong>解释：</strong>我们可以将第一枚鸡蛋从 1 楼扔下，然后将第二枚从 2 楼扔下。
如果第一枚鸡蛋碎了，可知 f = 0；
如果第二枚鸡蛋碎了，但第一枚没碎，可知 f = 1；
否则，当两个鸡蛋都没碎时，可知 f = 2。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 100
<strong>输出：</strong>14
<strong>解释：
</strong>一种最优的策略是：
- 将第一枚鸡蛋从 9 楼扔下。如果碎了，那么 f 在 0 和 8 之间。将第二枚从 1 楼扔下，然后每扔一次上一层楼，在 8 次内找到 f 。总操作次数 = 1 + 8 = 9 。
- 如果第一枚鸡蛋没有碎，那么再把第一枚鸡蛋从 22 层扔下。如果碎了，那么 f 在 9 和 21 之间。将第二枚鸡蛋从 10 楼扔下，然后每扔一次上一层楼，在 12 次内找到 f 。总操作次数 = 2 + 12 = 14 。
- 如果第一枚鸡蛋没有再次碎掉，则按照类似的方法从 34, 45, 55, 64, 72, 79, 85, 90, 94, 97, 99 和 100 楼分别扔下第一枚鸡蛋。
不管结果如何，最多需要扔 14 次来确定 f 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 两枚鸡蛋测临界楼层，求最坏情况下最少次数。若第一枚从固定楼层扔起再线性扫，策略未必最优。 $n\le 1000$，可按层数 DP。
>
> $f[i]$ 为 $i$ 层两枚蛋的最少次数。第一枚在相对第 $j$ 层扔下：碎则上面还需 $j-1$ 次线性测，不碎则下面变成 $f[i-j]$ 的子问题。对最坏情形取 $\max$，再对 $j$ 取 $\min$。

我们定义 $f[i]$ 表示有两枚鸡蛋，在 $i$ 层楼中确定 $f$ 的最小操作次数。初始时 $f[0] = 0$，其余 $f[i] = +\infty$。答案为 $f[n]$。

考虑 $f[i]$，我们可以枚举第一枚鸡蛋从第 $j$ 层楼扔下，其中 $1 \leq j \leq i$，此时有两种情况：

- 鸡蛋碎了，此时我们剩余一枚鸡蛋，需要在 $j - 1$ 层楼中确定 $f$，这需要 $j - 1$ 次操作，因此总操作次数为 $1 + (j - 1)$；
- 鸡蛋没碎，此时我们剩余两枚鸡蛋，需要在 $i - j$ 层楼中确定 $f$，这需要 $f[i - j]$ 次操作，因此总操作次数为 $1 + f[i - j]$。

综上，我们可以得到状态转移方程：

$$
f[i] = \min_{1 \leq j \leq i} \{1 + \max(j - 1, f[i - j])\}
$$

最后，我们返回 $f[n]$ 即可。

时间复杂度 $O(n^2)$，空间复杂度 $O(n)$。其中 $n$ 为楼层数。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> With two eggs we must find the critical floor in the worst case. A single fixed first-drop plus a linear scan need not be optimal. $n\le 1000$ allows DP on the number of floors.
>
> $f[i]$ is the min-max cost for $i$ floors. Dropping the first egg $j$ floors up costs $1+\max(j-1,f[i-j])$: a break leaves a linear search below, a survive leaves an $i-j$ subproblem. Minimize over $j$.

We define $f[i]$ to represent the minimum number of operations to determine $f$ in $i$ floors with two eggs. Initially, $f[0] = 0$, and the rest $f[i] = +\infty$. The answer is $f[n]$.

Considering $f[i]$, we can enumerate the first egg thrown from the $j$-th floor, where $1 \leq j \leq i$. At this point, there are two cases:

- The egg breaks. At this time, we have one egg left and need to determine $f$ in $j - 1$ floors, which requires $j - 1$ operations. Therefore, the total number of operations is $1 + (j - 1)$;
- The egg does not break. At this time, we have two eggs left and need to determine $f$ in $i - j$ floors, which requires $f[i - j]$ operations. Therefore, the total number of operations is $1 + f[i - j]$.

In summary, we can obtain the state transition equation:

$$
f[i] = \min_{1 \leq j \leq i} \{1 + \max(j - 1, f[i - j])\}
$$

Finally, we return $f[n]$.

The time complexity is $O(n^2)$, and the space complexity is $O(n)$, where $n$ is the number of floors.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化 f[0] = 0, 其余 f[1..n] = ∞"]) --> A["枚举总楼层数 i = 1..n"]
    A --> B["枚举首枚鸡蛋扔下楼层 j = 1..i"]
    B --> C["碎掉需 j-1 次, 不碎需 f[i-j] 次, 取最坏 1 + max(j-1, f[i-j])"]
    C --> D["取各决策最小值更新 f[i]"]
    D --> B
    B --> A
    A -->|"计算结束"| Z(["返回 f[n]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1884 Egg Drop With 2 Eggs and N Floors.js](./1884%20Egg%20Drop%20With%202%20Eggs%20and%20N%20Floors.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/egg-drop-with-2-eggs-and-n-floors/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
function twoEggDrop(n) {
    const f = Array(n + 1).fill(Infinity);
    f[0] = 0;
    for(let i = 1; i <= n; ++i){
        for(let j = 1; j <= i; ++j){
            f[i] = Math.min(f[i], 1 + Math.max(j - 1, f[i - j]));
        }
    }
    return f[n];
}
```

### Go

> 源码：[1884 Egg Drop With 2 Eggs and N Floors.go](./1884%20Egg%20Drop%20With%202%20Eggs%20and%20N%20Floors.go)

```go
// @desc see:https://leetcode.com/problems/egg-drop-with-2-eggs-and-n-floors/description/

func twoEggDrop(n int) int {
	f := make([]int, n+1)
	for i := range f {
		f[i] = 1 << 29
	}
	f[0] = 0
	for i := 1; i <= n; i++ {
		for j := 1; j <= i; j++ {
			f[i] = min(f[i], 1+max(j-1, f[i-j]))
		}
	}
	return f[n]
}
```

### Rust

> 源码：[1884 Egg Drop With 2 Eggs and N Floors.rs](./1884%20Egg%20Drop%20With%202%20Eggs%20and%20N%20Floors.rs)

```rust
// @desc see:https://leetcode.com/problems/egg-drop-with-2-eggs-and-n-floors/description/

impl Solution {
    pub fn two_egg_drop(n: i32) -> i32 {
        let n = n.cast_unsigned() as usize + 1;
        let mut cache = vec![0_u16; n].into_boxed_slice();

        for i in 1..n {
            cache[i] = (0..)
                .zip(cache[..i].iter().rev())
                .map(|(x, &y)| x.max(y))
                .min()
                .unwrap()
                + 1;
        }

        i32::from(*cache.last().unwrap())
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1884](https://leetcode.cn/problems/egg-drop-with-2-eggs-and-n-floors/description/) · [LeetCode #1884](https://leetcode.com/problems/egg-drop-with-2-eggs-and-n-floors/description/)。
