# [18. 四数之和 (4Sum)](https://leetcode.cn/problems/4sum/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`双指针`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/4sum/description/) · [LeetCode 英文题面](https://leetcode.com/problems/4sum/description/) | 源码：[JavaScript](./18%204Sum.js) · [Go](./18%204Sum.go) · [Rust](./18%204Sum.rs)

## 题目描述

<p>给你一个由 <code>n</code> 个整数组成的数组&nbsp;<code>nums</code> ，和一个目标值 <code>target</code> 。请你找出并返回满足下述全部条件且<strong>不重复</strong>的四元组&nbsp;<code>[nums[a], nums[b], nums[c], nums[d]]</code>&nbsp;（若两个四元组元素一一对应，则认为两个四元组重复）：</p>

<ul>
	<li><code>0 &lt;= a, b, c, d&nbsp;&lt; n</code></li>
	<li><code>a</code>、<code>b</code>、<code>c</code> 和 <code>d</code> <strong>互不相同</strong></li>
	<li><code>nums[a] + nums[b] + nums[c] + nums[d] == target</code></li>
</ul>

<p>你可以按 <strong>任意顺序</strong> 返回答案 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,0,-1,0,-2,2], target = 0
<strong>输出：</strong>[[-2,-1,1,2],[-2,0,0,2],[-1,0,0,1]]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [2,2,2,2,2], target = 8
<strong>输出：</strong>[[2,2,2,2]]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 200</code></li>
	<li><code>-10<sup>9</sup> &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>-10<sup>9</sup> &lt;= target &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 双指针

> **思考**
>
> 四重循环枚举后再用集合去重，时间复杂度为 $O(n^4)$。 $n \le 200$，难以通过。固定前两个数之后，问题退化为两数之和，哈希表可以将内层降至线性，但去重较繁琐，也需要额外空间。
>
> 题目要求四元组不重复，并不限定原顺序。先将数组排序，重复元素会相邻，枚举 $i$、 $j$ 时跳过相同值即可；有序之后，剩下的两数之和可以用左右指针在线性时间内完成。因此排序后两层枚举前两个数，在右侧用双指针夹逼，时间降至 $O(n^3)$。

我们注意到，题目中要求找到不重复的四元组，那么我们可以先对数组进行排序，这样就可以方便地跳过重复的元素。

接下来，我们枚举四元组的前两个元素 $\textit{nums}[i]$ 和 $\textit{nums}[j]$，其中 $i \lt j$，在枚举的过程中，我们跳过重复的 $\textit{nums}[i]$ 和 $\textit{nums}[j]$。然后，我们用两个指针 $k$ 和 $l$ 分别指向 $\textit{nums}[i]$ 和 $\textit{nums}[j]$ 后面的两端，令 $x = \textit{nums}[i] + \textit{nums}[j] + \textit{nums}[k] + \textit{nums}[l]$，我们将 $x$ 与 $\textit{target}$ 比较，进行如下操作：

- 如果 $x \lt \textit{target}$，则更新 $k = k + 1$ 以得到更大的 $x$；
- 如果 $x \gt \textit{target}$，则更新 $l = l - 1$ 以得到更小的 $x$；
- 否则，说明找到了一个四元组 $(\textit{nums}[i], \textit{nums}[j], \textit{nums}[k], \textit{nums}[l])$，将其加入答案，然后我们更新指针 $k$ 和 $l$，并跳过所有重复的元素，防止答案中包含重复的四元组，继续寻找下一个四元组。

时间复杂度 $O(n^3)$，空间复杂度 $O(\log n)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Sorting + Double Pointers

> **Thinking**
>
> The first idea is four nested loops plus a set. With $n\le 200$, $O(n^4)$ is tight, and deduplication is messy.
>
> The bottleneck is the same as 3Sum: after fixing two numbers, the rest is two-sum. Brute force is $O(n^2)$; sorted two pointers are $O(n)$. After sorting, duplicates sit together, so skipping equal $i$ and $j$ keeps quadruplets unique.
>
> So we enumerate two indices and squeeze the rest with a pair of pointers, $O(n^3)$, with no hash table.

We notice that the problem requires us to find non-repeating quadruplets. Therefore, we can first sort the array, which makes it easy to skip duplicate elements.

Next, we enumerate the first two elements of the quadruplet, $\textit{nums}[i]$ and $\textit{nums}[j]$, where $i \lt j$. During the enumeration process, we skip duplicate $\textit{nums}[i]$ and $\textit{nums}[j]$. Then, we use two pointers $k$ and $l$ to point to the two ends behind $\textit{nums}[i]$ and $\textit{nums}[j]$. Let $x = \textit{nums}[i] + \textit{nums}[j] + \textit{nums}[k] + \textit{nums}[l]$, we compare $x$ with $\textit{target}$ and perform the following operations:

- If $x \lt \textit{target}$, then update $k = k + 1$ to get a larger $x$;
- If $x \gt \textit{target}$, then update $l = l - 1$ to get a smaller $x$;
- Otherwise, it means that a quadruplet $(\textit{nums}[i], \textit{nums}[j], \textit{nums}[k], \textit{nums}[l])$ is found. Add it to the answer, then we update the pointers $k$ and $l$, and skip all duplicate elements to prevent the answer from containing duplicate quadruplets, and continue to find the next quadruplet.

The time complexity is $O(n^3)$, and the space complexity is $O(\log n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与 target"]) --> A["对 nums 升序排序"]
    A --> B["两层循环枚举 i, j 并跳过相邻重复值"]
    B --> C["在 [j+1, n-1] 初始化双指针 l, r"]
    C --> D{"四数和 sum 与 target 比较"}
    D -->|"等于 target"| E["收集四元组并去重收缩 l, r"]
    D -->|"小于 target"| F["左指针右移 l++"]
    D -->|"大于 target"| G["右指针左移 r--"]
    E --> C
    F --> C
    G --> C
    C -->|"枚举结束"| Z(["返回不重复四元组列表"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[18 4Sum.js](./18%204Sum.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/4sum/description/
 */

/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[][]}
 */
var fourSum = function (nums, target) {
  nums.sort((a, b) => a - b);
  const n = nums.length, result = [];
  for (let i = 0; i < n - 3; i++) {
    if (i > 0 && nums[i] === nums[i - 1]) continue;
    for (let j = i + 1; j < n - 2; j++) {
      if (j > i + 1 && nums[j] === nums[j - 1]) continue;
      let l = j + 1, r = n - 1;
      while (l < r) {
        const sum = nums[i] + nums[j] + nums[l] + nums[r];
        if (sum === target) {
          result.push([nums[i], nums[j], nums[l], nums[r]]);
          while (l < r && nums[l] === nums[l + 1]) l++;
          while (l < r && nums[r] === nums[r - 1]) r--;
          l++;
          r--;
        } else if (sum < target) l++;
        else r--;
      }
    }
  }
  return result;
};
```

### Go

> 源码：[18 4Sum.go](./18%204Sum.go)

```go
// @desc see:https://leetcode.com/problems/4sum/description/

func fourSum(nums []int, target int) (ans [][]int) {
	n := len(nums)
	if n < 4 {
		return
	}
	sort.Ints(nums)
	for i := 0; i < n-3; i++ {
		if i > 0 && nums[i] == nums[i-1] {
			continue
		}
		for j := i + 1; j < n-2; j++ {
			if j > i+1 && nums[j] == nums[j-1] {
				continue
			}
			k, l := j+1, n-1
			for k < l {
				x := nums[i] + nums[j] + nums[k] + nums[l]
				if x < target {
					k++
				} else if x > target {
					l--
				} else {
					ans = append(ans, []int{nums[i], nums[j], nums[k], nums[l]})
					k++
					l--
					for k < l && nums[k] == nums[k-1] {
						k++
					}
					for k < l && nums[l] == nums[l+1] {
						l--
					}
				}
			}
		}
	}
	return
}
```

### Rust

> 源码：[18 4Sum.rs](./18%204Sum.rs)

```rust
// @desc see:https://leetcode.com/problems/4sum/description/

use std::cmp::Ordering;

fn partition<T, F: FnMut(&T) -> bool>(values: &mut [T], mut f: F) -> (&mut [T], &mut [T]) {
    let mut pivot = 0;

    for i in 0..values.len() {
        if f(&values[i]) {
            values.swap(i, pivot);

            pivot += 1;
        }
    }

    values.split_at_mut(pivot)
}

impl Solution {
    fn partition_and_sort(mut nums: Vec<i32>, max_first_value: i32) -> (Vec<i32>, usize) {
        let (left, right) = partition(nums.as_mut(), |x| *x <= max_first_value);
        let pivot = left.len();

        left.sort_unstable();
        right.sort_unstable();

        (nums, pivot)
    }

    pub fn four_sum(nums: Vec<i32>, target: i32) -> Vec<Vec<i32>> {
        let mut result = Vec::new();

        // Must have at least 4 elements.

        if nums.len() > 3 {
            let (nums, pivot) = Self::partition_and_sort(nums, target / 4);

            for i in 0..pivot.min(nums.len() - 3) {
                let first_value = nums[i];

                if i == 0 || first_value != nums[i - 1] {
                    // Do three sum of target `target - first_value` from `i + 1` to `nums.len()`.

                    let nums = &nums[i + 1..];
                    let target = target - first_value;

                    let pivot = nums.partition_point({
                        let k = target / 3;

                        move |x| *x <= k
                    });

                    for j in 0..pivot.min(nums.len() - 2) {
                        let second_value = nums[j];

                        if j == 0 || second_value != nums[j - 1] {
                            // Do two sum of target `target - second_value` from `j + 1` to `nums.len()`.

                            let nums = &nums[j + 1..];
                            let target = target - second_value;

                            let mut left = 0;
                            let mut right = nums.len() - 1;

                            'two_sum_loop: loop {
                                let left_value = nums[left];
                                let right_value = nums[right];

                                match (left_value + right_value).cmp(&target) {
                                    Ordering::Less => {
                                        left += 1;
                                    }
                                    Ordering::Equal => {
                                        result.push(vec![first_value, second_value, left_value, right_value]);

                                        loop {
                                            left += 1;

                                            if left == right {
                                                break 'two_sum_loop;
                                            } else if nums[left] != left_value {
                                                break;
                                            }
                                        }

                                        loop {
                                            right -= 1;

                                            if left == right {
                                                break 'two_sum_loop;
                                            } else if nums[right] != right_value {
                                                break;
                                            }
                                        }
                                    }
                                    Ordering::Greater => {
                                        right -= 1;
                                    }
                                }

                                if left >= right {
                                    break;
                                }
                            }
                        }
                    }
                }
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #18](https://leetcode.cn/problems/4sum/description/) · [LeetCode #18](https://leetcode.com/problems/4sum/description/)。
