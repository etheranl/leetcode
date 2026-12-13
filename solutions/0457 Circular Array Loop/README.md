# [457. 环形数组是否存在循环 (Circular Array Loop)](https://leetcode.cn/problems/circular-array-loop/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`双指针`、`Floyd 判圈算法`
>
> [力扣中文题面](https://leetcode.cn/problems/circular-array-loop/description/) · [LeetCode 英文题面](https://leetcode.com/problems/circular-array-loop/description/) | 源码：[JavaScript](./457%20Circular%20Array%20Loop.js) · [Go](./457%20Circular%20Array%20Loop.go) · [Rust](./457%20Circular%20Array%20Loop.rs)

## 题目描述

<p>存在一个不含 <code>0</code> 的<strong> 环形 </strong>数组&nbsp;<code>nums</code> ，每个 <code>nums[i]</code> 都表示位于下标 <code>i</code> 的角色应该向前或向后移动的下标个数：</p>

<ul>
	<li>如果 <code>nums[i]</code> 是正数，<strong>向前</strong>（下标递增方向）移动 <code>nums[i]</code>&nbsp;步</li>
	<li>如果&nbsp;<code>nums[i]</code> 是负数，<strong>向后</strong>（下标递减方向）移动 <code>abs(nums[i])</code>&nbsp;步</li>
</ul>

<p>因为数组是 <strong>环形</strong> 的，所以可以假设从最后一个元素向前移动一步会到达第一个元素，而第一个元素向后移动一步会到达最后一个元素。</p>

<p>数组中的 <strong>循环</strong> 由长度为 <code>k</code> 的下标序列 <code>seq</code> 标识：</p>

<ul>
	<li>遵循上述移动规则将导致一组重复下标序列 <code>seq[0] -&gt; seq[1] -&gt; ... -&gt; seq[k - 1] -&gt; seq[0] -&gt; ...</code></li>
	<li>所有 <code>nums[seq[j]]</code> 应当不是 <strong>全正</strong> 就是 <strong>全负</strong></li>
	<li><code>k &gt; 1</code></li>
</ul>

<p>如果 <code>nums</code> 中存在循环，返回 <code>true</code> ；否则，返回<em> </em><code>false</code><em> </em>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>
<img alt="" src="./images/1723688159-qYjpWT-image.png" style="width: 402px; height: 289px;" />
<pre>
<strong>输入：</strong>nums = [2,-1,1,2,2]
<strong>输出：</strong>true
<strong>解释：</strong>图片展示了节点间如何连接。白色节点向前跳跃，而红色节点向后跳跃。
我们可以看到存在循环，按下标 0 -&gt; 2 -&gt; 3 -&gt; 0 --&gt; ...，并且其中的所有节点都是白色（以相同方向跳跃）。
</pre>

<p><strong class="example">示例 2：</strong></p>
<img alt="" src="./images/1723688183-lRSkjp-image.png" style="width: 402px; height: 390px;" />
<pre>
<strong>输入：</strong>nums = [-1,-2,-3,-4,-5,6]
<strong>输出：</strong>false
<strong>解释：</strong>图片展示了节点间如何连接。白色节点向前跳跃，而红色节点向后跳跃。
唯一的循环长度为 1，所以返回 false。
</pre>

<p><strong class="example">示例 3：</strong></p>
<img alt="" src="./images/1723688199-nhaMuF-image.png" style="width: 497px; height: 242px;" />
<pre>
<strong>输入：</strong>nums = [1,-1,5,1,4]
<strong>输出：</strong>true
<strong>解释：</strong>图片展示了节点间如何连接。白色节点向前跳跃，而红色节点向后跳跃。
我们可以看到存在循环，按下标 0 --&gt; 1 --&gt; 0 --&gt; ...，当它的大小大于 1 时，它有一个向前跳的节点和一个向后跳的节点，所以 <strong>它不是一个循环</strong>。
我们可以看到存在循环，按下标 3 --&gt; 4 --&gt; 3 --&gt; ...，并且其中的所有节点都是白色（以相同方向跳跃）。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 5000</code></li>
	<li><code>-1000 &lt;= nums[i] &lt;= 1000</code></li>
	<li><code>nums[i] != 0</code></li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong>你能设计一个时间复杂度为 <code>O(n)</code> 且额外空间复杂度为 <code>O(1)</code> 的算法吗？</p>

## 解题思路（中文）

### 方法一

> **思考**
>
> 在环形数组上按步长跳，求是否存在长度大于 $1$ 的同向环。记录整条路径集合需要额外空间，且 $n$ 不大但要排除自环与变向。
>
> 对每个起点快慢指针同向追逐：符号乘积为正保证同向。相遇后若下一步不是自身则找到环。沿途走过的位置置 $0$，之后不再作为起点。
>
> 置 $0$ 相当于染色，避免在无环链上反复出发；自环用 $\textit{slow}\ne \textit{next}(\textit{slow})$ 排除。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Jumps wrap around the array; we need a same-direction cycle longer than $1$. Storing every path uses extra memory, and we must reject self-loops and direction changes.
>
> From each unused index, Floyd pointers chase while products of values stay positive (same sign). A meeting that is not a self-loop is a cycle. Zero out the walk so those cells are never used as a later start.
>
> Zeroing is a mark that prevents restarting on an acyclic trail; $\textit{slow}\ne \textit{next}(\textit{slow})$ drops a 1-cycle.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入环形数组 nums"]) --> A["遍历每个非零起点 i"]
    A --> B["初始化慢指针 slow = i 与快指针 fast = next(i)"]
    B --> C{"slow 与 fast 移动方向均与起点同号?"}
    C -->|"否"| D["沿路径将访问位置置 0 染色后换下一起点"]
    C -->|"是"| E{"slow 等于 fast?"}
    E -->|"否"| F["各推进一步 slow = next(slow) fast = next(next(fast))"]
    E -->|"是"| G{"slow ≠ next(slow)?"}
    G -->|"是"| Z(["找到长度大于 1 的环返回 true"])
    G -->|"否"| D
    F --> C
    D --> A
```

## 代码实现 / Implementation

### JavaScript

> 源码：[457 Circular Array Loop.js](./457%20Circular%20Array%20Loop.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/circular-array-loop/description/
 */

/**
 * @param {number[]} nums
 * @return {boolean}
 */
var circularArrayLoop = function (nums) {
  const n = nums.length;
  const next = (i) => (((i + nums[i]) % n) + n) % n;
  for (let i = 0; i < n; i++) {
    if (nums[i] === 0) continue;
    let slow = i, fast = next(i);
    while (nums[slow] * nums[fast] > 0 && nums[slow] * nums[next(fast)] > 0) {
      if (slow === fast) {
        if (slow !== next(slow)) return true;
        break;
      }
      slow = next(slow);
      fast = next(next(fast));
    }
    for (let j = i, sign = nums[i]; nums[j] * sign > 0;) {
      const k = next(j);
      nums[j] = 0;
      j = k;
    }
  }
  return false;
};
```

### Go

> 源码：[457 Circular Array Loop.go](./457%20Circular%20Array%20Loop.go)

```go
// @desc see:https://leetcode.com/problems/circular-array-loop/description/

func circularArrayLoop(nums []int) bool {
	for i, num := range nums {
		if num == 0 {
			continue
		}
		slow, fast := i, next(nums, i)
		for nums[slow]*nums[fast] > 0 && nums[slow]*nums[next(nums, fast)] > 0 {
			if slow == fast {
				if slow != next(nums, slow) {
					return true
				}
				break
			}
			slow, fast = next(nums, slow), next(nums, next(nums, fast))
		}
		j := i
		for nums[j]*nums[next(nums, j)] > 0 {
			nums[j] = 0
			j = next(nums, j)
		}
	}
	return false
}

func next(nums []int, i int) int {
	n := len(nums)
	return (i + nums[i]%n + n) % n
}
```

### Rust

> 源码：[457 Circular Array Loop.rs](./457%20Circular%20Array%20Loop.rs)

```rust
// @desc see:https://leetcode.com/problems/circular-array-loop/description/

impl Solution {
    fn find_cycle(
        nums: &[i32],
        root: i32,
        mut node: i32,
        roots: &mut [i32],
        mut check: impl FnMut(i32) -> bool,
    ) -> bool {
        let n = nums.len() as i32;
        let mut node_root = &mut roots[node as usize];

        while *node_root == -1 {
            let next_step = nums[node as usize];

            if check(next_step) {
                let next = (node + next_step).rem_euclid(n);

                if next == node {
                    break;
                }

                *node_root = root;
                node = next;
                node_root = &mut roots[node as usize];

                if *node_root == root {
                    return true;
                }
            } else {
                break;
            }
        }

        false
    }

    pub fn circular_array_loop(nums: Vec<i32>) -> bool {
        let n = nums.len() as i32;
        let mut roots = vec![-1; nums.len()];

        for (node, &step) in (0..).zip(&nums) {
            let root = &mut roots[node as usize];

            if *root == -1 {
                *root = node;

                let next = (node + step).rem_euclid(n);

                if next != node {
                    if step < 0 {
                        if Self::find_cycle(&nums, node, next, &mut roots, i32::is_negative) {
                            return true;
                        }
                    } else if Self::find_cycle(&nums, node, next, &mut roots, i32::is_positive) {
                        return true;
                    }
                }
            }
        }

        false
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #457](https://leetcode.cn/problems/circular-array-loop/description/) · [LeetCode #457](https://leetcode.com/problems/circular-array-loop/description/)。
