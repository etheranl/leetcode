# [768. 最多能完成排序的块 II (Max Chunks To Make Sorted II)](https://leetcode.cn/problems/max-chunks-to-make-sorted-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`栈`、`贪心`、`数组`、`排序`、`单调栈`
>
> [力扣中文题面](https://leetcode.cn/problems/max-chunks-to-make-sorted-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/max-chunks-to-make-sorted-ii/description/) | 源码：[JavaScript](./768%20Max%20Chunks%20To%20Make%20Sorted%20II.js) · [Go](./768%20Max%20Chunks%20To%20Make%20Sorted%20II.go) · [Rust](./768%20Max%20Chunks%20To%20Make%20Sorted%20II.rs)

## 题目描述

<p>给你一个整数数组 <code>arr</code> 。</p>

<p>将 <code>arr</code> 分割成若干 <strong>块</strong> ，并将这些块分别进行排序。之后再连接起来，使得连接的结果和按升序排序后的原数组相同。</p>

<p>返回能将数组分成的最多块数？</p>
&nbsp;

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>arr = [5,4,3,2,1]
<strong>输出：</strong>1
<strong>解释：</strong>
将数组分成2块或者更多块，都无法得到所需的结果。 
例如，分成 [5, 4], [3, 2, 1] 的结果是 [4, 5, 1, 2, 3]，这不是有序的数组。 
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>arr = [2,1,3,4,4]
<strong>输出：</strong>4
<strong>解释：</strong>
可以把它分成两块，例如 [2, 1], [3, 4, 4]。 
然而，分成 [2, 1], [3], [4], [4] 可以得到最多的块数。 
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= arr.length &lt;= 2000</code></li>
	<li><code>0 &lt;= arr[i] &lt;= 10<sup>8</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：单调栈

> **思考**
>
> 数组可有重复，求最多切成多少块，使各块分别排序后整体有序。 $n\le 2000$，枚举切点需快速判断「左侧都 $\le$ 右侧」。
>
> 从左到右，已形成的块的最大值应单调不降。新值若小于栈顶，说明它必须并入前面某几块，弹出直到栈顶不大于它，再把原先的块最大值压回。
>
> 栈里留下的每个最大值对应一块，栈长即答案。

根据题目，我们可以发现，从左到右，每个分块都有一个最大值，并且这些分块的最大值呈单调递增（非严格递增）。我们可以用一个栈来存储这些分块的最大值。最后得到的栈的大小，也就是题目所求的最多能完成排序的块。

时间复杂度 $O(n)$。其中 $n$ 表示 $\textit{arr}$ 的长度。

## Solution Explanation (English)

### Solution 1: Monotonic Stack

> **Thinking**
>
> Split a (possibly duplicate) array into the most chunks that sort independently into a sorted array. $n\le 2000$.
>
> Chunk maxima must be non-decreasing. A new value smaller than the stack top must merge previous chunks: pop while the top exceeds it, then push back the old maximum.
>
> Each remaining stack value is one chunk; the length is the answer.

According to the problem, we can find that from left to right, each chunk has a maximum value, and these maximum values are monotonically increasing (non-strictly increasing). We can use a stack to store these maximum values of the chunks. The size of the final stack is the maximum number of chunks that can be sorted.

The time complexity is $O(n)$, where $n$ represents the length of $\textit{arr}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入可重复数组 arr"]) --> A["初始化单调不降栈 stk 存各块最大值"]
    A --> B["遍历元素 v"]
    B --> C{"栈空或 v ≥ 栈顶?"}
    C -->|"是"| D["新成一块，直接将 v 入栈"]
    C -->|"否"| E["弹出原块最大值 mx 并循环弹出大于 v 的栈顶"]
    E --> F["将 mx 压回栈表示合并后的块最大值"]
    D --> Z(["遍历结束返回栈长 stk.length"])
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[768 Max Chunks To Make Sorted II.js](./768%20Max%20Chunks%20To%20Make%20Sorted%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/max-chunks-to-make-sorted-ii/description/
 */

/**
 * @param {number[]} arr
 * @return {number}
 */
function maxChunksToSorted(arr) {
    const stk = [];
    for (let v of arr){
        if (stk.length === 0 || v >= stk[stk.length - 1]) {
            stk.push(v);
        } else {
            let mx = stk.pop();
            while(stk.length > 0 && stk[stk.length - 1] > v){
                stk.pop();
            }
            stk.push(mx);
        }
    }
    return stk.length;
}
```

### Go

> 源码：[768 Max Chunks To Make Sorted II.go](./768%20Max%20Chunks%20To%20Make%20Sorted%20II.go)

```go
// @desc see:https://leetcode.com/problems/max-chunks-to-make-sorted-ii/description/

func maxChunksToSorted(arr []int) int {
	var stk []int
	for _, v := range arr {
		if len(stk) == 0 || stk[len(stk)-1] <= v {
			stk = append(stk, v)
		} else {
			mx := stk[len(stk)-1]
			stk = stk[:len(stk)-1]
			for len(stk) > 0 && stk[len(stk)-1] > v {
				stk = stk[:len(stk)-1]
			}
			stk = append(stk, mx)
		}
	}
	return len(stk)
}
```

### Rust

> 源码：[768 Max Chunks To Make Sorted II.rs](./768%20Max%20Chunks%20To%20Make%20Sorted%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/max-chunks-to-make-sorted-ii/description/

impl Solution {
    pub fn max_chunks_to_sorted(arr: Vec<i32>) -> i32 {
        let mut stk = Vec::new();
        for &v in arr.iter() {
            if stk.is_empty() || v >= *stk.last().unwrap() {
                stk.push(v);
            } else {
                let mut mx = stk.pop().unwrap();
                while let Some(&top) = stk.last() {
                    if top > v {
                        stk.pop();
                    } else {
                        break;
                    }
                }
                stk.push(mx);
            }
        }
        stk.len() as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #768](https://leetcode.cn/problems/max-chunks-to-make-sorted-ii/description/) · [LeetCode #768](https://leetcode.com/problems/max-chunks-to-make-sorted-ii/description/)。
