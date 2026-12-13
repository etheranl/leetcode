# [786. 第 K 个最小的质数分数 (K-th Smallest Prime Fraction)](https://leetcode.cn/problems/k-th-smallest-prime-fraction/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`双指针`、`二分查找`、`排序`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/k-th-smallest-prime-fraction/description/) · [LeetCode 英文题面](https://leetcode.com/problems/k-th-smallest-prime-fraction/description/) | 源码：[JavaScript](./786%20K-th%20Smallest%20Prime%20Fraction.js) · [Go](./786%20K-th%20Smallest%20Prime%20Fraction.go) · [Rust](./786%20K-th%20Smallest%20Prime%20Fraction.rs)

## 题目描述

<p>给你一个按递增顺序排序的数组 <code>arr</code> 和一个整数 <code>k</code> 。数组 <code>arr</code> 由 <code>1</code> 和若干 <strong>质数</strong> 组成，且其中所有整数互不相同。</p>

<p>对于每对满足 <code>0 &lt;= i &lt; j &lt; arr.length</code> 的 <code>i</code> 和 <code>j</code> ，可以得到分数 <code>arr[i] / arr[j]</code> 。</p>

<p>那么第&nbsp;<code>k</code>&nbsp;个最小的分数是多少呢?&nbsp; 以长度为 <code>2</code> 的整数数组返回你的答案, 这里&nbsp;<code>answer[0] == arr[i]</code>&nbsp;且&nbsp;<code>answer[1] == arr[j]</code> 。</p>
&nbsp;

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>arr = [1,2,3,5], k = 3
<strong>输出：</strong>[2,5]
<strong>解释：</strong>已构造好的分数,排序后如下所示: 
1/5, 1/3, 2/5, 1/2, 3/5, 2/3
很明显第三个最小的分数是 2/5
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>arr = [1,7], k = 1
<strong>输出：</strong>[1,7]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= arr.length &lt;= 1000</code></li>
	<li><code>1 &lt;= arr[i] &lt;= 3 * 10<sup>4</sup></code></li>
	<li><code>arr[0] == 1</code></li>
	<li><code>arr[i]</code> 是一个 <strong>质数</strong> ，<code>i &gt; 0</code></li>
	<li><code>arr</code> 中的所有数字 <strong>互不相同</strong> ，且按 <strong>严格递增</strong> 排序</li>
	<li><code>1 &lt;= k &lt;= arr.length * (arr.length - 1) / 2</code></li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong>你可以设计并实现时间复杂度小于 <code>O(n<sup>2</sup>)</code> 的算法解决此问题吗？</p>

## 解题思路（中文）

### 方法一

> **思考**
>
> 有序质数数组中第 $k$ 小的真分数 $\textit{arr}[i]/\textit{arr}[j]$（ $i<j$）。 $n\le 1000$，枚举全部 $O(n^2)$ 对再排序偏慢。
>
> 固定分母 $\textit{arr}[j]$ 时分子增大分数增大，全体分数构成 $n-1$ 条有序链。多路归并用小根堆每次弹出当前最小，把同一 $j$ 的下一个分子推入。
>
> 初态放入每条链的最小元 $\textit{arr}[0]/\textit{arr}[j]$，弹出 $k-1$ 次后堆顶即答案。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The $k$-th smallest proper fraction $\textit{arr}[i]/\textit{arr}[j]$ over a sorted prime list. $n\le 1000$; listing all pairs is $O(n^2 \log n)$.
>
> For fixed $j$ the fractions increase with $i$. A min-heap merges these $n-1$ chains.
>
> Start with $1/\textit{arr}[j]$ for each $j$, pop $k-1$ times while pushing the next numerator. The heap top is the answer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入有序质数数组 arr 与 k"]) --> A["将各分母最小分数 arr[0]/arr[j] 入小根堆"]
    A --> B["重复弹出堆顶最小分数 (i, j) 共 k - 1 次"]
    B --> C{"i + 1 小于 j?"}
    C -->|"是"| D["将同分母下一项 arr[i+1]/arr[j] 压入堆"]
    C -->|"否"| E["直接进入下一轮弹出"]
    D --> B
    E --> B
    B --> Z(["第 k 次弹出的堆顶 [arr[i], arr[j]] 即答案"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[786 K-th Smallest Prime Fraction.js](./786%20K-th%20Smallest%20Prime%20Fraction.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/k-th-smallest-prime-fraction/description/
 */

/**
 * @param {number[]} arr
 * @param {number} k
 * @return {number[]}
 */
var kthSmallestPrimeFraction = function(arr, k) {
  const n = arr.length;
  let left = 0;
  let right = 1;

  while (left < right) {
    const mid = (left + right) / 2;
    let count = 0;
    let maxFraction = [0, 1];
    let j = 1;

    for (let i = 0; i < n - 1; i++) {
      while (j < n && arr[i] > mid * arr[j]) {
        j++;
      }

      count += n - j;

      if (j < n && arr[i] * maxFraction[1] > maxFraction[0] * arr[j]) {
        maxFraction = [arr[i], arr[j]];
      }
    }

    if (count === k) {
      return maxFraction;
    } else if (count < k) {
      left = mid;
    } else {
      right = mid;
    }
  }

  return [];
};
```

### Go

> 源码：[786 K-th Smallest Prime Fraction.go](./786%20K-th%20Smallest%20Prime%20Fraction.go)

```go
// @desc see:https://leetcode.com/problems/k-th-smallest-prime-fraction/description/

type frac struct{ x, y, i, j int }
type hp []frac

func (a hp) Len() int           { return len(a) }
func (a hp) Swap(i, j int)      { a[i], a[j] = a[j], a[i] }
func (a hp) Less(i, j int) bool { return a[i].x*a[j].y < a[j].x*a[i].y }
func (a *hp) Push(x any)        { *a = append(*a, x.(frac)) }
func (a *hp) Pop() any          { l := len(*a); tmp := (*a)[l-1]; *a = (*a)[:l-1]; return tmp }

func kthSmallestPrimeFraction(arr []int, k int) []int {
	n := len(arr)
	h := make(hp, 0, n-1)
	for i := 1; i < n; i++ {
		h = append(h, frac{1, arr[i], 0, i})
	}
	heap.Init(&h)
	for i := 1; i < k; i++ {
		f := heap.Pop(&h).(frac)
		if f.i+1 < f.j {
			heap.Push(&h, frac{arr[f.i+1], arr[f.j], f.i + 1, f.j})
		}
	}
	return []int{h[0].x, h[0].y}
}
```

### Rust

> 源码：[786 K-th Smallest Prime Fraction.rs](./786%20K-th%20Smallest%20Prime%20Fraction.rs)

```rust
// @desc see:https://leetcode.com/problems/k-th-smallest-prime-fraction/description/

use std::cmp::Ordering;
use std::collections::hash_map::DefaultHasher;
use std::hash::Hasher;

struct VectorRef<'a> {
    data: &'a [u32],
    length: usize,
    row: usize,
}

impl VectorRef<'_> {
    fn get(&self, index: usize) -> Option<(u32, u32)> {
        (index < self.length).then(|| (self.data[index], self.data[self.data.len() - 1 - self.row]))
    }
}

#[derive(Clone)]
struct MatrixRef<'a> {
    data: &'a [u32],
    length: usize,
}

impl MatrixRef<'_> {
    fn len(&self) -> usize {
        self.length
    }

    fn iter(&self) -> impl DoubleEndedIterator<Item = VectorRef<'_>> + ExactSizeIterator + use<'_> {
        (0..self.length).map(move |index| VectorRef {
            data: self.data,
            length: self.length,
            row: index,
        })
    }

    fn get(&self, index: usize) -> VectorRef<'_> {
        assert!(index < self.length);

        VectorRef {
            data: self.data,
            length: self.length,
            row: index,
        }
    }
}

// http://www.cse.yorku.ca/~andy/pubs/X+Y.pdf.

impl Solution {
    fn compare_fraction(lhs: (u32, u32), rhs: (u32, u32)) -> Ordering {
        (lhs.0 * rhs.1).cmp(&(lhs.1 * rhs.0))
    }

    fn count_with(matrix: MatrixRef, depth: u32, mut pred: impl FnMut((u32, u32)) -> bool) -> usize {
        let step = 1 << depth;
        let n = ((matrix.len() - 1) >> depth) + 1;
        let mut result = 0;
        let mut colum_index = 0;

        for (i, row) in matrix.iter().step_by(step).enumerate().rev() {
            loop {
                if let Some(x) = row.get(colum_index) {
                    if pred(x) {
                        colum_index += step;
                    } else {
                        result += colum_index >> depth;

                        break;
                    }
                } else {
                    return result + n * (i + 1);
                }
            }
        }

        result
    }

    fn count_less_than(matrix: MatrixRef, depth: u32, value: (u32, u32)) -> usize {
        Self::count_with(matrix, depth, |x| Self::compare_fraction(x, value) == Ordering::Less)
    }

    fn count_less_than_or_equal_to(matrix: MatrixRef, depth: u32, value: (u32, u32)) -> usize {
        Self::count_with(matrix, depth, |x| Self::compare_fraction(x, value) != Ordering::Greater)
    }

    fn select_between(matrix: MatrixRef, depth: u32, low: (u32, u32), high: (u32, u32), target: &mut Vec<(u32, u32)>) {
        let step = 1 << depth;
        let mut min_column_index = 0;

        for row in matrix.iter().step_by(step).rev() {
            let mut x = loop {
                if let Some(x) = row.get(min_column_index) {
                    if Self::compare_fraction(x, low) == Ordering::Greater {
                        break x;
                    }

                    min_column_index += step;
                } else {
                    return;
                }
            };

            // `x` is the first value that is greater than `low`;

            let mut column_index = min_column_index;

            while Self::compare_fraction(x, high) == Ordering::Less {
                target.push(x);
                column_index += step;

                if let Some(next_x) = row.get(column_index) {
                    x = next_x;
                } else {
                    break;
                }
            }
        }
    }

    fn select_pivot(length: usize, rng: &mut impl Hasher) -> usize {
        rng.write_usize(length);

        (rng.finish() % (length as u64)) as _
    }

    fn partition(values: &mut [(u32, u32)], rng: &mut impl Hasher) -> usize {
        let length = values.len();
        let pivot = Self::select_pivot(length, rng);

        values.swap(pivot, length - 1);

        let mut left = 0;
        let mut right = length - 1;
        let key = values[right];

        'outer: while left != right {
            if Self::compare_fraction(values[left], key) == Ordering::Less {
                left += 1;
            } else {
                loop {
                    right -= 1;

                    if left == right {
                        break 'outer;
                    }

                    if Self::compare_fraction(values[right], key) == Ordering::Less {
                        values.swap(left, right);
                        left += 1;

                        break;
                    }
                }
            }
        }

        values.swap(left, length - 1);

        left
    }

    fn select_nth(mut values: &mut [(u32, u32)], mut n: usize, rng: &mut impl Hasher) -> (u32, u32) {
        while values.len() > 1 {
            let pivot = Self::partition(values, rng);

            match pivot.cmp(&n) {
                Ordering::Less => {
                    values = &mut values[pivot + 1..];
                    n -= pivot + 1;
                }
                Ordering::Equal => break,
                Ordering::Greater => values = &mut values[..pivot],
            }
        }

        values[n]
    }

    fn bi_select(
        matrix: MatrixRef,
        depth: u32,
        low_rank: usize,
        high_rank: usize,
        buffer: &mut Vec<(u32, u32)>,
        rng: &mut impl Hasher,
    ) -> ((u32, u32), (u32, u32)) {
        let length = ((matrix.len() - 1) >> depth) + 1;
        let step = 1 << depth;

        if length == 2 {
            let first_row = matrix.get(0);
            let second_row = matrix.get(step);
            let a = first_row.get(0).unwrap();
            let b = first_row.get(step).unwrap();
            let c = second_row.get(0).unwrap();
            let d = second_row.get(step).unwrap();

            let sorted = if Self::compare_fraction(c, b) == Ordering::Less {
                [a, c, b, d]
            } else {
                [a, b, c, d]
            };

            (sorted[low_rank], sorted.get(high_rank).copied().unwrap_or((1, 1)))
        } else {
            let effective_length = if length.is_multiple_of(2) { length - 1 } else { length };
            let next_low_rank = low_rank / 4;
            let next_high_rank = (high_rank + effective_length * 2 + 1) / 4;
            let (low, high) = Self::bi_select(matrix.clone(), depth + 1, next_low_rank, next_high_rank, buffer, rng);
            let less_than_high_value = Self::count_less_than(matrix.clone(), depth, high);
            let less_than_or_equal_to_low_value = Self::count_less_than_or_equal_to(matrix.clone(), depth, low);

            if less_than_or_equal_to_low_value <= low_rank {
                if less_than_high_value <= low_rank {
                    (high, high)
                } else {
                    Self::select_between(matrix, depth, low, high, buffer);

                    let result_low = Self::select_nth(buffer, low_rank - less_than_or_equal_to_low_value, rng);

                    let result_high = if less_than_high_value <= high_rank {
                        high
                    } else {
                        Self::select_nth(buffer, high_rank - less_than_or_equal_to_low_value, rng)
                    };

                    buffer.clear();

                    (result_low, result_high)
                }
            } else {
                let result_high = if less_than_or_equal_to_low_value <= high_rank {
                    if less_than_high_value <= high_rank {
                        high
                    } else {
                        Self::select_between(matrix, depth, low, high, buffer);

                        let result_high = Self::select_nth(buffer, high_rank - less_than_or_equal_to_low_value, rng);

                        buffer.clear();

                        result_high
                    }
                } else {
                    low
                };

                (low, result_high)
            }
        }
    }

    pub fn kth_smallest_prime_fraction(arr: Vec<i32>, k: i32) -> Vec<i32> {
        let arr = arr.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();
        let k = k.cast_unsigned() as usize;
        let n = arr.len() - 1;
        let length = n.min(k);
        let matrix = MatrixRef { data: &arr, length };

        let result = if k == 1 {
            matrix.get(0).get(0).unwrap()
        } else {
            Self::bi_select(matrix, 0, k - 1, k - 1, &mut Vec::new(), &mut DefaultHasher::new()).0
        };

        vec![result.0 as _, result.1 as _]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #786](https://leetcode.cn/problems/k-th-smallest-prime-fraction/description/) · [LeetCode #786](https://leetcode.com/problems/k-th-smallest-prime-fraction/description/)。
