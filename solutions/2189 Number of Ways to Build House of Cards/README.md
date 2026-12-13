# [2189. 建造纸牌屋的方法数 (Number of Ways to Build House of Cards) 🔒](https://leetcode.cn/problems/number-of-ways-to-build-house-of-cards/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-ways-to-build-house-of-cards/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-ways-to-build-house-of-cards/description/) | 源码：[JavaScript](./2189%20Number%20of%20Ways%20to%20Build%20House%20of%20Cards.js) · [Go](./2189%20Number%20of%20Ways%20to%20Build%20House%20of%20Cards.go) · [Rust](./2189%20Number%20of%20Ways%20to%20Build%20House%20of%20Cards.rs)

## 题目描述

<p>给你一个整数 <code>n</code>，代表你拥有牌的数量。一个&nbsp;<strong>纸牌屋&nbsp;</strong>满足以下条件:</p>

<ul>
	<li>一个<strong> 纸牌屋&nbsp;</strong>由一行或多行&nbsp;<strong>三角形</strong> 和水平纸牌组成。</li>
	<li><strong>三角形&nbsp;</strong>是由两张纸牌相互靠在一起形成的。</li>
	<li>一张纸牌必须水平放置在一行中&nbsp;<strong>所有相邻&nbsp;</strong>的三角形之间。</li>
	<li>比第一行高的任何三角形都必须放在前一行的水平纸牌上。</li>
	<li>每个三角形都被放置在行中&nbsp;<strong>最左边&nbsp;</strong>的可用位置。</li>
</ul>

<p>返回<em>使用所有 <code>n</code> 张</em>纸牌<em>可以构建的不同纸牌屋的数量</em>。如果存在一行两个纸牌屋包含不同数量的纸牌，那么两个纸牌屋被认为是不同的。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>
<img src="./images/image-20220227213243-1.png" style="width: 726px; height: 150px;" />
<pre>
<strong>输入:</strong> n = 16
<strong>输出:</strong> 2
<strong>解释:</strong> 有两种有效的纸牌屋摆法。
图中的第三个纸牌屋无效，因为第一行最右边的三角形没有放在水平纸牌的顶部。
</pre>

<p><strong class="example">Example 2:</strong></p>
<img src="./images/image-20220227213306-2.png" style="width: 96px; height: 80px;" />
<pre>
<strong>输入:</strong> n = 2
<strong>输出:</strong> 1
<strong>解释:</strong> 这是唯一可行的纸牌屋。</pre>

<p><strong class="example">Example 3:</strong></p>
<img src="./images/image-20220227213331-3.png" style="width: 330px; height: 85px;" />
<pre>
<strong>输入:</strong> n = 4
<strong>输出:</strong> 0
<strong>解释:</strong> 图中的三种纸牌都是无效的。
第一个纸牌屋需要在两个三角形之间放置一张水平纸牌。
第二个纸牌屋使用 5 张纸牌。
第三个纸牌屋使用 2 张纸牌。</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 500</code></li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 每层卡片数为 $3k+2$ 且各层张数不同，求把 $n$ 张卡片拆成若干个这样的层的方案数。层的顺序由张数唯一确定（下层必须更宽），故只需选一个子集使其和为 $n$。
>
> 按层号 $k$ 从小到大决定取或不取，剩余张数不足则剪枝，恰好用完则计 $1$。这是二维背包，记忆化避免重复。
>
> $\textit{dfs}(n,k)$ 为答案入口。

我们注意到，每一层的卡片数量为 $3 \times k + 2$，并且每一层的卡片数量都不相同。因此，问题可以转化为：整数 $n$ 可以由多少种 $3 \times k + 2$ 的数相加得到。这是一个经典的背包问题，可以使用记忆化搜索解决。

我们设计一个函数 $\textit{dfs}(n, k)$，表示当前剩余卡片数量为 $n$，且当前层为 $k$ 时，可以构建多少不同的纸牌屋。那么答案就是 $\textit{dfs}(n, 0)$。

函数 $\textit{dfs}(n, k)$ 的执行逻辑如下：

- 如果 $3 \times k + 2 \gt n$，那么当前层无法放置任何卡片，返回 $0$；
- 如果 $3 \times k + 2 = n$，那么当前层可以放置卡片，放置完毕后，整个纸牌屋已经构建完毕，返回 $1$；
- 否则，我们可以选择不放置卡片，或者放置卡片。如果选择不放置卡片，那么剩余卡片数量不变，层数增加 $1$，即 $\textit{dfs}(n, k + 1)$；如果选择放置卡片，那么剩余卡片数量减少 $3 \times k + 2$，层数增加 $1$，即 $\textit{dfs}(n - (3 \times k + 2), k + 1)$。两者相加即为答案。

过程中，我们可以使用记忆化搜索，避免重复计算。

时间复杂度 $O(n^2)$，空间复杂度 $O(n^2)$。其中 $n$ 为卡片数量。

## Solution Explanation (English)

### Solution 1: Memoization Search

> **Thinking**
>
> A floor uses $3k+2$ cards and floors have distinct sizes. We need the number of ways to write $n$ as a sum of such terms. Wider floors must sit below, so the order is fixed and we only choose a subset summing to $n$.
>
> For increasing $k$ we take or skip the floor, prune when $3k+2>n$, and count $1$ when it hits $n$ exactly. Memoization turns this into a 2-D knapsack.
>
> $\textit{dfs}(n,0)$ is the entry.

We notice that the number of cards in each layer is $3 \times k + 2$, and the number of cards in each layer is different. Therefore, the problem can be transformed into: how many ways can the integer $n$ be expressed as the sum of numbers of the form $3 \times k + 2$. This is a classic knapsack problem that can be solved using memoization search.

We design a function $\textit{dfs}(n, k)$, which represents the number of ways to build different houses of cards when the remaining number of cards is $n$ and the current layer is $k$. The answer is $\textit{dfs}(n, 0)$.

The execution logic of the function $\textit{dfs}(n, k)$ is as follows:

- If $3 \times k + 2 \gt n$, then the current layer cannot place any cards, return $0$;
- If $3 \times k + 2 = n$, then the current layer can place cards, and after placing them, the entire house of cards is completed, return $1$;
- Otherwise, we can choose not to place cards or to place cards. If we choose not to place cards, the remaining number of cards does not change, and the number of layers increases by $1$, i.e., $\textit{dfs}(n, k + 1)$. If we choose to place cards, the remaining number of cards decreases by $3 \times k + 2$, and the number of layers increases by $1$, i.e., $\textit{dfs}(n - (3 \times k + 2), k + 1)$. The sum of these two cases is the answer.

During the process, we can use memoization to avoid repeated calculations.

The time complexity is $O(n^2)$, and the space complexity is $O(n^2)$, where $n$ is the number of cards.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入纸牌总数 n"]) --> A["初始化记忆化数组 f，调用 dfs(n, 0)"]
    A --> B["计算当前层所需牌数 x = 3 × k + 2"]
    B --> C{"x 与剩余牌数 n 比较"}
    C -->|"x 大于 n"| D(["返回 0"])
    C -->|"x = n"| E(["返回 1"])
    C -->|"x 小于 n"| F["查记忆化表，转移 dfs(n - x, k + 1) + dfs(n, k + 1)"]
    F --> Z(["返回方案数 f[n][k]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2189 Number of Ways to Build House of Cards.js](./2189%20Number%20of%20Ways%20to%20Build%20House%20of%20Cards.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-ways-to-build-house-of-cards/description/
 */

function houseOfCards(n) {
    const f = Array(n + 1).fill(0).map(()=>Array(Math.floor(n / 3) + 1).fill(-1));
    const dfs = (n, k)=>{
        const x = k * 3 + 2;
        if (x > n) {
            return 0;
        }
        if (x === n) {
            return 1;
        }
        if (f[n][k] === -1) {
            f[n][k] = dfs(n - x, k + 1) + dfs(n, k + 1);
        }
        return f[n][k];
    };
    return dfs(n, 0);
}
```

### Go

> 源码：[2189 Number of Ways to Build House of Cards.go](./2189%20Number%20of%20Ways%20to%20Build%20House%20of%20Cards.go)

```go
// @desc see:https://leetcode.com/problems/number-of-ways-to-build-house-of-cards/description/

func houseOfCards(n int) int {
	f := make([][]int, n+1)
	for i := range f {
		f[i] = make([]int, n/3+1)
		for j := range f[i] {
			f[i][j] = -1
		}
	}
	var dfs func(n, k int) int
	dfs = func(n, k int) int {
		x := 3*k + 2
		if x > n {
			return 0
		}
		if x == n {
			return 1
		}
		if f[n][k] == -1 {
			f[n][k] = dfs(n-x, k+1) + dfs(n, k+1)
		}
		return f[n][k]
	}
	return dfs(n, 0)
}
```

### Rust

> 源码：[2189 Number of Ways to Build House of Cards.rs](./2189%20Number%20of%20Ways%20to%20Build%20House%20of%20Cards.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-ways-to-build-house-of-cards/description/

impl Solution {
    pub fn house_of_cards(n: i32) -> i32 {
        let n = n as usize;
        let mut f = vec![vec![-1i32; n / 3 + 1]; n + 1];

        fn dfs(n: usize, k: usize, f: &mut [Vec<i32>]) -> i32 {
            let x = 3 * k + 2;
            if x > n {
                return 0;
            }
            if x == n {
                return 1;
            }
            if f[n][k] == -1 {
                f[n][k] = dfs(n - x, k + 1, f) + dfs(n, k + 1, f);
            }
            f[n][k]
        }

        dfs(n, 0, &mut f)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2189](https://leetcode.cn/problems/number-of-ways-to-build-house-of-cards/description/) · [LeetCode #2189](https://leetcode.com/problems/number-of-ways-to-build-house-of-cards/description/)。
