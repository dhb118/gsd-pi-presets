---
mode: solo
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
token_profile: quality
context_management:
  observation_masking: false
  compaction_threshold_percent: 90
context_selection: full
enhanced_verification: true
enhanced_verification_pre: true
enhanced_verification_post: true
enhanced_verification_strict: true
---
