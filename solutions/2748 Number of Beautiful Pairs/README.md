# [2748. 美丽下标对的数目 (Number of Beautiful Pairs)](https://leetcode.cn/problems/number-of-beautiful-pairs/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`数学`、`计数`、`数论`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-beautiful-pairs/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-beautiful-pairs/description/) | 源码：[JavaScript](./2748%20Number%20of%20Beautiful%20Pairs.js) · [Go](./2748%20Number%20of%20Beautiful%20Pairs.go) · [Rust](./2748%20Number%20of%20Beautiful%20Pairs.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的整数数组 <code>nums</code> 。如果下标对 <code>i</code>、<code>j</code> 满足 <code>0 ≤ i &lt; j &lt; nums.length</code> ，如果&nbsp;<code>nums[i]</code> 的 <strong>第一个数字</strong> 和 <code>nums[j]</code> 的 <strong>最后一个数字</strong> <strong>互质</strong> ，则认为 <code>nums[i]</code> 和 <code>nums[j]</code> 是一组 <strong>美丽下标对</strong> 。</p>

<p>返回 <code>nums</code> 中 <strong>美丽下标对</strong> 的总数目。</p>

<p>对于两个整数 <code>x</code> 和 <code>y</code> ，如果不存在大于 1 的整数可以整除它们，则认为 <code>x</code> 和 <code>y</code> <strong>互质</strong> 。换而言之，如果 <code>gcd(x, y) == 1</code> ，则认为 <code>x</code> 和 <code>y</code> 互质，其中 <code>gcd(x, y)</code> 是 <code>x</code> 和 <code>y</code>&nbsp;的&nbsp;<strong>最大公因数</strong> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [2,5,1,4]
<strong>输出：</strong>5
<strong>解释：</strong>nums 中共有 5 组美丽下标对：
i = 0 和 j = 1 ：nums[0] 的第一个数字是 2 ，nums[1] 的最后一个数字是 5 。2 和 5 互质，因此 gcd(2,5) == 1 。
i = 0 和 j = 2 ：nums[0] 的第一个数字是 2 ，nums[2] 的最后一个数字是 1 。2 和 1 互质，因此 gcd(2,1) == 1 。
i = 1 和 j = 2 ：nums[1] 的第一个数字是 5 ，nums[2] 的最后一个数字是 1 。5 和 1 互质，因此 gcd(5,1) == 1 。
i = 1 和 j = 3 ：nums[1] 的第一个数字是 5 ，nums[3] 的最后一个数字是 4 。5 和 4 互质，因此 gcd(5,4) == 1 。
i = 2 和 j = 3 ：nums[2] 的第一个数字是 1 ，nums[3] 的最后一个数字是 4 。1 和 4 互质，因此 gcd(1,4) == 1 。
因此，返回 5 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [11,21,12]
<strong>输出：</strong>2
<strong>解释：</strong>共有 2 组美丽下标对：
i = 0 和 j = 1 ：nums[0] 的第一个数字是 1 ，nums[1] 的最后一个数字是 1 。gcd(1,1) == 1 。
i = 0 和 j = 2 ：nums[0] 的第一个数字是 1 ，nums[2] 的最后一个数字是 2 。gcd(1,2) == 1 。
因此，返回 2 。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 9999</code></li>
	<li><code>nums[i] % 10 != 0</code></li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> 统计满足首位与末位互质的下标对。双重循环在 $n\le 100$ 下可通过，但对每个左端点重复取首位。
>
> 从左到右扫描：用长度为 $10$ 的计数器记录已经出现过的首位，对当前数的末位枚举 $0..9$ 中与之互质的计数并累加，再把当前首位写入计数器。

我们可以用一个长度为 $10$ 的数组 $\textit{cnt}$ 来记录每个数字的第一个数字出现的次数。

遍历数组 $\textit{nums}$，对于每个数字 $x$，我们枚举 $0$ 到 $9$ 的每个数字 $y$，如果 $\textit{cnt}[y]$ 不为 $0$ 且 $\textit{gcd}(x b\mod 10, y) = 1$，则答案加上 $\textit{cnt}[y]$。然后，我们将 $x$ 的第一个数字出现的次数加 $1$。

遍历结束后，返回答案即可。

时间复杂度 $O(n(k + \log M))$，空间复杂度 $O(k + \log M)$。其中 $n$ 为数组 $\textit{nums}$ 的长度，而 $k$ 和 $M$ 分别表示数组 $\textit{nums}$ 中的数字的种类以及最大值。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> Count index pairs whose first and last digits are coprime. A double loop is acceptable for $n\le 100$, but it rereads every left first digit.
>
> Scan left to right. A length-$10$ counter stores first digits already seen. For the current last digit, add the counts of coprime first digits, then increment the current first digit.

We can use an array $\textit{cnt}$ of length $10$ to record the count of the first digit of each number.

Iterate through the array $\textit{nums}$. For each number $x$, we enumerate each digit $y$ from $0$ to $9$. If $\textit{cnt}[y]$ is not $0$ and $\textit{gcd}(x \mod 10, y) = 1$, then the answer is incremented by $\textit{cnt}[y]$. Then, we increment the count of the first digit of $x$ by $1$.

After the iteration, return the answer.

The time complexity is $O(n(k + \log M))$, and the space complexity is $O(k + \log M)$, where $n$ is the length of the array $\textit{nums}$, while $k$ and $M$ respectively represent the number of distinct numbers and the maximum value in the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数数组 nums"]) --> A["初始化首位频次数组 cnt[10] 与 ans = 0"]
    A --> B["遍历元素 x，枚举首位 y ∈ 0..9"]
    B --> C{"cnt[y] 大于 0 且 gcd(x % 10, y) == 1?"}
    C -->|"是"| D["累加 ans += cnt[y]"]
    C -->|"否"| E["循环除以 10 提取 x 的最高位数字"]
    D --> E
    E --> F["将 x 的最高位记入 cnt"]
    F --> G{"是否遍历完 nums?"}
    G -->|"否"| B
    G -->|"是"| Z(["返回美丽下标对数目 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2748 Number of Beautiful Pairs.js](./2748%20Number%20of%20Beautiful%20Pairs.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-beautiful-pairs/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function countBeautifulPairs(nums) {
    const cnt = Array(10).fill(0);
    let ans = 0;
    for (let x of nums){
        for(let y = 0; y < 10; ++y){
            if (cnt[y] > 0 && gcd(x % 10, y) === 1) {
                ans += cnt[y];
            }
        }
        while(x > 9){
            x = Math.floor(x / 10);
        }
        ++cnt[x];
    }
    return ans;
}
function gcd(a, b) {
    if (b === 0) {
        return a;
    }
    return gcd(b, a % b);
}
```

### Go

> 源码：[2748 Number of Beautiful Pairs.go](./2748%20Number%20of%20Beautiful%20Pairs.go)

```go
// @desc see:https://leetcode.com/problems/number-of-beautiful-pairs/description/

func countBeautifulPairs(nums []int) (ans int) {
	cnt := [10]int{}
	for _, x := range nums {
		for y := 0; y < 10; y++ {
			if cnt[y] > 0 && gcd(x%10, y) == 1 {
				ans += cnt[y]
			}
		}
		for x > 9 {
			x /= 10
		}
		cnt[x]++
	}
	return
}

func gcd(a, b int) int {
	if b == 0 {
		return a
	}
	return gcd(b, a%b)
}
```

### Rust

> 源码：[2748 Number of Beautiful Pairs.rs](./2748%20Number%20of%20Beautiful%20Pairs.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-beautiful-pairs/description/

impl Solution {
    pub fn count_beautiful_pairs(nums: Vec<i32>) -> i32 {
        let mut result = 0;
        let mut counts = [0; 10];

        (0..).zip(nums).for_each(|(i, num)| {
            let mut num = num.cast_unsigned();
            let last = num % 10;

            while num >= 10 {
                num /= 10;
            }

            result += match last {
                1 => i,
                2 | 4 | 8 => counts[1] + counts[3] + counts[5] + counts[7] + counts[9],
                3 | 9 => i - counts[3] - counts[6] - counts[9],
                5 => i - counts[5],
                6 => counts[1] + counts[5] + counts[7],
                _ => i - counts[7],
            };

            counts[num as usize] += 1;
        });

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2748](https://leetcode.cn/problems/number-of-beautiful-pairs/description/) · [LeetCode #2748](https://leetcode.com/problems/number-of-beautiful-pairs/description/)。
