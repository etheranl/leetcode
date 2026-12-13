# [887. 鸡蛋掉落 (Super Egg Drop)](https://leetcode.cn/problems/super-egg-drop/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数学`、`二分查找`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/super-egg-drop/description/) · [LeetCode 英文题面](https://leetcode.com/problems/super-egg-drop/description/) | 源码：[JavaScript](./887%20Super%20Egg%20Drop.js) · [Go](./887%20Super%20Egg%20Drop.go) · [Rust](./887%20Super%20Egg%20Drop.rs)

## 题目描述

<p>给你 <code>k</code> 枚相同的鸡蛋，并可以使用一栋从第 <code>1</code> 层到第 <code>n</code> 层共有 <code>n</code> 层楼的建筑。</p>

<p>已知存在楼层 <code>f</code> ，满足&nbsp;<code>0 &lt;= f &lt;= n</code> ，任何从<strong> 高于</strong> <code>f</code> 的楼层落下的鸡蛋都会碎，从 <code>f</code> 楼层或比它低的楼层落下的鸡蛋都不会破。</p>

<p>每次操作，你可以取一枚没有碎的鸡蛋并把它从任一楼层 <code>x</code> 扔下（满足&nbsp;<code>1 &lt;= x &lt;= n</code>）。如果鸡蛋碎了，你就不能再次使用它。如果某枚鸡蛋扔下后没有摔碎，则可以在之后的操作中 <strong>重复使用</strong> 这枚鸡蛋。</p>

<p>请你计算并返回要确定 <code>f</code> <strong>确切的值</strong> 的 <strong>最小操作次数</strong> 是多少？</p>
&nbsp;

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>k = 1, n = 2
<strong>输出：</strong>2
<strong>解释：</strong>
鸡蛋从 1 楼掉落。如果它碎了，肯定能得出 f = 0 。 
否则，鸡蛋从 2 楼掉落。如果它碎了，肯定能得出 f = 1 。 
如果它没碎，那么肯定能得出 f = 2 。 
因此，在最坏的情况下我们需要操作 2 次以确定 f 是多少。 
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>k = 2, n = 6
<strong>输出：</strong>3
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>k = 3, n = 14
<strong>输出：</strong>4
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= k &lt;= 100</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索 + 二分查找

> **思考**
>
> 有 $k$ 个鸡蛋、 $n$ 层楼，求最坏情况下最少扔几次。朴素枚举扔的楼层是 $O(kn^2)$，在约束下偏慢。对固定鸡蛋数，最坏次数关于楼层单调，存在使「碎 / 不碎」两次子问题尽量均衡的楼层。
>
> 记忆化 $\textit{dfs}(i,j)$ 表示 $i$ 层 $j$ 个蛋。对扔的楼层二分，比较碎与不碎的代价，取平衡点后再加一次。一层或一蛋有闭式。

我们设计一个函数 $\textit{dfs}(i, j)$，表示有 $i$ 层楼以及 $j$ 个鸡蛋时，确定 $f$ 值的最小操作次数，那么答案就是 $\textit{dfs}(n, k)$。

函数 $\textit{dfs}(i, j)$ 的执行逻辑如下：

如果 $i \lt 1$，说明楼层已经小于等于 $0$，此时返回 $0$；

如果 $j = 1$，说明只有一个鸡蛋，那么只能从第一层开始一层一层试，最坏情况下需要试 $i$ 次，此时返回 $i$；

否则，我们考虑枚举第一个鸡蛋从第 $x$ 层扔下的情况，其中 $1 \le x \le i$。如果鸡蛋在第 $x$ 层扔下时碎了，说明 $f \lt x$，此时我们接下来需要在 $x - 1$ 层下方以及剩下的 $j - 1$ 个鸡蛋确定 $f$ 值，总共需要的最小操作次数为 $\textit{dfs}(x - 1, j - 1) + 1$ 次；如果鸡蛋在第 $x$ 层扔下时没碎，说明 $f \gt x$，此时我们需要在第 $x + 1$ 层及以上以及剩下的 $j$ 个鸡蛋确定 $f$ 值，总共需要的最小操作次数为 $\textit{dfs}(i - x, j) + 1$ 次。由于我们要保证最坏情况下操作次数最少，因此 $\textit{dfs}(i, j) = \min_{1 \le x \le i} \max(\textit{dfs}(x - 1, j - 1), \textit{dfs}(i - x, j)) + 1$。

如果按照这样的方式枚举，由于状态数有 $n \times k$，每个状态需要枚举 $n$ 次，那么总时间复杂度达到 $O(n^2k)$，这会超出时间限制，我们考虑如何进行优化。

我们注意到函数 $\textit{dfs}(x - 1, j - 1)$ 随着 $x$ 的增大而单调递增，而函数 $\textit{dfs}(i - x, j)$ 随着 $x$ 的增大而单调递减，因此存在一个最优的 $x$ 值使得 $\max(\textit{dfs}(x - 1, j - 1), \textit{dfs}(i - x, j))$ 达到最小值。我们可以对 $x$ 进行二分查找，找出这个最优的 $x$ 值。其中 $x$ 是满足 $\textit{dfs}(x - 1, j - 1) \le \textit{dfs}(i - x, j)$ 的最大整数。这样我们可以将时间复杂度降低到 $O(nk \log n)$。

时间复杂度 $O(nk \log n)$，空间复杂度 $O(nk)$。其中 $n$ 和 $k$ 分别是楼层数和鸡蛋数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> With $k$ eggs and $n$ floors, minimize the worst-case drops. A cubic enumeration of the drop floor is heavy. For a fixed egg count the worst-case cost is monotone in the floor, so there is a floor that balances the break / survive subproblems.
>
> $\textit{dfs}(i,j)$ is $i$ floors and $j$ eggs. Binary-search the drop floor by comparing the two branches, then add one. One floor or one egg has a closed form.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入鸡蛋数 k 与楼层数 n"]) --> A["记忆化 dfs(i, j) 求 i 层 j 蛋最少次数"]
    A --> B{"i == 0 或 j == 1?"}
    B -->|"是"| C["边界返回 0 或 i"]
    B -->|"否"| D["二分试探楼层 mid，算碎 t1 与未碎 t2"]
    D --> E{"t1 小于 t2?"}
    E -->|"是"| F["左界 l = mid + 1"]
    E -->|"否"| G["右界 r = mid"]
    F --> D
    G --> D
    D -->|"l == r"| Z(["记忆化保存 1 + max(t1, t2) 并返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[887 Super Egg Drop.js](./887%20Super%20Egg%20Drop.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/super-egg-drop/description/
 */

/**
 * @param {number} k
 * @param {number} n
 * @return {number}
 */
function superEggDrop(k, n) {
    const f = new Array(n + 1).fill(0).map(()=>new Array(k + 1).fill(0));
    const dfs = (i, j)=>{
        if (i < 1) {
            return 0;
        }
        if (j === 1) {
            return i;
        }
        if (f[i][j]) {
            return f[i][j];
        }
        let l = 1;
        let r = i;
        while(l < r){
            const mid = l + r + 1 >> 1;
            const a = dfs(mid - 1, j - 1);
            const b = dfs(i - mid, j);
            if (a <= b) {
                l = mid;
            } else {
                r = mid - 1;
            }
        }
        return f[i][j] = Math.max(dfs(l - 1, j - 1), dfs(i - l, j)) + 1;
    };
    return dfs(n, k);
}
```

### Go

> 源码：[887 Super Egg Drop.go](./887%20Super%20Egg%20Drop.go)

```go
// @desc see:https://leetcode.com/problems/super-egg-drop/description/

func superEggDrop(k int, n int) int {
	f := make([][]int, n+1)
	for i := range f {
		f[i] = make([]int, k+1)
	}
	var dfs func(i, j int) int
	dfs = func(i, j int) int {
		if i < 1 {
			return 0
		}
		if j == 1 {
			return i
		}
		if f[i][j] != 0 {
			return f[i][j]
		}
		l, r := 1, i
		for l < r {
			mid := (l + r + 1) >> 1
			a, b := dfs(mid-1, j-1), dfs(i-mid, j)
			if a <= b {
				l = mid
			} else {
				r = mid - 1
			}
		}
		f[i][j] = max(dfs(l-1, j-1), dfs(i-l, j)) + 1
		return f[i][j]
	}
	return dfs(n, k)
}
```

### Rust

> 源码：[887 Super Egg Drop.rs](./887%20Super%20Egg%20Drop.rs)

```rust
// @desc see:https://leetcode.com/problems/super-egg-drop/description/

impl Solution {
    fn max_eggs_required(floors: u32) -> u32 {
        (floors + 1).ilog2()
    }

    fn min_moves_required(floors: u32) -> u32 {
        32 - floors.leading_zeros()
    }

    fn check_moves(eggs: u32, moves: u32, floors: u32) -> bool {
        // See <https://oeis.org/A008949>.

        let mut ability = moves;
        let mut combinations = moves;
        let mut i = 1;

        loop {
            if ability >= floors {
                return true;
            } else if i == eggs {
                return false;
            }

            combinations *= moves - i;
            i += 1;
            combinations /= i;
            ability += combinations;
        }
    }

    pub fn super_egg_drop(k: i32, n: i32) -> i32 {
        let k = k.cast_unsigned();
        let n = n.cast_unsigned();

        if k < Self::max_eggs_required(n) {
            let mut low = 3;
            let mut high = n;

            while low < high {
                let middle = u32::midpoint(low, high);

                if Self::check_moves(k, middle, n) {
                    high = middle;
                } else {
                    low = middle + 1;
                }
            }

            low as _
        } else {
            Self::min_moves_required(n) as _
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #887](https://leetcode.cn/problems/super-egg-drop/description/) · [LeetCode #887](https://leetcode.com/problems/super-egg-drop/description/)。
