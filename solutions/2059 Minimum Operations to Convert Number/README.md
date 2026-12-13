# [2059. 转化数字的最小运算数 (Minimum Operations to Convert Number)](https://leetcode.cn/problems/minimum-operations-to-convert-number/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`广度优先搜索`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-operations-to-convert-number/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-operations-to-convert-number/description/) | 源码：[JavaScript](./2059%20Minimum%20Operations%20to%20Convert%20Number.js) · [Go](./2059%20Minimum%20Operations%20to%20Convert%20Number.go) · [Rust](./2059%20Minimum%20Operations%20to%20Convert%20Number.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的整数数组 <code>nums</code> ，该数组由 <strong>互不相同</strong> 的数字组成。另给你两个整数 <code>start</code> 和 <code>goal</code> 。</p>

<p>整数 <code>x</code> 的值最开始设为 <code>start</code> ，你打算执行一些运算使 <code>x</code> 转化为 <code>goal</code> 。你可以对数字 <code>x</code> 重复执行下述运算：</p>

<p>如果 <code>0 &lt;= x &lt;= 1000</code> ，那么，对于数组中的任一下标 <code>i</code>（<code>0 &lt;= i &lt; nums.length</code>），可以将 <code>x</code> 设为下述任一值：</p>

<ul>
	<li><code>x + nums[i]</code></li>
	<li><code>x - nums[i]</code></li>
	<li><code>x ^ nums[i]</code>（按位异或 XOR）</li>
</ul>

<p>注意，你可以按任意顺序使用每个 <code>nums[i]</code> 任意次。使 <code>x</code> 越过 <code>0 &lt;= x &lt;= 1000</code> 范围的运算同样可以生效，但该该运算执行后将不能执行其他运算。</p>

<p>返回将 <code>x = start</code><em> </em>转化为<em> </em><code>goal</code><em> </em>的最小操作数；如果无法完成转化，则返回<em> </em><code>-1</code><em> </em>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [2,4,12], start = 2, goal = 12
<strong>输出：</strong>2
<strong>解释：</strong>
可以按 2 → 14 → 12 的转化路径进行，只需执行下述 2 次运算：
- 2 + 12 = 14
- 14 - 2 = 12
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [3,5,7], start = 0, goal = -4
<strong>输出：</strong>2
<strong>解释：</strong>
可以按 0 → 3 → -4 的转化路径进行，只需执行下述 2 次运算：
- 0 + 3 = 3
- 3 - 7 = -4
注意，最后一步运算使 x 超过范围 0 &lt;= x &lt;= 1000 ，但该运算仍然可以生效。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [2,8,16], start = 0, goal = 1
<strong>输出：</strong>-1
<strong>解释：</strong>
无法将 0 转化为 1</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 1000</code></li>
	<li><code>-10<sup>9</sup> &lt;= nums[i], goal &lt;= 10<sup>9</sup></code></li>
	<li><code>0 &lt;= start &lt;= 1000</code></li>
	<li><code>start != goal</code></li>
	<li><code>nums</code> 中的所有整数互不相同</li>
</ul>

## 解题思路（中文）

### 方法一：BFS

> **思考**
>
> 每次对当前值做加、减或异或 $\textit{nums}[i]$，目标可达范围实际被限制在继续扩展的中间态 $[0,1000]$。状态数 $\le 1001$，最短操作次数适合 BFS。
>
> 从 $\textit{start}$ 出队，对每个数与三种运算生成 $nx$；命中 $\textit{goal}$ 即返回步数，合法中间态入队并标记，避免重复。

从 $\textit{start}$ 出发，对每个数做加减异或，广搜到达 $\textit{goal}$ 的最少步数。

## Solution Explanation (English)

### Solution 1: BFS

> **Thinking**
>
> Each step adds, subtracts, or xors a value from $\textit{nums}$. Intermediate values that we keep expanding live in $[0,1000]$, so at most $1001$ states; unweighted shortest path is BFS.
>
> Pop $x$, apply three ops per number; return on $\textit{goal}$, otherwise enqueue unseen values in range.

BFS from $\textit{start}$, applying add, subtract, and xor with each number until $\textit{goal}$ is reached.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums, start 与 goal"]) --> A["初始化队列含 start 与访问集合 vis"]
    A --> B["按层 BFS 弹出当前数值 x"]
    B --> C["枚举 nums[i] 计算加、减、异或后继状态 nx"]
    C --> D{"nx == goal?"}
    D -->|"是"| E(["返回当前步数 + 1"])
    D -->|"否"| F{"nx 在 [0, 1000] 且未访问?"}
    F -->|"是"| G["标记 nx 已访问并入队"]
    F -->|"否"| C
    G --> B
    B -->|"队列空仍未达"| Z(["返回 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2059 Minimum Operations to Convert Number.js](./2059%20Minimum%20Operations%20to%20Convert%20Number.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-convert-number/description/
 */

/**
 * @param {number[]} nums
 * @param {number} start
 * @param {number} goal
 * @return {number}
 */
function minimumOperations(nums, start, goal) {
    const n = nums.length;
    const op1 = function(x, y) {
        return x + y;
    };
    const op2 = function(x, y) {
        return x - y;
    };
    const op3 = function(x, y) {
        return x ^ y;
    };
    const ops = [
        op1,
        op2,
        op3
    ];
    let vis = new Array(1001).fill(false);
    let quenue = [
        [
            start,
            0
        ]
    ];
    vis[start] = true;
    while(quenue.length){
        let [x, step] = quenue.shift();
        for(let i = 0; i < n; i++){
            for(let j = 0; j < ops.length; j++){
                const nx = ops[j](x, nums[i]);
                if (nx == goal) {
                    return step + 1;
                }
                if (nx >= 0 && nx <= 1000 && !vis[nx]) {
                    vis[nx] = true;
                    quenue.push([
                        nx,
                        step + 1
                    ]);
                }
            }
        }
    }
    return -1;
}
```

### Go

> 源码：[2059 Minimum Operations to Convert Number.go](./2059%20Minimum%20Operations%20to%20Convert%20Number.go)

```go
// @desc see:https://leetcode.com/problems/minimum-operations-to-convert-number/description/

func minimumOperations(nums []int, start int, goal int) int {
	type pair struct {
		x    int
		step int
	}

	ops := []func(int, int) int{
		func(x, y int) int { return x + y },
		func(x, y int) int { return x - y },
		func(x, y int) int { return x ^ y },
	}
	vis := make([]bool, 1001)
	q := []pair{{start, 0}}

	for len(q) > 0 {
		x, step := q[0].x, q[0].step
		q = q[1:]
		for _, num := range nums {
			for _, op := range ops {
				nx := op(x, num)
				if nx == goal {
					return step + 1
				}
				if nx >= 0 && nx <= 1000 && !vis[nx] {
					q = append(q, pair{nx, step + 1})
					vis[nx] = true
				}
			}
		}
	}
	return -1
}
```

### Rust

> 源码：[2059 Minimum Operations to Convert Number.rs](./2059%20Minimum%20Operations%20to%20Convert%20Number.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-operations-to-convert-number/description/

use std::collections::VecDeque;

impl Solution {
    pub fn minimum_operations(nums: Vec<i32>, start: i32, goal: i32) -> i32 {
        let mut visited = vec![false; 1001].into_boxed_slice();
        let mut queue = VecDeque::from([start]);
        let mut result = 1;

        visited[start.cast_unsigned() as usize] = true;

        loop {
            for _ in 0..queue.len() {
                let current = queue.pop_front().unwrap();

                for &num in &nums {
                    for next in [current + num, current - num, current ^ num] {
                        if next == goal {
                            return result;
                        }

                        if let Some(state @ false) = visited.get_mut(next as usize) {
                            *state = true;

                            queue.push_back(next);
                        }
                    }
                }
            }

            if queue.is_empty() {
                break;
            }

            result += 1;
        }

        -1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2059](https://leetcode.cn/problems/minimum-operations-to-convert-number/description/) · [LeetCode #2059](https://leetcode.com/problems/minimum-operations-to-convert-number/description/)。
