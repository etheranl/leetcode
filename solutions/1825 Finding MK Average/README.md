# [1825. 求出 MK 平均值 (Finding MK Average)](https://leetcode.cn/problems/finding-mk-average/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`设计`、`队列`、`数据流`、`有序集合`、`树堆`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/finding-mk-average/description/) · [LeetCode 英文题面](https://leetcode.com/problems/finding-mk-average/description/) | 源码：[JavaScript](./1825%20Finding%20MK%20Average.js) · [Go](./1825%20Finding%20MK%20Average.go) · [Rust](./1825%20Finding%20MK%20Average.rs)

## 题目描述

<p>给你两个整数&nbsp;<code>m</code>&nbsp;和&nbsp;<code>k</code>&nbsp;，以及数据流形式的若干整数。你需要实现一个数据结构，计算这个数据流的 <b>MK 平均值</b>&nbsp;。</p>

<p><strong>MK 平均值</strong>&nbsp;按照如下步骤计算：</p>

<ol>
	<li>如果数据流中的整数少于 <code>m</code>&nbsp;个，<strong>MK 平均值</strong>&nbsp;为 <code>-1</code>&nbsp;，否则将数据流中最后 <code>m</code>&nbsp;个元素拷贝到一个独立的容器中。</li>
	<li>从这个容器中删除最小的 <code>k</code>&nbsp;个数和最大的 <code>k</code>&nbsp;个数。</li>
	<li>计算剩余元素的平均值，并 <strong>向下取整到最近的整数</strong>&nbsp;。</li>
</ol>

<p>请你实现&nbsp;<code>MKAverage</code>&nbsp;类：</p>

<ul>
	<li><code>MKAverage(int m, int k)</code>&nbsp;用一个空的数据流和两个整数 <code>m</code>&nbsp;和 <code>k</code>&nbsp;初始化&nbsp;<strong>MKAverage</strong>&nbsp;对象。</li>
	<li><code>void addElement(int num)</code>&nbsp;往数据流中插入一个新的元素&nbsp;<code>num</code>&nbsp;。</li>
	<li><code>int calculateMKAverage()</code>&nbsp;对当前的数据流计算并返回 <strong>MK 平均数</strong>&nbsp;，结果需 <strong>向下取整到最近的整数</strong> 。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>
["MKAverage", "addElement", "addElement", "calculateMKAverage", "addElement", "calculateMKAverage", "addElement", "addElement", "addElement", "calculateMKAverage"]
[[3, 1], [3], [1], [], [10], [], [5], [5], [5], []]
<strong>输出：</strong>
[null, null, null, -1, null, 3, null, null, null, 5]

<strong>解释：</strong>
MKAverage obj = new MKAverage(3, 1); 
obj.addElement(3);        // 当前元素为 [3]
obj.addElement(1);        // 当前元素为 [3,1]
obj.calculateMKAverage(); // 返回 -1 ，因为 m = 3 ，但数据流中只有 2 个元素
obj.addElement(10);       // 当前元素为 [3,1,10]
obj.calculateMKAverage(); // 最后 3 个元素为 [3,1,10]
                          // 删除最小以及最大的 1 个元素后，容器为 [3]
                          // [3] 的平均值等于 3/1 = 3 ，故返回 3
obj.addElement(5);        // 当前元素为 [3,1,10,5]
obj.addElement(5);        // 当前元素为 [3,1,10,5,5]
obj.addElement(5);        // 当前元素为 [3,1,10,5,5,5]
obj.calculateMKAverage(); // 最后 3 个元素为 [5,5,5]
                          // 删除最小以及最大的 1 个元素后，容器为 [5]
                          // [5] 的平均值等于 5/1 = 5 ，故返回 5
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= m &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= k*2 &lt; m</code></li>
	<li><code>1 &lt;= num &lt;= 10<sup>5</sup></code></li>
	<li><code>addElement</code> 与&nbsp;<code>calculateMKAverage</code>&nbsp;总操作次数不超过 <code>10<sup>5</sup></code> 次。</li>
</ul>

## 解题思路（中文）

### 方法一：有序集合 + 队列

> **思考**
>
> 要对长度为 $m$ 的窗口去掉最小与最大各 $k$ 个数后求平均，且插入频繁。若每次对窗口排序，单次为 $O(m \log m)$，操作次数大时无法接受。
>
> 用队列保存插入顺序，并用三个有序集合分别存放最小 $k$ 个、中间一段与最大 $k$ 个，同时维护中间和 $s$。插入或弹出后把溢出的元素在三个集合之间搬移，使两端长度回到 $k$。平均数即为 $s/(m-2k)$。

我们可以维护以下数据结构或变量：

- 一个长度为 $m$ 的队列 $q$，其中队首元素为最早加入的元素，队尾元素为最近加入的元素；
- 三个有序集合，分别为 $lo$, $\textit{mid}$, $hi$，其中 $lo$ 和 $hi$ 分别存储最小的 $k$ 个元素和最大的 $k$ 个元素，而 $\textit{mid}$ 存储剩余的元素；
- 一个变量 $s$，维护 $\textit{mid}$ 中所有元素的和；
- 部分编程语言（如 Java, Go）额外维护两个变量 $\textit{size1}$ 和 $\textit{size3}$，分别表示 $lo$ 和 $hi$ 中元素的个数。

调用 $\textit{addElement}(\textit{num})$ 函数时，顺序执行以下操作：

1. 如果 $lo$ 为空，或者 $\textit{num} \leq \max(lo)$，则将 $\textit{num}$ 加入 $lo$ 中；否则如果 $hi$ 为空，或者 $\textit{num} \geq \min(hi)$，则将 $\textit{num}$ 加入 $hi$ 中；否则将 $\textit{num}$ 加入 $\textit{mid}$ 中，同时将 $\textit{num}$ 的值加到 $s$ 中。
1. 接下来将 $\textit{num}$ 加入队列 $q$ 中，如果此时队列 $q$ 的长度大于 $m$，则将队首元素 $x$ 从队列 $q$ 中移除，接下来从 $lo$, $\textit{mid}$ 或 $hi$ 中选择其中一个包含 $x$ 的集合，将 $x$ 从该集合中移除，如果该集合为 $\textit{mid}$，则将 $s$ 减去 $x$ 的值。
1. 如果 $lo$ 的长度大于 $k$，则循环将 $lo$ 中的最大值 $\max(lo)$ 从 $lo$ 中移除，将 $\max(lo)$ 加入 $\textit{mid}$ 中，同时将 $s$ 加上 $\max(lo)$ 的值。
1. 如果 $hi$ 的长度大于 $k$，则循环将 $hi$ 中的最小值 $\min(hi)$ 从 $hi$ 中移除，将 $\min(hi)$ 加入 $\textit{mid}$ 中，同时将 $s$ 加上 $\min(hi)$ 的值。
1. 如果 $lo$ 的长度小于 $k$，并且 $\textit{mid}$ 不为空，则循环将 $\textit{mid}$ 中的最小值 $\min(\textit{mid})$ 从 $\textit{mid}$ 中移除，将 $\min(\textit{mid})$ 加入 $lo$ 中，同时将 $s$ 减去 $\min(\textit{mid})$ 的值。
1. 如果 $hi$ 的长度小于 $k$，并且 $\textit{mid}$ 不为空，则循环将 $\textit{mid}$ 中的最大值 $\max(\textit{mid})$ 从 $\textit{mid}$ 中移除，将 $\max(\textit{mid})$ 加入 $hi$ 中，同时将 $s$ 减去 $\max(\textit{mid})$ 的值。

调用 $\textit{calculateMKAverage}()$ 函数时，如果 $q$ 的长度小于 $m$，则返回 $-1$，否则返回 $\frac{s}{m - 2k}$。

时间复杂度方面，每次调用 $\textit{addElement}(\textit{num})$ 函数的时间复杂度为 $O(\log m)$，每次调用 $\textit{calculateMKAverage}()$ 函数的时间复杂度为 $O(1)$。空间复杂度为 $O(m)$。

## Solution Explanation (English)

### Solution 1: Ordered Set + Queue

> **Thinking**
>
> We need the average of an $m$-length window after dropping the smallest and largest $k$ values, with frequent insertions. Sorting the window every time is $O(m \log m)$ and too slow.
>
> A queue stores insertion order. Three ordered multisets hold the lowest $k$, the middle segment, and the highest $k$, together with the middle sum $s$. After each insert or pop we move overflow elements so both ends have size $k$. The average is $s/(m-2k)$.

We can maintain the following data structures or variables:

- A queue $q$ of length $m$, where the head of the queue is the earliest added element, and the tail of the queue is the most recently added element;
- Three ordered sets, namely $lo$, $\textit{mid}$, $hi$, where $lo$ and $hi$ store the smallest $k$ elements and the largest $k$ elements respectively, and $\textit{mid}$ stores the remaining elements;
- A variable $s$, maintaining the sum of all elements in $\textit{mid}$;
- Some programming languages (such as Java, Go) additionally maintain two variables $\textit{size1}$ and $\textit{size3}$, representing the number of elements in $lo$ and $hi$ respectively.

When calling the $\textit{addElement}(\textit{num})$ function, perform the following operations in order:

1. If $lo$ is empty, or $\textit{num} \leq \max(lo)$, then add $\textit{num}$ to $lo$; otherwise if $hi$ is empty, or $\textit{num} \geq \min(hi)$, then add $\textit{num}$ to $hi$; otherwise add $\textit{num}$ to $\textit{mid}$, and add the value of $\textit{num}$ to $s$.
1. Next, add $\textit{num}$ to the queue $q$. If the length of the queue $q$ is greater than $m$ at this time, remove the head element $x$ from the queue $q$, then choose one of $lo$, $\textit{mid}$ or $hi$ that contains $x$, and remove $x$ from this set. If the set is $\textit{mid}$, subtract the value of $x$ from $s$.
1. If the length of $lo$ is greater than $k$, then repeatedly remove the maximum value $\max(lo)$ from $lo$, add $\max(lo)$ to $\textit{mid}$, and add the value of $\max(lo)$ to $s$.
1. If the length of $hi$ is greater than $k$, then repeatedly remove the minimum value $\min(hi)$ from $hi$, add $\min(hi)$ to $\textit{mid}$, and add the value of $\min(hi)$ to $s$.
1. If the length of $lo$ is less than $k$ and $\textit{mid}$ is not empty, then repeatedly remove the minimum value $\min(\textit{mid})$ from $\textit{mid}$, add $\min(\textit{mid})$ to $lo$, and subtract the value of $\min(\textit{mid})$ from $s$.
1. If the length of $hi$ is less than $k$ and $\textit{mid}$ is not empty, then repeatedly remove the maximum value $\max(\textit{mid})$ from $\textit{mid}$, add $\max(\textit{mid})$ to $hi$, and subtract the value of $\max(\textit{mid})$ from $s$.

When calling the $\textit{calculateMKAverage}()$ function, if the length of $q$ is less than $m$, return $-1$, otherwise return $\frac{s}{m - 2k}$.

In terms of time complexity, each call to the $\textit{addElement}(\textit{num})$ function has a time complexity of $O(\log m)$, and each call to the $\textit{calculateMKAverage}()$ function has a time complexity of $O(1)$. The space complexity is $O(m)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["维护定长队列 q 与三段有序集合 L/M/R"]) --> A{"操作类型?"}
    A -->|"addElement"| B["入队并弹出超长队首, 按值插入对应集合"]
    B --> C["在 L/M/R 间搬移使两侧保持 k 个并更新 sum(M)"]
    A -->|"calculate"| D{"队列长度 小于 m?"}
    D -->|"是"| E(["返回 -1"])
    D -->|"否"| Z(["返回 floor(sum(M) / (m - 2k))"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1825 Finding MK Average.js](./1825%20Finding%20MK%20Average.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/finding-mk-average/description/
 */

/**
 * @param {number} m
 * @param {number} k
 */
var MKAverage = function(m, k) {
  this.m = m;
  this.k = k;
  this.stream = [];
  this.sortedStream = [];
  this.sum = 0;
};

/**
 * @param {number} num
 * @return {void}
 */
MKAverage.prototype.addElement = function(num) {
  this.stream.push(num);

  const insertIndex = this.findInsertPosition(num);
  this.sortedStream.splice(insertIndex, 0, num);
  this.sum += num;

  if (this.stream.length > this.m) {
    const oldestElement = this.stream.shift();
    const oldestIndex = this.sortedStream.indexOf(oldestElement);
    this.sortedStream.splice(oldestIndex, 1);
    this.sum -= oldestElement;
  }
};

/**
 * @return {number}
 */
MKAverage.prototype.calculateMKAverage = function() {
  if (this.stream.length < this.m) {
    return -1;
  }

  let adjustedSum = this.sum;

  for (let i = 0; i < this.k; i++) {
    adjustedSum -= this.sortedStream[i];
  }
  for (let i = this.sortedStream.length - this.k; i < this.sortedStream.length; i++) {
    adjustedSum -= this.sortedStream[i];
  }

  return Math.floor(adjustedSum / (this.m - 2 * this.k));
};

/**
 * Helper method to find insert position using binary search
 * @param {number} num
 * @return {number}
 */
MKAverage.prototype.findInsertPosition = function(num) {
  let left = 0;
  let right = this.sortedStream.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (this.sortedStream[mid] < num) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return left;
};
```

### Go

> 源码：[1825 Finding MK Average.go](./1825%20Finding%20MK%20Average.go)

```go
// @desc see:https://leetcode.com/problems/finding-mk-average/description/

type MKAverage struct {
	lo, mid, hi  *redblacktree.Tree
	q            []int
	m, k, s      int
	size1, size3 int
}

func Constructor(m int, k int) MKAverage {
	lo := redblacktree.NewWithIntComparator()
	mid := redblacktree.NewWithIntComparator()
	hi := redblacktree.NewWithIntComparator()
	return MKAverage{lo, mid, hi, []int{}, m, k, 0, 0, 0}
}

func (this *MKAverage) AddElement(num int) {
	merge := func(rbt *redblacktree.Tree, key, value int) {
		if v, ok := rbt.Get(key); ok {
			nxt := v.(int) + value
			if nxt == 0 {
				rbt.Remove(key)
			} else {
				rbt.Put(key, nxt)
			}
		} else {
			rbt.Put(key, value)
		}
	}

	if this.lo.Empty() || num <= this.lo.Right().Key.(int) {
		merge(this.lo, num, 1)
		this.size1++
	} else if this.hi.Empty() || num >= this.hi.Left().Key.(int) {
		merge(this.hi, num, 1)
		this.size3++
	} else {
		merge(this.mid, num, 1)
		this.s += num
	}
	this.q = append(this.q, num)
	if len(this.q) > this.m {
		x := this.q[0]
		this.q = this.q[1:]
		if _, ok := this.lo.Get(x); ok {
			merge(this.lo, x, -1)
			this.size1--
		} else if _, ok := this.hi.Get(x); ok {
			merge(this.hi, x, -1)
			this.size3--
		} else {
			merge(this.mid, x, -1)
			this.s -= x
		}
	}
	for ; this.size1 > this.k; this.size1-- {
		x := this.lo.Right().Key.(int)
		merge(this.lo, x, -1)
		merge(this.mid, x, 1)
		this.s += x
	}
	for ; this.size3 > this.k; this.size3-- {
		x := this.hi.Left().Key.(int)
		merge(this.hi, x, -1)
		merge(this.mid, x, 1)
		this.s += x
	}
	for ; this.size1 < this.k && !this.mid.Empty(); this.size1++ {
		x := this.mid.Left().Key.(int)
		merge(this.mid, x, -1)
		this.s -= x
		merge(this.lo, x, 1)
	}
	for ; this.size3 < this.k && !this.mid.Empty(); this.size3++ {
		x := this.mid.Right().Key.(int)
		merge(this.mid, x, -1)
		this.s -= x
		merge(this.hi, x, 1)
	}
}

func (this *MKAverage) CalculateMKAverage() int {
	if len(this.q) < this.m {
		return -1
	}
	return this.s / (this.m - 2*this.k)
}

/**
 * Your MKAverage object will be instantiated and called as such:
 * obj := Constructor(m, k);
 * obj.AddElement(num);
 * param_2 := obj.CalculateMKAverage();
 */
```

### Rust

> 源码：[1825 Finding MK Average.rs](./1825%20Finding%20MK%20Average.rs)

```rust
// @desc see:https://leetcode.com/problems/finding-mk-average/description/

use std::collections::btree_map::{Entry, OccupiedEntry};
use std::collections::{BTreeMap, VecDeque};
use std::mem;
use std::num::NonZeroU64;

#[derive(Default)]
struct MultiSet(BTreeMap<u32, u32>);

impl MultiSet {
    fn insert(&mut self, num: u32) {
        match self.0.entry(num) {
            Entry::Vacant(entry) => {
                entry.insert(0);
            }
            Entry::Occupied(entry) => *entry.into_mut() += 1,
        }
    }

    fn remove_entry(entry: OccupiedEntry<u32, u32>) {
        if *entry.get() == 0 {
            entry.remove();
        } else {
            *entry.into_mut() -= 1;
        }
    }

    fn remove(&mut self, num: u32) -> bool {
        match self.0.entry(num) {
            Entry::Vacant(_) => false,
            Entry::Occupied(entry) => {
                Self::remove_entry(entry);

                true
            }
        }
    }

    fn replace_first(&mut self, num: u32) -> Option<u32> {
        let entry = self.0.first_entry().unwrap();
        let key = *entry.key();

        #[expect(clippy::if_then_some_else_none, reason = "false positive")]
        if num > key {
            Self::remove_entry(entry);
            self.insert(num);

            Some(key)
        } else {
            None
        }
    }

    fn replace_last(&mut self, num: u32) -> Option<u32> {
        let entry = self.0.last_entry().unwrap();
        let key = *entry.key();

        #[expect(clippy::if_then_some_else_none, reason = "false positive")]
        if num < key {
            Self::remove_entry(entry);
            self.insert(num);

            Some(key)
        } else {
            None
        }
    }
}

enum Inner {
    Start {
        nums: Vec<u32>,
        required: u32,
        k: u32,
    },
    Running {
        queue: VecDeque<u32>,
        low: MultiSet,
        middle: MultiSet,
        high: MultiSet,
        middle_sum: u64,
        middle_length: NonZeroU64,
    },
}

pub struct MKAverage {
    inner: Inner,
}

impl MKAverage {
    fn new(m: i32, k: i32) -> Self {
        let m = m.cast_unsigned();
        let k = k.cast_unsigned();

        Self {
            inner: Inner::Start {
                nums: Vec::with_capacity(m as _),
                required: m,
                k,
            },
        }
    }

    fn count_nums(nums: &[u32]) -> MultiSet {
        let mut result = MultiSet::default();

        for &num in nums {
            result.insert(num);
        }

        result
    }

    fn add_element(&mut self, num: i32) {
        let num = num.cast_unsigned();

        match &mut self.inner {
            Inner::Start { nums, required, k } => {
                nums.push(num);

                *required -= 1;

                if *required == 0 {
                    let m = nums.len();
                    let k = *k as usize;
                    let middle_length = m - k - k;
                    let mut buffer = nums.clone().into_boxed_slice();

                    buffer.select_nth_unstable(k - 1).2.select_nth_unstable(middle_length);

                    let (low, rest) = buffer.split_at(k);
                    let (middle, high) = rest.split_at(middle_length);

                    let middle_sum = middle.iter().fold(0, |sum, &value| sum + u64::from(value));
                    let queue = VecDeque::from(mem::take(nums));
                    let low = Self::count_nums(low);
                    let middle = Self::count_nums(middle);
                    let high = Self::count_nums(high);

                    drop(mem::replace(
                        &mut self.inner,
                        Inner::Running {
                            queue,
                            low,
                            middle,
                            high,
                            middle_sum,
                            middle_length: NonZeroU64::new(middle_length as _).unwrap(),
                        },
                    ));
                }
            }
            Inner::Running {
                queue,
                low,
                middle,
                high,
                middle_sum,
                ..
            } => {
                let old_num = queue.pop_front().unwrap();

                queue.push_back(num);

                if old_num != num {
                    if low.remove(old_num) {
                        let new_middle = high.replace_first(num).unwrap_or(num);

                        low.insert(middle.replace_first(new_middle).map_or(new_middle, |middle_min| {
                            *middle_sum -= u64::from(middle_min);
                            *middle_sum += u64::from(new_middle);

                            middle_min
                        }));
                    } else if high.remove(old_num) {
                        let new_middle = low.replace_last(num).unwrap_or(num);

                        high.insert(middle.replace_last(new_middle).map_or(new_middle, |middle_max| {
                            *middle_sum -= u64::from(middle_max);
                            *middle_sum += u64::from(new_middle);

                            middle_max
                        }));
                    } else {
                        middle.remove(old_num);
                        *middle_sum -= u64::from(old_num);

                        let new_middle = low
                            .replace_last(num)
                            .unwrap_or_else(|| high.replace_first(num).unwrap_or(num));

                        middle.insert(new_middle);
                        *middle_sum += u64::from(new_middle);
                    }
                }
            }
        }
    }

    fn calculate_mk_average(&self) -> i32 {
        match self.inner {
            Inner::Start { .. } => -1,
            Inner::Running {
                middle_sum,
                middle_length,
                ..
            } => (middle_sum / middle_length) as _,
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1825](https://leetcode.cn/problems/finding-mk-average/description/) · [LeetCode #1825](https://leetcode.com/problems/finding-mk-average/description/)。
