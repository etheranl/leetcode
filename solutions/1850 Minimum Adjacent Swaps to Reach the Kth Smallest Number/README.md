# [1850. 邻位交换的最小次数 (Minimum Adjacent Swaps to Reach the Kth Smallest Number)](https://leetcode.cn/problems/minimum-adjacent-swaps-to-reach-the-kth-smallest-number/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`双指针`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-adjacent-swaps-to-reach-the-kth-smallest-number/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-adjacent-swaps-to-reach-the-kth-smallest-number/description/) | 源码：[JavaScript](./1850%20Minimum%20Adjacent%20Swaps%20to%20Reach%20the%20Kth%20Smallest%20Number.js) · [Go](./1850%20Minimum%20Adjacent%20Swaps%20to%20Reach%20the%20Kth%20Smallest%20Number.go) · [Rust](./1850%20Minimum%20Adjacent%20Swaps%20to%20Reach%20the%20Kth%20Smallest%20Number.rs)

## 题目描述

<p>给你一个表示大整数的字符串 <code>num</code> ，和一个整数 <code>k</code> 。</p>

<p>如果某个整数是 <code>num</code> 中各位数字的一个 <strong>排列</strong> 且它的 <strong>值大于</strong> <code>num</code> ，则称这个整数为 <strong>妙数</strong> 。可能存在很多妙数，但是只需要关注 <strong>值最小</strong> 的那些。</p>

<ul>
	<li>例如，<code>num = "5489355142"</code> ：
    <ul>
    	<li>第 1 个最小妙数是 <code>"5489355214"</code></li>
    	<li>第 2 个最小妙数是 <code>"5489355241"</code></li>
    	<li>第 3 个最小妙数是 <code>"5489355412"</code></li>
    	<li>第 4 个最小妙数是 <code>"5489355421"</code></li>
    </ul>
    </li>
</ul>

<p>返回要得到第 <code>k</code> 个 <strong>最小妙数</strong> 需要对 <code>num</code> 执行的 <strong>相邻位数字交换的最小次数</strong> 。</p>

<p>测试用例是按存在第 <code>k</code> 个最小妙数而生成的。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>num = "5489355142", k = 4
<strong>输出：</strong>2
<strong>解释：</strong>第 4 个最小妙数是 "5489355421" ，要想得到这个数字：
- 交换下标 7 和下标 8 对应的位："5489355<strong>14</strong>2" -&gt; "5489355<strong>41</strong>2"
- 交换下标 8 和下标 9 对应的位："54893554<strong>12</strong>" -&gt; "54893554<strong>21</strong>"
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>num = "11112", k = 4
<strong>输出：</strong>4
<strong>解释：</strong>第 4 个最小妙数是 "21111" ，要想得到这个数字：
- 交换下标 3 和下标 4 对应的位："111<strong>12</strong>" -&gt; "111<strong>21</strong>"
- 交换下标 2 和下标 3 对应的位："11<strong>12</strong>1" -&gt; "11<strong>21</strong>1"
- 交换下标 1 和下标 2 对应的位："1<strong>12</strong>11" -&gt; "1<strong>21</strong>11"
- 交换下标 0 和下标 1 对应的位："<strong>12</strong>111" -&gt; "<strong>21</strong>111"
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>num = "00123", k = 1
<strong>输出：</strong>1
<strong>解释：</strong>第 1 个最小妙数是 "00132" ，要想得到这个数字：
- 交换下标 3 和下标 4 对应的位："001<strong>23</strong>" -&gt; "001<strong>32</strong>"
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= num.length &lt;= 1000</code></li>
	<li><code>1 &lt;= k &lt;= 1000</code></li>
	<li><code>num</code> 仅由数字组成</li>
</ul>

## 解题思路（中文）

### 方法一：求下一个排列 + 逆序对

> **思考**
>
> 先得到第 $k$ 个下一排列，再问原串用相邻交换变成它的最少次数。数字可重复，不能把位置一一对应成置换后再随意交换。
>
> 调用 $k$ 次下一排列得到目标 $s$。把原串每个数字的出现下标按顺序记下来，再按 $s$ 从左到右贪心取同数字的下一个下标，得到一个排列。相邻交换次数等于该排列的逆序对数。

我们可以调用 $k$ 次 `next_permutation` 函数，得到第 $k$ 个最小妙数 $s$。

接下来，我们只需要计算 $\textit{num}$ 需要经过多少次交换才能变成 $s$ 即可。

我们先考虑一个简单的情况，即 $\textit{num}$ 中的数字都不相同。在这种情况下，我们可以直接把 $\textit{num}$ 中的数字字符映射为下标。例如 $\textit{num}$ 等于 `"54893"`，而 $s$ 等于 `"98345"`。我们将 $\textit{num}$ 中的每个数字映射为下标，即：

$$
\begin{aligned}
\textit{num}[0] &= 5 &\rightarrow& \quad 0 \\
\textit{num}[1] &= 4 &\rightarrow& \quad 1 \\
\textit{num}[2] &= 8 &\rightarrow& \quad 2 \\
\textit{num}[3] &= 9 &\rightarrow& \quad 3 \\
\textit{num}[4] &= 3 &\rightarrow& \quad 4 \\
\end{aligned}
$$

那么 $s$ 中的每个数字映射为下标，就是 `"32410"`。这样，将 $\textit{num}$ 变成 $s$ 所需要的交换次数，就等于 $s$ 映射后的下标数组的逆序对数。

如果 $\textit{num}$ 中存在相同的数字，那么我们可以使用一个数组 $d$ 来记录每个数字出现的下标，其中 $d[i]$ 表示数字 $i$ 出现的下标列表。为了使得交换次数尽可能少，在将 $s$ 映射为下标数组时，我们只需要按顺序贪心地选择 $d$ 中对应数字的下标即可。

最后，我们可以直接使用双重循环来计算逆序对数，也可以使用树状数组来优化。

时间复杂度 $O(n(k + n))$，空间复杂度 $O(n)$。其中 $n$ 是 $\textit{num}$ 的长度。

## Solution Explanation (English)

### Solution 1: Find Next Permutation + Inversion Pairs

> **Thinking**
>
> We first obtain the $k$-th next permutation, then ask how many adjacent swaps turn the original string into it. Repeated digits mean we cannot treat positions as an arbitrary permutation.
>
> Apply next-permutation $k$ times to get $s$. Record the original indices of each digit in order, then assign them greedily while reading $s$. The number of adjacent swaps equals the number of inversions of that index sequence.

We can call the `next_permutation` function $k$ times to get the $k$th smallest permutation $s$.

Next, we just need to calculate how many swaps are needed for $\textit{num}$ to become $s$.

Let's first consider a simple situation where all the digits in $\textit{num}$ are different. In this case, we can directly map the digit characters in $\textit{num}$ to indices. For example, if $\textit{num}$ is `"54893"` and $s$ is `"98345"`. We map each digit in $\textit{num}$ to an index, that is:

$$
\begin{aligned}
\textit{num}[0] &= 5 &\rightarrow& \quad 0 \\
\textit{num}[1] &= 4 &\rightarrow& \quad 1 \\
\textit{num}[2] &= 8 &\rightarrow& \quad 2 \\
\textit{num}[3] &= 9 &\rightarrow& \quad 3 \\
\textit{num}[4] &= 3 &\rightarrow& \quad 4 \\
\end{aligned}
$$

Then, mapping each digit in $s$ to an index results in `"32410"`. In this way, the number of swaps needed to change $\textit{num}$ to $s$ is equal to the number of inversion pairs in the index array after $s$ is mapped.

If there are identical digits in $\textit{num}$, we can use an array $d$ to record the indices where each digit appears, where $d[i]$ represents the list of indices where the digit $i$ appears. To minimize the number of swaps, when mapping $s$ to an index array, we only need to greedily select the index of the corresponding digit in $d$ in order.

Finally, we can directly use a double loop to calculate the number of inversion pairs, or we can optimize it with a Binary Indexed Tree.

The time complexity is $O(n(k + n))$, and the space complexity is $O(n)$, where $n$ is the length of $\textit{num}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 num 与 k"]) --> A["连续执行 k 次 nextPermutation 得目标串 s"]
    A --> B["记录原串每个数字 0..9 的下标队列"]
    B --> C["按目标串 s 从左到右贪心匹配原下标生成排列"]
    C --> D["统计该下标排列中的逆序对总数"]
    D --> Z(["返回最少邻位交换次数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1850 Minimum Adjacent Swaps to Reach the Kth Smallest Number.js](./1850%20Minimum%20Adjacent%20Swaps%20to%20Reach%20the%20Kth%20Smallest%20Number.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-adjacent-swaps-to-reach-the-kth-smallest-number/description/
 */

/**
 * @param {string} num
 * @param {number} k
 * @return {number}
 */
function getMinSwaps(num, k) {
    const n = num.length;
    const s = num.split('');
    for(let i = 0; i < k; ++i){
        nextPermutation(s);
    }
    const d = Array.from({
        length: 10
    }, ()=>[]);
    for(let i = 0; i < n; ++i){
        d[+num[i]].push(i);
    }
    const idx = Array(10).fill(0);
    const arr = [];
    for(let i = 0; i < n; ++i){
        arr.push(d[+s[i]][idx[+s[i]]++]);
    }
    let ans = 0;
    for(let i = 0; i < n; ++i){
        for(let j = 0; j < i; ++j){
            if (arr[j] > arr[i]) {
                ans++;
            }
        }
    }
    return ans;
}
function nextPermutation(nums) {
    const n = nums.length;
    let i = n - 2;
    while(i >= 0 && nums[i] >= nums[i + 1]){
        i--;
    }
    if (i < 0) {
        return false;
    }
    let j = n - 1;
    while(j >= 0 && nums[i] >= nums[j]){
        j--;
    }
    [nums[i], nums[j]] = [
        nums[j],
        nums[i]
    ];
    for(i = i + 1, j = n - 1; i < j; ++i, --j){
        [nums[i], nums[j]] = [
            nums[j],
            nums[i]
        ];
    }
    return true;
}
```

### Go

> 源码：[1850 Minimum Adjacent Swaps to Reach the Kth Smallest Number.go](./1850%20Minimum%20Adjacent%20Swaps%20to%20Reach%20the%20Kth%20Smallest%20Number.go)

```go
// @desc see:https://leetcode.com/problems/minimum-adjacent-swaps-to-reach-the-kth-smallest-number/description/

func getMinSwaps(num string, k int) (ans int) {
	s := []byte(num)
	for ; k > 0; k-- {
		nextPermutation(s)
	}
	d := [10][]int{}
	for i, c := range num {
		j := int(c - '0')
		d[j] = append(d[j], i)
	}
	idx := [10]int{}
	n := len(s)
	arr := make([]int, n)
	for i, c := range s {
		j := int(c - '0')
		arr[i] = d[j][idx[j]]
		idx[j]++
	}
	for i := 0; i < n; i++ {
		for j := 0; j < i; j++ {
			if arr[j] > arr[i] {
				ans++
			}
		}
	}
	return
}

func nextPermutation(nums []byte) bool {
	n := len(nums)
	i := n - 2
	for i >= 0 && nums[i] >= nums[i+1] {
		i--
	}
	if i < 0 {
		return false
	}
	j := n - 1
	for j >= 0 && nums[j] <= nums[i] {
		j--
	}
	nums[i], nums[j] = nums[j], nums[i]
	for i, j = i+1, n-1; i < j; i, j = i+1, j-1 {
		nums[i], nums[j] = nums[j], nums[i]
	}
	return true
}
```

### Rust

> 源码：[1850 Minimum Adjacent Swaps to Reach the Kth Smallest Number.rs](./1850%20Minimum%20Adjacent%20Swaps%20to%20Reach%20the%20Kth%20Smallest%20Number.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-adjacent-swaps-to-reach-the-kth-smallest-number/description/

impl Solution {
    pub fn get_min_swaps(num: String, k: i32) -> i32 {
        let mut num = num.into_bytes();
        let mut target_num = num.clone();
        let k = k.cast_unsigned();
        let mut result = 0;

        for _ in 0..k {
            let mut i = target_num.len();
            let mut prev = 0;

            for &x in target_num.iter().rev() {
                i -= 1;

                let found = x < prev;

                prev = x;

                if found {
                    break;
                }
            }

            let j = i + 1 + target_num[i + 2..].partition_point(|&x| x > prev);

            target_num.swap(i, j);
            target_num[i + 1..].reverse();
        }

        for (i, &target) in target_num.iter().enumerate() {
            let j = num[i..].iter().position(|&c| c == target).unwrap();

            result += j;
            num[i..i + 1 + j].rotate_right(1);
        }

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1850](https://leetcode.cn/problems/minimum-adjacent-swaps-to-reach-the-kth-smallest-number/description/) · [LeetCode #1850](https://leetcode.com/problems/minimum-adjacent-swaps-to-reach-the-kth-smallest-number/description/)。
