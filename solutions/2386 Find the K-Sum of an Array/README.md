# [2386. 找出数组的第 K 大和 (Find the K-Sum of an Array)](https://leetcode.cn/problems/find-the-k-sum-of-an-array/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`排序`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-k-sum-of-an-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-k-sum-of-an-array/description/) | 源码：[JavaScript](./2386%20Find%20the%20K-Sum%20of%20an%20Array.js) · [Go](./2386%20Find%20the%20K-Sum%20of%20an%20Array.go) · [Rust](./2386%20Find%20the%20K-Sum%20of%20an%20Array.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 和一个 <strong>正</strong> 整数 <code>k</code> 。你可以选择数组的任一 <strong>子序列</strong> 并且对其全部元素求和。</p>

<p>数组的 <strong>第 k 大和</strong> 定义为：可以获得的第 <code>k</code> 个 <strong>最大</strong> 子序列和（子序列和允许出现重复）</p>

<p>返回数组的 <strong>第 k 大和</strong> 。</p>

<p>子序列是一个可以由其他数组删除某些或不删除元素派生而来的数组，且派生过程不改变剩余元素的顺序。</p>

<p><strong>注意：</strong>空子序列的和视作 <code>0</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [2,4,-2], k = 5
<strong>输出：</strong>2
<strong>解释：</strong>所有可能获得的子序列和列出如下，按递减顺序排列：
6、4、4、2、<strong><em>2</em></strong>、0、0、-2
数组的第 5 大和是 2 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,-2,3,4,-10,12], k = 16
<strong>输出：</strong>10
<strong>解释：</strong>数组的第 16 大和是 10 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == nums.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>9</sup> &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= k &lt;= min(2000, 2<sup>n</sup>)</code></li>
</ul>

## 解题思路（中文）

### 方法一：优先队列（小根堆）

> **思考**
>
> 子序列和的第 $k$ 大。最大和 $mx$ 是全体正数之和，其余和等于 $mx$ 减去某段绝对值子序列。 $n \le 10^5$ 且 $k \le 2000$，不能枚举 $2^n$。
>
> 把绝对值排序后，用小根堆按不降顺序展开子序列和：每次弹出 $(s,i)$，再压入「加上 $\textit{nums}[i]$」与「用 $\textit{nums}[i]$ 替换 $\textit{nums}[i-1]$」。第 $k-1$ 次弹出后堆顶即第 $k$ 小的减去量。

首先，我们找到最大的子序和 $mx$，即所有正数之和。

可以发现，其他子序列的和，都可以看成在这个最大子序列和之上，减去其他部分子序列之和得到。因此，我们可以将问题转换为求第 $k$ 小的子序列和。

只需要将所有数的绝对值升序排列，之后建立小根堆，存储二元组 $(s, i)$，表示当前和为 $s$，且下一个待选择的数字的下标为 $i$ 的子序列。

每次取出堆顶，并放入两种新情况：一是再选择下一位，二是选择下一位并且不选择本位。

由于数组是从小到大排序，这种方式能够不重不漏地按序遍历完所有的子序列和。

时间复杂度 $O(n \log n + k \log k)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Priority Queue (Min-Heap)

> **Thinking**
>
> We want the $k$-th largest subsequence sum. The maximum $mx$ is the sum of positives; every other sum is $mx$ minus some subsequence of absolute values. $n \le 10^5$ and $k \le 2000$ forbid $2^n$ enumeration.
>
> Sort absolute values and expand subsequence sums in nondecreasing order with a min-heap: from $(s,i)$ push “add $\textit{nums}[i]$” and “replace $\textit{nums}[i-1]$ by $\textit{nums}[i]$”. After $k-1$ pops the heap top is the $k$-th smallest amount to subtract.

First, we find the maximum subarray sum $mx$, which is the sum of all positive numbers.

It can be observed that the sum of other subarrays can be considered as the maximum subarray sum minus the sum of other parts of the subarray. Therefore, we can convert the problem into finding the $k$-th smallest subarray sum.

We only need to sort all numbers in ascending order by their absolute values, then build a min-heap to store the tuple $(s, i)$, where $s$ is the current sum and $i$ is the index of the next number to be selected in the subarray.

Each time, we extract the top of the heap and insert two new situations: one is to select the next number, and the other is to select the next number but not the current number.

Since the array is sorted in ascending order, this method can traverse all subarray sums in order without omission.

The time complexity is $O(n \log n + k \log k)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与 k"]) --> A["累加正数得 maxSum，对 nums 取绝对值并升序排序"]
    A --> B["初始化小根堆，压入起始项 (0, 0)"]
    B --> C["弹出堆顶 (s, i) 共 k - 1 次"]
    C --> D{"下标 i 未越界?"}
    D -->|"是"| E["压入 (s + abs[i], i + 1) 并若 i 大于 0 压入替换项"]
    E --> C
    D -->|"否"| C
    C --> Z(["返回 maxSum 减去第 k - 1 次后堆顶减量"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2386 Find the K-Sum of an Array.js](./2386%20Find%20the%20K-Sum%20of%20an%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-k-sum-of-an-array/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var kSum = function(nums, k) {
  const maxSum = nums.reduce((sum, num) => sum + Math.max(0, num), 0);
  const absoluteNums = nums.map(num => Math.abs(num)).sort((a, b) => a - b);
  const maxHeap = new _PQ((a, b) => a[0] - b[0]);
  maxHeap.enqueue([-maxSum + absoluteNums[0], 0]);
  let nextSum = -maxSum;

  for (let iteration = 0; iteration < k - 1; iteration++) {
    [nextSum, i] = maxHeap.dequeue();

    if (i + 1 < absoluteNums.length) {
      maxHeap.enqueue([nextSum - absoluteNums[i] + absoluteNums[i + 1], i + 1]);
      maxHeap.enqueue([nextSum + absoluteNums[i + 1], i + 1]);
    }
  }

  return -nextSum;
};

class _PQ {
  constructor(cmp) {
    this._h = [];
    this._c = typeof cmp === 'function' ? cmp : (cmp && cmp.compare) ? cmp.compare : (a, b) => a - b;
  }
  size() { return this._h.length; }
  isEmpty() { return this._h.length === 0; }
  front() { return this._h[0]; }
  back() { return this._h[this._h.length - 1]; }
  clear() { this._h.length = 0; }
  toArray() { return this._h.slice(); }
  push(v) { return this.enqueue(v); }
  pop() { return this.dequeue(); }
  enqueue(v) {
    const h = this._h, c = this._c;
    let i = h.push(v) - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (c(h[i], h[p]) >= 0) break;
      [h[i], h[p]] = [h[p], h[i]];
      i = p;
    }
    return this;
  }
  dequeue() {
    const h = this._h, c = this._c;
    if (!h.length) return undefined;
    const top = h[0], last = h.pop();
    if (h.length) {
      h[0] = last;
      let i = 0;
      while (true) {
        const l = i * 2 + 1, r = l + 1;
        let b = i;
        if (l < h.length && c(h[l], h[b]) < 0) b = l;
        if (r < h.length && c(h[r], h[b]) < 0) b = r;
        if (b === i) break;
        [h[i], h[b]] = [h[b], h[i]];
        i = b;
      }
    }
    return top;
  }
}
```

### Go

> 源码：[2386 Find the K-Sum of an Array.go](./2386%20Find%20the%20K-Sum%20of%20an%20Array.go)

```go
// @desc see:https://leetcode.com/problems/find-the-k-sum-of-an-array/description/

func kSum(nums []int, k int) int64 {
	mx := 0
	for i, x := range nums {
		if x > 0 {
			mx += x
		} else {
			nums[i] *= -1
		}
	}
	sort.Ints(nums)
	h := &hp{{0, 0}}
	for k > 1 {
		k--
		p := heap.Pop(h).(pair)
		if p.i < len(nums) {
			heap.Push(h, pair{p.sum + nums[p.i], p.i + 1})
			if p.i > 0 {
				heap.Push(h, pair{p.sum + nums[p.i] - nums[p.i-1], p.i + 1})
			}
		}
	}
	return int64(mx) - int64((*h)[0].sum)
}

type pair struct{ sum, i int }
type hp []pair

func (h hp) Len() int           { return len(h) }
func (h hp) Less(i, j int) bool { return h[i].sum < h[j].sum }
func (h hp) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *hp) Push(v any)        { *h = append(*h, v.(pair)) }
func (h *hp) Pop() any          { a := *h; v := a[len(a)-1]; *h = a[:len(a)-1]; return v }
```

### Rust

> 源码：[2386 Find the K-Sum of an Array.rs](./2386%20Find%20the%20K-Sum%20of%20an%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-k-sum-of-an-array/description/

use std::cmp::Ordering;
use std::collections::BinaryHeap;

struct Item {
    sum: u64,
    index: usize,
}

impl PartialEq for Item {
    fn eq(&self, other: &Self) -> bool {
        self.cmp(other) == Ordering::Equal
    }
}

impl Eq for Item {}

impl PartialOrd for Item {
    fn partial_cmp(&self, other: &Self) -> Option<Ordering> {
        Some(self.cmp(other))
    }
}

impl Ord for Item {
    fn cmp(&self, other: &Self) -> Ordering {
        other.sum.cmp(&self.sum)
    }
}

impl Solution {
    pub fn k_sum(nums: Vec<i32>, k: i32) -> i64 {
        let mut nums = nums;
        let k = k.cast_unsigned() as usize;
        let mut max_sum = 0;

        for num in &mut nums {
            if *num > 0 {
                max_sum += i64::from(num.cast_unsigned());
            } else {
                *num = -*num;
            }
        }

        if k < 2 {
            max_sum
        } else {
            let mut nums = nums.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();

            let nums = if k < nums.len() {
                nums.select_nth_unstable(k - 1);

                &mut nums[..k]
            } else {
                nums.as_mut_slice()
            };

            nums.sort_unstable();

            let mut queue = BinaryHeap::new();

            let mut item = Item {
                sum: u64::from(nums[0]),
                index: 0,
            };

            for _ in 2..k {
                let next_index = item.index + 1;

                if let Some(&next) = nums.get(next_index) {
                    let next_sum = item.sum + u64::from(next);

                    queue.extend([
                        Item {
                            sum: next_sum - u64::from(nums[item.index]),
                            index: next_index,
                        },
                        Item {
                            sum: next_sum,
                            index: next_index,
                        },
                    ]);
                }

                item = queue.pop().unwrap();
            }

            max_sum - item.sum as i64
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2386](https://leetcode.cn/problems/find-the-k-sum-of-an-array/description/) · [LeetCode #2386](https://leetcode.com/problems/find-the-k-sum-of-an-array/description/)。
