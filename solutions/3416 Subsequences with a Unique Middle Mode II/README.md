# [3416. 唯一中间众数子序列 II (Subsequences with a Unique Middle Mode II) 🔒](https://leetcode.cn/problems/subsequences-with-a-unique-middle-mode-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`数学`、`组合数学`
>
> [力扣中文题面](https://leetcode.cn/problems/subsequences-with-a-unique-middle-mode-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/subsequences-with-a-unique-middle-mode-ii/description/) | 源码：[JavaScript](./3416%20Subsequences%20with%20a%20Unique%20Middle%20Mode%20II.js) · [Go](./3416%20Subsequences%20with%20a%20Unique%20Middle%20Mode%20II.go) · [Rust](./3416%20Subsequences%20with%20a%20Unique%20Middle%20Mode%20II.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>nums</code>&nbsp;，请你求出&nbsp;<code>nums</code>&nbsp;中大小为 5 的 <span data-keyword="subsequence-array">子序列</span> 的数目，它是 <strong>唯一中间众数序列</strong>&nbsp;。</p>

<p>由于答案可能很大，请你将答案对&nbsp;<code>10<sup>9</sup> + 7</code>&nbsp;<strong>取余</strong>&nbsp;后返回。</p>

<p><strong>众数</strong>&nbsp;指的是一个数字序列中出现次数 <strong>最多</strong>&nbsp;的元素。</p>

<p>如果一个数字序列众数只有一个，我们称这个序列有 <strong>唯一众数</strong>&nbsp;。</p>

<p>一个大小为 5 的数字序列&nbsp;<code>seq</code>&nbsp;，如果它中间的数字（<code>seq[2]</code>）是唯一众数，那么称它是&nbsp;<strong>唯一中间众数</strong>&nbsp;序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,1,1,1,1,1]</span></p>

<p><span class="example-io"><b>输出：</b>6</span></p>

<p><strong>解释：</strong></p>

<p><code>[1, 1, 1, 1, 1]</code>&nbsp;是唯一长度为 5 的子序列。1 是它的唯一中间众数。有 6 个这样的子序列，所以返回 6 。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,2,2,3,3,4]</span></p>

<p><span class="example-io"><b>输出：</b>4</span></p>

<p><b>解释：</b></p>

<p><code>[1, 2, 2, 3, 4]</code> 和&nbsp;<code>[1, 2, 3, 3, 4]</code>&nbsp;都有唯一中间众数，因为子序列中下标为 2 的元素在子序列中出现次数最多。<code>[1, 2, 2, 3, 3]</code>&nbsp;没有唯一中间众数，因为&nbsp;2 和 3 都出现了两次。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [0,1,2,3,4,5,6,7,8]</span></p>

<p><span class="example-io"><b>输出：</b>0</span></p>

<p><strong>解释：</strong></p>

<p>没有长度为 5 的唯一中间众数子序列。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>5 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code><font face="monospace">-10<sup>9</sup> &lt;= nums[i] &lt;= 10<sup>9</sup></font></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 统计长度为 $5$ 的子序列中，中位数位置上的众数唯一的个数。 $n\le 10^5$，不能枚举 $C(n,5)$。
>
> 五个位置里，中间那个值必须严格比其余值出现得更多。把每个可能的中心下标 $i$ 固定后，问题变成左右各选两个下标的计数。
>
> 用左右频率表维护每种值的出现次数，按「中心值出现 $3/4/5$ 次」以及左右是否引入其它高频值分类，容斥或补集减去中心众数不唯一的方案。扫描 $i$ 时左右指针各走一遍，总时间接近线性对数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We count length-$5$ subsequences whose middle value is a unique mode. $n\le 10^5$ rules out enumerating $C(n,5)$.
>
> The middle of the five positions must occur strictly more often than every other value. Fixing the center index $i$ reduces the task to choosing two indices on each side.
>
> Frequency maps on the left and right classify cases by how often the center value appears ($3/4/5$) and whether another value ties it. Inclusion or a complement subtracts the invalid ones. A single scan of $i$ keeps the cost near linearithmic.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["离散化元素并初始化左右频次表"]
    A --> B["向右移动中心下标 i 并更新左右元素频次"]
    B --> C["用左右各选 2 个的总数作基准方案"]
    C --> D["减掉中心值无重复或存在并列/更高频值的方案"]
    D --> E["结果累加并对 1000000007 取模"]
    E --> Z(["返回唯一中间众数子序列数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3416 Subsequences with a Unique Middle Mode II.js](./3416%20Subsequences%20with%20a%20Unique%20Middle%20Mode%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/subsequences-with-a-unique-middle-mode-ii/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var subsequencesWithMiddleMode = function(nums) {
  const MOD = 1e9 + 7;
  const HALF = (MOD + 1) / 2;
  const [compressedNums, uniqueCount] = compress(nums);
  const totalCounts = new Array(uniqueCount).fill(0);
  compressedNums.forEach(id => totalCounts[id]++);

  const result = countValid(compressedNums, totalCounts, true);
  compressedNums.reverse();

  return add(result, countValid(compressedNums, totalCounts, false));

  function mul(x, y) {
    return Number((BigInt(x) * BigInt(y)) % BigInt(MOD));
  }

  function add(x, y) {
    return (x + y) % MOD;
  }

  function sub(x, y) {
    return (x - y + MOD) % MOD;
  }

  function choose2(n) {
    return mul(mul(n, n - 1), HALF);
  }

  function compress(arr) {
    const valueMap = new Map();
    let nextId = 0;
    arr.forEach(val => !valueMap.has(val) && valueMap.set(val, nextId++));
    return [arr.map(val => valueMap.get(val)), nextId];
  }

  function countValid(sequence, counts, includeEqual) {
    const length = sequence.length;
    const seenCounts = new Array(uniqueCount).fill(0);
    let result = 0;
    let squareSum = 0;
    let weightedSum = 0;
    let weightedSquareSum = 0;

    counts.forEach(count => squareSum = add(squareSum, mul(count, count)));

    for (let pos = 0; pos < length; pos++) {
      const valueId = sequence[pos];
      let remaining = counts[valueId] - seenCounts[valueId];
      const newSquareSum = sub(squareSum, mul(remaining, remaining));
      const newWeightedSum = sub(weightedSum, mul(remaining, seenCounts[valueId]));
      const newWeightedSquareSum = sub(
        weightedSquareSum,
        mul(mul(remaining, remaining), seenCounts[valueId])
      );
      const suffixSize = length - pos - remaining;
      const prefixSize = pos - seenCounts[valueId];

      let contribution = mul(sub(mul(suffixSize, suffixSize), newSquareSum), prefixSize);
      contribution = sub(contribution, mul(mul(2, suffixSize), newWeightedSum));
      contribution = add(contribution, mul(2, newWeightedSquareSum));
      contribution = mul(contribution, mul(seenCounts[valueId], HALF));
      result = add(result, contribution);
      result = add(result, mul(choose2(seenCounts[valueId]), choose2(suffixSize)));

      remaining--;
      result = add(result, mul(choose2(seenCounts[valueId]), mul(remaining, suffixSize)));

      if (includeEqual) {
        result = add(result, mul(mul(seenCounts[valueId], prefixSize), mul(remaining, suffixSize)));
        result = add(result, mul(choose2(seenCounts[valueId]), choose2(remaining)));
      }

      seenCounts[valueId]++;
      squareSum = add(newSquareSum, mul(remaining, remaining));
      weightedSum = add(newWeightedSum, mul(remaining, seenCounts[valueId]));
      weightedSquareSum = add(
        newWeightedSquareSum,
        mul(mul(remaining, remaining), seenCounts[valueId])
      );
    }

    return result;
  }
};
```

### Go

> 源码：[3416 Subsequences with a Unique Middle Mode II.go](./3416%20Subsequences%20with%20a%20Unique%20Middle%20Mode%20II.go)

```go
// @desc see:https://leetcode.com/problems/subsequences-with-a-unique-middle-mode-ii/description/

func subsequencesWithMiddleMode(nums []int) int {
	const mod = 1_000_000_007
	const half = (mod + 1) / 2

	mul := func(x, y int) int {
		return int(int64(x) * int64(y) % mod)
	}
	add := func(x, y int) int {
		return (x + y) % mod
	}
	sub := func(x, y int) int {
		return (x - y + mod) % mod
	}
	choose2 := func(n int) int {
		return mul(mul(n, n-1), half)
	}

	valueMap := make(map[int]int)
	compressed := make([]int, len(nums))
	uniqueCount := 0
	for i, val := range nums {
		id, ok := valueMap[val]
		if !ok {
			id = uniqueCount
			valueMap[val] = id
			uniqueCount++
		}
		compressed[i] = id
	}

	totalCounts := make([]int, uniqueCount)
	for _, id := range compressed {
		totalCounts[id]++
	}

	countValid := func(sequence []int, counts []int, includeEqual bool) int {
		length := len(sequence)
		seenCounts := make([]int, uniqueCount)
		result := 0
		squareSum := 0
		weightedSum := 0
		weightedSquareSum := 0

		for _, cnt := range counts {
			squareSum = add(squareSum, mul(cnt, cnt))
		}

		for pos := 0; pos < length; pos++ {
			valueID := sequence[pos]
			remaining := counts[valueID] - seenCounts[valueID]
			newSquareSum := sub(squareSum, mul(remaining, remaining))
			newWeightedSum := sub(weightedSum, mul(remaining, seenCounts[valueID]))
			newWeightedSquareSum := sub(
				weightedSquareSum,
				mul(mul(remaining, remaining), seenCounts[valueID]),
			)
			suffixSize := length - pos - remaining
			prefixSize := pos - seenCounts[valueID]

			contribution := mul(sub(mul(suffixSize, suffixSize), newSquareSum), prefixSize)
			contribution = sub(contribution, mul(mul(2, suffixSize), newWeightedSum))
			contribution = add(contribution, mul(2, newWeightedSquareSum))
			contribution = mul(contribution, mul(seenCounts[valueID], half))
			result = add(result, contribution)
			result = add(result, mul(choose2(seenCounts[valueID]), choose2(suffixSize)))

			remaining--
			result = add(result, mul(choose2(seenCounts[valueID]), mul(remaining, suffixSize)))

			if includeEqual {
				result = add(result, mul(mul(seenCounts[valueID], prefixSize), mul(remaining, suffixSize)))
				result = add(result, mul(choose2(seenCounts[valueID]), choose2(remaining)))
			}

			seenCounts[valueID]++
			squareSum = add(newSquareSum, mul(remaining, remaining))
			weightedSum = add(newWeightedSum, mul(remaining, seenCounts[valueID]))
			weightedSquareSum = add(
				newWeightedSquareSum,
				mul(mul(remaining, remaining), seenCounts[valueID]),
			)
		}
		return result
	}

	res := countValid(compressed, totalCounts, true)
	for l, r := 0, len(compressed)-1; l < r; l, r = l+1, r-1 {
		compressed[l], compressed[r] = compressed[r], compressed[l]
	}
	return add(res, countValid(compressed, totalCounts, false))
}
```

### Rust

> 源码：[3416 Subsequences with a Unique Middle Mode II.rs](./3416%20Subsequences%20with%20a%20Unique%20Middle%20Mode%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/subsequences-with-a-unique-middle-mode-ii/description/

use std::collections::HashMap;

impl Solution {
    pub fn subsequences_with_middle_mode(nums: Vec<i32>) -> i32 {
        const MOD: i64 = 1_000_000_007;
        const HALF: i64 = (MOD + 1) / 2;

        #[inline]
        fn add(x: i64, y: i64) -> i64 {
            (x + y) % MOD
        }
        #[inline]
        fn sub(x: i64, y: i64) -> i64 {
            (x - y + MOD) % MOD
        }
        #[inline]
        fn mul(x: i64, y: i64) -> i64 {
            (x * y) % MOD
        }
        #[inline]
        fn choose2(n: i64) -> i64 {
            mul(mul(n, n - 1), HALF)
        }

        let mut value_map: HashMap<i32, usize> = HashMap::new();
        let mut compressed = Vec::with_capacity(nums.len());
        for &val in &nums {
            let next_id = value_map.len();
            let id = *value_map.entry(val).or_insert(next_id);
            compressed.push(id);
        }
        let unique_count = value_map.len();
        let mut total_counts = vec![0i64; unique_count];
        for &id in &compressed {
            total_counts[id] += 1;
        }

        let count_valid = |sequence: &[usize], include_equal: bool| -> i64 {
            let length = sequence.len() as i64;
            let mut seen_counts = vec![0i64; unique_count];
            let mut result = 0i64;
            let mut square_sum = 0i64;
            let mut weighted_sum = 0i64;
            let mut weighted_square_sum = 0i64;

            for &c in &total_counts {
                square_sum = add(square_sum, mul(c, c));
            }

            for (pos_u, &value_id) in sequence.iter().enumerate() {
                let pos = pos_u as i64;
                let seen = seen_counts[value_id];
                let mut remaining = total_counts[value_id] - seen;
                let new_square_sum = sub(square_sum, mul(remaining, remaining));
                let new_weighted_sum = sub(weighted_sum, mul(remaining, seen));
                let new_weighted_square_sum =
                    sub(weighted_square_sum, mul(mul(remaining, remaining), seen));
                let suffix_size = (length - pos - remaining).rem_euclid(MOD);
                let prefix_size = (pos - seen).rem_euclid(MOD);

                let mut contribution = mul(sub(mul(suffix_size, suffix_size), new_square_sum), prefix_size);
                contribution = sub(contribution, mul(mul(2, suffix_size), new_weighted_sum));
                contribution = add(contribution, mul(2, new_weighted_square_sum));
                contribution = mul(contribution, mul(seen, HALF));
                result = add(result, contribution);
                result = add(result, mul(choose2(seen), choose2(suffix_size)));

                remaining -= 1;
                result = add(result, mul(choose2(seen), mul(remaining, suffix_size)));

                if include_equal {
                    result = add(result, mul(mul(seen, prefix_size), mul(remaining, suffix_size)));
                    result = add(result, mul(choose2(seen), choose2(remaining)));
                }

                let new_seen = seen + 1;
                seen_counts[value_id] = new_seen;
                square_sum = add(new_square_sum, mul(remaining, remaining));
                weighted_sum = add(new_weighted_sum, mul(remaining, new_seen));
                weighted_square_sum = add(
                    new_weighted_square_sum,
                    mul(mul(remaining, remaining), new_seen),
                );
            }

            result
        };

        let res1 = count_valid(&compressed, true);
        compressed.reverse();
        let res2 = count_valid(&compressed, false);
        add(res1, res2) as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #3416](https://leetcode.cn/problems/subsequences-with-a-unique-middle-mode-ii/description/) · [LeetCode #3416](https://leetcode.com/problems/subsequences-with-a-unique-middle-mode-ii/description/)。
