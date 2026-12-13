# [611. 有效三角形的个数 (Valid Triangle Number)](https://leetcode.cn/problems/valid-triangle-number/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`双指针`、`二分查找`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/valid-triangle-number/description/) · [LeetCode 英文题面](https://leetcode.com/problems/valid-triangle-number/description/) | 源码：[JavaScript](./611%20Valid%20Triangle%20Number.js) · [Go](./611%20Valid%20Triangle%20Number.go) · [Rust](./611%20Valid%20Triangle%20Number.rs)

## 题目描述

<p>给定一个包含非负整数的数组&nbsp;<code>nums</code> ，返回其中可以组成三角形三条边的三元组个数。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> nums = [2,2,3,4]
<strong>输出:</strong> 3
<strong>解释:</strong>有效的组合是: 
2,3,4 (使用第一个 2)
2,3,4 (使用第二个 2)
2,2,3
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> nums = [4,2,3,4]
<strong>输出:</strong> 4</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 1000</code></li>
	<li><code>0 &lt;= nums[i] &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 二分查找

> **思考**
>
> 三重循环枚举边在 $n\le 10^3$ 时尚可，但可压到 $O(n^2 \log n)$。排序后 $a\le b\le c$ 只需 $a+b>c$。
>
> 固定较小两边 $i,j$，在右侧二分第一处 $\ge \textit{nums}[i]+\textit{nums}[j]$ 的位置，其间下标都可作为第三边。

一个有效三角形需要满足：**任意两边之和大于第三边**。即：

$$a + b \gt c \tag{1}$$

$$a + c \gt b \tag{2}$$

$$b + c \gt a \tag{3}$$

如果我们将边按从小到大顺序排列，即 $a \leq b \leq c$，那么显然 (2)(3) 成立，我们只需要确保 (1) 也成立，就可以形成一个有效三角形。

我们在 $[0, n - 3]$ 范围内枚举 i，在 $[i + 1, n - 2]$ 范围内枚举 j，在 $[j + 1, n - 1]$ 范围内进行二分查找，找出第一个大于等于 $\textit{nums}[i] + \textit{nums}[j]$ 的下标 left，那么在 $[j + 1, \textit{left} - 1]$ 范围内的 k 满足条件，将其累加到结果 $\textit{ans}$。

时间复杂度 $O(n^2 \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Sorting + Binary Search

> **Thinking**
>
> A triple loop is acceptable for $n\le 10^3$ but sorting reduces the check: after $a\le b\le c$ only $a+b>c$ remains.
>
> Fix the two smaller sides $i,j$ and binary-search the first index $\ge \textit{nums}[i]+\textit{nums}[j]$; every $k$ in between is a valid third side.

A valid triangle must satisfy: **the sum of any two sides is greater than the third side**. That is:

$$a + b \gt c \tag{1}$$

$$a + c \gt b \tag{2}$$

$$b + c \gt a \tag{3}$$

If we arrange the sides in ascending order, i.e., $a \leq b \leq c$, then obviously conditions (2) and (3) are satisfied. We only need to ensure that condition (1) is also satisfied to form a valid triangle.

We enumerate $i$ in the range $[0, n - 3]$, enumerate $j$ in the range $[i + 1, n - 2]$, and perform binary search in the range $[j + 1, n - 1]$ to find the first index $\textit{left}$ that is greater than or equal to $\textit{nums}[i] + \textit{nums}[j]$. Then, the values of $k$ in the range $[j + 1, \textit{left} - 1]$ satisfy the condition, and we add them to the result $\textit{ans}$.

The time complexity is $O(n^2 \log n)$, and the space complexity is $O(\log n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入边长数组 nums"]) --> A["对 nums 升序排序并初始化 count = 0"]
    A --> B["倒序枚举最大边下标 k = n-1..2"]
    B --> C["初始化双指针 i = 0, j = k - 1"]
    C --> D{"nums[i] + nums[j] 大于 nums[k]?"}
    D -->|"是"| E["count += j - i 且 j--"]
    D -->|"否"| F["i++"]
    E --> C
    F --> C
    B --> Z(["返回有效三角形个数 count"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[611 Valid Triangle Number.js](./611%20Valid%20Triangle%20Number.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/valid-triangle-number/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var triangleNumber = function(nums) {
  let count = 0;

  nums.sort((a, b) => a - b);

  for (let k = nums.length - 1; k >= 2; k--) {
    for (let i = 0, j = k - 1; i < j;) {
      if (nums[i] + nums[j] > nums[k]) {
        count += j - i;
        j--;
      } else {
        i++;
      }
    }
  }

  return count;
};
```

### Go

> 源码：[611 Valid Triangle Number.go](./611%20Valid%20Triangle%20Number.go)

```go
// @desc see:https://leetcode.com/problems/valid-triangle-number/description/

func triangleNumber(nums []int) int {
	sort.Ints(nums)
	n := len(nums)
	ans := 0
	for i := 0; i < n-2; i++ {
		for j := i + 1; j < n-1; j++ {
			sum := nums[i] + nums[j]
			k := sort.SearchInts(nums[j+1:], sum) + j + 1 - 1
			if k > j {
				ans += k - j
			}
		}
	}
	return ans
}
```

### Rust

> 源码：[611 Valid Triangle Number.rs](./611%20Valid%20Triangle%20Number.rs)

```rust
// @desc see:https://leetcode.com/problems/valid-triangle-number/description/

impl Solution {
    pub fn triangle_number(mut nums: Vec<i32>) -> i32 {
        nums.sort();
        let n = nums.len();
        let mut ans = 0;
        for i in 0..n.saturating_sub(2) {
            for j in i + 1..n.saturating_sub(1) {
                let sum = nums[i] + nums[j];
                let mut left = j + 1;
                let mut right = n;
                while left < right {
                    let mid = (left + right) / 2;
                    if nums[mid] < sum {
                        left = mid + 1;
                    } else {
                        right = mid;
                    }
                }
                if left > j + 1 {
                    ans += (left - 1 - j) as i32;
                }
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #611](https://leetcode.cn/problems/valid-triangle-number/description/) · [LeetCode #611](https://leetcode.com/problems/valid-triangle-number/description/)。
