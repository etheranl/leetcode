# [2502. 设计内存分配器 (Design Memory Allocator)](https://leetcode.cn/problems/design-memory-allocator/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`设计`、`数组`、`哈希表`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/design-memory-allocator/description/) · [LeetCode 英文题面](https://leetcode.com/problems/design-memory-allocator/description/) | 源码：[JavaScript](./2502%20Design%20Memory%20Allocator.js) · [Go](./2502%20Design%20Memory%20Allocator.go) · [Rust](./2502%20Design%20Memory%20Allocator.rs)

## 题目描述

<p>给你一个整数 <code>n</code> ，表示下标从 <strong>0</strong> 开始的内存数组的大小。所有内存单元开始都是空闲的。</p>

<p>请你设计一个具备以下功能的内存分配器：</p>

<ol>
	<li><strong>分配 </strong>一块大小为 <code>size</code> 的连续空闲内存单元并赋 id <code>mID</code> 。</li>
	<li><strong>释放</strong> 给定 id <code>mID</code> 对应的所有内存单元。</li>
</ol>

<p><strong>注意：</strong></p>

<ul>
	<li>多个块可以被分配到同一个 <code>mID</code> 。</li>
	<li>你必须释放 <code>mID</code> 对应的所有内存单元，即便这些内存单元被分配在不同的块中。</li>
</ul>

<p>实现 <code>Allocator</code> 类：</p>

<ul>
	<li><code>Allocator(int n)</code> 使用一个大小为 <code>n</code> 的内存数组初始化 <code>Allocator</code> 对象。</li>
	<li><code>int allocate(int size, int mID)</code> 找出大小为 <code>size</code> 个连续空闲内存单元且位于&nbsp; <strong>最左侧</strong> 的块，分配并赋 id <code>mID</code> 。返回块的第一个下标。如果不存在这样的块，返回 <code>-1</code> 。</li>
	<li><code>int freeMemory(int mID)</code> 释放 id <code>mID</code> 对应的所有内存单元。返回释放的内存单元数目。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例：</strong></p>

<pre>
<strong>输入</strong>
["Allocator", "allocate", "allocate", "allocate", "freeMemory", "allocate", "allocate", "allocate", "freeMemory", "allocate", "freeMemory"]
[[10], [1, 1], [1, 2], [1, 3], [2], [3, 4], [1, 1], [1, 1], [1], [10, 2], [7]]
<strong>输出</strong>
[null, 0, 1, 2, 1, 3, 1, 6, 3, -1, 0]

<strong>解释</strong>
Allocator loc = new Allocator(10); // 初始化一个大小为 10 的内存数组，所有内存单元都是空闲的。
loc.allocate(1, 1); // 最左侧的块的第一个下标是 0 。内存数组变为 [<strong>1</strong>,<u> </u>,<u> </u>,<u> </u>,<u> </u>,<u> </u>,<u> </u>,<u> </u>,<u> </u>,<u> </u>]。返回 0 。
loc.allocate(1, 2); // 最左侧的块的第一个下标是 1 。内存数组变为 [1,<strong>2</strong>,<u> </u>,<u> </u>,<u> </u>,<u> </u>,<u> </u>,<u> </u>,<u> </u>,<u> </u>]。返回 1 。
loc.allocate(1, 3); // 最左侧的块的第一个下标是 2 。内存数组变为 [1,2,<strong>3</strong>,<u> </u>,<u> </u>,<u> </u>,<u> </u>,<u> </u>,<u> </u>,<u> </u>]。返回 2 。
loc.freeMemory(2); // 释放 mID 为 2 的所有内存单元。内存数组变为 [1,<u> </u>,<strong>3</strong>,<u> </u>,<u> </u>,<u> </u>,<u> </u>,<u> </u>,<u> </u>,<u> </u>] 。返回 1 ，因为只有 1 个 mID 为 2 的内存单元。
loc.allocate(3, 4); // 最左侧的块的第一个下标是 3 。内存数组变为 [1,<u> </u>,3,<strong>4</strong>,<strong>4</strong>,<strong>4</strong>,<u> </u>,<u> </u>,<u> </u>,<u> </u>]。返回 3 。
loc.allocate(1, 1); // 最左侧的块的第一个下标是 1 。内存数组变为 [1,<strong>1</strong>,3,4,4,4,<u> </u>,<u> </u>,<u> </u>,<u> </u>]。返回 1 。
loc.allocate(1, 1); // 最左侧的块的第一个下标是 6 。内存数组变为 [1,1,3,4,4,4,<strong>1</strong>,<u> </u>,<u> </u>,<u> </u>]。返回 6 。
loc.freeMemory(1); // 释放 mID 为 1 的所有内存单元。内存数组变为 [<u> </u>,<u> </u>,3,4,4,4,<u><strong> </strong></u>,<u> </u>,<u> </u>,<u> </u>] 。返回 3 ，因为有 3 个 mID 为 1 的内存单元。
loc.allocate(10, 2); // 无法找出长度为 10 个连续空闲内存单元的空闲块，所有返回 -1 。
loc.freeMemory(7); // 释放 mID 为 7 的所有内存单元。内存数组保持原状，因为不存在 mID 为 7 的内存单元。返回 0 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n, size, mID &lt;= 1000</code></li>
	<li>最多调用 <code>allocate</code> 和 <code>free</code> 方法 <code>1000</code> 次</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 分配需在下标最小的连续空闲段中放入 $\textit{size}$ 个单元，释放则回收某一 $\textit{mID}$ 占据的全部单元。 $n,q\le 10^3$，即便每次扫描整段内存也只需 $O(nq)$。
>
> 为此用长度为 $n$ 的数组标记占用：空闲记 $0$，分配时累计连续 $0$ 的个数，凑满 $\textit{size}$ 后写入 $\textit{mID}$；释放时扫一遍把等于 $\textit{mID}$ 的位置清零并计数。

题目数据范围不大，可以直接用数组模拟内存空间。

初始化时，将数组中的每个元素置为 $0$，表示空闲。

当调用 `allocate` 方法时，遍历数组，找到连续的 $\textit{size}$ 个空闲内存单元，将其置为 $\textit{mID}$，并返回第一个下标。

当调用 `free` 方法时，遍历数组，将所有等于 $\textit{mID}$ 的内存单元置为 $0$，表示空闲。

时间复杂度 $O(nq)$，空间复杂度 $O(n)$。其中 $n$ 和 $q$ 分别为内存空间的大小和方法调用的次数。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Allocation must occupy $\textit{size}$ consecutive free units at the leftmost feasible index; freeing returns every unit held by a given $\textit{mID}$. With $n,q\le 10^3$, a full scan per call is only $O(nq)$.
>
> Mark occupancy in an array of length $n$: $0$ means free. Allocation counts consecutive zeros and writes $\textit{mID}$ once $\textit{size}$ is reached; freeing walks the array, clears cells equal to $\textit{mID}$, and counts them.

The data range of the problem is not large, so we can directly use an array to simulate the memory space.

During initialization, set each element in the array to $0$, indicating it's free.

When the `allocate` method is called, traverse the array, find $\textit{size}$ consecutive free memory units, set them to $\textit{mID}$, and return the first index.

When the `free` method is called, traverse the array, set all memory units equal to $\textit{mID}$ to $0$, indicating they are free.

The time complexity is $O(nq)$, and the space complexity is $O(n)$, where $n$ and $q$ are the size of the memory space and the number of method calls, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化长为 n 的全 0 内存数组 m"]) --> A{"操作类型判断"}
    A -->|"allocate(size, mID)"| B["扫描连续 0 单元凑满 size 写入 mID 并返回首下标"]
    B -->|"未找到足够连续空闲"| C(["返回 -1"])
    A -->|"freeMemory(mID)"| D["遍历数组将等于 mID 的单元置 0 并计数"]
    D --> Z(["返回本次释放的单元数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2502 Design Memory Allocator.js](./2502%20Design%20Memory%20Allocator.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/design-memory-allocator/description/
 */

/**
 * @param {number} n
 */
class Allocator {
    m;
    constructor(n){
        this.m = Array(n).fill(0);
    }
    allocate(size, mID) {
        let cnt = 0;
        for(let i = 0; i < this.m.length; i++){
            if (this.m[i] > 0) {
                cnt = 0;
            } else if (++cnt === size) {
                for(let j = i - size + 1; j <= i; j++){
                    this.m[j] = mID;
                }
                return i - size + 1;
            }
        }
        return -1;
    }
    freeMemory(mID) {
        let ans = 0;
        for(let i = 0; i < this.m.length; i++){
            if (this.m[i] === mID) {
                this.m[i] = 0;
                ans++;
            }
        }
        return ans;
    }
}
```

### Go

> 源码：[2502 Design Memory Allocator.go](./2502%20Design%20Memory%20Allocator.go)

```go
// @desc see:https://leetcode.com/problems/design-memory-allocator/description/

type Allocator struct {
	m []int
}

func Constructor(n int) Allocator {
	return Allocator{m: make([]int, n)}
}

func (this *Allocator) Allocate(size int, mID int) int {
	cnt := 0
	for i := 0; i < len(this.m); i++ {
		if this.m[i] > 0 {
			cnt = 0
		} else if cnt++; cnt == size {
			for j := i - size + 1; j <= i; j++ {
				this.m[j] = mID
			}
			return i - size + 1
		}
	}
	return -1
}

func (this *Allocator) FreeMemory(mID int) int {
	ans := 0
	for i := 0; i < len(this.m); i++ {
		if this.m[i] == mID {
			this.m[i] = 0
			ans++
		}
	}
	return ans
}

/**
 * Your Allocator object will be instantiated and called as such:
 * obj := Constructor(n);
 * param_1 := obj.Allocate(size,mID);
 * param_2 := obj.FreeMemory(mID);
 */
```

### Rust

> 源码：[2502 Design Memory Allocator.rs](./2502%20Design%20Memory%20Allocator.rs)

```rust
// @desc see:https://leetcode.com/problems/design-memory-allocator/description/

// Credit: https://leetcode.com/problems/design-memory-allocator/solutions/3388396/btreemap-hashmap-by-ymlchris-yx8o/

struct Allocator {
    empties: std::collections::BTreeMap<i32, i32>,
    ids: std::collections::HashMap<i32, std::collections::BTreeMap<i32, i32>>,
}

impl Allocator {
    fn new(n: i32) -> Self {
        let mut empties = std::collections::BTreeMap::new();
        empties.insert(0, n - 1);
        return Allocator {
            empties,
            ids: std::collections::HashMap::new(),
        };
    }

    fn allocate(&mut self, size: i32, m_id: i32) -> i32 {
        let mut result_x = -1;
        let mut result_y = -1;
        for (k, v) in self.empties.iter() {
            if size <= *v - *k + 1 {
                result_x = *k;
                result_y = *v;
                break;
            }
        }
        if result_x != -1 {
            self.empties.remove(&result_x);
            if result_y - result_x + 1 > size {
                self.empties.insert(result_x + size, result_y);
            }
            self.ids
                .entry(m_id)
                .or_insert(std::collections::BTreeMap::new());
            Self::merge(
                self.ids.get_mut(&m_id).unwrap(),
                result_x,
                size + result_x - 1,
            );
        }
        result_x
    }

    fn free_memory(&mut self, m_id: i32) -> i32 {
        let mut result = 0;
        let empties = &mut self.empties;
        self.ids.entry(m_id).and_modify(|o| {
            o.retain(|result_x, result_y| {
                result += *result_y + 1 - *result_x;
                Self::merge(empties, *result_x, *result_y);
                false
            });
        });
        result
    }

    fn merge(sorted_list: &mut std::collections::BTreeMap<i32, i32>, result_x: i32, result_y: i32) {
        let mut back_x = -1;
        let mut final_x = sorted_list
            .range(..result_x)
            .next_back()
            .map_or(result_x, |(k, v)| {
                if result_x == 1 + *v {
                    back_x = *k;
                    return *k;
                }
                result_x
            });
        let mut forward_x = -1;
        let mut final_y = sorted_list
            .range((result_y + 1)..)
            .next()
            .map_or(result_y, |(k, v)| {
                if result_y == *k - 1 {
                    forward_x = *k;
                    return *v;
                }
                result_y
            });
        if back_x != -1 {
            sorted_list.remove(&back_x);
        }
        if forward_x != -1 {
            sorted_list.remove(&forward_x);
        }
        sorted_list.insert(final_x, final_y);
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #2502](https://leetcode.cn/problems/design-memory-allocator/description/) · [LeetCode #2502](https://leetcode.com/problems/design-memory-allocator/description/)。
