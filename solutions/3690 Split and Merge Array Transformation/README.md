# [3690. 拆分合并数组 (Split and Merge Array Transformation)](https://leetcode.cn/problems/split-and-merge-array-transformation/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`Algorithms`
>
> [力扣中文题面](https://leetcode.cn/problems/split-and-merge-array-transformation/description/) · [LeetCode 英文题面](https://leetcode.com/problems/split-and-merge-array-transformation/description/) | 源码：[JavaScript](./3690%20Split%20and%20Merge%20Array%20Transformation.js) · [Go](./3690%20Split%20and%20Merge%20Array%20Transformation.go) · [Rust](./3690%20Split%20and%20Merge%20Array%20Transformation.rs)

## 题目描述

<p>给你两个长度为 <code>n</code> 的整数数组 <code>nums1</code> 和 <code>nums2</code>。你可以对 <code>nums1</code> 执行任意次下述的 <strong>拆分合并操作</strong>：</p>

<ol>
	<li>选择一个子数组 <code>nums1[L..R]</code>。</li>
	<li>移除该子数组，留下前缀 <code>nums1[0..L-1]</code>（如果 <code>L = 0</code> 则为空）和后缀 <code>nums1[R+1..n-1]</code>（如果 <code>R = n - 1</code> 则为空）。</li>
	<li>将移除的子数组（按原顺序）重新插入到剩余数组的 <strong>任意</strong> 位置（即，在任意两个元素之间、最开始或最后面）。</li>
</ol>

<p>返回将 <code>nums1</code> 转换为 <code>nums2</code> 所需的 <strong>最少</strong><strong>拆分合并操作</strong> 次数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums1 = [3,1,2], nums2 = [1,2,3]</span></p>

<p><strong>输出:</strong> <span class="example-io">1</span></p>

<p><strong>解释:</strong></p>

<ul>
	<li>拆分出子数组 <code>[3]</code> (<code>L = 0</code>, <code>R = 0</code>)；剩余数组为 <code>[1,2]</code>。</li>
	<li>将 <code>[3]</code> 插入到末尾；数组变为 <code>[1,2,3]</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums1 = </span>[1,1,2,3,4,5]<span class="example-io">, nums2 = </span>[5,4,3,2,1,1]</p>

<p><strong>输出: </strong>3</p>

<p><strong>解释:</strong></p>

<ul>
	<li>移除下标&nbsp;<code>0 - 2</code> 处的 <code>[1,1,2]</code>；剩余 <code>[3,4,5]</code>；将 <code>[1,1,2]</code> 插入到位置 <code>2</code>，得到 <code>[3,4,1,1,2,5]</code>。</li>
	<li>移除下标&nbsp;<code>1 - 3</code> 处的 <code>[4,1,1]</code>；剩余 <code>[3,2,5]</code>；将 <code>[4,1,1]</code> 插入到位置 <code>3</code>，得到 <code>[3,2,5,4,1,1]</code>。</li>
	<li>移除下标&nbsp;<code>0 - 1</code> 处的 <code>[3,2]</code>；剩余 <code>[5,4,1,1]</code>；将 <code>[3,2]</code> 插入到位置 <code>2</code>，得到 <code>[5,4,3,2,1,1]</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>2 &lt;= n == nums1.length == nums2.length &lt;= 6</code></li>
	<li><code>-10<sup>5</sup> &lt;= nums1[i], nums2[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>nums2</code> 是 <code>nums1</code> 的一个 <strong>排列</strong>。</li>
</ul>

## 解题思路（中文）

### 方法一：BFS

> **思考**
>
> 一次操作切下一段再插入到另一位置。 $n\le 6$，状态数为 $n!$ 量级，可 BFS 求最少步数。
>
> 把数组做成元组，集合去重。对当前序列枚举切段 $[l,r]$ 与插入位置，生成后继。
>
> 首次到达 $\textit{nums2}$ 的层数即为答案。同一多重集的不同排列构成全部状态。

我们可以使用广度优先搜索（BFS）来解决这个问题。由于数组的长度最多为 6，我们可以通过枚举所有可能的拆分和合并操作来找到最少的操作次数。

我们首先定义一个队列 $q$ 来存储当前的数组状态，并使用一个集合 $\textit{vis}$ 来记录已经访问过的数组状态，以避免重复计算。初始时，队列中只包含数组 $\textit{nums1}$。

然后，我们进行以下步骤：

1. 从队列中取出当前的数组状态 $\textit{cur}$。
2. 如果 $\textit{cur}$ 等于目标数组 $\textit{nums2}$，则返回当前的操作次数。
3. 否则，枚举所有可能的拆分位置 $(l, r)$，将子数组 $\textit{cur}[l..r]$ 移除，得到剩余数组 $\textit{remain}$ 和子数组 $\textit{sub}$。
4. 将子数组 $\textit{sub}$ 插入到剩余数组 $\textit{remain}$ 的所有可能位置，生成新的数组状态 $\textit{nxt}$。
5. 如果新的数组状态 $\textit{nxt}$ 没有被访问过，将其加入队列和访问集合中。
6. 重复上述步骤，直到找到目标数组或队列为空。

时间复杂度 $O(n!n^4)$，空间复杂度 $O(n!n)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: BFS

> **Thinking**
>
> A move cuts a segment and inserts it elsewhere. $n\le 6$ yields at most $n!$ states, so BFS finds the shortest sequence.
>
> Store arrays as tuples in a visited set. From a state, enumerate every cut $[l,r]$ and every insertion slot.
>
> The BFS layer that first matches $\textit{nums2}$ is the answer. States are the permutations of the shared multiset.

We can use Breadth-First Search (BFS) to solve this problem. Since the array length is at most 6, we can enumerate all possible split and merge operations to find the minimum number of operations.

First, we define a queue $q$ to store the current array states, and use a set $\textit{vis}$ to record the visited array states to avoid duplicate computations. Initially, the queue contains only the array $\textit{nums1}$.

Then, we perform the following steps:

1. Remove the current array state $\textit{cur}$ from the queue.
2. If $\textit{cur}$ equals the target array $\textit{nums2}$, return the current number of operations.
3. Otherwise, enumerate all possible split positions $(l, r)$, remove the subarray $\textit{cur}[l..r]$ to obtain the remaining array $\textit{remain}$ and the subarray $\textit{sub}$.
4. Insert the subarray $\textit{sub}$ into all possible positions of the remaining array $\textit{remain}$ to generate new array states $\textit{nxt}$.
5. If a new array state $\textit{nxt}$ has not been visited, add it to the queue and the visited set.
6. Repeat the above steps until the target array is found or the queue is empty.

The time complexity is $O(n!n^4)$, and the space complexity is $O(n!n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入排列 nums1 与 nums2"]) --> A["值离散化后入队列 q 并标记 visited"]
    A --> B["BFS 弹出队首状态 cur"]
    B --> C{"cur 等于目标状态 nums2?"}
    C -->|"是"| Z(["返回当前层操作步数"])
    C -->|"否"| D["枚举切分子段 [l, r] 与插入位置生成新状态"]
    D --> E["未访问的新状态加入 visited 与队列"]
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3690 Split and Merge Array Transformation.js](./3690%20Split%20and%20Merge%20Array%20Transformation.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/split-and-merge-array-transformation/description/
 */

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
var minSplitMerge = function(nums1, nums2) {
    const n = nums1.length;
    const map = new Map();
    let id = 0;
    for (const x of nums1) {
        if (!map.has(x)) map.set(x, id++);
    }
    const a1 = nums1.map(x => map.get(x));
    const a2 = nums2.map(x => map.get(x));
    const encode = (a) => {
        let code = 0;
        for (let i = 0; i < n; i++) code = (code << 3) | a[i];
        return code;
    };

    const start = encode(a1);
    const target = encode(a2);
    if (start === target) return 0;

    const vis = new Set([start]);
    let q = [a1];
    for (let ans = 1; ; ans++) {
        const nextQ = [];
        for (const cur of q) {
            for (let l = 0; l < n; l++) {
                for (let r = l; r < n; r++) {
                    const remLen = n - (r - l + 1);
                    if (remLen === 0) continue;
                    const remain = new Array(remLen);
                    let p = 0;
                    for (let i = 0; i < l; i++) remain[p++] = cur[i];
                    for (let i = r + 1; i < n; i++) remain[p++] = cur[i];
                    for (let ins = 0; ins <= remLen; ins++) {
                        if (ins === l) continue;
                        const nxt = new Array(n);
                        let idx = 0;
                        for (let i = 0; i < ins; i++) nxt[idx++] = remain[i];
                        for (let i = l; i <= r; i++) nxt[idx++] = cur[i];
                        for (let i = ins; i < remLen; i++) nxt[idx++] = remain[i];
                        const code = encode(nxt);
                        if (code === target) return ans;
                        if (!vis.has(code)) {
                            vis.add(code);
                            nextQ.push(nxt);
                        }
                    }
                }
            }
        }
        q = nextQ;
    }
};
```

### Go

> 源码：[3690 Split and Merge Array Transformation.go](./3690%20Split%20and%20Merge%20Array%20Transformation.go)

```go
// @desc see:https://leetcode.com/problems/split-and-merge-array-transformation/description/

func minSplitMerge(nums1 []int, nums2 []int) int {
	n := len(nums1)

	toArr := func(nums []int) [6]int {
		var t [6]int
		for i, x := range nums {
			t[i] = x
		}
		return t
	}

	start := toArr(nums1)
	target := toArr(nums2)

	vis := map[[6]int]bool{start: true}
	q := [][6]int{start}

	for ans := 0; ; ans++ {
		nq := [][6]int{}
		for _, cur := range q {
			if cur == target {
				return ans
			}
			for l := 0; l < n; l++ {
				for r := l; r < n; r++ {
					remain := []int{}
					for i := 0; i < l; i++ {
						remain = append(remain, cur[i])
					}
					for i := r + 1; i < n; i++ {
						remain = append(remain, cur[i])
					}

					sub := []int{}
					for i := l; i <= r; i++ {
						sub = append(sub, cur[i])
					}

					for pos := 0; pos <= len(remain); pos++ {
						nxtSlice := []int{}
						nxtSlice = append(nxtSlice, remain[:pos]...)
						nxtSlice = append(nxtSlice, sub...)
						nxtSlice = append(nxtSlice, remain[pos:]...)

						nxt := toArr(nxtSlice)
						if !vis[nxt] {
							vis[nxt] = true
							nq = append(nq, nxt)
						}
					}
				}
			}
		}
		q = nq
	}
}
```

### Rust

> 源码：[3690 Split and Merge Array Transformation.rs](./3690%20Split%20and%20Merge%20Array%20Transformation.rs)

```rust
// @desc see:https://leetcode.com/problems/split-and-merge-array-transformation/description/

use std::collections::HashSet;

impl Solution {
    pub fn min_split_merge(nums1: Vec<i32>, nums2: Vec<i32>) -> i32 {
        let n = nums1.len();
        let to_arr = |nums: &[i32]| -> [i32; 6] {
            let mut t = [0; 6];
            t[..nums.len()].copy_from_slice(nums);
            t
        };

        let start = to_arr(&nums1);
        let target = to_arr(&nums2);
        let mut vis = HashSet::new();
        vis.insert(start);
        let mut q = vec![start];

        let mut ans = 0;
        loop {
            let mut nq = Vec::new();
            for cur in q {
                if cur == target {
                    return ans;
                }
                for l in 0..n {
                    for r in l..n {
                        let mut remain = Vec::with_capacity(n - (r - l + 1));
                        remain.extend_from_slice(&cur[..l]);
                        remain.extend_from_slice(&cur[r + 1..n]);
                        let sub = &cur[l..=r];

                        for pos in 0..=remain.len() {
                            let mut nxt = [0; 6];
                            let mut idx = 0;
                            for &v in &remain[..pos] {
                                nxt[idx] = v;
                                idx += 1;
                            }
                            for &v in sub {
                                nxt[idx] = v;
                                idx += 1;
                            }
                            for &v in &remain[pos..] {
                                nxt[idx] = v;
                                idx += 1;
                            }
                            if vis.insert(nxt) {
                                nq.push(nxt);
                            }
                        }
                    }
                }
            }
            q = nq;
            ans += 1;
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3690](https://leetcode.cn/problems/split-and-merge-array-transformation/description/) · [LeetCode #3690](https://leetcode.com/problems/split-and-merge-array-transformation/description/)。
