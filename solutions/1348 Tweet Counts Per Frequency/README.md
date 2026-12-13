# [1348. 推文计数 (Tweet Counts Per Frequency)](https://leetcode.cn/problems/tweet-counts-per-frequency/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`设计`、`哈希表`、`字符串`、`二分查找`、`有序集合`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/tweet-counts-per-frequency/description/) · [LeetCode 英文题面](https://leetcode.com/problems/tweet-counts-per-frequency/description/) | 源码：[JavaScript](./1348%20Tweet%20Counts%20Per%20Frequency.js) · [Go](./1348%20Tweet%20Counts%20Per%20Frequency.go) · [Rust](./1348%20Tweet%20Counts%20Per%20Frequency.rs)

## 题目描述

<p>一家社交媒体公司正试图通过分析特定时间段内出现的推文数量来监控其网站上的活动。这些时间段可以根据特定的频率（&nbsp;<strong>每分钟&nbsp;</strong>、<strong>每小时&nbsp;</strong>或 <strong>每一天</strong> ）划分为更小的 <strong>时间段</strong> 。</p>

<p>&nbsp;</p>

<p>例如，周期 <code>[10,10000]</code>&nbsp;（以 <strong>秒</strong> 为单位）将被划分为以下频率的 <strong>时间块</strong> :</p>

<ul>
	<li>每 <strong>分钟</strong> (60秒 块)：<meta charset="UTF-8" />&nbsp;<code>[10,69]</code>,&nbsp;<code>[70,129]</code>,&nbsp;<code>[130,189]</code>,&nbsp;<code>...</code>,&nbsp;<code>[9970,10000]</code></li>
	<li>每 <strong>小时</strong> (3600秒 块)：<meta charset="UTF-8" /><code>[10,3609]</code>,&nbsp;<code>[3610,7209]</code>,&nbsp;<code>[7210,10000]</code></li>
	<li>每 <strong>天</strong> (86400秒 块)：<meta charset="UTF-8" />&nbsp;<code>[10,10000]</code></li>
</ul>

<p>注意，最后一个块可能比指定频率的块大小更短，并且总是以时间段的结束时间结束(在上面的示例中为 <code>10000</code> )。</p>

<p>设计和实现一个API来帮助公司进行分析。</p>

<p>实现 <code>TweetCounts</code> 类:</p>

<ul>
	<li><code>TweetCounts()</code> 初始化 <code>TweetCounts</code> 对象。</li>
	<li>存储记录时间的 <code>tweetName</code> (以秒为单位)。</li>
	<li><code>List&lt;integer&gt; getTweetCountsPerFrequency(String freq, String tweetName, int startTime, int endTime)</code>&nbsp;返回一个整数列表，表示给定时间 <code>[startTime, endTime]</code>&nbsp;（单位秒）和频率频率中，每个 <strong>时间块</strong> 中带有 <code>tweetName</code> 的 <code>tweet</code> 的数量。
	<ul>
		<li><code>freq</code> 是 <code>“minute”</code> 、 <code>“hour”</code> 或 <code>“day”</code> 中的一个，分别表示 <strong>每分钟</strong> 、 <strong>每小时</strong> 或 <strong>每一天</strong> 的频率。</li>
	</ul>
	</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例：</strong></p>

<pre>
<strong>输入：</strong>
["TweetCounts","recordTweet","recordTweet","recordTweet","getTweetCountsPerFrequency","getTweetCountsPerFrequency","recordTweet","getTweetCountsPerFrequency"]
[[],["tweet3",0],["tweet3",60],["tweet3",10],["minute","tweet3",0,59],["minute","tweet3",0,60],["tweet3",120],["hour","tweet3",0,210]]

<strong>输出：</strong>
[null,null,null,null,[2],[2,1],null,[4]]

<strong>解释：</strong>
TweetCounts tweetCounts = new TweetCounts();
tweetCounts.recordTweet("tweet3", 0);
tweetCounts.recordTweet("tweet3", 60);
tweetCounts.recordTweet("tweet3", 10);                             //&nbsp;"tweet3"&nbsp;发布推文的时间分别是&nbsp;0,&nbsp;10&nbsp;和&nbsp;60 。
tweetCounts.getTweetCountsPerFrequency("minute", "tweet3", 0, 59); //&nbsp;返回&nbsp;[2]。统计频率是每分钟（60 秒），因此只有一个有效时间间隔 [0,60&gt;&nbsp;-&nbsp;&gt;&nbsp;2&nbsp;条推文。
tweetCounts.getTweetCountsPerFrequency("minute", "tweet3", 0, 60); //&nbsp;返回&nbsp;[2,1]。统计频率是每分钟（60 秒），因此有两个有效时间间隔&nbsp;<strong>1)</strong>&nbsp;[0,60&gt;&nbsp;-&nbsp;&gt;&nbsp;2&nbsp;条推文，和&nbsp;<strong>2)</strong>&nbsp;[60,61&gt;&nbsp;-&nbsp;&gt;&nbsp;1&nbsp;条推文。 
tweetCounts.recordTweet("tweet3", 120);                            // "tweet3"&nbsp;发布推文的时间分别是 0, 10, 60 和 120 。
tweetCounts.getTweetCountsPerFrequency("hour", "tweet3", 0, 210);  //&nbsp;返回&nbsp;[4]。统计频率是每小时（3600 秒），因此只有一个有效时间间隔 [0,211&gt;&nbsp;-&nbsp;&gt;&nbsp;4&nbsp;条推文。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= time, startTime, endTime &lt;= 10<sup>9</sup></code></li>
	<li><code>0 &lt;= endTime - startTime &lt;= 10<sup>4</sup></code></li>
	<li><code>recordTweet</code>&nbsp;和&nbsp;<code>getTweetCountsPerFrequency</code>，最多有<meta charset="UTF-8" />&nbsp;<code>10<sup>4</sup></code>&nbsp;次操作。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 有序列表

> **思考**
>
> 按用户记推文时间，并按分钟/小时/天切分 $[\textit{start},\textit{end}]$ 统计每段条数。次数与跨度均可达 $10^4$，线性扫全部推文偏慢。按用户维护有序时间表，插入 $O(\log n)$；查询时对每段用两次二分得到落在 $[t,\min(t+f,\textit{end}+1))$ 内的个数。

我们用哈希表 `data` 记录每个用户的推文时间，用有序列表记录每个用户的所有推文时间。

对于 `recordTweet` 操作，我们将推文时间加入到用户的推文时间列表中。

对于 `getTweetCountsPerFrequency` 操作，我们先计算出时间间隔 `f`，然后遍历用户的推文时间列表，统计每个时间间隔内的推文数量。

时间复杂度，对于 $\textit{recordTweet}$ 操作，总的时间复杂度 $O(n \log n)$；对于 $\textit{getTweetCountsPerFrequency}$ 操作，总的时间复杂度 $O(q(t + \log n))$。其中 $n$, $q$ 和 $t$ 分别表示插入的推文数量，查询的次数和时间间隔的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Record tweet times per user and count them in minute/hour/day buckets over $[\textit{start},\textit{end}]$. Both operations can happen $10^4$ times, so scanning every tweet per query is heavy. A sorted list per user inserts in $O(\log n)$; each bucket is two bisections into $[t,\min(t+f,\textit{end}+1))$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化推文记录哈希表 tweets"]) --> A{"操作类型?"}
    A -->|"recordTweet"| B["将时间戳加入该用户的有序列表"]
    A -->|"getTweetCounts"| C["按粒度 freq 将 [start, end] 分段"]
    C --> D["每段二分查找区间 [t, min(t+freq, end+1)) 的个数"]
    D --> Z(["返回各时间段推文计数数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1348 Tweet Counts Per Frequency.js](./1348%20Tweet%20Counts%20Per%20Frequency.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/tweet-counts-per-frequency/description/
 */

var TweetCounts = function() {
  this.tweets = new Map();
};

/**
 * @param {string} tweetName
 * @param {number} time
 * @return {void}
 */
TweetCounts.prototype.recordTweet = function(tweetName, time) {
  if (!this.tweets.has(tweetName)) {
    this.tweets.set(tweetName, []);
  }
  this.tweets.get(tweetName).push(time);
};

/**
 * @param {string} freq
 * @param {string} tweetName
 * @param {number} startTime
 * @param {number} endTime
 * @return {number[]}
 */
TweetCounts.prototype.getTweetCountsPerFrequency = function(freq, tweetName, startTime, endTime) {
  let interval;
  if (freq === 'minute') interval = 60;
  else if (freq === 'hour') interval = 3600;
  else interval = 86400;

  const count = Math.floor((endTime - startTime) / interval) + 1;
  const result = new Array(count).fill(0);

  if (this.tweets.has(tweetName)) {
    for (const time of this.tweets.get(tweetName)) {
      if (time >= startTime && time <= endTime) {
        const index = Math.floor((time - startTime) / interval);
        result[index]++;
      }
    }
  }

  return result;
};
```

### Go

> 源码：[1348 Tweet Counts Per Frequency.go](./1348%20Tweet%20Counts%20Per%20Frequency.go)

```go
// @desc see:https://leetcode.com/problems/tweet-counts-per-frequency/description/

type TweetCounts struct {
	tweets map[string][]int
}

func Constructor() TweetCounts {
	return TweetCounts{
		tweets: make(map[string][]int),
	}
}

func (this *TweetCounts) RecordTweet(tweetName string, time int) {
	this.tweets[tweetName] = append(this.tweets[tweetName], time)
}

func (this *TweetCounts) GetTweetCountsPerFrequency(freq string, tweetName string, startTime int, endTime int) []int {
	interval := 86400
	if freq == "minute" {
		interval = 60
	} else if freq == "hour" {
		interval = 3600
	}

	count := (endTime-startTime)/interval + 1
	result := make([]int, count)
	for _, t := range this.tweets[tweetName] {
		if t >= startTime && t <= endTime {
			result[(t-startTime)/interval]++
		}
	}
	return result
}
```

### Rust

> 源码：[1348 Tweet Counts Per Frequency.rs](./1348%20Tweet%20Counts%20Per%20Frequency.rs)

```rust
// @desc see:https://leetcode.com/problems/tweet-counts-per-frequency/description/

use std::collections::{BTreeMap, HashMap};
use std::num::NonZeroU32;

pub struct TweetCounts {
    tweets: HashMap<Box<str>, BTreeMap<u32, u32>>,
}

impl TweetCounts {
    fn new() -> Self {
        Self { tweets: HashMap::new() }
    }

    fn record_tweet(&mut self, tweet_name: String, time: i32) {
        let time = time.cast_unsigned();

        self.tweets
            .entry(tweet_name.into_boxed_str())
            .and_modify(|timeline| {
                timeline.entry(time).and_modify(|count| *count += 1).or_insert(1);
            })
            .or_insert_with(|| BTreeMap::from([(time, 1)]));
    }

    fn get_tweet_counts_per_frequency(
        &self,
        freq: String,
        tweet_name: String,
        start_time: i32,
        end_time: i32,
    ) -> Vec<i32> {
        let start_time = start_time.cast_unsigned();
        let end_time = end_time.cast_unsigned();

        let interval = NonZeroU32::new(match freq.as_str() {
            "day" => 86_400,
            "hour" => 3_600,
            _ => 60,
        })
        .unwrap();

        drop(freq);

        let timeline = self.tweets.get(tweet_name.as_str());

        drop(tweet_name);

        let mut result = vec![0; ((end_time - start_time + interval.get()) / interval) as _];

        if let Some(timeline) = timeline {
            for (&time, &count) in timeline.range(start_time..=end_time) {
                result[((time - start_time) / interval) as usize] += count as i32;
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1348](https://leetcode.cn/problems/tweet-counts-per-frequency/description/) · [LeetCode #1348](https://leetcode.com/problems/tweet-counts-per-frequency/description/)。
