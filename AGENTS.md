# Agent Guide

`uinaf/agent-skills` holds repository-local stack skills; workflow skills live
in [uinaf/ffss](https://github.com/uinaf/ffss). Each skill is a package under
`skills/<name>/`; eval scenarios, when a skill has them, live in its `evals/`.

## Gate

```sh
cd tools/skill-evals && npm ci && npm run lint && npm run audit
```

Merging to `main` publishes; installs pin the commit SHA.

After adding or removing a skill here, update `skills/slopskills/references/catalog.md`
in [uinaf/ffss](https://github.com/uinaf/ffss) in a follow-up change.

## Attribution

`skills/react-ban-use-effect` is adapted from Tyler Gibbs'
[`useeffect-ban`](https://github.com/tylergibbs1/useeffectban/tree/69d3252c58e33de3c28b3dae504ee13fc40aa137/skills/useeffect-ban)
(MIT), not vendored. Add its license notice before copying upstream text or code.
