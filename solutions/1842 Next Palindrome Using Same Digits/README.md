# [1842. 下个由相同数字构成的回文串 (Next Palindrome Using Same Digits) 🔒](https://leetcode.cn/problems/next-palindrome-using-same-digits/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`双指针`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/next-palindrome-using-same-digits/description/) · [LeetCode 英文题面](https://leetcode.com/problems/next-palindrome-using-same-digits/description/) | 源码：[JavaScript](./1842%20Next%20Palindrome%20Using%20Same%20Digits.js) · [Go](./1842%20Next%20Palindrome%20Using%20Same%20Digits.go) · [Rust](./1842%20Next%20Palindrome%20Using%20Same%20Digits.rs)

## 题目描述

<p>给你一个很长的数字回文串 <code>num</code> ，返回 <strong>大于</strong> <code>num</code>、<strong>由相同数字重新组合而成的最小</strong> 回文串。</p>

<p>如果不存在这样的回文串，则返回空串 <code>""</code>。</p>

<p><strong>回文串</strong> 是正读和反读都一样的字符串。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>num = "1221"
<b>输出：</b>"2112"
<b>解释：</b>下个比<b> </b>"1221" 大的回文串是 "2112"。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>num = "32123"
<b>输出：</b>""
<b>解释：</b>不存在通过重组 "32123" 的数字可得、比 "32123" 还大的回文串。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<b>输入：</b>num = "45544554"
<b>输出：</b>"54455445"
<b>解释：</b>下个比 "45544554" 还要大的回文串是 "54455445"。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= num.length <= 10<sup>5</sup></code></li>
	<li><code>num</code> 是回文串。</li>
</ul>

## 解题思路（中文）

### 方法一：求前一半的下一个排列

> **思考**
>
> 要在相同数字的回文中找严格更大的下一个回文。对整个串求下一排列会破坏回文对称，且可能用到后半段的进位。
>
> 回文由前半唯一决定。对前半求下一个排列；若不存在则无解。再把前半镜像到后半，即得到下一个回文。

根据题目描述，我们只需要求出前一半的下一个排列，然后遍历前一半，对称赋值后半部分即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为字符串长度。

## Solution Explanation (English)

### Solution 1: Find the Next Permutation of the First Half

> **Thinking**
>
> We need the next strictly larger palindrome that uses the same digits. The next permutation of the whole string need not stay palindromic.
>
> A palindrome is determined by its first half. Compute the next permutation of that half; if none exists there is no answer. Mirror the half to the suffix to restore the palindrome.

According to the problem description, we only need to find the next permutation of the first half of the string, then traverse the first half and symmetrically assign values to the second half.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the string.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入回文串 num"]) --> A["截取前一半字符构造数组"]
    A --> B["对前一半求下一个字典序排列"]
    B --> C{"存在更大的排列?"}
    C -->|"否"| D(["返回空字符串"])
    C -->|"是"| E["将前一半对称镜像复制到后一半"]
    E --> Z(["拼接并返回下一个回文串"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1842 Next Palindrome Using Same Digits.js](./1842%20Next%20Palindrome%20Using%20Same%20Digits.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/next-palindrome-using-same-digits/description/
 */

function nextPalindrome(num) {
    const nums = num.split('');
    const n = nums.length;
    if (!nextPermutation(nums)) {
        return '';
    }
    for(let i = 0; i < n >> 1; ++i){
        nums[n - 1 - i] = nums[i];
    }
    return nums.join('');
}
function nextPermutation(nums) {
    const n = nums.length >> 1;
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

> 源码：[1842 Next Palindrome Using Same Digits.go](./1842%20Next%20Palindrome%20Using%20Same%20Digits.go)

```go
// @desc see:https://leetcode.com/problems/next-palindrome-using-same-digits/description/

func nextPalindrome(num string) string {
	nums := []byte(num)
	n := len(nums)
	if !nextPermutation(nums) {
		return ""
	}
	for i := 0; i < n/2; i++ {
		nums[n-1-i] = nums[i]
	}
	return string(nums)
}

func nextPermutation(nums []byte) bool {
	n := len(nums) / 2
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

> 源码：[1842 Next Palindrome Using Same Digits.rs](./1842%20Next%20Palindrome%20Using%20Same%20Digits.rs)

```rust
// @desc see:https://leetcode.com/problems/next-palindrome-using-same-digits/description/

impl Solution {
    pub fn next_palindrome(num: String) -> String {
        fn next_permutation(slice: &mut [u8]) -> bool {
            let n = slice.len();
            if n < 2 {
                return false;
            }
            let mut i = n - 2;
            while slice[i] >= slice[i + 1] {
                if i == 0 {
                    return false;
                }
                i -= 1;
            }
            let mut j = n - 1;
            while slice[j] <= slice[i] {
                j -= 1;
            }
            slice.swap(i, j);
            slice[i + 1..].reverse();
            true
        }

        let mut bytes = num.into_bytes();
        let n = bytes.len();
        if !next_permutation(&mut bytes[..n / 2]) {
            return String::new();
        }
        for i in 0..n / 2 {
            bytes[n - 1 - i] = bytes[i];
        }
        String::from_utf8(bytes).unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1842](https://leetcode.cn/problems/next-palindrome-using-same-digits/description/) · [LeetCode #1842](https://leetcode.com/problems/next-palindrome-using-same-digits/description/)。
