// @desc see:https://leetcode.com/problems/unique-email-groups/description/

use std::collections::HashSet;

impl Solution {
    pub fn unique_email_groups(emails: Vec<String>) -> i32 {
        let mut set = HashSet::with_capacity(emails.len());
        for email in emails {
            if let Some((local, domain)) = email.split_once('@') {
                let local_part = local.split('+').next().unwrap_or("");
                let mut norm = String::with_capacity(email.len());
                for ch in local_part.chars() {
                    if ch != '.' {
                        norm.push(ch.to_ascii_lowercase());
                    }
                }
                norm.push('@');
                norm.push_str(&domain.to_ascii_lowercase());
                set.insert(norm);
            }
        }
        set.len() as i32
    }
}
