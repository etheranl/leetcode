# [1200. 最小绝对差 (Minimum Absolute Difference)](https://leetcode.cn/problems/minimum-absolute-difference/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-absolute-difference/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-absolute-difference/description/) | 源码：[JavaScript](./1200%20Minimum%20Absolute%20Difference.js) · [Go](./1200%20Minimum%20Absolute%20Difference.go) · [Rust](./1200%20Minimum%20Absolute%20Difference.rs)

## 题目描述

<p>给你个整数数组&nbsp;<code>arr</code>，其中每个元素都 <strong>不相同</strong>。</p>

<p>请你找到所有具有最小绝对差的元素对，并且按升序的顺序返回。</p>

<p>每对元素对 <code>[a,b</code>] 如下：</p>

<ul>
	<li><code>a ,&nbsp;b</code>&nbsp;均为数组&nbsp;<code>arr</code>&nbsp;中的元素</li>
	<li><code>a &lt; b</code></li>
	<li><code>b - a</code>&nbsp;等于 <code>arr</code> 中任意两个元素的最小绝对差</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>arr = [4,2,1,3]
<strong>输出：</strong>[[1,2],[2,3],[3,4]]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>arr = [1,3,6,10,15]
<strong>输出：</strong>[[1,3]]
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>arr = [3,8,-10,23,19,-4,-14,27]
<strong>输出：</strong>[[-14,-10],[19,23],[23,27]]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= arr.length &lt;= 10^5</code></li>
	<li><code>-10^6 &lt;= arr[i] &lt;= 10^6</code></li>
</ul>

## 解题思路（中文）

### 方法一：排序

> **思考**
>
> 若枚举全部数对计算绝对差，时间复杂度为 $O(n^2)$。 $n \le 10^5$ 时不可行。
>
> 注意到排序后任意两数之差不小于它们之间相邻对的差，因此全局最小绝对差只可能出现在相邻元素上。
>
> 为此先将 $\textit{arr}$ 排序，一遍扫描相邻差得到最小值 $mi$，再收集所有差恰为 $mi$ 的相邻对。排序决定了候选集合，两次线性扫描分别求极值与收集答案。

根据题目描述，我们需要找出数组 $\textit{arr}$ 中任意两个元素的最小绝对差，因此我们可以先对数组 $\textit{arr}$ 排序，随后遍历相邻元素，得到最小绝对差 $mi$。

最后我们再遍历相邻元素，找出所有最小绝对差等于 $mi$ 的元素对。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 是数组 $\textit{arr}$ 的长度。

## Solution Explanation (English)

### Solution 1: Sorting

> **Thinking**
>
> Enumerating all pairs is $O(n^2)$, which is too slow for $n \le 10^5$.
>
> After sorting, the gap between any two values is at least the sum of adjacent gaps between them, so the global minimum absolute difference occurs only between neighbors.
>
> We therefore sort $\textit{arr}$, scan adjacent differences for the minimum $mi$, then collect every adjacent pair whose difference equals $mi$. Sorting shrinks the candidate set; the two linear passes compute the extremum and gather the answer.

According to the problem description, we need to find the minimum absolute difference between any two elements in the array $\textit{arr}$. Therefore, we can first sort the array $\textit{arr}$, then traverse the adjacent elements to get the minimum absolute difference $mi$.

Finally, we traverse the adjacent elements again to find all pairs of elements where the minimum absolute difference equals $mi$.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the length of the array $\textit{arr}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 arr"]) --> A["对 arr 进行升序排序"]
    A --> B["线性扫描相邻元素差值求最小值 mi"]
    B --> C["再次遍历所有相邻元素对"]
    C --> D{"arr[i+1] - arr[i] 等于 mi?"}
    D -->|"是"| E["将数对 [arr[i], arr[i+1]] 加入答案"]
    D -->|"否"| C
    E --> Z(["返回全部最小绝对差数对"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1200 Minimum Absolute Difference.js](./1200%20Minimum%20Absolute%20Difference.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-absolute-difference/description/
 */

/**
 * @param {number[]} arr
 * @return {number[][]}
 */
function minimumAbsDifference(arr) {
    arr.sort((a, b)=>a - b);
    let mi = 1 << 30;
    const n = arr.length;
    for(let i = 0; i < n - 1; ++i){
        mi = Math.min(mi, arr[i + 1] - arr[i]);
    }
    const ans = [];
    for(let i = 0; i < n - 1; ++i){
        if (arr[i + 1] - arr[i] === mi) {
            ans.push([
                arr[i],
                arr[i + 1]
            ]);
        }
    }
    return ans;
}
```

### Go

> 源码：[1200 Minimum Absolute Difference.go](./1200%20Minimum%20Absolute%20Difference.go)

```go
// @desc see:https://leetcode.com/problems/minimum-absolute-difference/description/

func minimumAbsDifference(arr []int) (ans [][]int) {
	sort.Ints(arr)
	mi := 1 << 30
	n := len(arr)
	for i := 0; i < n-1; i++ {
		if t := arr[i+1] - arr[i]; t < mi {
			mi = t
		}
	}
	for i := 0; i < n-1; i++ {
		if arr[i+1]-arr[i] == mi {
			ans = append(ans, []int{arr[i], arr[i+1]})
		}
	}
	return
}
```

### Rust

> 源码：[1200 Minimum Absolute Difference.rs](./1200%20Minimum%20Absolute%20Difference.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-absolute-difference/description/

impl Solution {
    pub fn minimum_abs_difference(mut arr: Vec<i32>) -> Vec<Vec<i32>> {
        arr.sort();
        let n = arr.len();

        let mut mi = i32::MAX;
        for i in 1..n {
            mi = mi.min(arr[i] - arr[i - 1]);
        }

        let mut ans = Vec::new();
        for i in 1..n {
            if arr[i] - arr[i - 1] == mi {
                ans.push(vec![arr[i - 1], arr[i]]);
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1200](https://leetcode.cn/problems/minimum-absolute-difference/description/) · [LeetCode #1200](https://leetcode.com/problems/minimum-absolute-difference/description/)。
