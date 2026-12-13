// @desc see:https://leetcode.com/problems/digit-operations-to-make-two-integers-equal/description/

use std::cmp::Reverse;
use std::collections::BinaryHeap;

impl Solution {
    pub fn min_operations(n: i32, m: i32) -> i32 {
        const LIM: usize = 10_000;
        let mut is_prime = vec![true; LIM];
        is_prime[0] = false;
        is_prime[1] = false;
        for i in 2..LIM {
            if is_prime[i] {
                let mut j = i * 2;
                while j < LIM {
                    is_prime[j] = false;
                    j += i;
                }
            }
        }

        if is_prime[n as usize] || is_prime[m as usize] {
            return -1;
        }

        let mut dist = vec![i32::MAX; LIM];
        dist[n as usize] = n;
        let mut pq = BinaryHeap::new();
        pq.push((Reverse(n), n));

        while let Some((Reverse(sum), cur)) = pq.pop() {
            if sum > dist[cur as usize] {
                continue;
            }
            if cur == m {
                return sum;
            }
            let mut bytes = cur.to_string().into_bytes();
            for i in 0..bytes.len() {
                let orig = bytes[i];
                if orig < b'9' {
                    bytes[i] = orig + 1;
                    let next: i32 = std::str::from_utf8(&bytes).unwrap().parse().unwrap();
                    if !is_prime[next as usize] && sum + next < dist[next as usize] {
                        dist[next as usize] = sum + next;
                        pq.push((Reverse(sum + next), next));
                    }
                }
                if orig > b'0' && !(i == 0 && orig == b'1') {
                    bytes[i] = orig - 1;
                    let next: i32 = std::str::from_utf8(&bytes).unwrap().parse().unwrap();
                    if !is_prime[next as usize] && sum + next < dist[next as usize] {
                        dist[next as usize] = sum + next;
                        pq.push((Reverse(sum + next), next));
                    }
                }
                bytes[i] = orig;
            }
        }
        -1
    }
}
