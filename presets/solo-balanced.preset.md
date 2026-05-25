---
mode: solo
token_profile: balanced
unique_milestone_ids: false
git:
  isolation: none
  auto_push: false
  push_branches: false
  auto_pr: false
  merge_strategy: squash
parallel:
  auto_merge: auto
phases:
  require_slice_discussion: false
  skip_research: true
  skip_reassess: true
  skip_slice_research: false
notifications:
  enabled: false
context_management:
  observation_masking: true
  compaction_threshold_percent: 80
context_selection: smart
enhanced_verification: true
enhanced_verification_pre: false
enhanced_verification_post: false
---
