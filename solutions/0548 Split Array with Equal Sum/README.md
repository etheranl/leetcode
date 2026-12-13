# [548. 将数组分割成和相等的子数组 (Split Array with Equal Sum) 🔒](https://leetcode.cn/problems/split-array-with-equal-sum/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/split-array-with-equal-sum/description/) · [LeetCode 英文题面](https://leetcode.com/problems/split-array-with-equal-sum/description/) | 源码：[JavaScript](./548%20Split%20Array%20with%20Equal%20Sum.js) · [Go](./548%20Split%20Array%20with%20Equal%20Sum.go) · [Rust](./548%20Split%20Array%20with%20Equal%20Sum.rs)

## 题目描述

<p>给定一个有 <code>n</code> 个整数的数组 <code>nums</code>&nbsp;，如果能找到满足以下条件的三元组&nbsp; <code>(i, j, k)</code>&nbsp; 则返回 <code>true</code> ：</p>

<ol>
	<li><code>0 &lt; i, i + 1 &lt; j, j + 1 &lt; k &lt; n - 1</code></li>
	<li>子数组 <code>(0, i - 1)</code>&nbsp;， <code>(i + 1, j - 1)</code> ， <code>(j + 1, k - 1)</code> ， <code>(k + 1, n - 1)</code> 的和应该相等。</li>
</ol>

<p>这里我们定义子数组&nbsp;<code>(l, r)</code>&nbsp;表示原数组从索引为&nbsp;<code>l</code>&nbsp;的元素开始至索引为&nbsp;<code>r</code> 的元素。</p>

<p>&nbsp;</p>

<p><strong>示例 1:&nbsp;</strong></p>

<pre>
<strong>输入:</strong> nums = [1,2,1,2,1,2,1]
<strong>输出:</strong> True
<strong>解释:</strong>
i = 1, j = 3, k = 5. 
sum(0, i - 1) = sum(0, 0) = 1
sum(i + 1, j - 1) = sum(2, 2) = 1
sum(j + 1, k - 1) = sum(4, 4) = 1
sum(k + 1, n - 1) = sum(6, 6) = 1
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> nums = [1,2,1,2,1,2,1,2]
<strong>输出:</strong> false
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>n ==&nbsp;nums.length</code></li>
	<li><code>1 &lt;= n &lt;= 2000</code></li>
	<li><code>-10<sup>6</sup>&nbsp;&lt;= nums[i] &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：前缀和 + 哈希表

> **思考**
>
> 要把数组切成和相等的四段，中间丢掉三个切点元素。四重枚举切点是 $O(n^4)$。
>
> 固定中间切点 $j$ 后，左侧能形成的相等两段之和放入集合，右侧再找同样的和。前缀和使任一段的和为常数时间。 $j$ 的枚举加上两侧线性扫描，总复杂度可接受。

先求出前缀和数组 s。

然后遍历 j 所有可能的位置，对于每个 j，找出 i，使得前两个子数组的和相等。同时将和添加到哈希表中。

接着对于每个 j，找出 k，使得后两个子数组的和相等，然后判断哈希表中是否存在该和，如果存在，则找到满足条件的三元组 `(i, j, k)`，返回 true。

否则遍历结束返回 false。

时间复杂度 $O(n^2)$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Split the array into four equal-sum parts, discarding the three cut elements. Four nested cuts are $O(n^4)$.
>
> Fix the middle cut $j$, store equal-pair sums from the left in a set, and look for the same sum on the right. Prefix sums make each segment $O(1)$. One loop over $j$ plus two linear scans is enough.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["长度小于 7 直接返回 false, 否则构造前缀和数组"]
    A --> B["固定中间切点 j, 初始化左侧合法半段和集合 seen"]
    B --> C["枚举左侧切点 i, 若第一段和等于第二段和则存入 seen"]
    C --> D["枚举右侧切点 k, 若第三段和等于第四段和则查 seen"]
    D --> E{"seen 中存在该和?"}
    E -->|"是"| Z(["返回 true"])
    E -->|"否"| B
    B --> F(["枚举完所有 j 无果返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[548 Split Array with Equal Sum.js](./548%20Split%20Array%20with%20Equal%20Sum.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/split-array-with-equal-sum/description/
 */

/**
 * @param {number[]} nums
 * @return {boolean}
 */
var splitArray = function(nums) {
  const length = nums.length;
  if (length < 7) return false;

  const prefixSums = new Array(length + 1).fill(0);
  for (let i = 0; i < length; i++) {
    prefixSums[i + 1] = prefixSums[i] + nums[i];
  }

  const getSum = (start, end) => prefixSums[end + 1] - prefixSums[start];

  for (let j = 3; j < length - 3; j++) {
    const seenSums = new Set();
    for (let i = 1; i < j - 1; i++) {
      const firstSum = getSum(0, i - 1);
      const secondSum = getSum(i + 1, j - 1);
      if (firstSum === secondSum) {
        seenSums.add(firstSum);
      }
    }
    for (let k = j + 2; k < length - 1; k++) {
      const thirdSum = getSum(j + 1, k - 1);
      const fourthSum = getSum(k + 1, length - 1);
      if (thirdSum === fourthSum && seenSums.has(thirdSum)) {
        return true;
      }
    }
  }
  return false;
};
```

### Go

> 源码：[548 Split Array with Equal Sum.go](./548%20Split%20Array%20with%20Equal%20Sum.go)

```go
// @desc see:https://leetcode.com/problems/split-array-with-equal-sum/description/

func splitArray(nums []int) bool {
	n := len(nums)
	s := make([]int, n+1)
	for i, v := range nums {
		s[i+1] = s[i] + v
	}
	for j := 3; j < n-3; j++ {
		seen := map[int]bool{}
		for i := 1; i < j-1; i++ {
			if s[i] == s[j]-s[i+1] {
				seen[s[i]] = true
			}
		}
		for k := j + 2; k < n-1; k++ {
			if s[n]-s[k+1] == s[k]-s[j+1] && seen[s[n]-s[k+1]] {
				return true
			}
		}
	}
	return false
}
```

### Rust

> 源码：[548 Split Array with Equal Sum.rs](./548%20Split%20Array%20with%20Equal%20Sum.rs)

```rust
// @desc see:https://leetcode.com/problems/split-array-with-equal-sum/description/

use std::collections::HashSet;

impl Solution {
    pub fn split_array(nums: Vec<i32>) -> bool {
        let n = nums.len();
        let mut prefix = vec![0; n];
        let mut prev = 0;
        if n < 7 {
            return false;
        }
        for i in 0..n {
            prev += nums[i];
            prefix[i] = prev;
        }
        for j in 3..n - 3 {
            let mut hs: HashSet<i32> = HashSet::new();
            for i in 1..j - 1 {
                let a = prefix[i - 1];
                let b = prefix[j - 1] - prefix[i];
                if a == b {
                    hs.insert(a);
                }
            }
            for k in j + 1..n - 1 {
                let c = prefix[k - 1] - prefix[j];
                let d = prefix[n - 1] - prefix[k];
                if c == d {
                    if hs.contains(&c) {
                        return true;
                    }
                }
            }
        }
        false
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #548](https://leetcode.cn/problems/split-array-with-equal-sum/description/) · [LeetCode #548](https://leetcode.com/problems/split-array-with-equal-sum/description/)。
