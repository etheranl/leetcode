# [969. 煎饼排序 (Pancake Sorting)](https://leetcode.cn/problems/pancake-sorting/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`双指针`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/pancake-sorting/description/) · [LeetCode 英文题面](https://leetcode.com/problems/pancake-sorting/description/) | 源码：[JavaScript](./969%20Pancake%20Sorting.js) · [Go](./969%20Pancake%20Sorting.go) · [Rust](./969%20Pancake%20Sorting.rs)

## 题目描述

<p>给你一个整数数组 <code>arr</code> ，请使用 <strong>煎饼翻转</strong><em> </em>完成对数组的排序。</p>

<p>一次煎饼翻转的执行过程如下：</p>

<ul>
	<li>选择一个整数 <code>k</code> ，<code>1 <= k <= arr.length</code></li>
	<li>反转子数组 <code>arr[0...k-1]</code>（<strong>下标从 0 开始</strong>）</li>
</ul>

<p>例如，<code>arr = [3,2,1,4]</code> ，选择 <code>k = 3</code> 进行一次煎饼翻转，反转子数组 <code>[3,2,1]</code> ，得到 <code>arr = [<strong>1</strong>,<strong>2</strong>,<strong>3</strong>,4]</code> 。</p>

<p>以数组形式返回能使 <code>arr</code> 有序的煎饼翻转操作所对应的 <code>k</code> 值序列。任何将数组排序且翻转次数在 <code>10 * arr.length</code> 范围内的有效答案都将被判断为正确。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>[3,2,4,1]
<strong>输出：</strong>[4,2,4,3]
<strong>解释：</strong>
我们执行 4 次煎饼翻转，k 值分别为 4，2，4，和 3。
初始状态 arr = [3, 2, 4, 1]
第一次翻转后（k = 4）：arr = [<strong>1</strong>, <strong>4</strong>, <strong>2</strong>, <strong>3</strong>]
第二次翻转后（k = 2）：arr = [<strong>4</strong>, <strong>1</strong>, 2, 3]
第三次翻转后（k = 4）：arr = [<strong>3</strong>, <strong>2</strong>, <strong>1</strong>, <strong>4</strong>]
第四次翻转后（k = 3）：arr = [<strong>1</strong>, <strong>2</strong>, <strong>3</strong>, 4]，此时已完成排序。 
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>[1,2,3]
<strong>输出：</strong>[]
<strong>解释：
</strong>输入已经排序，因此不需要翻转任何内容。
请注意，其他可能的答案，如 [3，3] ，也将被判断为正确。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= arr.length <= 100</code></li>
	<li><code>1 <= arr[i] <= arr.length</code></li>
	<li><code>arr</code> 中的所有整数互不相同（即，<code>arr</code> 是从 <code>1</code> 到 <code>arr.length</code> 整数的一个排列）</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 烙饼排序每次反转前缀。数组是 $1..n$ 的排列，可从大到小就位：先把 $k$ 翻到最前，再翻到最终位置 $k$。记录两次翻转的前缀长度。已就位的后缀不必再动。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A pancake flip reverses a prefix. The array is a permutation of $1..n$, so we can place values from large to small: flip $k$ to the front, then flip it to its final index $k$. Record the two prefix lengths. A suffix that is already placed is left untouched.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入排列 arr"]) --> A["从大到小枚举待归位长度 n = len..2"]
    A --> B["在前 n 个元素中找最大值下标 idx"]
    B --> C{"idx == n - 1?"}
    C -->|"是"| A
    C -->|"否"| D["若 idx 大于 0, 翻转前 idx+1 项到首位"]
    D --> E["再翻转前 n 项将其放到末尾 n-1 位"]
    E --> F["记录两次翻转长度到 ans"]
    F --> Z(["归位结束返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[969 Pancake Sorting.js](./969%20Pancake%20Sorting.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/pancake-sorting/description/
 */

/**
 * @param {number[]} arr
 * @return {number[]}
 */
function pancakeSort(arr) {
    let ans = [];
    for(let n = arr.length; n > 1; n--){
        let index = 0;
        for(let i = 1; i < n; i++){
            if (arr[i] >= arr[index]) {
                index = i;
            }
        }
        if (index == n - 1) continue;
        reverse(arr, index);
        reverse(arr, n - 1);
        ans.push(index + 1);
        ans.push(n);
    }
    return ans;
}
function reverse(nums, end) {
    for(let i = 0, j = end; i < j; i++, j--){
        [nums[i], nums[j]] = [
            nums[j],
            nums[i]
        ];
    }
}
```

### Go

> 源码：[969 Pancake Sorting.go](./969%20Pancake%20Sorting.go)

```go
// @desc see:https://leetcode.com/problems/pancake-sorting/description/

func pancakeSort(arr []int) []int {
	var ans []int
	n := len(arr)
	reverse := func(j int) {
		for i := 0; i < j; i, j = i+1, j-1 {
			arr[i], arr[j] = arr[j], arr[i]
		}
	}
	for i := n - 1; i > 0; i-- {
		j := i
		for ; j > 0 && arr[j] != i+1; j-- {
		}
		if j < i {
			if j > 0 {
				ans = append(ans, j+1)
				reverse(j)
			}
			ans = append(ans, i+1)
			reverse(i)
		}
	}
	return ans
}
```

### Rust

> 源码：[969 Pancake Sorting.rs](./969%20Pancake%20Sorting.rs)

```rust
// @desc see:https://leetcode.com/problems/pancake-sorting/description/

impl Solution {
    pub fn pancake_sort(mut arr: Vec<i32>) -> Vec<i32> {
        let mut res = vec![];
        for n in (1..arr.len()).rev() {
            let mut max_idx = 0;
            for idx in 0..=n {
                if arr[max_idx] < arr[idx] {
                    max_idx = idx;
                }
            }
            if max_idx != n {
                if max_idx != 0 {
                    arr[..=max_idx].reverse();
                    res.push((max_idx as i32) + 1);
                }
                arr[..=n].reverse();
                res.push((n as i32) + 1);
            }
        }
        res
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #969](https://leetcode.cn/problems/pancake-sorting/description/) · [LeetCode #969](https://leetcode.com/problems/pancake-sorting/description/)。
