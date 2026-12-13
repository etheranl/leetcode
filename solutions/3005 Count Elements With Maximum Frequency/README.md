# [3005. 最大频率元素计数 (Count Elements With Maximum Frequency)](https://leetcode.cn/problems/count-elements-with-maximum-frequency/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/count-elements-with-maximum-frequency/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-elements-with-maximum-frequency/description/) | 源码：[JavaScript](./3005%20Count%20Elements%20With%20Maximum%20Frequency.js) · [Go](./3005%20Count%20Elements%20With%20Maximum%20Frequency.go) · [Rust](./3005%20Count%20Elements%20With%20Maximum%20Frequency.rs)

## 题目描述

<p>给你一个由 <strong>正整数 </strong>组成的数组 <code>nums</code> 。</p>

<p>返回数组 <code>nums</code> 中所有具有 <strong>最大 </strong>频率的元素的 <strong>总频率 </strong>。</p>

<p>元素的 <strong>频率 </strong>是指该元素在数组中出现的次数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,2,3,1,4]
<strong>输出：</strong>4
<strong>解释：</strong>元素 1 和 2 的频率为 2 ，是数组中的最大频率。
因此具有最大频率的元素在数组中的数量是 4 。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,3,4,5]
<strong>输出：</strong>5
<strong>解释：</strong>数组中的所有元素的频率都为 1 ，是最大频率。
因此具有最大频率的元素在数组中的数量是 5 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> $n \le 100$，统计频次后按定义求和即可。需要的是「达到最高频次的那些元素的频次之和」，而非这样的元素种类数。
>
> 先得到每个值的出现次数，再取最大值 $mx$，最后把所有等于 $mx$ 的次数相加。
>
> 一次计数、一次扫描最大值即可，哈希表或数组均可。

我们可以用一个哈希表或数组 $\textit{cnt}$ 记录每个元素出现的次数。

然后我们遍历 $\textit{cnt}$，找到出现次数最多的元素，记其出现次数为 $mx$，累加出现次数等于 $mx$ 的元素的出现次数，即为答案。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> $n \le 100$, so counting frequencies and summing is enough. The required quantity is the sum of those maximum frequencies, not the number of distinct values that attain them.
>
> After the counts are known we take $mx$ and add every count equal to $mx$.
>
> One counting pass and one scan of the values suffice.

We can use a hash table or array $\textit{cnt}$ to record the occurrence of each element.

Then we traverse $\textit{cnt}$ to find the element with the most occurrences, and let its occurrence be $mx$. We sum up the occurrences of elements that appear $mx$ times, which is the answer.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["用计数数组 cnt 统计每个元素出现次数"]
    A --> B["遍历 cnt，维护最高频次 mx 与累计和 ans"]
    B --> C{"x 大于 mx?"}
    C -->|"是"| D["重置 mx=x，ans=x"]
    C -->|"否"| E{"x = mx?"}
    E -->|"是"| F["ans 累加 x"]
    E -->|"否"| G{"遍历完 cnt?"}
    D --> G
    F --> G
    G -->|"否"| B
    G -->|"是"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3005 Count Elements With Maximum Frequency.js](./3005%20Count%20Elements%20With%20Maximum%20Frequency.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-elements-with-maximum-frequency/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var maxFrequencyElements = function (nums) {
    const cnt = new Array(101).fill(0);
    for (const x of nums) {
        ++cnt[x];
    }
    let [ans, mx] = [0, -1];
    for (const x of cnt) {
        if (mx < x) {
            mx = x;
            ans = x;
        } else if (mx === x) {
            ans += x;
        }
    }
    return ans;
};
```

### Go

> 源码：[3005 Count Elements With Maximum Frequency.go](./3005%20Count%20Elements%20With%20Maximum%20Frequency.go)

```go
// @desc see:https://leetcode.com/problems/count-elements-with-maximum-frequency/description/

func maxFrequencyElements(nums []int) (ans int) {
	cnt := [101]int{}
	for _, x := range nums {
		cnt[x]++
	}
	mx := -1
	for _, x := range cnt {
		if mx < x {
			mx, ans = x, x
		} else if mx == x {
			ans += x
		}
	}
	return
}
```

### Rust

> 源码：[3005 Count Elements With Maximum Frequency.rs](./3005%20Count%20Elements%20With%20Maximum%20Frequency.rs)

```rust
// @desc see:https://leetcode.com/problems/count-elements-with-maximum-frequency/description/

impl Solution {
    pub fn max_frequency_elements(nums: Vec<i32>) -> i32 {
        let mut cnt = [0; 101];
        for &x in &nums {
            cnt[x as usize] += 1;
        }
        let mut ans = 0;
        let mut mx = -1;
        for &x in &cnt {
            if mx < x {
                mx = x;
                ans = x;
            } else if mx == x {
                ans += x;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3005](https://leetcode.cn/problems/count-elements-with-maximum-frequency/description/) · [LeetCode #3005](https://leetcode.com/problems/count-elements-with-maximum-frequency/description/)。
