# [1243. 数组变换 (Array Transformation) 🔒](https://leetcode.cn/problems/array-transformation/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/array-transformation/description/) · [LeetCode 英文题面](https://leetcode.com/problems/array-transformation/description/) | 源码：[JavaScript](./1243%20Array%20Transformation.js) · [Go](./1243%20Array%20Transformation.go) · [Rust](./1243%20Array%20Transformation.rs)

## 题目描述

<p>首先，给你一个初始数组 <code>arr</code>。然后，每天你都要根据前一天的数组生成一个新的数组。</p>

<p>第&nbsp;<code>i</code>&nbsp;天所生成的数组，是由你对第&nbsp;<code>i-1</code>&nbsp;天的数组进行如下操作所得的：</p>

<ol>
	<li>假如一个元素小于它的左右邻居，那么该元素自增 <code>1</code>。</li>
	<li>假如一个元素大于它的左右邻居，那么该元素自减 <code>1</code>。</li>
	<li>首、尾元素 <strong>永不</strong>&nbsp;改变。</li>
</ol>

<p>过些时日，你会发现数组将会不再发生变化，请返回最终所得到的数组。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>[6,2,3,4]
<strong>输出：</strong>[6,3,3,4]
<strong>解释：</strong>
第一天，数组从 [6,2,3,4] 变为 [6,3,3,4]。
无法再对该数组进行更多操作。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>[1,6,3,4,3,5]
<strong>输出：</strong>[1,4,4,4,4,5]
<strong>解释：</strong>
第一天，数组从 [1,6,3,4,3,5] 变为 [1,5,4,3,4,5]。
第二天，数组从 [1,5,4,3,4,5] 变为 [1,4,4,4,4,5]。
无法再对该数组进行更多操作。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ol>
	<li><code>1 &lt;= arr.length &lt;= 100</code></li>
	<li><code>1 &lt;= arr[i] &lt;= 100</code></li>
</ol>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 规则只看左右邻居，且两端永不改。 $n$ 与值均不超过 $100$，直接模拟直到稳定即可。同一天的增减必须基于旧数组，否则右侧尚未更新的值会污染左侧判定。
>
> 每轮复制出快照 $t$，按 $t$ 的邻接关系改 $\textit{arr}$，若有变动则继续。模拟忠实于「同时更新」的定义。

每次模拟一天，对于每个元素，如果它大于左右邻居，则自减 1，否则自增 1。如果数组在某一天不再发生变化，则返回该数组。

时间复杂度 $O(nm)$，空间复杂度 $O(n)$。其中 $n$ 和 $m$ 分别为数组长度和数组元素的最大值。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> The rule looks only at neighbors, and the ends never change. Both $n$ and the values are at most $100$, so we may simulate until a fixpoint. A day's updates must read the old array, or a left cell would see a already-updated right neighbor.
>
> Each round copies a snapshot $t$, writes $\textit{arr}$ from $t$'s adjacencies, and continues if anything changed. The simulation matches simultaneous updates.

Simulate each day. For each element, if it is greater than its left and right neighbors, it decreases by 1, otherwise, it increases by 1. If the array no longer changes on a certain day, return that array.

The time complexity is $O(nm)$, and the space complexity is $O(n)$, where $n$ is the length of the array, and $m$ is the maximum value in the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入初始数组 arr"]) --> A["复制当前快照 next = current"]
    A --> B["遍历中间下标 i = 1 到 n - 2"]
    B --> C["若 current[i] 严格小于或大于两邻则对应加减 1"]
    C --> D{"本轮发生过任何数值变动?"}
    D -->|"是"| E["将 next 赋给 current 继续下一天模拟"]
    E --> A
    D -->|"否"| Z(["数组已稳定，返回 current"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1243 Array Transformation.js](./1243%20Array%20Transformation.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/array-transformation/description/
 */

/**
 * @param {number[]} arr
 * @return {number[]}
 */
var transformArray = function(arr) {
  let current = [...arr];

  while (true) {
    const next = [...current];
    let changed = false;

    for (let i = 1; i < current.length - 1; i++) {
      if (current[i] < current[i - 1] && current[i] < current[i + 1]) {
        next[i]++;
        changed = true;
      } else if (current[i] > current[i - 1] && current[i] > current[i + 1]) {
        next[i]--;
        changed = true;
      }
    }

    if (!changed) break;
    current = next;
  }

  return current;
};
```

### Go

> 源码：[1243 Array Transformation.go](./1243%20Array%20Transformation.go)

```go
// @desc see:https://leetcode.com/problems/array-transformation/description/

func transformArray(arr []int) []int {
	f := true
	for f {
		f = false
		t := make([]int, len(arr))
		copy(t, arr)
		for i := 1; i < len(arr)-1; i++ {
			if t[i] > t[i-1] && t[i] > t[i+1] {
				arr[i]--
				f = true
			}
			if t[i] < t[i-1] && t[i] < t[i+1] {
				arr[i]++
				f = true
			}
		}
	}
	return arr
}
```

### Rust

> 源码：[1243 Array Transformation.rs](./1243%20Array%20Transformation.rs)

```rust
// @desc see:https://leetcode.com/problems/array-transformation/description/

impl Solution {
    pub fn transform_array(mut array: Vec<i32>) -> Vec<i32> {
        let n = array.len();
        let mut temp = vec![0; n];
        loop {
            if Self::next(&mut array, &mut temp, n) {
                break;
            }
        }
        array
    }
    fn next(arr: &mut Vec<i32>, temp: &mut Vec<i32>, n: usize) -> bool {
        for i in 1..n - 1 {
            temp[i] = arr[i];
            if arr[i] > arr[i - 1] && arr[i] > arr[i + 1] {
                temp[i] -= 1;
            }
            if arr[i] < arr[i - 1] && arr[i] < arr[i + 1] {
                temp[i] += 1;
            }
        }
        let mut res = true;
        for i in 1..n - 1 {
            if arr[i] != temp[i] {
                res = false;
                arr[i] = temp[i];
            }
        }
        res
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #1243](https://leetcode.cn/problems/array-transformation/description/) · [LeetCode #1243](https://leetcode.com/problems/array-transformation/description/)。
