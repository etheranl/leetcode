# [765. 情侣牵手 (Couples Holding Hands)](https://leetcode.cn/problems/couples-holding-hands/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`深度优先搜索`、`广度优先搜索`、`并查集`、`图`
>
> [力扣中文题面](https://leetcode.cn/problems/couples-holding-hands/description/) · [LeetCode 英文题面](https://leetcode.com/problems/couples-holding-hands/description/) | 源码：[JavaScript](./765%20Couples%20Holding%20Hands.js) · [Go](./765%20Couples%20Holding%20Hands.go) · [Rust](./765%20Couples%20Holding%20Hands.rs)

## 题目描述

<p><code>n</code> 对情侣坐在连续排列的 <code>2n</code>&nbsp;个座位上，想要牵到对方的手。</p>

<p>人和座位由一个整数数组 <code>row</code> 表示，其中 <code>row[i]</code> 是坐在第 <code>i </code>个座位上的人的 <strong>ID</strong>。情侣们按顺序编号，第一对是&nbsp;<code>(0, 1)</code>，第二对是&nbsp;<code>(2, 3)</code>，以此类推，最后一对是&nbsp;<code>(2n - 2, 2n - 1)</code>。</p>

<p>返回 <em>最少交换座位的次数，以便每对情侣可以并肩坐在一起</em>。 <i>每次</i>交换可选择任意两人，让他们站起来交换座位。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> row = [0,2,1,3]
<strong>输出:</strong> 1
<strong>解释:</strong> 只需要交换第二个人（row[1]）和第三个人（row[2]）的位置即可。
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> row = [3,2,0,1]
<strong>输出:</strong> 0
<strong>解释:</strong> 无需交换座位，所有的情侣都已经可以手牵手了。
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>2n == row.length</code></li>
	<li><code>2 &lt;= n &lt;= 30</code></li>
	<li><code>n</code>&nbsp;是偶数</li>
	<li><code>0 &lt;= row[i] &lt; 2n</code></li>
	<li><code>row</code>&nbsp;中所有元素均&nbsp;<strong>无重复</strong></li>
</ul>

## 解题思路（中文）

### 方法一：并查集

> **思考**
>
> 情侣两两相邻入座，求最少交换。 $n$ 对情侣，模拟交换可行，但交换次数等于「错坐」连通块的结构。
>
> 把一对座位上的两个人映射成情侣编号后，若两对坐在一起则这两对进入同一置换。大小为 $y$ 的环需要 $y-1$ 次交换。
>
> 并查集合并每对座位上的情侣编号，答案为对数减去连通块数。

我们可以给每一对情侣编号，编号 $0$ 和 $1$ 的人对应情侣 $0$，编号 $2$ 和 $3$ 的人对应情侣 $1$...即编号为 $\textit{row}[i]$ 对应的情侣编号为 $\lfloor \frac{\textit{row}[i]}{2} \rfloor$。

如果有 $k$ 对情侣相互之间坐错了位置，也即是说，有 $k$ 对情侣处于一个置换环中，那么他们之间需要经过 $k-1$ 次交换才能都坐到正确的位置上。

为什么？不妨这样考虑，我们先调整一对情侣的位置，使其坐到正确的位置上，那么问题就从 $k$ 对情侣的问题，转换成了 $k-1$ 对情侣的问题。依此类推，最终 $k=1$ 时，交换次数为 $0$。所以，如果 $k$ 对情侣相互之间坐错了位置，那么需要 $k-1$ 次交换。

因此，我们只需要遍历一遍数组，利用并查集找出有多少个置换环，假设有 $x$ 个，每个环的大小（情侣的对数）为 $y_1, y_2, \cdots, y_x$，那么需要交换的次数为 $y_1-1 + y_2-1 + \cdots + y_x-1 = y_1 + y_2 + \cdots + y_x - x = n - x$。

时间复杂度 $O(n \alpha(n))$，空间复杂度 $O(n)$。其中 $\alpha(n)$ 为阿克曼函数的反函数，可以认为是一个很小的常数。

## Solution Explanation (English)

### Solution 1: Union-Find

> **Thinking**
>
> Seat couples side by side with the fewest swaps. The count equals a permutation of couple-ids.
>
> Each sofa maps two people to couple numbers; those couples are unioned. A cycle of $y$ couples needs $y-1$ swaps.
>
> Union-find on $n$ couple ids; the answer is $n$ minus the number of roots.

We can assign a number to each pair of couples. Person with number $0$ and $1$ corresponds to couple $0$, person with number $2$ and $3$ corresponds to couple $1$, and so on. In other words, the person corresponding to $\textit{row}[i]$ has a couple number of $\lfloor \frac{\textit{row}[i]}{2} \rfloor$.

If there are $k$ pairs of couples who are seated incorrectly with respect to each other, i.e., if $k$ pairs of couples are in the same permutation cycle, it will take $k-1$ swaps for all of them to be seated correctly.

Why? Consider the following: we first adjust the positions of a couple to their correct seats. After this, the problem reduces from $k$ couples to $k-1$ couples. This process continues, and when $k = 1$, the number of swaps required is $0$. Therefore, if $k$ pairs of couples are in the wrong positions, we need $k-1$ swaps.

Thus, we only need to traverse the array once, use union-find to determine how many permutation cycles there are. Suppose there are $x$ cycles, and the size of each cycle (in terms of couple pairs) is $y_1, y_2, \cdots, y_x$. The number of swaps required is $y_1-1 + y_2-1 + \cdots + y_x-1 = y_1 + y_2 + \cdots + y_x - x = n - x$.

The time complexity is $O(n \alpha(n))$, and the space complexity is $O(n)$, where $\alpha(n)$ is the inverse Ackermann function, which can be considered a very small constant.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入座位数组 row"]) --> A["初始化大小为 n 对情侣的并查集"]
    A --> B["按两两相邻座位 (2i, 2i+1) 映射情侣编号"]
    B --> C["将同坐一双人座的两对情侣在并查集中合并"]
    C --> D["统计合并后的连通块数 comps"]
    D --> Z(["最少交换次数等于 n - comps"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[765 Couples Holding Hands.js](./765%20Couples%20Holding%20Hands.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/couples-holding-hands/description/
 */

/**
 * @param {number[]} row
 * @return {number}
 */
function minSwapsCouples(row) {
    const n = row.length >> 1;
    const p = Array(n).fill(0).map((_, i)=>i);
    const find = (x)=>{
        if (p[x] !== x) {
            p[x] = find(p[x]);
        }
        return p[x];
    };
    for(let i = 0; i < n << 1; i += 2){
        const a = row[i] >> 1;
        const b = row[i + 1] >> 1;
        p[find(a)] = find(b);
    }
    let ans = n;
    for(let i = 0; i < n; ++i){
        if (i === find(i)) {
            --ans;
        }
    }
    return ans;
}
```

### Go

> 源码：[765 Couples Holding Hands.go](./765%20Couples%20Holding%20Hands.go)

```go
// @desc see:https://leetcode.com/problems/couples-holding-hands/description/

func minSwapsCouples(row []int) int {
	n := len(row) >> 1
	p := make([]int, n)
	for i := range p {
		p[i] = i
	}
	var find func(int) int
	find = func(x int) int {
		if p[x] != x {
			p[x] = find(p[x])
		}
		return p[x]
	}
	for i := 0; i < n<<1; i += 2 {
		a, b := row[i]>>1, row[i+1]>>1
		p[find(a)] = find(b)
	}
	ans := n
	for i := range p {
		if find(i) == i {
			ans--
		}
	}
	return ans
}
```

### Rust

> 源码：[765 Couples Holding Hands.rs](./765%20Couples%20Holding%20Hands.rs)

```rust
// @desc see:https://leetcode.com/problems/couples-holding-hands/description/

impl Solution {
    pub fn min_swaps_couples(row: Vec<i32>) -> i32 {
        let m = row.len();
        let mut neighbors = vec![0; m];

        for (&left, &right) in row.iter().zip(&row[1..]).step_by(2) {
            neighbors[left as usize] = right as usize;
            neighbors[right as usize] = left as usize;
        }

        let mut result = 0;
        let mut visited = vec![false; m];

        for (i, &neighbor) in neighbors.iter().enumerate() {
            if let visited_value @ false = &mut visited[i] {
                *visited_value = true;
                visited[neighbor] = true;

                let target = i + 1;
                let mut current = neighbor;

                while current != target {
                    let current_couple = current ^ 1;

                    current = neighbors[current_couple];
                    visited[current_couple] = true;
                    visited[current] = true;

                    result += 1;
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
- 题目来源：[力扣中文 #765](https://leetcode.cn/problems/couples-holding-hands/description/) · [LeetCode #765](https://leetcode.com/problems/couples-holding-hands/description/)。
