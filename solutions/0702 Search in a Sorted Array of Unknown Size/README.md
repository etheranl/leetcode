# [702. 搜索长度未知的有序数组 (Search in a Sorted Array of Unknown Size) 🔒](https://leetcode.cn/problems/search-in-a-sorted-array-of-unknown-size/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`、`交互`
>
> [力扣中文题面](https://leetcode.cn/problems/search-in-a-sorted-array-of-unknown-size/description/) · [LeetCode 英文题面](https://leetcode.com/problems/search-in-a-sorted-array-of-unknown-size/description/) | 源码：[JavaScript](./702%20Search%20in%20a%20Sorted%20Array%20of%20Unknown%20Size.js) · [Go](./702%20Search%20in%20a%20Sorted%20Array%20of%20Unknown%20Size.go) · [Rust](./702%20Search%20in%20a%20Sorted%20Array%20of%20Unknown%20Size.rs)

## 题目描述

<p>这是一个<strong>交互问题</strong>。</p>

<p>您有一个<strong>升序</strong>整数数组，其<strong>长度未知</strong>。您没有访问数组的权限，但是可以使用&nbsp;<code>ArrayReader</code>&nbsp;接口访问它。你可以调用&nbsp;<code>ArrayReader.get(i)</code>:</p>

<ul>
	<li>
	<p>返回数组第<code>i<sup>th</sup></code>个索引(<strong>0-indexed</strong>)处的值(即&nbsp;<code>secret[i]</code>)，或者</p>
	</li>
	<li>
	<p>如果&nbsp;<code>i</code>&nbsp; 超出了数组的边界，则返回&nbsp;<code>2<sup>31</sup>&nbsp;- 1</code></p>
	</li>
</ul>

<p>你也会得到一个整数 <code>target</code>。</p>

<p>如果存在<code>secret[k] == target</code>，请返回索引&nbsp;<code>k</code>&nbsp;的值；否则返回&nbsp;<code>-1</code></p>

<p>你必须写一个时间复杂度为&nbsp;<code>O(log n)</code>&nbsp;的算法。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入:</strong> <code>secret</code> = [-1,0,3,5,9,12], <code>target</code> = 9
<strong>输出:</strong> 4
<strong>解释:</strong> 9 存在在 nums 中，下标为 4
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入:</strong> <code>secret</code> = [-1,0,3,5,9,12], <code>target</code> = 2
<strong>输出:</strong> -1
<strong>解释:</strong> 2 不在数组中所以返回 -1</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= secret.length &lt;= 10<sup>4</sup></code></li>
	<li><code>-10<sup>4</sup>&nbsp;&lt;= secret[i], target &lt;= 10<sup>4</sup></code></li>
	<li><code>secret</code>&nbsp;严格递增</li>
</ul>

## 解题思路（中文）

### 方法一：二分查找

> **思考**
>
> 数组有序但长度未知，只能通过接口按下落标取值，越界返回哨兵。线性从下标 $0$ 扫到目标，调用次数与目标位置成正比，在长度为 $10^4$ 时偏慢，也未利用有序性。
>
> 长度未知时无法直接对全区间二分。若先把右端点按倍增扩大，直到取值不小于目标，则目标必落在刚刚跨过的那一段，长度与目标位置同阶。
>
> 为此先令 $r=1$ 并不断左移一位，再在 $[r/2, r]$ 上做二分。查找区间长度为 $O(M)$，总调用次数 $O(\log M)$，其中 $M$ 为目标下标。

我们先定义一个指针 $r = 1$，每一次判断 $r$ 处的值是否小于目标值，如果小于目标值，我们将 $r$ 乘以 $2$，即左移一位，直到 $r$ 处的值大于等于目标值。此时，我们可以确定目标值在 $[r / 2, r]$ 的区间内。

接下来，我们定义一个指针 $l = r / 2$，然后我们可以使用二分查找的方法在 $[l, r]$ 的区间内查找目标值的位置。

时间复杂度 $O(\log M)$，空间复杂度 $O(1)$。其中 $M$ 为目标值的位置。

## Solution Explanation (English)

### Solution 1: Binary Search

> **Thinking**
>
> The array is sorted but its length is hidden; we may only probe indices, and out-of-range reads return a sentinel. A linear scan from $0$ uses $\Theta(M)$ calls and ignores order.
>
> Without a known length we cannot binary-search the whole array. Exponentially growing a right bound until the value is at least the target traps the answer in an interval of size $O(M)$.
>
> Start from $r=1$, double until the probe is large enough, then binary-search $[r/2, r]$. The number of API calls is $O(\log M)$.

First, we define a pointer $r = 1$. Each time, we check if the value at position $r$ is less than the target value. If it is, we multiply $r$ by $2$, i.e., shift it left by one bit, until the value at position $r$ is greater than or equal to the target value. At this point, we can determine that the target value is within the interval $[r / 2, r]$.

Next, we define a pointer $l = r / 2$, and then we can use the binary search method to find the position of the target value within the interval $[l, r]$.

The time complexity is $O(\log M)$, and the space complexity is $O(1)$, where $M$ is the position of the target value.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 reader 与 target"]) --> A["令 r = 1 并倍增右移直到值 ≥ target"]
    A --> B["设左右边界 l = r/2 与 r"]
    B --> C{"l 小于 r?"}
    C -->|"是"| D["取 mid 比较 reader.get(mid) 与 target"]
    D -->|"≥ target"| E["收缩 r = mid"]
    D -->|"小于 target"| F["收缩 l = mid + 1"]
    E --> C
    F --> C
    C -->|"否"| Z(["若值等于 target 返回 l 否则 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[702 Search in a Sorted Array of Unknown Size.js](./702%20Search%20in%20a%20Sorted%20Array%20of%20Unknown%20Size.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/search-in-a-sorted-array-of-unknown-size/description/
 */

function search(reader, target) {
    let r = 1;
    while(reader.get(r) < target){
        r <<= 1;
    }
    let l = r >> 1;
    while(l < r){
        const mid = l + r >> 1;
        if (reader.get(mid) >= target) {
            r = mid;
        } else {
            l = mid + 1;
        }
    }
    return reader.get(l) === target ? l : -1;
}
```

### Go

> 源码：[702 Search in a Sorted Array of Unknown Size.go](./702%20Search%20in%20a%20Sorted%20Array%20of%20Unknown%20Size.go)

```go
// @desc see:https://leetcode.com/problems/search-in-a-sorted-array-of-unknown-size/description/

/**
 * // This is the ArrayReader's API interface.
 * // You should not implement it, or speculate about its implementation
 * type ArrayReader struct {
 * }
 *
 * func (this *ArrayReader) get(index int) int {}
 */

func search(reader ArrayReader, target int) int {
	r := 1
	for reader.get(r) < target {
		r <<= 1
	}
	l := r >> 1
	for l < r {
		mid := (l + r) >> 1
		if reader.get(mid) >= target {
			r = mid
		} else {
			l = mid + 1
		}
	}
	if reader.get(l) == target {
		return l
	}
	return -1
}
```

### Rust

> 源码：[702 Search in a Sorted Array of Unknown Size.rs](./702%20Search%20in%20a%20Sorted%20Array%20of%20Unknown%20Size.rs)

```rust
// @desc see:https://leetcode.com/problems/search-in-a-sorted-array-of-unknown-size/description/

pub struct ArrayReader;
impl ArrayReader {
    pub fn get(&self, _index: i32) -> i32 {
        0
    }
}

impl Solution {
    pub fn search(reader: &ArrayReader, target: i32) -> i32 {
        let mut r = 1i32;
        while reader.get(r) < target {
            r <<= 1;
        }
        let mut l = r >> 1;
        while l < r {
            let mid = l + ((r - l) >> 1);
            if reader.get(mid) >= target {
                r = mid;
            } else {
                l = mid + 1;
            }
        }
        if reader.get(l) == target { l } else { -1 }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #702](https://leetcode.cn/problems/search-in-a-sorted-array-of-unknown-size/description/) · [LeetCode #702](https://leetcode.com/problems/search-in-a-sorted-array-of-unknown-size/description/)。
