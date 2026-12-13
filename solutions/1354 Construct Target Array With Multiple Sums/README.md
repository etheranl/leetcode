# [1354. 多次求和构造目标数组 (Construct Target Array With Multiple Sums)](https://leetcode.cn/problems/construct-target-array-with-multiple-sums/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/construct-target-array-with-multiple-sums/description/) · [LeetCode 英文题面](https://leetcode.com/problems/construct-target-array-with-multiple-sums/description/) | 源码：[JavaScript](./1354%20Construct%20Target%20Array%20With%20Multiple%20Sums.js) · [Go](./1354%20Construct%20Target%20Array%20With%20Multiple%20Sums.go) · [Rust](./1354%20Construct%20Target%20Array%20With%20Multiple%20Sums.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>target</code> 。一开始，你有一个数组&nbsp;<code>A</code> ，它的所有元素均为 1 ，你可以执行以下操作：</p>

<ul>
	<li>令&nbsp;<code>x</code>&nbsp;为你数组里所有元素的和</li>
	<li>选择满足&nbsp;<code>0 &lt;= i &lt; target.size</code>&nbsp;的任意下标&nbsp;<code>i</code>&nbsp;，并让&nbsp;<code>A</code>&nbsp;数组里下标为&nbsp;<code>i</code>&nbsp;处的值为&nbsp;<code>x</code>&nbsp;。</li>
	<li>你可以重复该过程任意次</li>
</ul>

<p>如果能从&nbsp;<code>A</code>&nbsp;开始构造出目标数组&nbsp;<code>target</code>&nbsp;，请你返回 True ，否则返回 False 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>target = [9,3,5]
<strong>输出：</strong>true
<strong>解释：</strong>从 [1, 1, 1] 开始
[1, 1, 1], 和为 3 ，选择下标 1
[1, 3, 1], 和为 5， 选择下标 2
[1, 3, 5], 和为 9， 选择下标 0
[9, 3, 5] 完成
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>target = [1,1,1,2]
<strong>输出：</strong>false
<strong>解释：</strong>不可能从 [1,1,1,1] 出发构造目标数组。
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>target = [8,5]
<strong>输出：</strong>true
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>N == target.length</code></li>
	<li><code>1 &lt;= target.length&nbsp;&lt;= 5 * 10^4</code></li>
	<li><code>1 &lt;= target[i] &lt;= 10^9</code></li>
</ul>

## 解题思路（中文）

### 方法一：逆向构造 + 优先队列（大根堆）

> **思考**
>
> 从全 $1$ 反复把某位置换成当前数组和，问能否得到 $\textit{target}$。正向不知选哪一维， $n \le 5 \times 10^4$ 且值可达 $10^9$。逆向时每一步必须还原当前最大值： $mx$ 由「其余和 $t$」替换而来，故上一值是 $mx \bmod t$（避免线性递减）。大根堆反复替换直到全为 $1$，或 $t=0$、 $mx-t<1$ 时失败。

我们发现，如果从数组 $\textit{arr}$ 开始正向构造目标数组 $\textit{target}$，每次都不好确定选择哪个下标 $i$，问题比较复杂。而如果我们从数组 $\textit{target}$ 开始逆向构造，每次构造都一定是选择当前数组中最大的元素，这样就可以保证每次构造都是唯一的，问题比较简单。

因此，我们可以使用优先队列（大根堆）来存储数组 $\textit{target}$ 中的元素，用一个变量 $s$ 记录数组 $\textit{target}$ 中所有元素的和。每次从优先队列中取出最大的元素 $mx$，计算当前数组中除 $mx$ 以外的所有元素之和 $t$，如果 $t \lt 1$ 或者 $mx - t \lt 1$，则说明无法构造目标数组 $\textit{target}$，返回 `false`。否则，我们计算 $mx \bmod t$，如果 $mx \bmod t = 0$，则令 $x = t$，否则令 $x = mx \bmod t$，将 $x$ 加入优先队列中，并更新 $s$ 的值，重复上述操作，直到优先队列中的所有元素都变为 $1$，此时返回 `true`。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{target}$ 的长度。

## Solution Explanation (English)

### Solution 1: Reverse Construction + Priority Queue (Max Heap)

> **Thinking**
>
> Starting from all ones, a step replaces one entry by the array sum; we ask if $\textit{target}$ is reachable. The forward direction does not know which index to grow, and values reach $10^9$. Backward, the current maximum must be the one just written: it came from the rest-sum $t$, so the previous value is $mx \bmod t$ (to skip long decrements). A max-heap repeats this until all ones, failing when $t=0$ or $mx-t<1$.

We observe that if we start constructing the target array $\textit{target}$ from the array $\textit{arr}$ in a forward manner, it is difficult to determine which index $i$ to choose each time, making the problem quite complex. However, if we construct in reverse starting from the array $\textit{target}$, each construction step must select the largest element in the current array, which ensures that each construction is unique, making the problem relatively simple.

Therefore, we can use a priority queue (max heap) to store the elements of array $\textit{target}$, and use a variable $s$ to record the sum of all elements in array $\textit{target}$. Each time we extract the maximum element $mx$ from the priority queue and calculate the sum $t$ of all elements in the current array except $mx$. If $t \lt 1$ or $mx - t \lt 1$, it means the target array $\textit{target}$ cannot be constructed, and we return `false`. Otherwise, we calculate $mx \bmod t$. If $mx \bmod t = 0$, we set $x = t$; otherwise, we set $x = mx \bmod t$. We add $x$ to the priority queue and update the value of $s$. We repeat this process until all elements in the priority queue become $1$, at which point we return `true`.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of array $\textit{target}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入目标数组 target"]) --> A["构建大根堆并计算总和 totalSum"]
    A --> B{"堆顶最大值 largest 大于 1?"}
    B -->|"否"| Z(["全为 1, 返回 true"])
    B -->|"是"| C["其余元素和 rest = totalSum - largest"]
    C --> D{"rest 小于 1 或 largest ≤ rest?"}
    D -->|"是"| E(["无法逆向还原, 返回 false"])
    D -->|"否"| F["取模还原 prev = largest % rest（若为0则取rest）"]
    F --> G["更新堆顶与 totalSum 并继续"]
    G --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1354 Construct Target Array With Multiple Sums.js](./1354%20Construct%20Target%20Array%20With%20Multiple%20Sums.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/construct-target-array-with-multiple-sums/description/
 */

/**
 * @param {number[]} target
 * @return {boolean}
 */
function isPossible(target) {
  let totalSum = target.reduce((sum, num) => sum + num, 0);
  const heap = [...target];

  buildHeap();

  while (heap[0] > 1) {
    const largest = heap[0];
    totalSum -= largest;
    if (totalSum < 1) return false;
    const newValue = largest - Math.floor((largest - 1) / totalSum) * totalSum;
    if (newValue === largest) return false;
    totalSum += newValue;
    heap[0] = newValue;
    heapifyDown(0);
  }

  return true;

  function heapifyDown(index) {
    let largest = index;
    const left = 2 * index + 1;
    const right = 2 * index + 2;
    if (left < heap.length && heap[left] > heap[largest]) largest = left;
    if (right < heap.length && heap[right] > heap[largest]) largest = right;
    if (largest !== index) {
      [heap[index], heap[largest]] = [heap[largest], heap[index]];
      heapifyDown(largest);
    }
  }

  function buildHeap() {
    for (let i = Math.floor(heap.length / 2) - 1; i >= 0; i--) {
      heapifyDown(i);
    }
  }
}
```

### Go

> 源码：[1354 Construct Target Array With Multiple Sums.go](./1354%20Construct%20Target%20Array%20With%20Multiple%20Sums.go)

```go
// @desc see:https://leetcode.com/problems/construct-target-array-with-multiple-sums/description/

func isPossible(target []int) bool {
	pq := &hp{target}
	s := 0
	for _, x := range target {
		s += x
	}
	heap.Init(pq)
	for target[0] > 1 {
		mx := target[0]
		t := s - mx
		if t < 1 || mx-t < 1 {
			return false
		}
		x := mx % t
		if x == 0 {
			x = t
		}
		target[0] = x
		heap.Fix(pq, 0)
		s = s - mx + x
	}
	return true
}

type hp struct{ sort.IntSlice }

func (h hp) Less(i, j int) bool { return h.IntSlice[i] > h.IntSlice[j] }
func (hp) Pop() (_ any)         { return }
func (hp) Push(any)             {}
```

### Rust

> 源码：[1354 Construct Target Array With Multiple Sums.rs](./1354%20Construct%20Target%20Array%20With%20Multiple%20Sums.rs)

```rust
// @desc see:https://leetcode.com/problems/construct-target-array-with-multiple-sums/description/

use std::collections::BinaryHeap;

impl Solution {
    pub fn is_possible(target: Vec<i32>) -> bool {
        let mut pq = BinaryHeap::from(target.clone());
        let mut s: i64 = target.iter().map(|&x| x as i64).sum();

        while let Some(&mx) = pq.peek() {
            if mx == 1 {
                break;
            }
            let mx = pq.pop().unwrap() as i64;
            let t = s - mx;
            if t < 1 || mx - t < 1 {
                return false;
            }
            let x = if mx % t == 0 { t } else { mx % t };
            pq.push(x as i32);
            s = s - mx + x;
        }
        true
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1354](https://leetcode.cn/problems/construct-target-array-with-multiple-sums/description/) · [LeetCode #1354](https://leetcode.com/problems/construct-target-array-with-multiple-sums/description/)。
