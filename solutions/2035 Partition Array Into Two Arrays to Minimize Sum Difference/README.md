# [2035. 将数组分成两个数组并最小化数组和的差 (Partition Array Into Two Arrays to Minimize Sum Difference)](https://leetcode.cn/problems/partition-array-into-two-arrays-to-minimize-sum-difference/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`双指针`、`二分查找`、`动态规划`、`位掩码`、`有序集合`、`排序`、`中途相遇`
>
> [力扣中文题面](https://leetcode.cn/problems/partition-array-into-two-arrays-to-minimize-sum-difference/description/) · [LeetCode 英文题面](https://leetcode.com/problems/partition-array-into-two-arrays-to-minimize-sum-difference/description/) | 源码：[JavaScript](./2035%20Partition%20Array%20Into%20Two%20Arrays%20to%20Minimize%20Sum%20Difference.js) · [Go](./2035%20Partition%20Array%20Into%20Two%20Arrays%20to%20Minimize%20Sum%20Difference.go) · [Rust](./2035%20Partition%20Array%20Into%20Two%20Arrays%20to%20Minimize%20Sum%20Difference.rs)

## 题目描述

<p>给你一个长度为 <code>2 * n</code>&nbsp;的整数数组。你需要将&nbsp;<code>nums</code>&nbsp;分成&nbsp;<strong>两个</strong>&nbsp;长度为&nbsp;<code>n</code>&nbsp;的数组，分别求出两个数组的和，并 <strong>最小化</strong>&nbsp;两个数组和之&nbsp;<b>差的绝对值</b>&nbsp;。<code>nums</code>&nbsp;中每个元素都需要放入两个数组之一。</p>

<p>请你返回&nbsp;<strong>最小</strong>&nbsp;的数组和之差。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="example-1" src="./images/ex1.png" style="width: 240px; height: 106px;"></p>

<pre><b>输入：</b>nums = [3,9,7,3]
<b>输出：</b>2
<strong>解释：</strong>最优分组方案是分成 [3,9] 和 [7,3] 。
数组和之差的绝对值为 abs((3 + 9) - (7 + 3)) = 2 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>nums = [-36,36]
<b>输出：</b>72
<strong>解释：</strong>最优分组方案是分成 [-36] 和 [36] 。
数组和之差的绝对值为 abs((-36) - (36)) = 72 。
</pre>

<p><strong>示例 3：</strong></p>

<p><img alt="example-3" src="./images/ex3.png" style="width: 316px; height: 106px;"></p>

<pre><b>输入：</b>nums = [2,-1,0,4,-2,-9]
<b>输出：</b>0
<strong>解释：</strong>最优分组方案是分成 [2,4,-9] 和 [-1,0,-2] 。
数组和之差的绝对值为 abs((2 + 4 + -9) - (-1 + 0 + -2)) = 0 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 15</code></li>
	<li><code>nums.length == 2 * n</code></li>
	<li><code>-10<sup>7</sup> &lt;= nums[i] &lt;= 10<sup>7</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> $2n \le 30$，分成两个等长子集使和差最小。全集枚举 $C(30,15)$ 偏紧；折半后每半 $n \le 15$，可枚举选法。
>
> 对左右两半，按所选个数 $\textit{cnt}$ 记录「选中减未选」的和集合。左边选 $i$ 个则右边须选 $n-i$ 个，目标和接近相反数。
>
> 将两边集合排序后二分配对，取 $|a+b|$ 最小。 $2^{15}$ 级枚举可接受。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We split $2n \le 30$ elements into equal halves minimizing the sum gap. Full $C(30,15)$ is tight; meet-in-the-middle leaves $n \le 15$ per half.
>
> For each half, group by chosen count the signed sums (chosen minus unchosen). Left count $i$ pairs with right count $n-i$, aiming for opposite sums.
>
> Sort both groups and binary-search partners to minimize $|a+b|$. The $2^{15}$ enumeration fits.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入长度为 2n 的数组 nums"]) --> A["将数组折半, 分别枚举子集和"]
    A --> B["按选中个数 i 分组存储左右两半结果"]
    B --> C["对右半各组和升序排序"]
    C --> D["枚举左半第 i 组和, 在右半第 n - i 组二分匹配"]
    D --> E["更新两组和之差的绝对值最小值"]
    E --> Z(["返回最小和差"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2035 Partition Array Into Two Arrays to Minimize Sum Difference.js](./2035%20Partition%20Array%20Into%20Two%20Arrays%20to%20Minimize%20Sum%20Difference.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/partition-array-into-two-arrays-to-minimize-sum-difference/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumDifference = function(nums) {
  const n = nums.length / 2;
  let result = Infinity;
  const totalSum = nums.reduce((sum, num) => sum + num, 0);
  const firstHalfSubsets = new Map();

  for (let mask = 0; mask < (1 << n); mask++) {
    let size = 0;
    let subsetSum = 0;

    for (let i = 0; i < n; i++) {
      if ((mask & (1 << i)) !== 0) {
        size++;
        subsetSum += nums[i];
      }
    }

    if (!firstHalfSubsets.has(size)) {
      firstHalfSubsets.set(size, []);
    }
    firstHalfSubsets.get(size).push(subsetSum);
  }

  for (const [size, sums] of firstHalfSubsets) {
    sums.sort((a, b) => a - b);
  }

  for (let mask = 0; mask < (1 << n); mask++) {
    let size = 0;
    let secondHalfSum = 0;

    for (let i = 0; i < n; i++) {
      if ((mask & (1 << i)) !== 0) {
        size++;
        secondHalfSum += nums[n + i];
      }
    }

    const complementSize = n - size;
    const firstHalfSums = firstHalfSubsets.get(complementSize);
    const target = (totalSum - 2 * secondHalfSum) / 2;
    const closestIndex = binarySearch(firstHalfSums, target);

    if (closestIndex < firstHalfSums.length) {
      result = Math.min(
        result, Math.abs(totalSum - 2 * (secondHalfSum + firstHalfSums[closestIndex]))
      );
    }

    if (closestIndex > 0) {
      result = Math.min(
        result, Math.abs(totalSum - 2 * (secondHalfSum + firstHalfSums[closestIndex - 1]))
      );
    }
  }

  return result;
};

function binarySearch(arr, target) {
  let left = 0;
  let right = arr.length - 1;

  if (right < 0) return 0;

  while (left < right) {
    const mid = Math.floor((left + right) / 2);

    if (arr[mid] < target) {
      left = mid + 1;
    } else {
      right = mid;
    }
  }

  return left;
}
```

### Go

> 源码：[2035 Partition Array Into Two Arrays to Minimize Sum Difference.go](./2035%20Partition%20Array%20Into%20Two%20Arrays%20to%20Minimize%20Sum%20Difference.go)

```go
// @desc see:https://leetcode.com/problems/partition-array-into-two-arrays-to-minimize-sum-difference/description/

func minimumDifference(nums []int) int {
	n := len(nums) >> 1
	f := make([][]int, n+1)
	g := make([][]int, n+1)
	for i := 0; i < (1 << n); i++ {
		s, cnt := 0, 0
		s1, cnt1 := 0, 0
		for j := 0; j < n; j++ {
			if (i & (1 << j)) != 0 {
				s += nums[j]
				cnt++
				s1 += nums[n+j]
				cnt1++
			} else {
				s -= nums[j]
				s1 -= nums[n+j]
			}
		}
		f[cnt] = append(f[cnt], s)
		g[cnt1] = append(g[cnt1], s1)
	}

	for i := 0; i <= n; i++ {
		sort.Ints(f[i])
		sort.Ints(g[i])
	}
	ans := 1 << 30
	for i := 0; i <= n; i++ {
		for _, a := range f[i] {
			left, right := 0, len(g[n-i])-1
			b := -a
			for left < right {
				mid := (left + right) >> 1
				if g[n-i][mid] >= b {
					right = mid
				} else {
					left = mid + 1
				}
			}
			ans = min(ans, abs(a+g[n-i][left]))
			if left > 0 {
				ans = min(ans, abs(a+g[n-i][left-1]))
			}
		}
	}
	return ans
}

func abs(x int) int {
	if x > 0 {
		return x
	}
	return -x
}
```

### Rust

> 源码：[2035 Partition Array Into Two Arrays to Minimize Sum Difference.rs](./2035%20Partition%20Array%20Into%20Two%20Arrays%20to%20Minimize%20Sum%20Difference.rs)

```rust
// @desc see:https://leetcode.com/problems/partition-array-into-two-arrays-to-minimize-sum-difference/description/

impl Solution {
    fn get_sums(nums: &[i32], sums: &mut [i32]) -> Box<[Vec<i32>]> {
        let n = nums.len();
        let mut result = vec![Vec::new(); n + 1].into_boxed_slice();

        result[0].push(0);

        for selected in 1..sums.len() {
            let sum = sums[selected & (selected - 1)] + nums[selected.trailing_zeros() as usize];

            sums[selected] = sum;
            result[selected.count_ones() as usize].push(sum);
        }

        result
    }

    pub fn minimum_difference(nums: Vec<i32>) -> i32 {
        let (left, right) = nums.split_at(nums.len() / 2);
        let mut sums = vec![0; 1 << left.len()].into_boxed_slice();
        let mut left_sums = Self::get_sums(left, &mut sums);
        let mut right_sums = Self::get_sums(right, &mut sums);
        let get_last = |sums: &[Vec<i32>]| *sums.last().and_then(|sums| sums.first()).unwrap();
        let sum = get_last(&left_sums) + get_last(&right_sums);
        let half = sum.div_euclid(2);
        let mut min_sum = u32::MAX;

        for (left_sums, right_sums) in left_sums.iter_mut().rev().zip(&mut *right_sums) {
            right_sums.sort_unstable();

            for &left_sum in &*left_sums {
                let target = half - left_sum;
                let i = right_sums.partition_point(|&x| x < target);

                if let Some(&right_sum) = right_sums.get(i) {
                    let candidate = (left_sum + right_sum) * 2 - sum;

                    if candidate == 0 {
                        return 0;
                    }

                    min_sum = u32::min(min_sum, candidate.cast_unsigned());
                }
            }
        }

        min_sum as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2035](https://leetcode.cn/problems/partition-array-into-two-arrays-to-minimize-sum-difference/description/) · [LeetCode #2035](https://leetcode.com/problems/partition-array-into-two-arrays-to-minimize-sum-difference/description/)。
