# Agent Guide

`uinaf/agent-skills` holds repository-local stack skills; workflow skills live
in [FFSS](https://github.com/altaywtf/ffss). Each skill is a package under
`skills/<name>/`; eval scenarios live in `evals/<name>/<scenario>/`.

## Gate

```sh
cd tools/skill-evals && npm ci && npm run lint && npm run audit
```

After adding or removing a skill here, update the
[FFSS stack catalog](https://github.com/altaywtf/ffss/blob/main/skills/build/references/stack/catalog.md)
in a follow-up change.

## Attribution

`skills/react-ban-use-effect` is adapted from Tyler Gibbs'
[`useeffect-ban`](https://github.com/tylergibbs1/useeffectban/tree/69d3252c58e33de3c28b3dae504ee13fc40aa137/skills/useeffect-ban)
(MIT), not vendored. Add its license notice before copying upstream text or code.
