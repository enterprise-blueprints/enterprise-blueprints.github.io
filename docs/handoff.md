# Handoff

[Library overview](../README.md) · [Backlog](backlog.md) · [Data guide](contract.md) · [Switchover plan](switchover.md)

Where this repository stood on December 28, 2026, for whoever picks it up next. Update this page or remove it once it's out of date.

## Where things stand

- **`main` is the live site.** Each push to `main` runs `npm test` and deploys to [enterprise-blueprints.github.io](https://enterprise-blueprints.github.io/).
- **It has twenty federal domains.** This library replaced the original Enterprise Blueprints site on December 18, 2026. The tag `enterprise-blueprints-classic` marks the original's last version.
- **[The backlog](backlog.md) lists the open work.**

## The private repository is ahead

The library was built in a separate private repository, `public-sector-blueprints`. The [switchover plan](switchover.md) moves the work here and retires that one, but the last step hasn't happened: work continued there after the switch.

- **What's missing here:** Court case management, the library's first state domain, with its procurement test and the small changes to the build, the site and the docs that a state domain needs.
- **What matches:** the data for the twenty federal domains is the same in both.
- **What it affects:** [Apps for Dataverse](https://github.com/enterprise-blueprints/apps-for-dataverse) compares its modules with the private copy and links to `#courts` on this site, which doesn't open that domain yet.
- **What to do next:** bring those changes here, run `npm test`, and then work only in this repository. Until then, check both copies before changing a domain.

## The old `data-models` branch

A local branch named `data-models` was never pushed. It holds three commits for the original site: a data model of entities, editing for them, and a plan for a domain reference library. The current site doesn't use them. The branch is the only known copy of that editor code and of the plan, `DOMAIN-REFERENCE-PLAN.md`, so keep it until the maintainer decides. Don't merge it into `main`, because it's built on the site that this library replaced.
