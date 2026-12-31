# Handoff

[Library overview](../README.md) · [Backlog](backlog.md) · [Data guide](contract.md) · [Switchover plan](switchover.md)

Where this repository stood on December 29, 2026, for whoever picks it up next. Update this page or remove it once it's out of date.

## Where things stand

- **`main` is the live site.** Each push to `main` runs `npm test` and deploys to [enterprise-blueprints.github.io](https://enterprise-blueprints.github.io/).
- **It has twenty-seven domains:** twenty-three federal ones, and four for states and cities: Court case management, Permits and plan review, Inspections and enforcement, and Professional and business licensing. This library replaced the original Enterprise Blueprints site on December 18, 2026. The tag `enterprise-blueprints-classic` marks the original's last version.
- **[The backlog](backlog.md) lists the open work.**

## Work only here

The library was built in a separate private repository, `public-sector-blueprints`. Its last work, Court case management, moved here on December 29, 2026, so this repository has everything that one has except its history and the `packs-v1` tag. Don't change domains there. The [switchover plan](switchover.md) ends with archiving it on GitHub, which is up to the maintainer.

[Apps for Dataverse](https://github.com/enterprise-blueprints/apps-for-dataverse) compares its modules with the data in this repository.

## The old `data-models` work

A local tag named `archive/data-models` holds work for the original site that was never pushed: a data model of entities, editing for them, and a plan for a domain reference library, `DOMAIN-REFERENCE-PLAN.md`. The current site doesn't use them. The tag is on the maintainer's computer only and is the only known copy, so don't delete it. Don't merge it into `main`, because it's built on the site that this library replaced.
