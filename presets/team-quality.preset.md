---
mode: team
token_profile: quality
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
  skip_slice_research: false
notifications:
  enabled: true
  on_milestone: true
  on_attention: true
context_management:
  observation_masking: false
  compaction_threshold_percent: 90
context_selection: full
enhanced_verification: true
enhanced_verification_pre: true
enhanced_verification_post: true
enhanced_verification_strict: true
---
