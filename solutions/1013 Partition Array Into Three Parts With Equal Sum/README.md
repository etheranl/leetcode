# [1013. 将数组分成和相等的三个部分 (Partition Array Into Three Parts With Equal Sum)](https://leetcode.cn/problems/partition-array-into-three-parts-with-equal-sum/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/partition-array-into-three-parts-with-equal-sum/description/) · [LeetCode 英文题面](https://leetcode.com/problems/partition-array-into-three-parts-with-equal-sum/description/) | 源码：[JavaScript](./1013%20Partition%20Array%20Into%20Three%20Parts%20With%20Equal%20Sum.js) · [Go](./1013%20Partition%20Array%20Into%20Three%20Parts%20With%20Equal%20Sum.go) · [Rust](./1013%20Partition%20Array%20Into%20Three%20Parts%20With%20Equal%20Sum.rs)

## 题目描述

<p>给你一个整数数组 <code>arr</code>，只有可以将其划分为三个和相等的 <strong>非空</strong> 部分时才返回 <code>true</code>，否则返回 <code>false</code>。</p>

<p>形式上，如果可以找出索引 <code>i + 1 < j</code> 且满足 <code>(arr[0] + arr[1] + ... + arr[i] == arr[i + 1] + arr[i + 2] + ... + arr[j - 1] == arr[j] + arr[j + 1] + ... + arr[arr.length - 1])</code> 就可以将数组三等分。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>arr = [0,2,1,-6,6,-7,9,1,2,0,1]
<strong>输出：</strong>true
<strong>解释：</strong>0 + 2 + 1 = -6 + 6 - 7 + 9 + 1 = 2 + 0 + 1
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>arr = [0,2,1,-6,6,7,9,-1,2,0,1]
<strong>输出：</strong>false
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>arr = [3,3,6,5,-2,2,5,1,-9,4]
<strong>输出：</strong>true
<strong>解释：</strong>3 + 3 = 6 = 5 - 2 + 2 + 5 + 1 - 9 + 4
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 <= arr.length <= 5 * 10<sup>4</sup></code></li>
	<li><code>-10<sup>4</sup> <= arr[i] <= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：遍历求和

> **思考**
>
> 枚举两处切割点使三段和相等需要 $O(n^2)$，数组长度通常达 $10^4$ 量级，应当避免双重扫描。三段相等当且仅当总和能被 $3$ 整除，且存在至少三段各自累加到 $s=\textit{sum}/3$。
>
> 从左到右累加，每达到一次 $s$ 就重置并计数。多出来的段可以并入最后一部分，因此计数不少于 $3$ 即可，而不必恰好切在两个固定下标。
>
> 先判断总和模 $3$，再用一次遍历维护当前段和与段数。

我们先求出整个数组的和，然后判断和是否能被 3 整除，如果不能，直接返回 $\textit{false}$。

否则，我们记 $s$ 表示每部分的和，用一个变量 $\textit{cnt}$ 记录当前已经找到的部分数，另一个变量 $t$ 记录当前部分的和。初始时 $\textit{cnt} = 0$, $t = 0$。

然后我们遍历数组，对于每个元素 $x$，我们将 $t$ 加上 $x$，如果 $t$ 等于 $s$，说明找到了一部分，将 $\textit{cnt}$ 加一，然后将 $t$ 置为 0。

最后判断 $\textit{cnt}$ 是否大于等于 3 即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{arr}$ 的长度。

## Solution Explanation (English)

### Solution 1: Traversal and Summation

> **Thinking**
>
> Trying every pair of cuts is $O(n^2)$. Three equal parts exist only when the total is divisible by $3$ and we can form at least three contiguous pieces each summing to $s=\textit{sum}/3$.
>
> A left-to-right accumulation that resets at every $s$ counts such pieces. Extra pieces may be absorbed into the last part, so a count of at least $3$ is enough.
>
> We reject a nonzero remainder modulo $3$, then maintain the running part sum and the part count in one pass.

First, we calculate the sum of the entire array and check if the sum is divisible by 3. If it is not, we directly return $\textit{false}$.

Otherwise, let $s$ represent the sum of each part. We use a variable $\textit{cnt}$ to record the number of parts found so far, and another variable $t$ to record the current part's sum. Initially, $\textit{cnt} = 0$ and $t = 0$.

Then we traverse the array. For each element $x$, we add $x$ to $t$. If $t$ equals $s$, it means we have found one part, so we increment $\textit{cnt}$ by one and reset $t$ to 0.

Finally, we check if $\textit{cnt}$ is greater than or equal to 3.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{arr}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 arr"]) --> A["求数组总和 s"]
    A --> B{"s % 3 等于 0?"}
    B -->|"否"| C(["返回 false"])
    B -->|"是"| D["令 target = s / 3, 初始化段和 t = 0, 段数 cnt = 0"]
    D --> E["遍历元素 x 累加 t += x"]
    E --> F{"t 等于 target?"}
    F -->|"是"| G["cnt++ 且重置 t = 0"]
    F -->|"否"| E
    G --> Z(["返回 cnt ≥ 3"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1013 Partition Array Into Three Parts With Equal Sum.js](./1013%20Partition%20Array%20Into%20Three%20Parts%20With%20Equal%20Sum.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/partition-array-into-three-parts-with-equal-sum/description/
 */

/**
 * @param {number[]} arr
 * @return {boolean}
 */
function canThreePartsEqualSum(arr) {
    let s = arr.reduce((a, b)=>a + b);
    if (s % 3) {
        return false;
    }
    s = s / 3 | 0;
    let [cnt, t] = [
        0,
        0
    ];
    for (const x of arr){
        t += x;
        if (t == s) {
            cnt++;
            t = 0;
        }
    }
    return cnt >= 3;
}
```

### Go

> 源码：[1013 Partition Array Into Three Parts With Equal Sum.go](./1013%20Partition%20Array%20Into%20Three%20Parts%20With%20Equal%20Sum.go)

```go
// @desc see:https://leetcode.com/problems/partition-array-into-three-parts-with-equal-sum/description/

func canThreePartsEqualSum(arr []int) bool {
	s := 0
	for _, x := range arr {
		s += x
	}
	if s%3 != 0 {
		return false
	}
	s /= 3
	cnt, t := 0, 0
	for _, x := range arr {
		t += x
		if t == s {
			cnt++
			t = 0
		}
	}
	return cnt >= 3
}
```

### Rust

> 源码：[1013 Partition Array Into Three Parts With Equal Sum.rs](./1013%20Partition%20Array%20Into%20Three%20Parts%20With%20Equal%20Sum.rs)

```rust
// @desc see:https://leetcode.com/problems/partition-array-into-three-parts-with-equal-sum/description/

impl Solution {
    pub fn can_three_parts_equal_sum(arr: Vec<i32>) -> bool {
        let sum: i32 = arr.iter().sum();
        let s = sum / 3;
        let mod_val = sum % 3;
        if mod_val != 0 {
            return false;
        }

        let mut cnt = 0;
        let mut t = 0;
        for &x in &arr {
            t += x;
            if t == s {
                cnt += 1;
                t = 0;
            }
        }

        cnt >= 3
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1013](https://leetcode.cn/problems/partition-array-into-three-parts-with-equal-sum/description/) · [LeetCode #1013](https://leetcode.com/problems/partition-array-into-three-parts-with-equal-sum/description/)。
