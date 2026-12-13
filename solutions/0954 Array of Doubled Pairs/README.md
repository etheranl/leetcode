# [954. 二倍数对数组 (Array of Doubled Pairs)](https://leetcode.cn/problems/array-of-doubled-pairs/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`哈希表`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/array-of-doubled-pairs/description/) · [LeetCode 英文题面](https://leetcode.com/problems/array-of-doubled-pairs/description/) | 源码：[JavaScript](./954%20Array%20of%20Doubled%20Pairs.js) · [Go](./954%20Array%20of%20Doubled%20Pairs.go) · [Rust](./954%20Array%20of%20Doubled%20Pairs.rs)

## 题目描述

<p>给定一个长度为偶数的整数数组 <code>arr</code>，只有对 <code>arr</code> 进行重组后可以满足 “对于每个 <code>0 &lt;=&nbsp;i &lt; len(arr) / 2</code>，都有 <code>arr[2 * i + 1] = 2 * arr[2 * i]</code>”&nbsp;时，返回 <code>true</code>；否则，返回 <code>false</code>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>arr = [3,1,3,6]
<strong>输出：</strong>false
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>arr = [2,1,2,6]
<strong>输出：</strong>false
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>arr = [4,-2,2,-4]
<strong>输出：</strong>true
<strong>解释：</strong>可以用 [-2,-4] 和 [2,4] 这两组组成 [-2,-4,2,4] 或是 [2,4,-2,-4]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= arr.length &lt;= 3 * 10<sup>4</sup></code></li>
	<li><code>arr.length</code> 是偶数</li>
	<li><code>-10<sup>5</sup> &lt;= arr[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 排序

> **思考**
>
> 把数组重排成每项都是前一项的两倍。 $0$ 只能与 $0$ 配对，奇数个则失败。其余应按绝对值从小到大匹配：较小的 $x$ 必须能在 $2x$ 上找到足够次数，否则大数可能已被更小的数占用。计数表记录剩余次数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Reorder the array so each even index is half of the next. Zeros pair only with zeros; an odd count fails. Other values should match from small absolute value to large: each $x$ must find enough remaining $2x$, or a larger number may already have been claimed. A frequency map tracks leftovers.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 arr"]) --> A["统计各数出现次数存入哈希表 cnt"]
    A --> B["将去重键或数组按绝对值升序排序"]
    B --> C["遍历当前最小绝对值元素 x"]
    C --> D{"cnt[2x] 小于 cnt[x]?"}
    D -->|"是"| F(["返回 false"])
    D -->|"否"| E["配对消耗: cnt[2x] -= cnt[x]"]
    E --> Z(["全部配对成功返回 true"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[954 Array of Doubled Pairs.js](./954%20Array%20of%20Doubled%20Pairs.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/array-of-doubled-pairs/description/
 */

/**
 * @param {number[]} arr
 * @return {boolean}
 */
var canReorderDoubled = function(arr) {
  const map = new Map();
  arr.sort((a, b) => Math.abs(a) - Math.abs(b));

  for (const num of arr) {
    map.set(num, (map.get(num) || 0) + 1);
  }
  for (const num of arr) {
    if (map.get(num) === 0) continue;
    if (!map.has(2 * num) || map.get(2 * num) === 0) return false;

    map.set(num, map.get(num) - 1);
    map.set(2 * num, map.get(2 * num) - 1);
  }

  return true;
};
```

### Go

> 源码：[954 Array of Doubled Pairs.go](./954%20Array%20of%20Doubled%20Pairs.go)

```go
// @desc see:https://leetcode.com/problems/array-of-doubled-pairs/description/

func canReorderDoubled(arr []int) bool {
	freq := make(map[int]int)
	for _, v := range arr {
		freq[v]++
	}
	if freq[0]%2 != 0 {
		return false
	}
	var keys []int
	for k := range freq {
		keys = append(keys, k)
	}
	sort.Slice(keys, func(i, j int) bool {
		return abs(keys[i]) < abs(keys[j])
	})
	for _, k := range keys {
		if freq[k*2] < freq[k] {
			return false
		}
		freq[k*2] -= freq[k]
	}
	return true
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[954 Array of Doubled Pairs.rs](./954%20Array%20of%20Doubled%20Pairs.rs)

```rust
// @desc see:https://leetcode.com/problems/array-of-doubled-pairs/description/

use std::cmp::Ordering;
use std::collections::HashMap;
use std::collections::hash_map::Entry;

impl Solution {
    fn partition(nums: &mut [i32], pivot: i32) -> (usize, usize) {
        // | less | garbage | unknown | greater |
        //         ^         ^         ^
        //         i         j         k

        let mut i = 0;
        let mut j = 0;
        let mut k = nums.len();

        while j < k {
            let num = nums[j];

            match num.cmp(&pivot) {
                Ordering::Less => {
                    nums[i] = num;
                    i += 1;
                    j += 1;
                }
                Ordering::Equal => j += 1,
                Ordering::Greater => {
                    k -= 1;
                    nums.swap(j, k);
                }
            }
        }

        nums[i..j].fill(pivot);

        (i, k)
    }

    fn remove(counts: &mut HashMap<i32, u32>, key: i32) -> bool {
        match counts.entry(key) {
            Entry::Occupied(entry) => {
                if *entry.get() == 0 {
                    entry.remove();
                } else {
                    *entry.into_mut() -= 1;
                }

                true
            }
            Entry::Vacant(_) => false,
        }
    }

    fn helper(nums: &mut [i32], counts: &mut HashMap<i32, u32>) -> bool {
        nums.sort_unstable();

        for &num in &*nums {
            counts.entry(num).and_modify(|count| *count += 1).or_insert(0);
        }

        for &num in &*nums {
            if Self::remove(counts, num) && !Self::remove(counts, num * 2) {
                return false;
            }
        }

        true
    }

    pub fn can_reorder_doubled(arr: Vec<i32>) -> bool {
        let mut arr = arr;
        let (i, j) = Self::partition(&mut arr, 0);

        if i % 2 == 0 && (j - i) % 2 == 0 && (arr.len() - j).is_multiple_of(2) {
            let (left, rest) = arr.split_at_mut(i);
            let right = &mut rest[j - i..];

            for num in &mut *left {
                *num = -*num;
            }

            let mut counts = HashMap::<_, u32>::with_capacity(left.len().max(right.len()));

            if !Self::helper(left, &mut counts) {
                return false;
            }

            counts.clear();

            Self::helper(right, &mut counts)
        } else {
            false
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #954](https://leetcode.cn/problems/array-of-doubled-pairs/description/) · [LeetCode #954](https://leetcode.com/problems/array-of-doubled-pairs/description/)。
