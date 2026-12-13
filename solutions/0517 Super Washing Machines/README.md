# [517. 超级洗衣机 (Super Washing Machines)](https://leetcode.cn/problems/super-washing-machines/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/super-washing-machines/description/) · [LeetCode 英文题面](https://leetcode.com/problems/super-washing-machines/description/) | 源码：[JavaScript](./517%20Super%20Washing%20Machines.js) · [Go](./517%20Super%20Washing%20Machines.go) · [Rust](./517%20Super%20Washing%20Machines.rs)

## 题目描述

<p>假设有 <code>n</code><strong>&nbsp;</strong>台超级洗衣机放在同一排上。开始的时候，每台洗衣机内可能有一定量的衣服，也可能是空的。</p>

<p>在每一步操作中，你可以选择任意 <code>m</code> (<code>1 &lt;= m &lt;= n</code>) 台洗衣机，与此同时将每台洗衣机的一件衣服送到相邻的一台洗衣机。</p>

<p>给定一个整数数组&nbsp;<code>machines</code> 代表从左至右每台洗衣机中的衣物数量，请给出能让所有洗衣机中剩下的衣物的数量相等的 <strong>最少的操作步数 </strong>。如果不能使每台洗衣机中衣物的数量相等，则返回 <code>-1</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>machines = [1,0,5]
<strong>输出：</strong>3
<strong>解释：</strong>
第一步:    1     0 &lt;-- 5    =&gt;    1     1     4
第二步:    1 &lt;-- 1 &lt;-- 4    =&gt;    2     1     3    
第三步:    2     1 &lt;-- 3    =&gt;    2     2     2   
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>machines = [0,3,0]
<strong>输出：</strong>2
<strong>解释：</strong>
第一步:    0 &lt;-- 3     0    =&gt;    1     2     0    
第二步:    1     2 --&gt; 0    =&gt;    1     1     1     
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>machines = [0,2,0]
<strong>输出：</strong>-1
<strong>解释：</strong>
不可能让所有三个洗衣机同时剩下相同数量的衣物。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == machines.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>4</sup></code></li>
	<li><code>0 &lt;= machines[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 衣服总数若不能均分则无解。能均分时，平均每台应为 $k$。一次移动只能把一件衣服送到相邻机器，目标是最少移动次数。
>
> 将每台衣服数减去 $k$ 得到盈亏。前缀和 $s$ 表示需要净穿过当前边界的衣服件数，这些净流量必须发生。单台若超量 $x>0$，这些衣服也必须在该台各移出一次。答案取 $|s|$ 与单台超量的最大值。

如果洗衣机内的衣服总数不能被洗衣机的数量整除，那么不可能使得每台洗衣机内的衣服数量相等，直接返回 $-1$。

否则，假设洗衣机内的衣服总数为 $s$，那么最终每台洗衣机内的衣服数量都会变为 $k = s / n$。

我们定义 $a_i$ 为第 $i$ 台洗衣机内的衣服数量与 $k$ 的差值，即 $a_i = \textit{machines}[i] - k$。若 $a_i > 0$，则表示第 $i$ 台洗衣机内有多余的衣服，需要向相邻的洗衣机传递；若 $a_i < 0$，则表示第 $i$ 台洗衣机内缺少衣服，需要从相邻的洗衣机获得。

我们将前 $i$ 台洗衣机的衣服数量差值之和定义为 $s_i = \sum_{j=0}^{i-1} a_j$，如果把前 $i$ 台洗衣机视为一组，其余的洗衣机视为另一组。那么若 $s_i$ 为正数，表示第一组洗衣机内有多余的衣服，需要向第二组洗衣机传递；若 $s_i$ 为负数，表示第一组洗衣机内缺少衣服，需要从第二组洗衣机获得。

那么有以下两种情况：

1. 两组之间的衣服，最多需要移动的次数为 $\max_{i=0}^{n-1} \lvert s_i \rvert$；
1. 组内某一台洗衣机的衣服数量过多，需要向左右两侧移出衣服，最多需要移动的次数为 $\max_{i=0}^{n-1} a_i$。

我们取两者的最大值即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为洗衣机的数量。

## Solution Explanation (English)

### Solution 1: Greedy

> **Thinking**
>
> If the total number of dresses is not divisible by the number of machines, it is impossible. Otherwise each machine should hold the average $k$. One move ships one dress to a neighbor.
>
> Subtract $k$ to get a surplus/deficit. The prefix $s$ is the net number of dresses that must cross that boundary. A machine with surplus $x>0$ must also ship those $x$ dresses out. The answer is the max of $|s|$ and those per-machine surpluses.

If the total number of clothes in the washing machines cannot be divided evenly by the number of washing machines, it is impossible to make the number of clothes in each washing machine equal, so we directly return $-1$.

Otherwise, suppose the total number of clothes in the washing machines is $s$, then the number of clothes in each washing machine will eventually become $k = s / n$.

We define $a_i$ as the difference between the number of clothes in the $i$-th washing machine and $k$, that is, $a_i = \textit{machines}[i] - k$. If $a_i > 0$, it means that the $i$-th washing machine has extra clothes and needs to pass them to the adjacent washing machine; if $a_i < 0$, it means that the $i$-th washing machine lacks clothes and needs to get them from the adjacent washing machine.

We define the sum of the differences in the number of clothes in the first $i$ washing machines as $s_i = \sum_{j=0}^{i-1} a_j$. If we regard the first $i$ washing machines as one group and the remaining washing machines as another group. Then if $s_i$ is a positive number, it means that the first group of washing machines has extra clothes and needs to pass them to the second group of washing machines; if $s_i$ is a negative number, it means that the first group of washing machines lacks clothes and needs to get them from the second group of washing machines.

Then there are the following two situations:

1. The maximum number of times clothes need to be moved between the two groups is $\max_{i=0}^{n-1} \lvert s_i \rvert$;
1. A washing machine in the group has too many clothes and needs to move clothes to both sides, the maximum number of times clothes need to be moved is $\max_{i=0}^{n-1} a_i$.

We take the maximum of the two.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the number of washing machines.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入洗衣机数组 machines"]) --> A["计算衣服总数 total 与机数 n"]
    A --> B{"total % n == 0?"}
    B -->|"否"| Z(["无法均分返回 -1"])
    B -->|"是"| C["令均值 target = total / n, 遍历每台机器 load"]
    C --> D["累加净流量 balance += load - target"]
    D --> E["更新答案 moves = max(moves, |balance|, load - target)"]
    E --> F(["遍历完毕返回 moves"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[517 Super Washing Machines.js](./517%20Super%20Washing%20Machines.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/super-washing-machines/description/
 */

/**
 * @param {number[]} machines
 * @return {number}
 */
var findMinMoves = function (machines) {
  const total = machines.reduce((a, b) => a + b, 0), n = machines.length;
  if (total % n) return -1;
  const target = total / n;
  let moves = 0, balance = 0;
  for (const load of machines) {
    balance += load - target;
    moves = Math.max(moves, Math.abs(balance), load - target);
  }
  return moves;
};
```

### Go

> 源码：[517 Super Washing Machines.go](./517%20Super%20Washing%20Machines.go)

```go
// @desc see:https://leetcode.com/problems/super-washing-machines/description/

func findMinMoves(machines []int) (ans int) {
	n := len(machines)
	s := 0
	for _, x := range machines {
		s += x
	}
	if s%n != 0 {
		return -1
	}
	k := s / n
	s = 0
	for _, x := range machines {
		x -= k
		s += x
		ans = max(ans, max(abs(s), x))
	}
	return
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[517 Super Washing Machines.rs](./517%20Super%20Washing%20Machines.rs)

```rust
// @desc see:https://leetcode.com/problems/super-washing-machines/description/

impl Solution {
    pub fn find_min_moves(machines: Vec<i32>) -> i32 {
        let n = machines.len() as i32;
        let sum = machines.iter().sum::<i32>();

        if sum % n == 0 {
            let expected = sum / n;
            let mut extra = 0;

            machines
                .into_iter()
                .map(|num| {
                    let diff = num - expected;

                    extra += diff;

                    extra.abs().max(diff)
                })
                .max()
                .unwrap()
        } else {
            -1
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #517](https://leetcode.cn/problems/super-washing-machines/description/) · [LeetCode #517](https://leetcode.com/problems/super-washing-machines/description/)。
