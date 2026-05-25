---
mode: team
unique_milestone_ids: true
git:
  isolation: worktree
  auto_push: true
  push_branches: true
  auto_pr: true
  merge_strategy: squash
parallel:
  auto_merge: confirm
phases:
  require_slice_discussion: true
  skip_research: true
  skip_reassess: true
  skip_slice_research: true
notifications:
  enabled: true
  on_milestone: true
  on_attention: true
token_profile: budget
context_management:
  observation_masking: true
  compaction_threshold_percent: 70
context_selection: smart
enhanced_verification: false
enhanced_verification_pre: false
enhanced_verification_post: false
---
